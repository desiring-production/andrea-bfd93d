var js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pp=0,Cu=1,Ip=2,qd=1,Bh=2,qi=3,bs=0,kn=1,Xe=2,ys=0,Cr=1,Lr=2,Ru=3,Pu=4,kh=5,Vs=100,Lp=101,Dp=102,Up=103,Np=104,hl=200,ul=201,Fp=202,Op=203,_c=204,vc=205,zp=206,Bp=207,kp=208,Vp=209,Hp=210,Gp=211,Wp=212,Xp=213,qp=214,yc=0,Mc=1,bc=2,Dr=3,Sc=4,wc=5,Tc=6,Ec=7,Vh=0,Yp=1,Zp=2,Ms=0,$p=1,Kp=2,Jp=3,jp=4,Qp=5,tm=6,Hh=7,Iu="attached",em="detached",Yd=300,Ur=301,Nr=302,To=303,Ac=304,dl=306,yi=1e3,Gs=1001,Cc=1002,$n=1003,nm=1004,jo=1005,Zn=1006,Ol=1007,Ws=1008,Ki=1009,Zd=1010,$d=1011,Eo=1012,Gh=1013,Xs=1014,_i=1015,tr=1016,Wh=1017,Xh=1018,Fr=1020,Kd=35902,Jd=1021,jd=1022,Bn=1023,Qd=1024,tf=1025,Rr=1026,Or=1027,qh=1028,Yh=1029,ef=1030,Zh=1031,$h=1033,Ca=33776,Ra=33777,Pa=33778,Ia=33779,Rc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,zc=37810,Bc=37811,kc=37812,Vc=37813,Hc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,$c=37821,La=36492,Kc=36494,Jc=36495,nf=36283,jc=36284,Qc=36285,th=36286,Da=2300,eh=2301,zl=2302,Lu=2400,Du=2401,Uu=2402,im=3200,Kh=3201,Jh=0,sm=1,_s="",Qe="srgb",Yr="srgb-linear",fl="linear",Fe="srgb",ar=7680,Nu=519,rm=512,om=513,am=514,sf=515,lm=516,cm=517,hm=518,um=519,nh=35044,rf=35048,Fu="300 es",Zi=2e3,Ua=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let r=t.slice(0);for(let i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,vo=Math.PI/180,Ao=180/Math.PI;function vi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[e&255]+En[e>>8&255]+En[e>>16&255]+En[e>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[r&63|128]+En[r>>8&255]+"-"+En[r>>16&255]+En[r>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function rn(e,t,r){return Math.max(t,Math.min(r,e))}function jh(e,t){return(e%t+t)%t}function dm(e,t,r,i,a){return i+(e-t)*(a-i)/(r-t)}function fm(e,t,r){return e!==t?(r-e)/(t-e):0}function yo(e,t,r){return(1-r)*e+r*t}function pm(e,t,r,i){return yo(e,t,1-Math.exp(-r*i))}function mm(e,t=1){return t-Math.abs(jh(e,t*2)-t)}function gm(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*(3-2*e))}function xm(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t),e*e*e*(e*(e*6-15)+10))}function _m(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vm(e,t){return e+Math.random()*(t-e)}function ym(e){return e*(.5-Math.random())}function Mm(e){e!==void 0&&(Ou=e);let t=Ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(e){return e*vo}function Sm(e){return e*Ao}function wm(e){return(e&e-1)===0&&e!==0}function Tm(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Em(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Am(e,t,r,i,a){let n=Math.cos,s=Math.sin,o=n(r/2),l=s(r/2),h=n((t+i)/2),c=s((t+i)/2),u=n((t-i)/2),d=s((t-i)/2),f=n((i-t)/2),g=s((i-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*f,o*h);break;case"YXY":e.set(l*f,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*f,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function xi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Le(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Zr={DEG2RAD:vo,RAD2DEG:Ao,generateUUID:vi,clamp:rn,euclideanModulo:jh,mapLinear:dm,inverseLerp:fm,lerp:yo,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:_m,randFloat:vm,randFloatSpread:ym,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:wm,ceilPowerOfTwo:Tm,floorPowerOfTwo:Em,setQuaternionFromProperEuler:Am,normalize:Le,denormalize:xi},bt=class l1{constructor(t=0,r=0){l1.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*i-s*a+t.x,this.y=n*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class h1{constructor(t,r,i,a,n,s,o,l,h){h1.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h)}set(t,r,i,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=r,c[4]=n,c[5]=l,c[6]=i,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=a[0],m=a[3],p=a[6],w=a[1],_=a[4],S=a[7],T=a[2],E=a[5],b=a[8];return n[0]=s*v+o*w+l*T,n[3]=s*m+o*_+l*E,n[6]=s*p+o*S+l*b,n[1]=h*v+c*w+u*T,n[4]=h*m+c*_+u*E,n[7]=h*p+c*S+u*b,n[2]=d*v+f*w+g*T,n[5]=d*m+f*_+g*E,n[8]=d*p+f*S+g*b,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return r*s*c-r*o*h-i*n*c+i*o*l+a*n*h-a*s*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,f=h*n-s*l,g=r*u+i*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*i)*v,t[2]=(o*i-a*s)*v,t[3]=d*v,t[4]=(c*r-a*l)*v,t[5]=(a*n-o*r)*v,t[6]=f*v,t[7]=(i*l-h*r)*v,t[8]=(s*r-i*n)*v,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(Bl.makeScale(t,r)),this}rotate(t){return this.premultiply(Bl.makeRotation(-t)),this}translate(t,r){return this.premultiply(Bl.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new oe;function of(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Na(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Cm(){let e=Na("canvas");return e.style.display="block",e}var zu={};function xo(e){e in zu||(zu[e]=!0,console.warn(e))}function Rm(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}function Pm(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Im(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(e,t,r){return this.enabled===!1||t===r||!t||!r||(this.spaces[t].transfer===Fe&&(e.r=$i(e.r),e.g=$i(e.g),e.b=$i(e.b)),this.spaces[t].primaries!==this.spaces[r].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Fe&&(e.r=Pr(e.r),e.g=Pr(e.g),e.b=Pr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===_s?fl:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,r){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function $i(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Pr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Bu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Vu=[.3127,.329],Hu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Yr]:{primaries:Bu,whitePoint:Vu,transfer:fl,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Bu,whitePoint:Vu,transfer:Fe,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var lr,ih=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=Na("canvas")),lr.width=e.width,lr.height=e.height;let r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=$i(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor($i(t[r]/255)*255):t[r]=$i(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(kl(i[n].image)):a.push(kl(i[n]))}else a=kl(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function kl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ih.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,xn=class Jo extends Ji{constructor(t=Jo.DEFAULT_IMAGE,r=Jo.DEFAULT_MAPPING,i=Gs,a=Gs,n=Zn,s=Ws,o=Bn,l=Ki,h=Jo.DEFAULT_ANISOTROPY,c=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=vi(),this.name="",this.source=new Fa(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Gs:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Gs:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=Yd,xn.DEFAULT_ANISOTROPY=1;var qe=class c1{constructor(t=0,r=0,i=0,a=1){c1.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*r+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*r+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*r+s[7]*i+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],f=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let p=(o+1)/2,w=(u+1)/2,_=(v+1)/2,S=(l+c)/4,T=(h+f)/4,E=(d+g)/4;return p>w&&p>_?p<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(p),a=S/i,n=T/i):w>_?w<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),i=S/a,n=E/a):_<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),i=T/n,a=E/n),this.set(i,a,n,r),this}let m=Math.sqrt((g-d)*(g-d)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-f)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this.w=Math.max(t.w,Math.min(r.w,this.w)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this.w=Math.max(t,Math.min(r,this.w)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sh=class extends Ji{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);let a=new xn(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];let n=r.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,i=e.textures.length;r<i;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends sh{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Oa=class extends xn{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=$n,this.minFilter=$n,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rh=class extends xn{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=$n,this.minFilter=$n,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cn=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],c=r[i+3],u=a[n+0],d=a[n+1],f=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=f,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==f){let v=1-s,m=o*u+l*d+h*f+c*g,p=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let S=Math.sqrt(w),T=Math.atan2(S,m*p);v=Math.sin(v*T)/S,s=Math.sin(s*T)/S}let _=s*p;if(o=o*v+u*_,l=l*v+d*_,h=h*v+f*_,c=c*v+g*_,v===1-s){let S=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=S,l*=S,h*=S,c*=S}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],c=a[n],u=a[n+1],d=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*d-l*u,e[t+1]=o*f+h*u+l*c-s*d,e[t+2]=l*f+h*d+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),c=s(a/2),u=o(r/2),d=o(i/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"YXZ":this._x=u*h*c+l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"ZXY":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c-u*d*f;break;case"ZYX":this._x=u*h*c-l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c+u*d*f;break;case"YZX":this._x=u*h*c+l*d*f,this._y=l*d*c+u*h*f,this._z=l*h*f-u*d*c,this._w=l*h*c-u*d*f;break;case"XZY":this._x=u*h*c-l*d*f,this._y=l*d*c-u*h*f,this._z=l*h*f+u*d*c,this._w=l*h*c+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=r+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-i)*d}else if(r>s&&r>c){let d=2*Math.sqrt(1+r-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(i+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-r-c);this._w=(a-l)/d,this._x=(i+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-r-s);this._w=(n-i)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,a=this._z,n=this._w,s=n*e._w+r*e._x+i*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=r,this._y=i,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*r+t*this._x,this._y=d*i+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=r*c+this._x*u,this._y=i*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class u1{constructor(t=0,r=0,i=0){u1.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(Wu.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,s=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*i),c=2*(o*r-n*a),u=2*(n*i-s*r);return this.x=r+l*h+s*u-o*c,this.y=i+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,s=r.x,o=r.y,l=r.z;return this.x=a*l-n*o,this.y=n*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new O,Wu=new cn,Ci=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,fi):fi.fromBufferAttribute(a,n),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Qo.copy(r.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ao),ta.subVectors(this.max,ao),cr.subVectors(e.a,ao),hr.subVectors(e.b,ao),ur.subVectors(e.c,ao),ds.subVectors(hr,cr),fs.subVectors(ur,hr),Us.subVectors(cr,ur);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Us.z,Us.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return!Hl(t,cr,hr,ur,ta)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,cr,hr,ur,ta))?!1:(ea.crossVectors(ds,fs),t=[ea.x,ea.y,ea.z],Hl(t,cr,hr,ur,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vi=[new O,new O,new O,new O,new O,new O,new O,new O],fi=new O,Qo=new Ci,cr=new O,hr=new O,ur=new O,ds=new O,fs=new O,Us=new O,ao=new O,ta=new O,ea=new O,Ns=new O;function Hl(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ns.fromArray(e,n);let o=a.x*Math.abs(Ns.x)+a.y*Math.abs(Ns.y)+a.z*Math.abs(Ns.z),l=t.dot(Ns),h=r.dot(Ns),c=i.dot(Ns);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Um=new Ci,lo=new O,Gl=new O,Mi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Um.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(lo,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Gl)),this.expandByPoint(lo.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new O,Wl=new O,na=new O,ps=new O,Xl=new O,ia=new O,ql=new O,qs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Wl.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(Wl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(na),s=ps.dot(this.direction),o=-ps.dot(na),l=ps.lengthSq(),h=Math.abs(1-n*n),c,u,d,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(Wl).addScaledVector(na,u),d}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let r=Hi.dot(this.direction),i=Hi.dot(Hi)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(r=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(r=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,r,i,a){Xl.subVectors(t,e),ia.subVectors(r,e),ql.crossVectors(Xl,ia);let n=this.direction.dot(ql),s;if(n>0){if(i)return null;s=1}else if(n<0)s=-1,n=-n;else return null;ps.subVectors(this.origin,e);let o=s*this.direction.dot(ia.crossVectors(ps,ia));if(o<0)return null;let l=s*this.direction.dot(Xl.cross(ps));if(l<0||o+l>n)return null;let h=-s*ps.dot(ql);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class Au{constructor(t,r,i,a,n,s,o,l,h,c,u,d,f,g,v,m){Au.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,c,u,d,f,g,v,m)}set(t,r,i,a,n,s,o,l,h,c,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=r,p[8]=i,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Au().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,a=1/dr.setFromMatrixColumn(t,0).length(),n=1/dr.setFromMatrixColumn(t,1).length(),s=1/dr.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,f=s*u,g=o*c,v=o*u;r[0]=l*c,r[4]=-l*u,r[8]=h,r[1]=f+g*h,r[5]=d-v*h,r[9]=-o*l,r[2]=v-d*h,r[6]=g+f*h,r[10]=s*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,v=h*u;r[0]=d+v*o,r[4]=g*o-f,r[8]=s*h,r[1]=s*u,r[5]=s*c,r[9]=-o,r[2]=f*o-g,r[6]=v+d*o,r[10]=s*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,v=h*u;r[0]=d-v*o,r[4]=-s*u,r[8]=g+f*o,r[1]=f+g*o,r[5]=s*c,r[9]=v-d*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let d=s*c,f=s*u,g=o*c,v=o*u;r[0]=l*c,r[4]=g*h-f,r[8]=d*h+v,r[1]=l*u,r[5]=v*h+d,r[9]=f*h-g,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let d=s*l,f=s*h,g=o*l,v=o*h;r[0]=l*c,r[4]=v-d*u,r[8]=g*u+f,r[1]=u,r[5]=s*c,r[9]=-o*c,r[2]=-h*c,r[6]=f*u+g,r[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,f=s*h,g=o*l,v=o*h;r[0]=l*c,r[4]=-u,r[8]=h*c,r[1]=d*u+v,r[5]=s*c,r[9]=f*u-g,r[2]=g*u-f,r[6]=o*c,r[10]=v*u+d}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Fm)}lookAt(t,r,i){let a=this.elements;return qn.subVectors(t,r),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ms.crossVectors(i,qn),ms.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ms.crossVectors(i,qn)),ms.normalize(),sa.crossVectors(qn,ms),a[0]=ms.x,a[4]=sa.x,a[8]=qn.x,a[1]=ms.y,a[5]=sa.y,a[9]=qn.y,a[2]=ms.z,a[6]=sa.z,a[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],w=i[3],_=i[7],S=i[11],T=i[15],E=a[0],b=a[4],P=a[8],M=a[12],x=a[1],U=a[5],z=a[9],V=a[13],B=a[2],q=a[6],W=a[10],pe=a[14],X=a[3],Ne=a[7],et=a[11],Mt=a[15];return n[0]=s*E+o*x+l*B+h*X,n[4]=s*b+o*U+l*q+h*Ne,n[8]=s*P+o*z+l*W+h*et,n[12]=s*M+o*V+l*pe+h*Mt,n[1]=c*E+u*x+d*B+f*X,n[5]=c*b+u*U+d*q+f*Ne,n[9]=c*P+u*z+d*W+f*et,n[13]=c*M+u*V+d*pe+f*Mt,n[2]=g*E+v*x+m*B+p*X,n[6]=g*b+v*U+m*q+p*Ne,n[10]=g*P+v*z+m*W+p*et,n[14]=g*M+v*V+m*pe+p*Mt,n[3]=w*E+_*x+S*B+T*X,n[7]=w*b+_*U+S*q+T*Ne,n[11]=w*P+_*z+S*W+T*et,n[15]=w*M+_*V+S*pe+T*Mt,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+n*l*u-a*h*u-n*o*d+i*h*d+a*o*f-i*l*f)+v*(+r*l*f-r*h*d+n*s*d-a*s*f+a*h*c-n*l*c)+m*(+r*h*u-r*o*f-n*s*u+i*s*f+n*o*c-i*h*c)+p*(-a*o*c-r*l*u+r*o*d+a*s*u-i*s*d+i*l*c)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=u*m*h-v*d*h+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*h-c*m*h-g*l*f+s*m*f+c*l*p-s*d*p,S=c*v*h-g*u*h+g*o*f-s*v*f-c*o*p+s*u*p,T=g*u*l-c*v*l-g*o*d+s*v*d+c*o*m-s*u*m,E=r*w+i*_+a*S+n*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=w*b,t[1]=(v*d*n-u*m*n-v*a*f+i*m*f+u*a*p-i*d*p)*b,t[2]=(o*m*n-v*l*n+v*a*h-i*m*h-o*a*p+i*l*p)*b,t[3]=(u*l*n-o*d*n-u*a*h+i*d*h+o*a*f-i*l*f)*b,t[4]=_*b,t[5]=(c*m*n-g*d*n+g*a*f-r*m*f-c*a*p+r*d*p)*b,t[6]=(g*l*n-s*m*n-g*a*h+r*m*h+s*a*p-r*l*p)*b,t[7]=(s*d*n-c*l*n+c*a*h-r*d*h-s*a*f+r*l*f)*b,t[8]=S*b,t[9]=(g*u*n-c*v*n-g*i*f+r*v*f+c*i*p-r*u*p)*b,t[10]=(s*v*n-g*o*n+g*i*h-r*v*h-s*i*p+r*o*p)*b,t[11]=(c*o*n-s*u*n-c*i*h+r*u*h+s*i*f-r*o*f)*b,t[12]=T*b,t[13]=(c*v*a-g*u*a+g*i*d-r*v*d-c*i*m+r*u*m)*b,t[14]=(g*o*a-s*v*a-g*i*l+r*v*l+s*i*m-r*o*m)*b,t[15]=(s*u*a-c*o*a+c*i*l-r*u*l-s*i*d+r*o*d)*b,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+i,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,c=s+s,u=o+o,d=n*h,f=n*c,g=n*u,v=s*c,m=s*u,p=o*u,w=l*h,_=l*c,S=l*u,T=i.x,E=i.y,b=i.z;return a[0]=(1-(v+p))*T,a[1]=(f+S)*T,a[2]=(g-_)*T,a[3]=0,a[4]=(f-S)*E,a[5]=(1-(d+p))*E,a[6]=(m+w)*E,a[7]=0,a[8]=(g+_)*b,a[9]=(m-w)*b,a[10]=(1-(d+v))*b,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements,n=dr.set(a[0],a[1],a[2]).length(),s=dr.set(a[4],a[5],a[6]).length(),o=dr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],pi.copy(this);let l=1/n,h=1/s,c=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=c,pi.elements[9]*=c,pi.elements[10]*=c,r.setFromRotationMatrix(pi),i.x=n,i.y=s,i.z=o,this}makePerspective(t,r,i,a,n,s,o=Zi){let l=this.elements,h=2*n/(r-t),c=2*n/(i-a),u=(r+t)/(r-t),d=(i+a)/(i-a),f,g;if(o===Zi)f=-(s+n)/(s-n),g=-2*s*n/(s-n);else if(o===Ua)f=-s/(s-n),g=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=Zi){let l=this.elements,h=1/(r-t),c=1/(i-a),u=1/(s-n),d=(r+t)*h,f=(i+a)*c,g,v;if(o===Zi)g=(s+n)*u,v=-2*u;else if(o===Ua)g=n*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},dr=new O,pi=new ee,Nm=new O(0,0,0),Fm=new O(1,1,1),ms=new O,sa=new O,qn=new O,Xu=new ee,qu=new cn,on=class d1{constructor(t=0,r=0,i=0,a=d1.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],f=a[10];switch(r){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0,Yu=new O,fr=new cn,Gi=new ee,ra=new O,co=new O,zm=new O,Bm=new cn,Zu=new O(1,0,0),$u=new O(0,1,0),Ku=new O(0,0,1),Ju={type:"added"},km={type:"removed"},pr={type:"childadded",child:null},Yl={type:"childremoved",child:null},Cn=class Nl extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nl.DEFAULT_UP.clone();let t=new O,r=new on,i=new cn,a=new O(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ee},normalMatrix:{value:new oe}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Nl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return fr.setFromAxisAngle(t,r),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,r){return fr.setFromAxisAngle(t,r),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,r){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?ra.copy(t):ra.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(co,ra,this.up):Gi.lookAt(ra,co,this.up),this.quaternion.setFromRotationMatrix(Gi),a&&(Gi.extractRotation(a.matrixWorld),fr.setFromRotationMatrix(Gi),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(km),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),f=s(t.animations),g=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}};Cn.DEFAULT_UP=new O(0,1,0),Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new O,Wi=new O,Zl=new O,Xi=new O,mr=new O,gr=new O,ju=new O,$l=new O,Kl=new O,Jl=new O,jl=new qe,Ql=new qe,tc=new qe,vs=class Ls{constructor(t=new O,r=new O,i=new O){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),mi.subVectors(t,r),a.cross(mi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){mi.subVectors(a,r),Wi.subVectors(i,r),Zl.subVectors(t,r);let s=mi.dot(mi),o=mi.dot(Wi),l=mi.dot(Zl),h=Wi.dot(Wi),c=Wi.dot(Zl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-f-g,g,f)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Xi.x),l.addScaledVector(s,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,r),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(jl,n.x),s.addScaledVector(Ql,n.y),s.addScaledVector(tc,n.z),s}static isFrontFacing(t,r,i,a){return mi.subVectors(i,r),Wi.subVectors(t,r),mi.cross(Wi).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ls.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Ls.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Ls.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Ls.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ls.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;mr.subVectors(a,i),gr.subVectors(n,i),$l.subVectors(t,i);let l=mr.dot($l),h=gr.dot($l);if(l<=0&&h<=0)return r.copy(i);Kl.subVectors(t,a);let c=mr.dot(Kl),u=gr.dot(Kl);if(c>=0&&u<=c)return r.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),r.copy(i).addScaledVector(mr,s);Jl.subVectors(t,n);let f=mr.dot(Jl),g=gr.dot(Jl);if(g>=0&&f<=g)return r.copy(n);let v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),r.copy(i).addScaledVector(gr,o);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return ju.subVectors(n,a),o=(u-c)/(u-c+(f-g)),r.copy(a).addScaledVector(ju,o);let p=1/(m+v+d);return s=v*p,o=d*p,r.copy(i).addScaledVector(mr,s).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},oa={h:0,s:0,l:0};function ec(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var ie=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.toWorkingColorSpace(this,t),this}setRGB(e,t,r,i=we.workingColorSpace){return this.r=e,this.g=t,this.b=r,we.toWorkingColorSpace(this,i),this}setHSL(e,t,r,i=we.workingColorSpace){if(e=jh(e,1),t=rn(t,0,1),r=rn(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=ec(n,a,e+1/3),this.g=ec(n,a,e),this.b=ec(n,a,e-1/3)}return we.toWorkingColorSpace(this,i),this}setStyle(e,t=Qe){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let r=af[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return we.fromWorkingColorSpace(An.copy(this),e),Math.round(rn(An.r*255,0,255))*65536+Math.round(rn(An.g*255,0,255))*256+Math.round(rn(An.b*255,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=we.workingColorSpace){we.fromWorkingColorSpace(An.copy(this),t);let r=An.r,i=An.g,a=An.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case r:o=(i-a)/c+(i<a?6:0);break;case i:o=(a-r)/c+2;break;case a:o=(r-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=we.workingColorSpace){return we.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Qe){we.fromWorkingColorSpace(An.copy(this),e);let t=An.r,r=An.g,i=An.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(oa);let r=yo(gs.h,oa.h,t),i=yo(gs.s,oa.s,t),a=yo(gs.l,oa.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ie;ie.NAMES=af;var Vm=0,Qi=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=vi(),this.name="",this.blending=Cr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(r.blending=this.blending),this.side!==bs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==_c&&(r.blendSrc=this.blendSrc),this.blendDst!==vc&&(r.blendDst=this.blendDst),this.blendEquation!==Vs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ri=class extends Qi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yi=Hm();function Hm(){let e=new ArrayBuffer(4),t=new Float32Array(e),r=new Uint32Array(e),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:r,baseTable:i,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function Gm(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=rn(e,-65504,65504),Yi.floatView[0]=e;let t=Yi.uint32View[0],r=t>>23&511;return Yi.baseTable[r]+((t&8388607)>>Yi.shiftTable[r])}function Wm(e){let t=e>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[t]+(e&1023)]+Yi.exponentTable[t],Yi.floatView[0]}var Qh={toHalfFloat:Gm,fromHalfFloat:Wm},ln=new O,aa=new bt,Ae=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=nh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=xi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Le(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Le(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Le(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Le(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Le(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Le(t,this.array),r=Le(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Le(t,this.array),r=Le(r,this.array),i=Le(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=Le(t,this.array),r=Le(r,this.array),i=Le(i,this.array),a=Le(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nh&&(e.usage=this.usage),e}},za=class extends Ae{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Ba=class extends Ae{constructor(e,t,r){super(new Uint32Array(e),t,r)}},le=class extends Ae{constructor(e,t,r){super(new Float32Array(e),t,r)}},Xm=0,ni=new ee,nc=new Cn,xr=new O,Yn=new Ci,ho=new Ci,gn=new O,Oe=class p1 extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?Ba:za)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new oe().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,r,i){return ni.makeTranslation(t,r,i),this.applyMatrix4(ni),this}scale(t,r,i){return ni.makeScale(t,r,i),this.applyMatrix4(ni),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new le(i,3))}else{for(let i=0,a=r.count;i<a;i++){let n=t[i];r.setXYZ(i,n.x,n.y,n.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Yn.setFromBufferAttribute(n),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Yn.min,ho.min),Yn.expandByPoint(gn),gn.addVectors(Yn.max,ho.max),Yn.expandByPoint(gn)):(Yn.expandByPoint(ho.min),Yn.expandByPoint(ho.max))}Yn.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)gn.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(gn));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)gn.fromBufferAttribute(o,h),l&&(xr.fromBufferAttribute(t,h),gn.add(xr)),a=Math.max(a,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let h=new O,c=new O,u=new O,d=new bt,f=new bt,g=new bt,v=new O,m=new O;function p(P,M,x){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,M),g.fromBufferAttribute(n,x),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(U),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(U),o[P].add(v),o[M].add(v),o[x].add(v),l[P].add(m),l[M].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,M=w.length;P<M;++P){let x=w[P],U=x.start,z=x.count;for(let V=U,B=U+z;V<B;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new O,S=new O,T=new O,E=new O;function b(P){T.fromBufferAttribute(a,P),E.copy(T);let M=o[P];_.copy(M),_.sub(T.multiplyScalar(T.dot(M))).normalize(),S.crossVectors(E,M);let x=S.dot(l[P])<0?-1:1;s.setXYZW(P,_.x,_.y,_.z,x)}for(let P=0,M=w.length;P<M;++P){let x=w[P],U=x.start,z=x.count;for(let V=U,B=U+z;V<B;V+=3)b(t.getX(V+0)),b(t.getX(V+1)),b(t.getX(V+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let a=new O,n=new O,s=new O,o=new O,l=new O,h=new O,c=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(r,g),n.fromBufferAttribute(r,v),s.fromBufferAttribute(r,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=r.count;d<f;d+=3)a.fromBufferAttribute(r,d+0),n.fromBufferAttribute(r,d+1),s.fromBufferAttribute(r,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)gn.fromBufferAttribute(t,r),gn.normalize(),t.setXYZ(r,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Ae(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new p1,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(r));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(r))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(r));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new ee,Fs=new qs,la=new Mi,td=new O,ca=new O,ha=new O,ua=new O,ic=new O,da=new O,ed=new O,fa=new O,Re=class extends Cn{constructor(e=new Oe,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){da.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(ic.fromBufferAttribute(c,e),n?da.addScaledVector(ic,h):da.addScaledVector(ic.sub(t),h))}t.add(da)}return t}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),la.copy(r.boundingSphere),la.applyMatrix4(a),Fs.copy(e.ray).recast(e.near),!(la.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(la,td)===null||Fs.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(Qu.copy(a).invert(),Fs.copy(e.ray).applyMatrix4(Qu),!(r.boundingBox!==null&&Fs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,g=u.length;f<g;f++){let v=u[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),w=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let _=p,S=w;_<S;_+=3){let T=s.getX(_),E=s.getX(_+1),b=s.getX(_+2);i=pa(this,m,e,r,l,h,c,T,E,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=s.getX(v),w=s.getX(v+1),_=s.getX(v+2);i=pa(this,n,e,r,l,h,c,p,w,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,g=u.length;f<g;f++){let v=u[f],m=n[v.materialIndex],p=Math.max(v.start,d.start),w=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=p,S=w;_<S;_+=3){let T=_,E=_+1,b=_+2;i=pa(this,m,e,r,l,h,c,T,E,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=f,m=g;v<m;v+=3){let p=v,w=v+1,_=v+2;i=pa(this,n,e,r,l,h,c,p,w,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};function qm(e,t,r,i,a,n,s,o){let l;if(t.side===kn?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===bs,o),l===null)return null;fa.copy(o),fa.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(fa);return h<r.near||h>r.far?null:{distance:h,point:fa.clone(),object:e}}function pa(e,t,r,i,a,n,s,o,l,h){e.getVertexPosition(o,ca),e.getVertexPosition(l,ha),e.getVertexPosition(h,ua);let c=qm(e,t,r,i,ca,ha,ua,ed);if(c){let u=new O;vs.getBarycoord(ed,ca,ha,ua,u),a&&(c.uv=vs.getInterpolatedAttribute(a,o,l,h,u,new bt)),n&&(c.uv1=vs.getInterpolatedAttribute(n,o,l,h,u,new bt)),s&&(c.normal=vs.getInterpolatedAttribute(s,o,l,h,u,new O),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new O,materialIndex:0};vs.getNormal(ca,ha,ua,d.normal),c.face=d,c.barycoord=u}return c}var ts=class f1 extends Oe{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,r,t,s,n,0),g("z","y","x",1,-1,i,r,-t,s,n,1),g("x","z","y",1,1,t,i,r,a,s,2),g("x","z","y",1,-1,t,i,-r,a,s,3),g("x","y","z",1,-1,t,r,i,a,n,4),g("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(u,2));function g(v,m,p,w,_,S,T,E,b,P,M){let x=S/b,U=T/P,z=S/2,V=T/2,B=E/2,q=b+1,W=P+1,pe=0,X=0,Ne=new O;for(let et=0;et<W;et++){let Mt=et*U-V;for(let Te=0;Te<q;Te++){let G=Te*x-z;Ne[v]=G*w,Ne[m]=Mt*_,Ne[p]=B,h.push(Ne.x,Ne.y,Ne.z),Ne[v]=0,Ne[m]=0,Ne[p]=E>0?1:-1,c.push(Ne.x,Ne.y,Ne.z),u.push(Te/b),u.push(1-et/P),pe+=1}}for(let et=0;et<P;et++)for(let Mt=0;Mt<b;Mt++){let Te=d+Mt+q*et,G=d+Mt+q*(et+1),Me=d+(Mt+1)+q*(et+1),H=d+(Mt+1)+q*et;l.push(Te,G,H),l.push(G,Me,H),X+=6}o.addGroup(f,X,M),f+=X,d+=pe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f1(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zr(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone():Array.isArray(a)?t[r][i]=a.slice():t[r][i]=a}}return t}function In(e){let t={};for(let r=0;r<e.length;r++){let i=zr(e[r]);for(let a in i)t[a]=i[a]}return t}function Ym(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function lf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Zm={clone:zr,merge:In},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Qi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},ka=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new O,nd=new bt,id=new bt,Ln=class extends ka{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,vr=1,oh=class extends Cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ln(_r,vr,e,t);i.layers=this.layers,this.add(i);let a=new Ln(_r,vr,e,t);a.layers=this.layers,this.add(a);let n=new Ln(_r,vr,e,t);n.layers=this.layers,this.add(n);let s=new Ln(_r,vr,e,t);s.layers=this.layers,this.add(s);let o=new Ln(_r,vr,e,t);o.layers=this.layers,this.add(o);let l=new Ln(_r,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Zi)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ua)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,a),e.setRenderTarget(r,1,i),e.render(t,n),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=g,e.setRenderTarget(r,5,i),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=f,r.texture.needsPMREMUpdate=!0}},Va=class extends xn{constructor(e,t,r,i,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ur,super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ah=class extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Va(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),a=new Dn({name:"CubemapFromEquirect",uniforms:zr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:ys});a.uniforms.tEquirect.value=t;let n=new Re(i,a),s=t.minFilter;return t.minFilter===Ws&&(t.minFilter=Zn),new oh(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,r,i){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},sc=new O,Jm=new O,jm=new oe,gi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=sc.subVectors(r,t).cross(Jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||jm.getNormalMatrix(e),i=this.coplanarPoint(sc).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Mi,ma=new O,Ro=class{constructor(e=new gi,t=new gi,r=new gi,i=new gi,a=new gi,n=new gi){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Zi){let r=this.planes,i=e.elements,a=i[0],n=i[1],s=i[2],o=i[3],l=i[4],h=i[5],c=i[6],u=i[7],d=i[8],f=i[9],g=i[10],v=i[11],m=i[12],p=i[13],w=i[14],_=i[15];if(r[0].setComponents(o-a,u-l,v-d,_-m).normalize(),r[1].setComponents(o+a,u+l,v+d,_+m).normalize(),r[2].setComponents(o+n,u+h,v+f,_+p).normalize(),r[3].setComponents(o-n,u-h,v-f,_-p).normalize(),r[4].setComponents(o-s,u-c,v-g,_-w).normalize(),t===Zi)r[5].setComponents(o+s,u+c,v+g,_+w).normalize();else if(t===Ua)r[5].setComponents(s,c,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(ma.x=i.normal.x>0?e.max.x:e.min.x,ma.y=i.normal.y>0?e.max.y:e.min.y,ma.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cf(){let e=null,t=!1,r=null,i=null;function a(n,s){r(n,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function Qm(e){let t=new WeakMap;function r(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,r(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var ii=class m1 extends Oe{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=r/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let w=p*d-s;for(let _=0;_<h;_++){let S=_*u-n;g.push(S,-w,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let _=w+h*p,S=w+h*(p+1),T=w+1+h*(p+1),E=w+1+h*p;f.push(_,S,E),f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new m1(t.width,t.height,t.widthSegments,t.heightSegments)}},tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,jg=`struct PhysicalMaterial {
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
}`,Qg=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:yg,color_pars_vertex:Mg,color_vertex:bg,common:Sg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Ag,emissivemap_fragment:Cg,emissivemap_pars_fragment:Rg,colorspace_fragment:Pg,colorspace_pars_fragment:Ig,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ug,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:zg,fog_fragment:Bg,fog_pars_fragment:kg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:$g,lights_phong_pars_fragment:Kg,lights_physical_fragment:Jg,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:a0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:_0,normal_pars_fragment:v0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:E0,opaque_fragment:A0,packing:C0,premultiplied_alpha_fragment:R0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:z0,skinbase_vertex:B0,skinning_pars_vertex:k0,skinning_vertex:V0,skinnormal_vertex:H0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:J0,worldpos_vertex:j0,background_vert:Q0,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distanceRGBA_vert:ax,distanceRGBA_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:bx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ex,points_vert:Ax,points_frag:Cx,shadow_vert:Rx,shadow_frag:Px,sprite_vert:Ix,sprite_frag:Lx},Gt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ai={basic:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:In([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:In([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:In([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:In([Gt.points,Gt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:In([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:In([Gt.common,Gt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:In([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:In([Gt.sprite,Gt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:In([Gt.common,Gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:In([Gt.lights,Gt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ai.physical={uniforms:In([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var ga={r:0,b:0,g:0},zs=new on,Dx=new ee;function Ux(e,t,r,i,a,n,s){let o=new ie(0),l=n===!0?0:1,h,c,u=null,d=0,f=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?r:t).get(_)),_}function v(w){let _=!1,S=g(w);S===null?p(o,l):S&&S.isColor&&(p(S,1),_=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(w,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===dl)?(c===void 0&&(c=new Re(new ts(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:zr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),zs.copy(_.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(zs)),c.material.toneMapped=we.getTransfer(S.colorSpace)!==Fe,(u!==S||d!==S.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Re(new ii(2,2),new Dn({name:"BackgroundMaterial",uniforms:zr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=we.getTransfer(S.colorSpace)!==Fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function p(w,_){w.getRGB(ga,lf(e)),i.buffers.color.setClear(ga.r,ga.g,ga.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:v,addToRenderList:m}}function Nx(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=d(null),n=a,s=!1;function o(x,U,z,V,B){let q=!1,W=u(V,z,U);n!==W&&(n=W,h(n.object)),q=f(x,V,z,B),q&&g(x,V,z,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,S(x,U,z,V),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function h(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function u(x,U,z){let V=z.wireframe===!0,B=i[x.id];B===void 0&&(B={},i[x.id]=B);let q=B[U.id];q===void 0&&(q={},B[U.id]=q);let W=q[V];return W===void 0&&(W=d(l()),q[V]=W),W}function d(x){let U=[],z=[],V=[];for(let B=0;B<r;B++)U[B]=0,z[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:V,object:x,attributes:{},index:null}}function f(x,U,z,V){let B=n.attributes,q=U.attributes,W=0,pe=z.getAttributes();for(let X in pe)if(pe[X].location>=0){let Ne=B[X],et=q[X];if(et===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),Ne===void 0||Ne.attribute!==et||et&&Ne.data!==et.data)return!0;W++}return n.attributesNum!==W||n.index!==V}function g(x,U,z,V){let B={},q=U.attributes,W=0,pe=z.getAttributes();for(let X in pe)if(pe[X].location>=0){let Ne=q[X];Ne===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(Ne=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(Ne=x.instanceColor));let et={};et.attribute=Ne,Ne&&Ne.data&&(et.data=Ne.data),B[X]=et,W++}n.attributes=B,n.attributesNum=W,n.index=V}function v(){let x=n.newAttributes;for(let U=0,z=x.length;U<z;U++)x[U]=0}function m(x){p(x,0)}function p(x,U){let z=n.newAttributes,V=n.enabledAttributes,B=n.attributeDivisors;z[x]=1,V[x]===0&&(e.enableVertexAttribArray(x),V[x]=1),B[x]!==U&&(e.vertexAttribDivisor(x,U),B[x]=U)}function w(){let x=n.newAttributes,U=n.enabledAttributes;for(let z=0,V=U.length;z<V;z++)U[z]!==x[z]&&(e.disableVertexAttribArray(z),U[z]=0)}function _(x,U,z,V,B,q,W){W===!0?e.vertexAttribIPointer(x,U,z,B,q):e.vertexAttribPointer(x,U,z,V,B,q)}function S(x,U,z,V){v();let B=V.attributes,q=z.getAttributes(),W=U.defaultAttributeValues;for(let pe in q){let X=q[pe];if(X.location>=0){let Ne=B[pe];if(Ne===void 0&&(pe==="instanceMatrix"&&x.instanceMatrix&&(Ne=x.instanceMatrix),pe==="instanceColor"&&x.instanceColor&&(Ne=x.instanceColor)),Ne!==void 0){let et=Ne.normalized,Mt=Ne.itemSize,Te=t.get(Ne);if(Te===void 0)continue;let G=Te.buffer,Me=Te.type,H=Te.bytesPerElement,fe=Me===e.INT||Me===e.UNSIGNED_INT||Ne.gpuType===Gh;if(Ne.isInterleavedBufferAttribute){let ye=Ne.data,it=ye.stride,J=Ne.offset;if(ye.isInstancedInterleavedBuffer){for(let de=0;de<X.locationSize;de++)p(X.location+de,ye.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let de=0;de<X.locationSize;de++)m(X.location+de);e.bindBuffer(e.ARRAY_BUFFER,G);for(let de=0;de<X.locationSize;de++)_(X.location+de,Mt/X.locationSize,Me,et,it*H,(J+Mt/X.locationSize*de)*H,fe)}else{if(Ne.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye,Ne.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye);e.bindBuffer(e.ARRAY_BUFFER,G);for(let ye=0;ye<X.locationSize;ye++)_(X.location+ye,Mt/X.locationSize,Me,et,Mt*H,Mt/X.locationSize*ye*H,fe)}}else if(W!==void 0){let et=W[pe];if(et!==void 0)switch(et.length){case 2:e.vertexAttrib2fv(X.location,et);break;case 3:e.vertexAttrib3fv(X.location,et);break;case 4:e.vertexAttrib4fv(X.location,et);break;default:e.vertexAttrib1fv(X.location,et)}}}}w()}function T(){P();for(let x in i){let U=i[x];for(let z in U){let V=U[z];for(let B in V)c(V[B].object),delete V[B];delete U[z]}delete i[x]}}function E(x){if(i[x.id]===void 0)return;let U=i[x.id];for(let z in U){let V=U[z];for(let B in V)c(V[B].object),delete V[B];delete U[z]}delete i[x.id]}function b(x){for(let U in i){let z=i[U];if(z[x.id]===void 0)continue;let V=z[x.id];for(let B in V)c(V[B].object),delete V[B];delete z[x.id]}}function P(){M(),s=!0,n!==a&&(n=a,h(n.object))}function M(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Fx(e,t,r){let i;function a(h){i=h}function n(h,c){e.drawArrays(i,h,c),r.update(c,i,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(i,h,c,u),r.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];r.update(d,i,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];r.update(g,i,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ox(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(b){return!(b!==Bn&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let P=b===tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ki&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==_i&&!P)}function l(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=r.logarithmicDepthBuffer===!0,d=r.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:T,maxSamples:E}}function zx(e){let t=this,r=null,i=0,a=!1,n=!1,s=new gi,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||a;return a=d,i=u.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){r=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let w=n?0:i,_=w*4,S=p.clippingState||null;l.value=S,S=c(g,d,_,f);for(let T=0;T!==_;++T)S[T]=r[T];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=f;_!==v;++_,S+=4)s.copy(u[_]).applyMatrix4(w,o),s.normal.toArray(m,S),m[S+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Bx(e){let t=new WeakMap;function r(s,o){return o===To?s.mapping=Ur:o===Ac&&(s.mapping=Nr),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===To||o===Ac)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new ah(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),r(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}var Ha=class extends ka{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Er=4,sd=[.125,.215,.35,.446,.526,.582],Hs=20,rc=new Ha,rd=new ie,oc=null,ac=0,lc=0,cc=!1,ks=(1+Math.sqrt(5))/2,yr=1/ks,od=[new O(-ks,yr,0),new O(ks,yr,0),new O(-yr,0,ks),new O(yr,0,ks),new O(0,ks,-yr),new O(0,ks,yr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100){oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,ac,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:tr,format:Bn,colorSpace:Yr,depthBuffer:!1},i=ad(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(a)),this._blurMaterial=Vx(a,e,t)}return i}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,r,i){let a=new Ln(90,1,t,r),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(rd),o.toneMapping=Ms,o.autoClear=!1;let c=new Ri({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),u=new Re(new ts,c),d=!1,f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,d=!0):(c.color.copy(rd),d=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,n[g],0),a.lookAt(s[g],0,0)):v===1?(a.up.set(0,0,n[g]),a.lookAt(0,s[g],0)):(a.up.set(0,n[g],0),a.lookAt(0,0,s[g]));let m=this._cubeSize;xa(i,v*m,g>2?m:0,m,m),o.setRenderTarget(i),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Ur||e.mapping===Nr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let a=i?this._cubemapMaterial:this._equirectMaterial,n=new Re(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;xa(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(n,rc)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=od[(i-a-1)%od.length];this._blur(e,a-1,a,n,s)}t.autoClear=r}_blur(e,t,r,i,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,r,i,"latitudinal",a),this._halfBlur(n,e,r,r,i,"longitudinal",a)}_halfBlur(e,t,r,i,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Re(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[r]-1,f=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),g=a/f,v=isFinite(a)?1+Math.floor(h*g):Hs;v>Hs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Hs}`);let m=[],p=0;for(let E=0;E<Hs;++E){let b=E/g,P=Math.exp(-b*b/2);m.push(P),E===0?p+=P:E<v&&(p+=2*P)}for(let E=0;E<m.length;E++)m[E]=m[E]/p;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:w}=this;u.dTheta.value=f,u.mipInt.value=w-r;let _=this._sizeLods[i],S=3*_*(i>w-Er?i-w+Er:0),T=4*(this._cubeSize-_);xa(t,S,T,3*_,2*_),o.setRenderTarget(t),o.render(c,rc)}};function kx(e){let t=[],r=[],i=[],a=e,n=e-Er+1+sd.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);r.push(o);let l=1/o;s>e-Er?l=sd[s-e+Er-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*f),_=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let E=0;E<f;E++){let b=E%3*2/3-1,P=E>2?0:-1,M=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];w.set(M,v*g*E),_.set(d,m*g*E);let x=[E,E,E,E,E,E];S.set(x,p*g*E)}let T=new Oe;T.setAttribute("position",new Ae(w,v)),T.setAttribute("uv",new Ae(_,m)),T.setAttribute("faceIndex",new Ae(S,p)),t.push(T),a>Er&&a--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function ad(e,t,r){let i=new ji(e,t,r);return i.texture.mapping=dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function Vx(e,t,r){let i=new Float32Array(Hs),a=new O(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function ld(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function cd(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function Hx(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===To||l===Ac,c=l===Ur||l===Nr;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return r===null&&(r=new Br(e)),u=h?r.fromEquirectangular(o,u):r.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&a(f)?(r===null&&(r=new Br(e)),u=h?r.fromEquirectangular(o):r.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function Gx(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Wx(e,t,r,i){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",s),delete a[d.id];let f=n.get(d);f&&(t.remove(f),n.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,r.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,r.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],e.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let w=f.array;v=f.version;for(let _=0,S=w.length;_<S;_+=3){let T=w[_+0],E=w[_+1],b=w[_+2];d.push(T,E,E,b,b,T)}}else if(g!==void 0){let w=g.array;v=g.version;for(let _=0,S=w.length/3-1;_<S;_+=3){let T=_+0,E=_+1,b=_+2;d.push(T,E,E,b,b,T)}}else return;let m=new(of(d)?Ba:za)(d,1);m.version=v;let p=n.get(u);p&&t.remove(p),n.set(u,m)}function c(u){let d=n.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Xx(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(i,f,n,d*s),r.update(f,i,1)}function h(d,f,g){g!==0&&(e.drawElementsInstanced(i,f,n,d*s,g),r.update(f,i,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,n,d,0,g);let v=0;for(let m=0;m<g;m++)v+=f[m];r.update(v,i,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/s,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,n,d,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*v[w];r.update(p,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function qx(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function Yx(e,t,r){let i=new WeakMap,a=new qe;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let f=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",f)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let T=o.attributes.position.count*S,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*E*4*u),P=new Oa(b,T,E,u);P.type=_i,P.needsUpdate=!0;let M=S*4;for(let x=0;x<u;x++){let U=p[x],z=w[x],V=_[x],B=T*E*4*x;for(let q=0;q<U.count;q++){let W=q*M;g===!0&&(a.fromBufferAttribute(U,q),b[B+W+0]=a.x,b[B+W+1]=a.y,b[B+W+2]=a.z,b[B+W+3]=0),v===!0&&(a.fromBufferAttribute(z,q),b[B+W+4]=a.x,b[B+W+5]=a.y,b[B+W+6]=a.z,b[B+W+7]=0),m===!0&&(a.fromBufferAttribute(V,q),b[B+W+8]=a.x,b[B+W+9]=a.y,b[B+W+10]=a.z,b[B+W+11]=V.itemSize===4?a.w:1)}}d={count:u,texture:P,size:new bt(T,E)},i.set(o,d),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Zx(e,t,r,i){let a=new WeakMap;function n(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:n,dispose:s}}var Ga=class extends xn{constructor(e,t,r,i,a,n,s,o,l,h=Rr){if(h!==Rr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===Rr&&(r=Xs),r===void 0&&h===Or&&(r=Fr),super(null,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:$n,this.minFilter=o!==void 0?o:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hf=new xn,hd=new Ga(1,1),uf=new Oa,df=new rh,ff=new Va,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function $r(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=ud[a];if(n===void 0&&(n=new Float32Array(a),ud[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function dn(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function fn(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function pl(e,t){let r=dd[t];r===void 0&&(r=new Int32Array(t),dd[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function $x(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Kx(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dn(r,t))return;e.uniform2fv(this.addr,t),fn(r,t)}}function Jx(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(dn(r,t))return;e.uniform3fv(this.addr,t),fn(r,t)}}function jx(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dn(r,t))return;e.uniform4fv(this.addr,t),fn(r,t)}}function Qx(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dn(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),fn(r,t)}else{if(dn(r,i))return;md.set(i),e.uniformMatrix2fv(this.addr,!1,md),fn(r,i)}}function t_(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dn(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),fn(r,t)}else{if(dn(r,i))return;pd.set(i),e.uniformMatrix3fv(this.addr,!1,pd),fn(r,i)}}function e_(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dn(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),fn(r,t)}else{if(dn(r,i))return;fd.set(i),e.uniformMatrix4fv(this.addr,!1,fd),fn(r,i)}}function n_(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function i_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dn(r,t))return;e.uniform2iv(this.addr,t),fn(r,t)}}function s_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dn(r,t))return;e.uniform3iv(this.addr,t),fn(r,t)}}function r_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dn(r,t))return;e.uniform4iv(this.addr,t),fn(r,t)}}function o_(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function a_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dn(r,t))return;e.uniform2uiv(this.addr,t),fn(r,t)}}function l_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dn(r,t))return;e.uniform3uiv(this.addr,t),fn(r,t)}}function c_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dn(r,t))return;e.uniform4uiv(this.addr,t),fn(r,t)}}function h_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(hd.compareFunction=sf,n=hd):n=hf,r.setTexture2D(t||n,a)}function u_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||df,a)}function d_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||ff,a)}function f_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||uf,a)}function p_(e){switch(e){case 5126:return $x;case 35664:return Kx;case 35665:return Jx;case 35666:return jx;case 35674:return Qx;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(e,t){e.uniform1fv(this.addr,t)}function g_(e,t){let r=$r(t,this.size,2);e.uniform2fv(this.addr,r)}function x_(e,t){let r=$r(t,this.size,3);e.uniform3fv(this.addr,r)}function __(e,t){let r=$r(t,this.size,4);e.uniform4fv(this.addr,r)}function v_(e,t){let r=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function y_(e,t){let r=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function M_(e,t){let r=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function b_(e,t){e.uniform1iv(this.addr,t)}function S_(e,t){e.uniform2iv(this.addr,t)}function w_(e,t){e.uniform3iv(this.addr,t)}function T_(e,t){e.uniform4iv(this.addr,t)}function E_(e,t){e.uniform1uiv(this.addr,t)}function A_(e,t){e.uniform2uiv(this.addr,t)}function C_(e,t){e.uniform3uiv(this.addr,t)}function R_(e,t){e.uniform4uiv(this.addr,t)}function P_(e,t,r){let i=this.cache,a=t.length,n=pl(r,a);dn(i,n)||(e.uniform1iv(this.addr,n),fn(i,n));for(let s=0;s!==a;++s)r.setTexture2D(t[s]||hf,n[s])}function I_(e,t,r){let i=this.cache,a=t.length,n=pl(r,a);dn(i,n)||(e.uniform1iv(this.addr,n),fn(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||df,n[s])}function L_(e,t,r){let i=this.cache,a=t.length,n=pl(r,a);dn(i,n)||(e.uniform1iv(this.addr,n),fn(i,n));for(let s=0;s!==a;++s)r.setTextureCube(t[s]||ff,n[s])}function D_(e,t,r){let i=this.cache,a=t.length,n=pl(r,a);dn(i,n)||(e.uniform1iv(this.addr,n),fn(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||uf,n[s])}function U_(e){switch(e){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return A_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var lh=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},ch=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},hc=/(\w+)(\])?(\[|\.)?/g;function gd(e,t){e.seq.push(t),e.map[t.id]=t}function N_(e,t,r){let i=e.name,a=i.length;for(hc.lastIndex=0;;){let n=hc.exec(i),s=hc.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){gd(r,h===void 0?new lh(o,e,t):new ch(o,e,t));break}else{let c=r.map[o];c===void 0&&(c=new hh(o),gd(r,c)),r=c}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let a=e.getActiveUniform(t,i),n=e.getUniformLocation(t,a.name);N_(a,n,this)}}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function xd(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var F_=37297,O_=0;function z_(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var _d=new oe;function B_(e){we._getMatrix(_d,we.workingColorSpace,e);let t=`mat3( ${_d.elements.map(r=>r.toFixed(4))} )`;switch(we.getTransfer(e)){case fl:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function vd(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+z_(e.getShaderSource(t),s)}else return a}function k_(e,t){let r=B_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function V_(e,t){let r;switch(t){case $p:r="Linear";break;case Kp:r="Reinhard";break;case Jp:r="Cineon";break;case jp:r="ACESFilmic";break;case tm:r="AgX";break;case Hh:r="Neutral";break;case Qp:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var _a=new O;function H_(){we.getLuminanceCoefficients(_a);let e=_a.x.toFixed(4),t=_a.y.toFixed(4),r=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function W_(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function X_(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function _o(e){return e!==""}function yd(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(e){return e.replace(q_,Z_)}var Y_=new Map;function Z_(e,t){let r=re[t];if(r===void 0){let i=Y_.get(t);if(i!==void 0)r=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uh(r)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(e){return e.replace($_,K_)}function K_(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Sd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J_(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function j_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q_(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Nr:t="ENVMAP_MODE_REFRACTION";break}return t}function tv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function ev(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function nv(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=J_(r),h=j_(r),c=Q_(r),u=tv(r),d=ev(r),f=G_(r),g=W_(n),v=a.createProgram(),m,p,w=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(_o).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[Sd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,g,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Ms?"#define TONE_MAPPING":"",r.toneMapping!==Ms?re.tonemapping_pars_fragment:"",r.toneMapping!==Ms?V_("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,k_("linearToOutputTexel",r.outputColorSpace),H_(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(_o).join(`
`)),s=uh(s),s=yd(s,r),s=Md(s,r),o=uh(o),o=yd(o,r),o=Md(o,r),s=bd(s),o=bd(o),r.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",r.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=w+m+s,S=w+p+o,T=xd(a,a.VERTEX_SHADER,_),E=xd(a,a.FRAGMENT_SHADER,S);a.attachShader(v,T),a.attachShader(v,E),r.index0AttributeName!==void 0?a.bindAttribLocation(v,0,r.index0AttributeName):r.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function b(U){if(e.debug.checkShaderErrors){let z=a.getProgramInfoLog(v).trim(),V=a.getShaderInfoLog(T).trim(),B=a.getShaderInfoLog(E).trim(),q=!0,W=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,T,E);else{let pe=vd(a,T,"vertex"),X=vd(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+z+`
`+pe+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||B==="")&&(W=!1);W&&(U.diagnostics={runnable:q,programLog:z,vertexShader:{log:V,prefix:m},fragmentShader:{log:B,prefix:p}})}a.deleteShader(T),a.deleteShader(E),P=new Ir(a,v),M=X_(a,v)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let x=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=a.getProgramParameter(v,F_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}var iv=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(r),n=this._getShaderCacheForMaterial(e);return n.has(i)===!1&&(n.add(i),i.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new fh(e),t.set(e,r)),r}},fh=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(e,t,r,i,a,n,s){let o=new Co,l=new dh,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,f=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return h.add(M),M===0?"uv":`uv${M}`}function m(M,x,U,z,V){let B=z.fog,q=V.geometry,W=M.isMeshStandardMaterial?z.environment:null,pe=(M.isMeshStandardMaterial?r:t).get(M.envMap||W),X=pe&&pe.mapping===dl?pe.image.height:null,Ne=g[M.type];M.precision!==null&&(f=a.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=et!==void 0?et.length:0,Te=0;q.morphAttributes.position!==void 0&&(Te=1),q.morphAttributes.normal!==void 0&&(Te=2),q.morphAttributes.color!==void 0&&(Te=3);let G,Me,H,fe;if(Ne){let Vt=Ai[Ne];G=Vt.vertexShader,Me=Vt.fragmentShader}else G=M.vertexShader,Me=M.fragmentShader,l.update(M),H=l.getVertexShaderID(M),fe=l.getFragmentShaderID(M);let ye=e.getRenderTarget(),it=e.state.buffers.depth.getReversed(),J=V.isInstancedMesh===!0,de=V.isBatchedMesh===!0,Q=!!M.map,Ge=!!M.matcap,D=!!pe,k=!!M.aoMap,Ee=!!M.lightMap,rt=!!M.bumpMap,We=!!M.normalMap,yt=!!M.displacementMap,dt=!!M.emissiveMap,se=!!M.metalnessMap,L=!!M.roughnessMap,y=M.anisotropy>0,I=M.clearcoat>0,ce=M.dispersion>0,ue=M.iridescence>0,$=M.sheen>0,Se=M.transmission>0,Ce=y&&!!M.anisotropyMap,at=I&&!!M.clearcoatMap,gt=I&&!!M.clearcoatNormalMap,tt=I&&!!M.clearcoatRoughnessMap,mt=ue&&!!M.iridescenceMap,ot=ue&&!!M.iridescenceThicknessMap,St=$&&!!M.sheenColorMap,_t=$&&!!M.sheenRoughnessMap,At=!!M.specularMap,Ct=!!M.specularColorMap,qt=!!M.specularIntensityMap,Y=Se&&!!M.transmissionMap,pt=Se&&!!M.thicknessMap,je=!!M.gradientMap,nt=!!M.alphaMap,xt=M.alphaTest>0,ft=!!M.alphaHash,Ut=!!M.extensions,kt=Ms;M.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(kt=e.toneMapping);let Nt={shaderID:Ne,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:Me,defines:M.defines,customVertexShaderID:H,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:de,batchingColor:de&&V._colorsTexture!==null,instancing:J,instancingColor:J&&V.instanceColor!==null,instancingMorph:J&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ye===null?e.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Yr,alphaToCoverage:!!M.alphaToCoverage,map:Q,matcap:Ge,envMap:D,envMapMode:D&&pe.mapping,envMapCubeUVHeight:X,aoMap:k,lightMap:Ee,bumpMap:rt,normalMap:We,displacementMap:d&&yt,emissiveMap:dt,normalMapObjectSpace:We&&M.normalMapType===sm,normalMapTangentSpace:We&&M.normalMapType===Jh,metalnessMap:se,roughnessMap:L,anisotropy:y,anisotropyMap:Ce,clearcoat:I,clearcoatMap:at,clearcoatNormalMap:gt,clearcoatRoughnessMap:tt,dispersion:ce,iridescence:ue,iridescenceMap:mt,iridescenceThicknessMap:ot,sheen:$,sheenColorMap:St,sheenRoughnessMap:_t,specularMap:At,specularColorMap:Ct,specularIntensityMap:qt,transmission:Se,transmissionMap:Y,thicknessMap:pt,gradientMap:je,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:xt,alphaHash:ft,combine:M.combine,mapUv:Q&&v(M.map.channel),aoMapUv:k&&v(M.aoMap.channel),lightMapUv:Ee&&v(M.lightMap.channel),bumpMapUv:rt&&v(M.bumpMap.channel),normalMapUv:We&&v(M.normalMap.channel),displacementMapUv:yt&&v(M.displacementMap.channel),emissiveMapUv:dt&&v(M.emissiveMap.channel),metalnessMapUv:se&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:Ce&&v(M.anisotropyMap.channel),clearcoatMapUv:at&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(M.sheenRoughnessMap.channel),specularMapUv:At&&v(M.specularMap.channel),specularColorMapUv:Ct&&v(M.specularColorMap.channel),specularIntensityMapUv:qt&&v(M.specularIntensityMap.channel),transmissionMapUv:Y&&v(M.transmissionMap.channel),thicknessMapUv:pt&&v(M.thicknessMap.channel),alphaMapUv:nt&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(We||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Q||nt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:it,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Te,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:kt,decodeVideoTexture:Q&&M.map.isVideoTexture===!0&&we.getTransfer(M.map.colorSpace)===Fe,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&we.getTransfer(M.emissiveMap.colorSpace)===Fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xe,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Nt.vertexUv1s=h.has(1),Nt.vertexUv2s=h.has(2),Nt.vertexUv3s=h.has(3),h.clear(),Nt}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)x.push(U),x.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(w(x,M),_(x,M),x.push(e.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function _(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let x=g[M.type],U;if(x){let z=Ai[x];U=Zm.clone(z.uniforms)}else U=M.uniforms;return U}function T(M,x){let U;for(let z=0,V=c.length;z<V;z++){let B=c[z];if(B.cacheKey===x){U=B,++U.usedTimes;break}}return U===void 0&&(U=new nv(e,x,M,n),c.push(U)),U}function E(M){if(--M.usedTimes===0){let x=c.indexOf(M);c[x]=c[c.length-1],c.pop(),M.destroy()}}function b(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:P}}function rv(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function ov(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function wd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Td(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(u,d,f,g,v,m){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=s(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?a.push(p):r.push(p)}function l(u,d,f,g,v,m){let p=s(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?a.unshift(p):r.unshift(p)}function h(u,d){r.length>1&&r.sort(u||ov),i.length>1&&i.sort(d||wd),a.length>1&&a.sort(d||wd)}function c(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function av(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Td,e.set(i,[s])):a>=n.length?(s=new Td,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function lv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new O,color:new ie};break;case"SpotLight":r={position:new O,direction:new O,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new O,color:new ie,distance:0,decay:0};break;case"HemisphereLight":r={direction:new O,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":r={color:new ie,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=r,r}}}function cv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var hv=0;function uv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function dv(e){let t=new lv,r=cv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let a=new O,n=new ee,s=new ee;function o(h){let c=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,w=0,_=0,S=0,T=0,E=0,b=0;h.sort(uv);for(let M=0,x=h.length;M<x;M++){let U=h[M],z=U.color,V=U.intensity,B=U.distance,q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=z.r*V,u+=z.g*V,d+=z.b*V;else if(U.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(U.sh.coefficients[W],V);b++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let pe=U.shadow,X=r.get(U);X.shadowIntensity=pe.intensity,X.shadowBias=pe.bias,X.shadowNormalBias=pe.normalBias,X.shadowRadius=pe.radius,X.shadowMapSize=pe.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=U.shadow.matrix,w++}i.directional[f]=W,f++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(z).multiplyScalar(V),W.distance=B,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,i.spot[v]=W;let pe=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,pe.updateMatrices(U),U.castShadow&&E++),i.spotLightMatrix[v]=pe.matrix,U.castShadow){let X=r.get(U);X.shadowIntensity=pe.intensity,X.shadowBias=pe.bias,X.shadowNormalBias=pe.normalBias,X.shadowRadius=pe.radius,X.shadowMapSize=pe.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=q,S++}v++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(z).multiplyScalar(V),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=W,m++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let pe=U.shadow,X=r.get(U);X.shadowIntensity=pe.intensity,X.shadowBias=pe.bias,X.shadowNormalBias=pe.normalBias,X.shadowRadius=pe.radius,X.shadowMapSize=pe.mapSize,X.shadowCameraNear=pe.camera.near,X.shadowCameraFar=pe.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=U.shadow.matrix,_++}i.point[g]=W,g++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(V),W.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==_||P.numSpotShadows!==S||P.numSpotMaps!==T||P.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=_,P.numSpotShadows=S,P.numSpotMaps=T,P.numLightProbes=b,i.version=hv++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0,m=c.matrixWorldInverse;for(let p=0,w=h.length;p<w;p++){let _=h[p];if(_.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),u++}else if(_.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Ed(e){let t=new dv(e),r=[],i=[];function a(c){h.camera=c,r.length=0,i.length=0}function n(c){r.push(c)}function s(c){i.push(c)}function o(){t.setup(r)}function l(c){t.setupView(r,c)}let h={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function fv(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Ed(e),t.set(a,[o])):n>=s.length?(o=new Ed(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var Po=class extends Qi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ph=class extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(e,t,r){let i=new Ro,a=new bt,n=new bt,s=new qe,o=new Po({depthPacking:Kh}),l=new ph,h={},c=r.maxTextureSize,u={[bs]:kn,[kn]:bs,[Xe]:Xe},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let p=this.type;this.render=function(E,b,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=e.getRenderTarget(),x=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),z=e.state;z.setBlending(ys),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=p!==qi&&this.type===qi,B=p===qi&&this.type!==qi;for(let q=0,W=E.length;q<W;q++){let pe=E[q],X=pe.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);let Ne=X.getFrameExtents();if(a.multiply(Ne),n.copy(X.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Ne.x),a.x=n.x*Ne.x,X.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Ne.y),a.y=n.y*Ne.y,X.mapSize.y=n.y)),X.map===null||V===!0||B===!0){let Mt=this.type!==qi?{minFilter:$n,magFilter:$n}:{};X.map!==null&&X.map.dispose(),X.map=new ji(a.x,a.y,Mt),X.map.texture.name=pe.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let et=X.getViewportCount();for(let Mt=0;Mt<et;Mt++){let Te=X.getViewport(Mt);s.set(n.x*Te.x,n.y*Te.y,n.x*Te.z,n.y*Te.w),z.viewport(s),X.updateMatrices(pe,Mt),i=X.getFrustum(),S(b,P,X.camera,pe,this.type)}X.isPointLightShadow!==!0&&this.type===qi&&w(X,P),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(M,x,U)};function w(E,b){let P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ji(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(b,null,P,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(b,null,P,f,v,null)}function _(E,b,P,M){let x=null,U=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)x=U;else if(x=P.isPointLight===!0?l:o,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let z=x.uuid,V=b.uuid,B=h[z];B===void 0&&(B={},h[z]=B);let q=B[V];q===void 0&&(q=x.clone(),B[V]=q,b.addEventListener("dispose",T)),x=q}if(x.visible=b.visible,x.wireframe=b.wireframe,M===qi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:u[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=e.properties.get(x);z.light=P}return x}function S(E,b,P,M,x){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===qi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=t.update(E),V=E.material;if(Array.isArray(V)){let B=z.groups;for(let q=0,W=B.length;q<W;q++){let pe=B[q],X=V[pe.materialIndex];if(X&&X.visible){let Ne=_(E,X,M,x);E.onBeforeShadow(e,E,b,P,z,Ne,pe),e.renderBufferDirect(P,null,z,Ne,E,pe),E.onAfterShadow(e,E,b,P,z,Ne,pe)}}}else if(V.visible){let B=_(E,V,M,x);E.onBeforeShadow(e,E,b,P,z,B,null),e.renderBufferDirect(P,null,z,B,E,null),E.onAfterShadow(e,E,b,P,z,B,null)}}let U=E.children;for(let z=0,V=U.length;z<V;z++)S(U[z],b,P,M,x)}function T(E){E.target.removeEventListener("dispose",T);for(let b in h){let P=h[b],M=E.target.uuid;M in P&&(P[M].dispose(),delete P[M])}}}var xv={[yc]:Mc,[bc]:Tc,[Sc]:Ec,[Dr]:wc,[Mc]:yc,[Tc]:bc,[Ec]:Sc,[wc]:Dr};function _v(e,t){function r(){let Y=!1,pt=new qe,je=null,nt=new qe(0,0,0,0);return{setMask:function(xt){je!==xt&&!Y&&(e.colorMask(xt,xt,xt,xt),je=xt)},setLocked:function(xt){Y=xt},setClear:function(xt,ft,Ut,kt,Nt){Nt===!0&&(xt*=kt,ft*=kt,Ut*=kt),pt.set(xt,ft,Ut,kt),nt.equals(pt)===!1&&(e.clearColor(xt,ft,Ut,kt),nt.copy(pt))},reset:function(){Y=!1,je=null,nt.set(-1,0,0,0)}}}function i(){let Y=!1,pt=!1,je=null,nt=null,xt=null;return{setReversed:function(ft){if(pt!==ft){let Ut=t.get("EXT_clip_control");pt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let kt=xt;xt=null,this.setClear(kt)}pt=ft},getReversed:function(){return pt},setTest:function(ft){ft?ye(e.DEPTH_TEST):it(e.DEPTH_TEST)},setMask:function(ft){je!==ft&&!Y&&(e.depthMask(ft),je=ft)},setFunc:function(ft){if(pt&&(ft=xv[ft]),nt!==ft){switch(ft){case yc:e.depthFunc(e.NEVER);break;case Mc:e.depthFunc(e.ALWAYS);break;case bc:e.depthFunc(e.LESS);break;case Dr:e.depthFunc(e.LEQUAL);break;case Sc:e.depthFunc(e.EQUAL);break;case wc:e.depthFunc(e.GEQUAL);break;case Tc:e.depthFunc(e.GREATER);break;case Ec:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}nt=ft}},setLocked:function(ft){Y=ft},setClear:function(ft){xt!==ft&&(pt&&(ft=1-ft),e.clearDepth(ft),xt=ft)},reset:function(){Y=!1,je=null,nt=null,xt=null,pt=!1}}}function a(){let Y=!1,pt=null,je=null,nt=null,xt=null,ft=null,Ut=null,kt=null,Nt=null;return{setTest:function(Vt){Y||(Vt?ye(e.STENCIL_TEST):it(e.STENCIL_TEST))},setMask:function(Vt){pt!==Vt&&!Y&&(e.stencilMask(Vt),pt=Vt)},setFunc:function(Vt,Zt,oi){(je!==Vt||nt!==Zt||xt!==oi)&&(e.stencilFunc(Vt,Zt,oi),je=Vt,nt=Zt,xt=oi)},setOp:function(Vt,Zt,oi){(ft!==Vt||Ut!==Zt||kt!==oi)&&(e.stencilOp(Vt,Zt,oi),ft=Vt,Ut=Zt,kt=oi)},setLocked:function(Vt){Y=Vt},setClear:function(Vt){Nt!==Vt&&(e.clearStencil(Vt),Nt=Vt)},reset:function(){Y=!1,pt=null,je=null,nt=null,xt=null,ft=null,Ut=null,kt=null,Nt=null}}}let n=new r,s=new i,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,_=null,S=null,T=null,E=null,b=new ie(0,0,0),P=0,M=!1,x=null,U=null,z=null,V=null,B=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,pe=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=pe>=1):X.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=pe>=2);let Ne=null,et={},Mt=e.getParameter(e.SCISSOR_BOX),Te=e.getParameter(e.VIEWPORT),G=new qe().fromArray(Mt),Me=new qe().fromArray(Te);function H(Y,pt,je,nt){let xt=new Uint8Array(4),ft=e.createTexture();e.bindTexture(Y,ft),e.texParameteri(Y,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(Y,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ut=0;Ut<je;Ut++)Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?e.texImage3D(pt,0,e.RGBA,1,1,nt,0,e.RGBA,e.UNSIGNED_BYTE,xt):e.texImage2D(pt+Ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xt);return ft}let fe={};fe[e.TEXTURE_2D]=H(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=H(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=H(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=H(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ye(e.DEPTH_TEST),s.setFunc(Dr),rt(!1),We(Cu),ye(e.CULL_FACE),k(ys);function ye(Y){c[Y]!==!0&&(e.enable(Y),c[Y]=!0)}function it(Y){c[Y]!==!1&&(e.disable(Y),c[Y]=!1)}function J(Y,pt){return u[Y]!==pt?(e.bindFramebuffer(Y,pt),u[Y]=pt,Y===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=pt),Y===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=pt),!0):!1}function de(Y,pt){let je=f,nt=!1;if(Y){je=d.get(pt),je===void 0&&(je=[],d.set(pt,je));let xt=Y.textures;if(je.length!==xt.length||je[0]!==e.COLOR_ATTACHMENT0){for(let ft=0,Ut=xt.length;ft<Ut;ft++)je[ft]=e.COLOR_ATTACHMENT0+ft;je.length=xt.length,nt=!0}}else je[0]!==e.BACK&&(je[0]=e.BACK,nt=!0);nt&&e.drawBuffers(je)}function Q(Y){return g!==Y?(e.useProgram(Y),g=Y,!0):!1}let Ge={[Vs]:e.FUNC_ADD,[Lp]:e.FUNC_SUBTRACT,[Dp]:e.FUNC_REVERSE_SUBTRACT};Ge[Up]=e.MIN,Ge[Np]=e.MAX;let D={[hl]:e.ZERO,[ul]:e.ONE,[Fp]:e.SRC_COLOR,[_c]:e.SRC_ALPHA,[Hp]:e.SRC_ALPHA_SATURATE,[kp]:e.DST_COLOR,[zp]:e.DST_ALPHA,[Op]:e.ONE_MINUS_SRC_COLOR,[vc]:e.ONE_MINUS_SRC_ALPHA,[Vp]:e.ONE_MINUS_DST_COLOR,[Bp]:e.ONE_MINUS_DST_ALPHA,[Gp]:e.CONSTANT_COLOR,[Wp]:e.ONE_MINUS_CONSTANT_COLOR,[Xp]:e.CONSTANT_ALPHA,[qp]:e.ONE_MINUS_CONSTANT_ALPHA};function k(Y,pt,je,nt,xt,ft,Ut,kt,Nt,Vt){if(Y===ys){v===!0&&(it(e.BLEND),v=!1);return}if(v===!1&&(ye(e.BLEND),v=!0),Y!==kh){if(Y!==m||Vt!==M){if((p!==Vs||S!==Vs)&&(e.blendEquation(e.FUNC_ADD),p=Vs,S=Vs),Vt)switch(Y){case Cr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lr:e.blendFunc(e.ONE,e.ONE);break;case Ru:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pu:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lr:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Ru:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pu:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,_=null,T=null,E=null,b.set(0,0,0),P=0,m=Y,M=Vt}return}xt=xt||pt,ft=ft||je,Ut=Ut||nt,(pt!==p||xt!==S)&&(e.blendEquationSeparate(Ge[pt],Ge[xt]),p=pt,S=xt),(je!==w||nt!==_||ft!==T||Ut!==E)&&(e.blendFuncSeparate(D[je],D[nt],D[ft],D[Ut]),w=je,_=nt,T=ft,E=Ut),(kt.equals(b)===!1||Nt!==P)&&(e.blendColor(kt.r,kt.g,kt.b,Nt),b.copy(kt),P=Nt),m=Y,M=!1}function Ee(Y,pt){Y.side===Xe?it(e.CULL_FACE):ye(e.CULL_FACE);let je=Y.side===kn;pt&&(je=!je),rt(je),Y.blending===Cr&&Y.transparent===!1?k(ys):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),n.setMask(Y.colorWrite);let nt=Y.stencilWrite;o.setTest(nt),nt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),dt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ye(e.SAMPLE_ALPHA_TO_COVERAGE):it(e.SAMPLE_ALPHA_TO_COVERAGE)}function rt(Y){x!==Y&&(Y?e.frontFace(e.CW):e.frontFace(e.CCW),x=Y)}function We(Y){Y!==Pp?(ye(e.CULL_FACE),Y!==U&&(Y===Cu?e.cullFace(e.BACK):Y===Ip?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):it(e.CULL_FACE),U=Y}function yt(Y){Y!==z&&(W&&e.lineWidth(Y),z=Y)}function dt(Y,pt,je){Y?(ye(e.POLYGON_OFFSET_FILL),(V!==pt||B!==je)&&(e.polygonOffset(pt,je),V=pt,B=je)):it(e.POLYGON_OFFSET_FILL)}function se(Y){Y?ye(e.SCISSOR_TEST):it(e.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=e.TEXTURE0+q-1),Ne!==Y&&(e.activeTexture(Y),Ne=Y)}function y(Y,pt,je){je===void 0&&(Ne===null?je=e.TEXTURE0+q-1:je=Ne);let nt=et[je];nt===void 0&&(nt={type:void 0,texture:void 0},et[je]=nt),(nt.type!==Y||nt.texture!==pt)&&(Ne!==je&&(e.activeTexture(je),Ne=je),e.bindTexture(Y,pt||fe[Y]),nt.type=Y,nt.texture=pt)}function I(){let Y=et[Ne];Y!==void 0&&Y.type!==void 0&&(e.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ce(){try{e.compressedTexImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{e.compressedTexImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{e.texSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Se(){try{e.texSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{e.texStorage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{e.texStorage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{e.texImage2D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{e.texImage3D.apply(e,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function St(Y){G.equals(Y)===!1&&(e.scissor(Y.x,Y.y,Y.z,Y.w),G.copy(Y))}function _t(Y){Me.equals(Y)===!1&&(e.viewport(Y.x,Y.y,Y.z,Y.w),Me.copy(Y))}function At(Y,pt){let je=h.get(pt);je===void 0&&(je=new WeakMap,h.set(pt,je));let nt=je.get(Y);nt===void 0&&(nt=e.getUniformBlockIndex(pt,Y.name),je.set(Y,nt))}function Ct(Y,pt){let je=h.get(pt).get(Y);l.get(pt)!==je&&(e.uniformBlockBinding(pt,je,Y.__bindingPointIndex),l.set(pt,je))}function qt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},Ne=null,et={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,_=null,S=null,T=null,E=null,b=new ie(0,0,0),P=0,M=!1,x=null,U=null,z=null,V=null,B=null,G.set(0,0,e.canvas.width,e.canvas.height),Me.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ye,disable:it,bindFramebuffer:J,drawBuffers:de,useProgram:Q,setBlending:k,setMaterial:Ee,setFlipSided:rt,setCullFace:We,setLineWidth:yt,setPolygonOffset:dt,setScissorTest:se,activeTexture:L,bindTexture:y,unbindTexture:I,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:mt,texImage3D:ot,updateUBOMapping:At,uniformBlockBinding:Ct,texStorage2D:gt,texStorage3D:tt,texSubImage2D:$,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:at,scissor:St,viewport:_t,reset:qt}}function Ad(e,t,r,i){let a=vv(i);switch(r){case Jd:return e*t;case Qd:return e*t;case tf:return e*t*2;case qh:return e*t/a.components*a.byteLength;case Yh:return e*t/a.components*a.byteLength;case ef:return e*t*2/a.components*a.byteLength;case Zh:return e*t*2/a.components*a.byteLength;case jd:return e*t*3/a.components*a.byteLength;case Bn:return e*t*4/a.components*a.byteLength;case $h:return e*t*4/a.components*a.byteLength;case Ca:case Ra:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pa:case Ia:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(e,16)*Math.max(t,8)/4;case Rc:case Ic:return Math.max(e,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case La:case Kc:case Jc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nf:case jc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Qc:case th:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function vv(e){switch(e){case Ki:case Zd:return{byteLength:1,components:1};case Eo:case $d:case tr:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case Xs:case Gh:case _i:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function yv(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new bt,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,y){return f?new OffscreenCanvas(L,y):Na("canvas")}function v(L,y,I){let ce=1,ue=se(L);if((ue.width>I||ue.height>I)&&(ce=I/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(ce*ue.width),Se=Math.floor(ce*ue.height);u===void 0&&(u=g($,Se));let Ce=y?g($,Se):u;return Ce.width=$,Ce.height=Se,Ce.getContext("2d").drawImage(L,0,0,$,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+$+"x"+Se+")."),Ce}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){e.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(L,y,I,ce,ue=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=y;if(y===e.RED&&(I===e.FLOAT&&($=e.R32F),I===e.HALF_FLOAT&&($=e.R16F),I===e.UNSIGNED_BYTE&&($=e.R8)),y===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.R8UI),I===e.UNSIGNED_SHORT&&($=e.R16UI),I===e.UNSIGNED_INT&&($=e.R32UI),I===e.BYTE&&($=e.R8I),I===e.SHORT&&($=e.R16I),I===e.INT&&($=e.R32I)),y===e.RG&&(I===e.FLOAT&&($=e.RG32F),I===e.HALF_FLOAT&&($=e.RG16F),I===e.UNSIGNED_BYTE&&($=e.RG8)),y===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RG8UI),I===e.UNSIGNED_SHORT&&($=e.RG16UI),I===e.UNSIGNED_INT&&($=e.RG32UI),I===e.BYTE&&($=e.RG8I),I===e.SHORT&&($=e.RG16I),I===e.INT&&($=e.RG32I)),y===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RGB8UI),I===e.UNSIGNED_SHORT&&($=e.RGB16UI),I===e.UNSIGNED_INT&&($=e.RGB32UI),I===e.BYTE&&($=e.RGB8I),I===e.SHORT&&($=e.RGB16I),I===e.INT&&($=e.RGB32I)),y===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&($=e.RGBA8UI),I===e.UNSIGNED_SHORT&&($=e.RGBA16UI),I===e.UNSIGNED_INT&&($=e.RGBA32UI),I===e.BYTE&&($=e.RGBA8I),I===e.SHORT&&($=e.RGBA16I),I===e.INT&&($=e.RGBA32I)),y===e.RGB&&I===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),y===e.RGBA){let Se=ue?fl:we.getTransfer(ce);I===e.FLOAT&&($=e.RGBA32F),I===e.HALF_FLOAT&&($=e.RGBA16F),I===e.UNSIGNED_BYTE&&($=Se===Fe?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function S(L,y){let I;return L?y===null||y===Xs||y===Fr?I=e.DEPTH24_STENCIL8:y===_i?I=e.DEPTH32F_STENCIL8:y===Eo&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Xs||y===Fr?I=e.DEPTH_COMPONENT24:y===_i?I=e.DEPTH_COMPONENT32F:y===Eo&&(I=e.DEPTH_COMPONENT16),I}function T(L,y){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==$n&&L.minFilter!==Zn?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function E(L){let y=L.target;y.removeEventListener("dispose",E),P(y),y.isVideoTexture&&c.delete(y)}function b(L){let y=L.target;y.removeEventListener("dispose",b),x(y)}function P(L){let y=i.get(L);if(y.__webglInit===void 0)return;let I=L.source,ce=d.get(I);if(ce){let ue=ce[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(L),Object.keys(ce).length===0&&d.delete(I)}i.remove(L)}function M(L){let y=i.get(L);e.deleteTexture(y.__webglTexture);let I=L.source,ce=d.get(I);delete ce[y.__cacheKey],s.memory.textures--}function x(L){let y=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(y.__webglFramebuffer[ce]))for(let ue=0;ue<y.__webglFramebuffer[ce].length;ue++)e.deleteFramebuffer(y.__webglFramebuffer[ce][ue]);else e.deleteFramebuffer(y.__webglFramebuffer[ce]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[ce])}else{if(Array.isArray(y.__webglFramebuffer))for(let ce=0;ce<y.__webglFramebuffer.length;ce++)e.deleteFramebuffer(y.__webglFramebuffer[ce]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ce=0;ce<y.__webglColorRenderbuffer.length;ce++)y.__webglColorRenderbuffer[ce]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[ce]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let I=L.textures;for(let ce=0,ue=I.length;ce<ue;ce++){let $=i.get(I[ce]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(I[ce])}i.remove(L)}let U=0;function z(){U=0}function V(){let L=U;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),U+=1,L}function B(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function q(L,y){let I=i.get(L);if(L.isVideoTexture&&yt(L),L.isRenderTargetTexture===!1&&L.version>0&&I.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(I,L,y);return}}r.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+y)}function W(L,y){let I=i.get(L);if(L.version>0&&I.__version!==L.version){Me(I,L,y);return}r.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+y)}function pe(L,y){let I=i.get(L);if(L.version>0&&I.__version!==L.version){Me(I,L,y);return}r.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+y)}function X(L,y){let I=i.get(L);if(L.version>0&&I.__version!==L.version){H(I,L,y);return}r.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+y)}let Ne={[yi]:e.REPEAT,[Gs]:e.CLAMP_TO_EDGE,[Cc]:e.MIRRORED_REPEAT},et={[$n]:e.NEAREST,[nm]:e.NEAREST_MIPMAP_NEAREST,[jo]:e.NEAREST_MIPMAP_LINEAR,[Zn]:e.LINEAR,[Ol]:e.LINEAR_MIPMAP_NEAREST,[Ws]:e.LINEAR_MIPMAP_LINEAR},Mt={[rm]:e.NEVER,[um]:e.ALWAYS,[om]:e.LESS,[sf]:e.LEQUAL,[am]:e.EQUAL,[hm]:e.GEQUAL,[lm]:e.GREATER,[cm]:e.NOTEQUAL};function Te(L,y){if(y.type===_i&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Zn||y.magFilter===Ol||y.magFilter===jo||y.magFilter===Ws||y.minFilter===Zn||y.minFilter===Ol||y.minFilter===jo||y.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,Ne[y.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,Ne[y.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,Ne[y.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,et[y.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,et[y.minFilter]),y.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$n||y.minFilter!==jo&&y.minFilter!==Ws||y.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function G(L,y){let I=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",E));let ce=y.source,ue=d.get(ce);ue===void 0&&(ue={},d.set(ce,ue));let $=B(y);if($!==L.__cacheKey){ue[$]===void 0&&(ue[$]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),ue[$].usedTimes++;let Se=ue[L.__cacheKey];Se!==void 0&&(ue[L.__cacheKey].usedTimes--,Se.usedTimes===0&&M(y)),L.__cacheKey=$,L.__webglTexture=ue[$].texture}return I}function Me(L,y,I){let ce=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=e.TEXTURE_3D);let ue=G(L,y),$=y.source;r.bindTexture(ce,L.__webglTexture,e.TEXTURE0+I);let Se=i.get($);if($.version!==Se.__version||ue===!0){r.activeTexture(e.TEXTURE0+I);let Ce=we.getPrimaries(we.workingColorSpace),at=y.colorSpace===_s?null:we.getPrimaries(y.colorSpace),gt=y.colorSpace===_s||Ce===at?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let tt=v(y.image,!1,a.maxTextureSize);tt=dt(y,tt);let mt=n.convert(y.format,y.colorSpace),ot=n.convert(y.type),St=_(y.internalFormat,mt,ot,y.colorSpace,y.isVideoTexture);Te(ce,y);let _t,At=y.mipmaps,Ct=y.isVideoTexture!==!0,qt=Se.__version===void 0||ue===!0,Y=$.dataReady,pt=T(y,tt);if(y.isDepthTexture)St=S(y.format===Or,y.type),qt&&(Ct?r.texStorage2D(e.TEXTURE_2D,1,St,tt.width,tt.height):r.texImage2D(e.TEXTURE_2D,0,St,tt.width,tt.height,0,mt,ot,null));else if(y.isDataTexture)if(At.length>0){Ct&&qt&&r.texStorage2D(e.TEXTURE_2D,pt,St,At[0].width,At[0].height);for(let je=0,nt=At.length;je<nt;je++)_t=At[je],Ct?Y&&r.texSubImage2D(e.TEXTURE_2D,je,0,0,_t.width,_t.height,mt,ot,_t.data):r.texImage2D(e.TEXTURE_2D,je,St,_t.width,_t.height,0,mt,ot,_t.data);y.generateMipmaps=!1}else Ct?(qt&&r.texStorage2D(e.TEXTURE_2D,pt,St,tt.width,tt.height),Y&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,ot,tt.data)):r.texImage2D(e.TEXTURE_2D,0,St,tt.width,tt.height,0,mt,ot,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ct&&qt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,pt,St,At[0].width,At[0].height,tt.depth);for(let je=0,nt=At.length;je<nt;je++)if(_t=At[je],y.format!==Bn)if(mt!==null)if(Ct){if(Y)if(y.layerUpdates.size>0){let xt=Ad(_t.width,_t.height,y.format,y.type);for(let ft of y.layerUpdates){let Ut=_t.data.subarray(ft*xt/_t.data.BYTES_PER_ELEMENT,(ft+1)*xt/_t.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,je,0,0,ft,_t.width,_t.height,1,mt,Ut)}y.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,je,0,0,0,_t.width,_t.height,tt.depth,mt,_t.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,je,St,_t.width,_t.height,tt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Y&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,je,0,0,0,_t.width,_t.height,tt.depth,mt,ot,_t.data):r.texImage3D(e.TEXTURE_2D_ARRAY,je,St,_t.width,_t.height,tt.depth,0,mt,ot,_t.data)}else{Ct&&qt&&r.texStorage2D(e.TEXTURE_2D,pt,St,At[0].width,At[0].height);for(let je=0,nt=At.length;je<nt;je++)_t=At[je],y.format!==Bn?mt!==null?Ct?Y&&r.compressedTexSubImage2D(e.TEXTURE_2D,je,0,0,_t.width,_t.height,mt,_t.data):r.compressedTexImage2D(e.TEXTURE_2D,je,St,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Y&&r.texSubImage2D(e.TEXTURE_2D,je,0,0,_t.width,_t.height,mt,ot,_t.data):r.texImage2D(e.TEXTURE_2D,je,St,_t.width,_t.height,0,mt,ot,_t.data)}else if(y.isDataArrayTexture)if(Ct){if(qt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,pt,St,tt.width,tt.height,tt.depth),Y)if(y.layerUpdates.size>0){let je=Ad(tt.width,tt.height,y.format,y.type);for(let nt of y.layerUpdates){let xt=tt.data.subarray(nt*je/tt.data.BYTES_PER_ELEMENT,(nt+1)*je/tt.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,tt.width,tt.height,1,mt,ot,xt)}y.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,ot,tt.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,St,tt.width,tt.height,tt.depth,0,mt,ot,tt.data);else if(y.isData3DTexture)Ct?(qt&&r.texStorage3D(e.TEXTURE_3D,pt,St,tt.width,tt.height,tt.depth),Y&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,ot,tt.data)):r.texImage3D(e.TEXTURE_3D,0,St,tt.width,tt.height,tt.depth,0,mt,ot,tt.data);else if(y.isFramebufferTexture){if(qt)if(Ct)r.texStorage2D(e.TEXTURE_2D,pt,St,tt.width,tt.height);else{let je=tt.width,nt=tt.height;for(let xt=0;xt<pt;xt++)r.texImage2D(e.TEXTURE_2D,xt,St,je,nt,0,mt,ot,null),je>>=1,nt>>=1}}else if(At.length>0){if(Ct&&qt){let je=se(At[0]);r.texStorage2D(e.TEXTURE_2D,pt,St,je.width,je.height)}for(let je=0,nt=At.length;je<nt;je++)_t=At[je],Ct?Y&&r.texSubImage2D(e.TEXTURE_2D,je,0,0,mt,ot,_t):r.texImage2D(e.TEXTURE_2D,je,St,mt,ot,_t);y.generateMipmaps=!1}else if(Ct){if(qt){let je=se(tt);r.texStorage2D(e.TEXTURE_2D,pt,St,je.width,je.height)}Y&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,ot,tt)}else r.texImage2D(e.TEXTURE_2D,0,St,mt,ot,tt);m(y)&&p(ce),Se.__version=$.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function H(L,y,I){if(y.image.length!==6)return;let ce=G(L,y),ue=y.source;r.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+I);let $=i.get(ue);if(ue.version!==$.__version||ce===!0){r.activeTexture(e.TEXTURE0+I);let Se=we.getPrimaries(we.workingColorSpace),Ce=y.colorSpace===_s?null:we.getPrimaries(y.colorSpace),at=y.colorSpace===_s||Se===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let gt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,mt=[];for(let nt=0;nt<6;nt++)!gt&&!tt?mt[nt]=v(y.image[nt],!0,a.maxCubemapSize):mt[nt]=tt?y.image[nt].image:y.image[nt],mt[nt]=dt(y,mt[nt]);let ot=mt[0],St=n.convert(y.format,y.colorSpace),_t=n.convert(y.type),At=_(y.internalFormat,St,_t,y.colorSpace),Ct=y.isVideoTexture!==!0,qt=$.__version===void 0||ce===!0,Y=ue.dataReady,pt=T(y,ot);Te(e.TEXTURE_CUBE_MAP,y);let je;if(gt){Ct&&qt&&r.texStorage2D(e.TEXTURE_CUBE_MAP,pt,At,ot.width,ot.height);for(let nt=0;nt<6;nt++){je=mt[nt].mipmaps;for(let xt=0;xt<je.length;xt++){let ft=je[xt];y.format!==Bn?St!==null?Ct?Y&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,ft.width,ft.height,St,ft.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,At,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?Y&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,ft.width,ft.height,St,_t,ft.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,At,ft.width,ft.height,0,St,_t,ft.data)}}}else{if(je=y.mipmaps,Ct&&qt){je.length>0&&pt++;let nt=se(mt[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,pt,At,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(tt){Ct?Y&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,mt[nt].width,mt[nt].height,St,_t,mt[nt].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,At,mt[nt].width,mt[nt].height,0,St,_t,mt[nt].data);for(let xt=0;xt<je.length;xt++){let ft=je[xt].image[nt].image;Ct?Y&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,ft.width,ft.height,St,_t,ft.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,At,ft.width,ft.height,0,St,_t,ft.data)}}else{Ct?Y&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St,_t,mt[nt]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,At,St,_t,mt[nt]);for(let xt=0;xt<je.length;xt++){let ft=je[xt];Ct?Y&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,St,_t,ft.image[nt]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,At,St,_t,ft.image[nt])}}}m(y)&&p(e.TEXTURE_CUBE_MAP),$.__version=ue.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function fe(L,y,I,ce,ue,$){let Se=n.convert(I.format,I.colorSpace),Ce=n.convert(I.type),at=_(I.internalFormat,Se,Ce,I.colorSpace),gt=i.get(y),tt=i.get(I);if(tt.__renderTarget=y,!gt.__hasExternalTextures){let mt=Math.max(1,y.width>>$),ot=Math.max(1,y.height>>$);ue===e.TEXTURE_3D||ue===e.TEXTURE_2D_ARRAY?r.texImage3D(ue,$,at,mt,ot,y.depth,0,Se,Ce,null):r.texImage2D(ue,$,at,mt,ot,0,Se,Ce,null)}r.bindFramebuffer(e.FRAMEBUFFER,L),We(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ue,tt.__webglTexture,0,rt(y)):(ue===e.TEXTURE_2D||ue>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,ue,tt.__webglTexture,$),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(L,y,I){if(e.bindRenderbuffer(e.RENDERBUFFER,L),y.depthBuffer){let ce=y.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,$=S(y.stencilBuffer,ue),Se=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=rt(y);We(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce,$,y.width,y.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,$,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,$,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,L)}else{let ce=y.textures;for(let ue=0;ue<ce.length;ue++){let $=ce[ue],Se=n.convert($.format,$.colorSpace),Ce=n.convert($.type),at=_($.internalFormat,Se,Ce,$.colorSpace),gt=rt(y);I&&We(y)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt,at,y.width,y.height):We(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt,at,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,at,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function it(L,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=i.get(y.depthTexture);I.__renderTarget=y,(!I.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let ce=I.__webglTexture,ue=rt(y);if(y.depthTexture.format===Rr)We(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0);else if(y.depthTexture.format===Or)We(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function J(L){let y=i.get(L),I=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=ce}if(L.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");it(y.__webglFramebuffer,L)}else if(I){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=e.createRenderbuffer(),ye(y.__webglDepthbuffer[ce],L,!1);else{let ue=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,$)}}else if(r.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),ye(y.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,ue)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function de(L,y,I){let ce=i.get(L);y!==void 0&&fe(ce.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&J(L)}function Q(L){let y=L.texture,I=i.get(L),ce=i.get(y);L.addEventListener("dispose",b);let ue=L.textures,$=L.isWebGLCubeRenderTarget===!0,Se=ue.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=y.version,s.memory.textures++),$){I.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[Ce]=[];for(let at=0;at<y.mipmaps.length;at++)I.__webglFramebuffer[Ce][at]=e.createFramebuffer()}else I.__webglFramebuffer[Ce]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)I.__webglFramebuffer[Ce]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(Se)for(let Ce=0,at=ue.length;Ce<at;Ce++){let gt=i.get(ue[Ce]);gt.__webglTexture===void 0&&(gt.__webglTexture=e.createTexture(),s.memory.textures++)}if(L.samples>0&&We(L)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ue.length;Ce++){let at=ue[Ce];I.__webglColorRenderbuffer[Ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[Ce]);let gt=n.convert(at.format,at.colorSpace),tt=n.convert(at.type),mt=_(at.internalFormat,gt,tt,at.colorSpace,L.isXRRenderTarget===!0),ot=rt(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,ot,mt,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,I.__webglColorRenderbuffer[Ce])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(I.__webglDepthRenderbuffer,L,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){r.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Te(e.TEXTURE_CUBE_MAP,y);for(let Ce=0;Ce<6;Ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)fe(I.__webglFramebuffer[Ce][at],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,at);else fe(I.__webglFramebuffer[Ce],L,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);m(y)&&p(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Se){for(let Ce=0,at=ue.length;Ce<at;Ce++){let gt=ue[Ce],tt=i.get(gt);r.bindTexture(e.TEXTURE_2D,tt.__webglTexture),Te(e.TEXTURE_2D,gt),fe(I.__webglFramebuffer,L,gt,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,0),m(gt)&&p(e.TEXTURE_2D)}r.unbindTexture()}else{let Ce=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Ce,ce.__webglTexture),Te(Ce,y),y.mipmaps&&y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)fe(I.__webglFramebuffer[at],L,y,e.COLOR_ATTACHMENT0,Ce,at);else fe(I.__webglFramebuffer,L,y,e.COLOR_ATTACHMENT0,Ce,0);m(y)&&p(Ce),r.unbindTexture()}L.depthBuffer&&J(L)}function Ge(L){let y=L.textures;for(let I=0,ce=y.length;I<ce;I++){let ue=y[I];if(m(ue)){let $=w(L),Se=i.get(ue).__webglTexture;r.bindTexture($,Se),p($),r.unbindTexture()}}}let D=[],k=[];function Ee(L){if(L.samples>0){if(We(L)===!1){let y=L.textures,I=L.width,ce=L.height,ue=e.COLOR_BUFFER_BIT,$=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(L),Ce=y.length>1;if(Ce)for(let at=0;at<y.length;at++)r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let at=0;at<y.length;at++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=e.STENCIL_BUFFER_BIT)),Ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[at]);let gt=i.get(y[at]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,gt,0)}e.blitFramebuffer(0,0,I,ce,0,0,I,ce,ue,e.NEAREST),l===!0&&(D.length=0,k.length=0,D.push(e.COLOR_ATTACHMENT0+at),L.depthBuffer&&L.resolveDepthBuffer===!1&&(D.push($),k.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,k)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,D))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Ce)for(let at=0;at<y.length;at++){r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,Se.__webglColorRenderbuffer[at]);let gt=i.get(y[at]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,gt,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let y=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function rt(L){return Math.min(a.maxSamples,L.samples)}function We(L){let y=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function yt(L){let y=s.render.frame;c.get(L)!==y&&(c.set(L,y),L.update())}function dt(L,y){let I=L.colorSpace,ce=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||I!==Yr&&I!==_s&&(we.getTransfer(I)===Fe?(ce!==Bn||ue!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=pe,this.setTextureCube=X,this.rebindTextures=de,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=We}function Mv(e,t){function r(i,a=_s){let n,s=we.getTransfer(a);if(i===Ki)return e.UNSIGNED_BYTE;if(i===Wh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Kd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Zd)return e.BYTE;if(i===$d)return e.SHORT;if(i===Eo)return e.UNSIGNED_SHORT;if(i===Gh)return e.INT;if(i===Xs)return e.UNSIGNED_INT;if(i===_i)return e.FLOAT;if(i===tr)return e.HALF_FLOAT;if(i===Jd)return e.ALPHA;if(i===jd)return e.RGB;if(i===Bn)return e.RGBA;if(i===Qd)return e.LUMINANCE;if(i===tf)return e.LUMINANCE_ALPHA;if(i===Rr)return e.DEPTH_COMPONENT;if(i===Or)return e.DEPTH_STENCIL;if(i===qh)return e.RED;if(i===Yh)return e.RED_INTEGER;if(i===ef)return e.RG;if(i===Zh)return e.RG_INTEGER;if(i===$h)return e.RGBA_INTEGER;if(i===Ca||i===Ra||i===Pa||i===Ia)if(s===Fe)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Ca)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ia)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Ca)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ia)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Rc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dc||i===Uc||i===Nc)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Dc||i===Uc)return s===Fe?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Nc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fc||i===Oc||i===zc||i===Bc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Fc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return s===Fe?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Kc||i===Jc)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===La)return s===Fe?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nf||i===jc||i===Qc||i===th)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===La)return n.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var mh=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ze=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,r),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Ze;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){let i=new xn,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Dn({vertexShader:Sv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new ii(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Ji{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,f=null,g=new gh,v=t.getContextAttributes(),m=null,p=null,w=[],_=[],S=new bt,T=null,E=new Ln;E.viewport=new qe;let b=new Ln;b.viewport=new qe;let P=[E,b],M=new mh,x=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Me=w[G];return Me===void 0&&(Me=new Mo,w[G]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(G){let Me=w[G];return Me===void 0&&(Me=new Mo,w[G]=Me),Me.getGripSpace()},this.getHand=function(G){let Me=w[G];return Me===void 0&&(Me=new Mo,w[G]=Me),Me.getHandSpace()};function z(G){let Me=_.indexOf(G.inputSource);if(Me===-1)return;let H=w[Me];H!==void 0&&(H.update(G.inputSource,G.frame,l||n),H.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",B);for(let G=0;G<w.length;G++){let Me=_[G];Me!==null&&(_[G]=null,w[G].disconnect(Me))}x=null,U=null,g.reset(),e.setRenderTarget(m),d=null,u=null,c=null,i=null,p=null,Te.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),i.renderState.layers===void 0){let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ji(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Me=null,H=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Or:Rr,H=v.stencil?Fr:Xs);let ye={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};c=new XRWebGLBinding(i,t),u=c.createProjectionLayer(ye),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new ji(u.textureWidth,u.textureHeight,{format:Bn,type:Ki,depthTexture:new Ga(u.textureWidth,u.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Te.setContext(i),Te.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(G){for(let Me=0;Me<G.removed.length;Me++){let H=G.removed[Me],fe=_.indexOf(H);fe>=0&&(_[fe]=null,w[fe].disconnect(H))}for(let Me=0;Me<G.added.length;Me++){let H=G.added[Me],fe=_.indexOf(H);if(fe===-1){for(let it=0;it<w.length;it++)if(it>=_.length){_.push(H),fe=it;break}else if(_[it]===null){_[it]=H,fe=it;break}if(fe===-1)break}let ye=w[fe];ye&&ye.connect(H)}}let q=new O,W=new O;function pe(G,Me,H){q.setFromMatrixPosition(Me.matrixWorld),W.setFromMatrixPosition(H.matrixWorld);let fe=q.distanceTo(W),ye=Me.projectionMatrix.elements,it=H.projectionMatrix.elements,J=ye[14]/(ye[10]-1),de=ye[14]/(ye[10]+1),Q=(ye[9]+1)/ye[5],Ge=(ye[9]-1)/ye[5],D=(ye[8]-1)/ye[0],k=(it[8]+1)/it[0],Ee=J*D,rt=J*k,We=fe/(-D+k),yt=We*-D;if(Me.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(yt),G.translateZ(We),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ye[10]===-1)G.projectionMatrix.copy(Me.projectionMatrix),G.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{let dt=J+We,se=de+We,L=Ee-yt,y=rt+(fe-yt),I=Q*de/se*dt,ce=Ge*de/se*dt;G.projectionMatrix.makePerspective(L,y,I,ce,dt,se),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function X(G,Me){Me===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Me.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let Me=G.near,H=G.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(H=g.depthFar)),M.near=b.near=E.near=Me,M.far=b.far=E.far=H,(x!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),x=M.near,U=M.far),E.layers.mask=G.layers.mask|2,b.layers.mask=G.layers.mask|4,M.layers.mask=E.layers.mask|b.layers.mask;let fe=G.parent,ye=M.cameras;X(M,fe);for(let it=0;it<ye.length;it++)X(ye[it],fe);ye.length===2?pe(M,E,b):M.projectionMatrix.copy(E.projectionMatrix),Ne(G,M,fe)};function Ne(G,Me,H){H===null?G.matrix.copy(Me.matrixWorld):(G.matrix.copy(H.matrixWorld),G.matrix.invert(),G.matrix.multiply(Me.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Me.projectionMatrix),G.projectionMatrixInverse.copy(Me.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ao*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(G){o=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let et=null;function Mt(G,Me){if(h=Me.getViewerPose(l||n),f=Me,h!==null){let H=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let fe=!1;H.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let it=0;it<H.length;it++){let J=H[it],de=null;if(d!==null)de=d.getViewport(J);else{let Ge=c.getViewSubImage(u,J);de=Ge.viewport,it===0&&(e.setRenderTargetTextures(p,Ge.colorTexture,u.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(p))}let Q=P[it];Q===void 0&&(Q=new Ln,Q.layers.enable(it),Q.viewport=new qe,P[it]=Q),Q.matrix.fromArray(J.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(J.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(de.x,de.y,de.width,de.height),it===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(Q)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let it=c.getDepthInformation(H[0]);it&&it.isValid&&it.texture&&g.init(e,it,i.renderState)}}for(let H=0;H<w.length;H++){let fe=_[H],ye=w[H];fe!==null&&ye!==void 0&&ye.update(fe,Me,l||n)}et&&et(G,Me),Me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Me}),f=null}let Te=new cf;Te.setAnimationLoop(Mt),this.setAnimationLoop=function(G){et=G},this.dispose=function(){}}},Bs=new on,Tv=new ee;function Ev(e,t){function r(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lf(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,w,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),u(m,p)):p.isMeshPhongMaterial?(n(m,p),c(m,p)):p.isMeshStandardMaterial?(n(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(n(m,p),g(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),v(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,r(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,r(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,r(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,r(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,r(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,r(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),_=w.envMap,S=w.envMapRotation;_&&(m.envMap.value=_,Bs.copy(S),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),m.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(Bs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,r(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,r(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,r(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=_*.5,p.map&&(m.map.value=p.map,r(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,r(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,r(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,r(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,r(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,r(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,r(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,r(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,r(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,r(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,r(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,r(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,r(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,r(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,r(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,r(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,r(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Av(e,t,r,i){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let S=_.program;i.uniformBlockBinding(w,S)}function h(w,_){let S=a[w.id];S===void 0&&(g(w),S=c(w),a[w.id]=S,w.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(w,T);let E=t.render.frame;n[w.id]!==E&&(d(w),n[w.id]=E)}function c(w){let _=u();w.__bindingPointIndex=_;let S=e.createBuffer(),T=w.__size,E=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,T,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,S),S}function u(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let _=a[w.id],S=w.uniforms,T=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let E=0,b=S.length;E<b;E++){let P=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,x=P.length;M<x;M++){let U=P[M];if(f(U,E,M,T)===!0){let z=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],B=0;for(let q=0;q<V.length;q++){let W=V[q],pe=v(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,e.bufferSubData(e.UNIFORM_BUFFER,z+B,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,B),B+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,z,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(w,_,S,T){let E=w.value,b=_+"_"+S;if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:T[b]=E.clone(),!0;{let P=T[b];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[b]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(w){let _=w.uniforms,S=0,T=16;for(let b=0,P=_.length;b<P;b++){let M=Array.isArray(_[b])?_[b]:[_[b]];for(let x=0,U=M.length;x<U;x++){let z=M[x],V=Array.isArray(z.value)?z.value:[z.value];for(let B=0,q=V.length;B<q;B++){let W=V[B],pe=v(W),X=S%T,Ne=X%pe.boundary,et=X+Ne;S+=Ne,et!==0&&T-et<pe.storage&&(S+=T-et),z.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=pe.storage}}}let E=S%T;return E>0&&(S+=T-E),w.__size=S,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){let _=w.target;_.removeEventListener("dispose",m);let S=s.indexOf(_.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function p(){for(let w in a)e.deleteBuffer(a[w]);s=[],a={},n={}}return{bind:l,update:h,dispose:p}}var Wa=class{constructor(e={}){let{canvas:t=Cm(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=r.getContextAttributes().alpha}else d=n;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=Ms,this.toneMappingExposure=1;let _=this,S=!1,T=0,E=0,b=null,P=-1,M=null,x=new qe,U=new qe,z=null,V=new ie(0),B=0,q=t.width,W=t.height,pe=1,X=null,Ne=null,et=new qe(0,0,q,W),Mt=new qe(0,0,q,W),Te=!1,G=new Ro,Me=!1,H=!1,fe=new ee,ye=new ee,it=new O,J=new qe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function Ge(){return b===null?pe:1}let D=r;function k(R,K){return t.getContext(R,K)}try{let R={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",xt,!1),D===null){let K="webgl2";if(D=k(K,R),D===null)throw k(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,rt,We,yt,dt,se,L,y,I,ce,ue,$,Se,Ce,at,gt,tt,mt,ot,St,_t,At,Ct,qt;function Y(){Ee=new Gx(D),Ee.init(),At=new Mv(D,Ee),rt=new Ox(D,Ee,e,At),We=new _v(D,Ee),rt.reverseDepthBuffer&&u&&We.buffers.depth.setReversed(!0),yt=new qx(D),dt=new rv,se=new yv(D,Ee,We,dt,rt,At,yt),L=new Bx(_),y=new Hx(_),I=new Qm(D),Ct=new Nx(D,I),ce=new Wx(D,I,yt,Ct),ue=new Zx(D,ce,I,yt),ot=new Yx(D,rt,se),gt=new zx(dt),$=new sv(_,L,y,Ee,rt,Ct,gt),Se=new Ev(_,dt),Ce=new av,at=new fv(Ee),mt=new Ux(_,L,y,We,ue,d,o),tt=new gv(_,ue,rt),qt=new Av(D,yt,rt,We),St=new Fx(D,Ee,yt),_t=new Xx(D,Ee,yt),yt.programs=$.programs,_.capabilities=rt,_.extensions=Ee,_.properties=dt,_.renderLists=Ce,_.shadowMap=tt,_.state=We,_.info=yt}Y();let pt=new xh(_,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(q,W,!1))},this.getSize=function(R){return R.set(q,W)},this.setSize=function(R,K,xe=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,W=K,t.width=Math.floor(R*pe),t.height=Math.floor(K*pe),xe===!0&&(t.style.width=R+"px",t.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(q*pe,W*pe).floor()},this.setDrawingBufferSize=function(R,K,xe){q=R,W=K,pe=xe,t.width=Math.floor(R*xe),t.height=Math.floor(K*xe),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(x)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,K,xe,C){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,K,xe,C),We.viewport(x.copy(et).multiplyScalar(pe).round())},this.getScissor=function(R){return R.copy(Mt)},this.setScissor=function(R,K,xe,C){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,K,xe,C),We.scissor(U.copy(Mt).multiplyScalar(pe).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(R){We.setScissorTest(Te=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){Ne=R},this.getClearColor=function(R){return R.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(R=!0,K=!0,xe=!0){let C=0;if(R){let A=!1;if(b!==null){let Z=b.texture.format;A=Z===$h||Z===Zh||Z===Yh}if(A){let Z=b.texture.type,F=Z===Ki||Z===Xs||Z===Eo||Z===Fr||Z===Wh||Z===Xh,te=mt.getClearColor(),N=mt.getClearAlpha(),ut=te.r,Ve=te.g,lt=te.b;F?(f[0]=ut,f[1]=Ve,f[2]=lt,f[3]=N,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=ut,g[1]=Ve,g[2]=lt,g[3]=N,D.clearBufferiv(D.COLOR,0,g))}else C|=D.COLOR_BUFFER_BIT}K&&(C|=D.DEPTH_BUFFER_BIT),xe&&(C|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",xt,!1),Ce.dispose(),at.dispose(),dt.dispose(),L.dispose(),y.dispose(),ue.dispose(),Ct.dispose(),qt.dispose(),$.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",oi),pt.removeEventListener("sessionend",Xn),zi.stop()};function je(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=yt.autoReset,K=tt.enabled,xe=tt.autoUpdate,C=tt.needsUpdate,A=tt.type;Y(),yt.autoReset=R,tt.enabled=K,tt.autoUpdate=xe,tt.needsUpdate=C,tt.type=A}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){let K=R.target;K.removeEventListener("dispose",ft),Ut(K)}function Ut(R){kt(R),dt.remove(R)}function kt(R){let K=dt.get(R).programs;K!==void 0&&(K.forEach(function(xe){$.releaseProgram(xe)}),R.isShaderMaterial&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,xe,C,A,Z){K===null&&(K=de);let F=A.isMesh&&A.matrixWorld.determinant()<0,te=vn(R,K,xe,C,A);We.setMaterial(C,F);let N=xe.index,ut=1;if(C.wireframe===!0){if(N=ce.getWireframeAttribute(xe),N===void 0)return;ut=2}let Ve=xe.drawRange,lt=xe.attributes.position,Et=Ve.start*ut,Rt=(Ve.start+Ve.count)*ut;Z!==null&&(Et=Math.max(Et,Z.start*ut),Rt=Math.min(Rt,(Z.start+Z.count)*ut)),N!==null?(Et=Math.max(Et,0),Rt=Math.min(Rt,N.count)):lt!=null&&(Et=Math.max(Et,0),Rt=Math.min(Rt,lt.count));let Lt=Rt-Et;if(Lt<0||Lt===1/0)return;Ct.setup(A,C,te,xe,N);let Bt,Ht=St;if(N!==null&&(Bt=I.get(N),Ht=_t,Ht.setIndex(Bt)),A.isMesh)C.wireframe===!0?(We.setLineWidth(C.wireframeLinewidth*Ge()),Ht.setMode(D.LINES)):Ht.setMode(D.TRIANGLES);else if(A.isLine){let wt=C.linewidth;wt===void 0&&(wt=1),We.setLineWidth(wt*Ge()),A.isLineSegments?Ht.setMode(D.LINES):A.isLineLoop?Ht.setMode(D.LINE_LOOP):Ht.setMode(D.LINE_STRIP)}else A.isPoints?Ht.setMode(D.POINTS):A.isSprite&&Ht.setMode(D.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)Ht.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Ht.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let wt=A._multiDrawStarts,ui=A._multiDrawCounts,Ti=A._multiDrawCount,or=N?I.get(N).bytesPerElement:1,nn=dt.get(C).currentProgram.getUniforms();for(let ti=0;ti<Ti;ti++)nn.setValue(D,"_gl_DrawID",ti),Ht.render(wt[ti]/or,ui[ti])}else if(A.isInstancedMesh)Ht.renderInstances(Et,Lt,A.count);else if(xe.isInstancedBufferGeometry){let wt=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,ui=Math.min(xe.instanceCount,wt);Ht.renderInstances(Et,Lt,ui)}else Ht.render(Et,Lt)};function Nt(R,K,xe){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,Ei(R,K,xe),R.side=bs,R.needsUpdate=!0,Ei(R,K,xe),R.side=Xe):Ei(R,K,xe)}this.compile=function(R,K,xe=null){xe===null&&(xe=R),m=at.get(xe),m.init(K),w.push(m),xe.traverseVisible(function(A){A.isLight&&A.layers.test(K.layers)&&(m.pushLight(A),A.castShadow&&m.pushShadow(A))}),R!==xe&&R.traverseVisible(function(A){A.isLight&&A.layers.test(K.layers)&&(m.pushLight(A),A.castShadow&&m.pushShadow(A))}),m.setupLights();let C=new Set;return R.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let Z=A.material;if(Z)if(Array.isArray(Z))for(let F=0;F<Z.length;F++){let te=Z[F];Nt(te,xe,A),C.add(te)}else Nt(Z,xe,A),C.add(Z)}),w.pop(),m=null,C},this.compileAsync=function(R,K,xe=null){let C=this.compile(R,K,xe);return new Promise(A=>{function Z(){if(C.forEach(function(F){dt.get(F).currentProgram.isReady()&&C.delete(F)}),C.size===0){A(R);return}setTimeout(Z,10)}Ee.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let Vt=null;function Zt(R){Vt&&Vt(R)}function oi(){zi.stop()}function Xn(){zi.start()}let zi=new cf;zi.setAnimationLoop(Zt),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(R){Vt=R,pt.setAnimationLoop(R),R===null?zi.stop():zi.start()},pt.addEventListener("sessionstart",oi),pt.addEventListener("sessionend",Xn),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(K),K=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,K,b),m=at.get(R,w.length),m.init(K),w.push(m),ye.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G.setFromProjectionMatrix(ye),H=this.localClippingEnabled,Me=gt.init(this.clippingPlanes,H),v=Ce.get(R,p.length),v.init(),p.push(v),pt.enabled===!0&&pt.isPresenting===!0){let Z=_.xr.getDepthSensingMesh();Z!==null&&sn(Z,K,-1/0,_.sortObjects)}sn(R,K,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(X,Ne),Q=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Q&&mt.addToRenderList(v,R),this.info.render.frame++,Me===!0&&gt.beginShadows();let xe=m.state.shadowsArray;tt.render(xe,R,K),Me===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=v.opaque,A=v.transmissive;if(m.setupLights(),K.isArrayCamera){let Z=K.cameras;if(A.length>0)for(let F=0,te=Z.length;F<te;F++){let N=Z[F];en(C,A,R,N)}Q&&mt.render(R);for(let F=0,te=Z.length;F<te;F++){let N=Z[F];ls(v,R,N,N.viewport)}}else A.length>0&&en(C,A,R,K),Q&&mt.render(R),ls(v,R,K);b!==null&&(se.updateMultisampleRenderTarget(b),se.updateRenderTargetMipmap(b)),R.isScene===!0&&R.onAfterRender(_,R,K),Ct.resetDefaultState(),P=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],Me===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function sn(R,K,xe,C){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)xe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){C&&J.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ye);let Z=ue.update(R),F=R.material;F.visible&&v.push(R,Z,F,xe,J.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){let Z=ue.update(R),F=R.material;if(C&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),J.copy(R.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),J.copy(Z.boundingSphere.center)),J.applyMatrix4(R.matrixWorld).applyMatrix4(ye)),Array.isArray(F)){let te=Z.groups;for(let N=0,ut=te.length;N<ut;N++){let Ve=te[N],lt=F[Ve.materialIndex];lt&&lt.visible&&v.push(R,Z,lt,xe,J.z,Ve)}}else F.visible&&v.push(R,Z,F,xe,J.z,null)}}let A=R.children;for(let Z=0,F=A.length;Z<F;Z++)sn(A[Z],K,xe,C)}function ls(R,K,xe,C){let A=R.opaque,Z=R.transmissive,F=R.transparent;m.setupLightsView(xe),Me===!0&&gt.setGlobalState(_.clippingPlanes,xe),C&&We.viewport(x.copy(C)),A.length>0&&Sn(A,K,xe),Z.length>0&&Sn(Z,K,xe),F.length>0&&Sn(F,K,xe),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function en(R,K,xe,C){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[C.id]===void 0&&(m.state.transmissionRenderTarget[C.id]=new ji(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?tr:Ki,minFilter:Ws,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let A=m.state.transmissionRenderTarget[C.id],Z=C.viewport||x;A.setSize(Z.z,Z.w);let F=_.getRenderTarget();_.setRenderTarget(A),_.getClearColor(V),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Q&&mt.render(xe);let te=_.toneMapping;_.toneMapping=Ms;let N=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),m.setupLightsView(C),Me===!0&&gt.setGlobalState(_.clippingPlanes,C),Sn(R,xe,C),se.updateMultisampleRenderTarget(A),se.updateRenderTargetMipmap(A),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ve=0,lt=K.length;Ve<lt;Ve++){let Et=K[Ve],Rt=Et.object,Lt=Et.geometry,Bt=Et.material,Ht=Et.group;if(Bt.side===Xe&&Rt.layers.test(C.layers)){let wt=Bt.side;Bt.side=kn,Bt.needsUpdate=!0,wn(Rt,xe,C,Lt,Bt,Ht),Bt.side=wt,Bt.needsUpdate=!0,ut=!0}}ut===!0&&(se.updateMultisampleRenderTarget(A),se.updateRenderTargetMipmap(A))}_.setRenderTarget(F),_.setClearColor(V,B),N!==void 0&&(C.viewport=N),_.toneMapping=te}function Sn(R,K,xe){let C=K.isScene===!0?K.overrideMaterial:null;for(let A=0,Z=R.length;A<Z;A++){let F=R[A],te=F.object,N=F.geometry,ut=C===null?F.material:C,Ve=F.group;te.layers.test(xe.layers)&&wn(te,K,xe,N,ut,Ve)}}function wn(R,K,xe,C,A,Z){R.onBeforeRender(_,K,xe,C,A,Z),R.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),A.onBeforeRender(_,K,xe,C,R,Z),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,_.renderBufferDirect(xe,K,C,A,R,Z),A.side=bs,A.needsUpdate=!0,_.renderBufferDirect(xe,K,C,A,R,Z),A.side=Xe):_.renderBufferDirect(xe,K,C,A,R,Z),R.onAfterRender(_,K,xe,C,A,Z)}function Ei(R,K,xe){K.isScene!==!0&&(K=de);let C=dt.get(R),A=m.state.lights,Z=m.state.shadowsArray,F=A.state.version,te=$.getParameters(R,A.state,Z,K,xe),N=$.getProgramCacheKey(te),ut=C.programs;C.environment=R.isMeshStandardMaterial?K.environment:null,C.fog=K.fog,C.envMap=(R.isMeshStandardMaterial?y:L).get(R.envMap||C.environment),C.envMapRotation=C.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,ut===void 0&&(R.addEventListener("dispose",ft),ut=new Map,C.programs=ut);let Ve=ut.get(N);if(Ve!==void 0){if(C.currentProgram===Ve&&C.lightsStateVersion===F)return Bi(R,te),Ve}else te.uniforms=$.getUniforms(R),R.onBeforeCompile(te,_),Ve=$.acquireProgram(te,N),ut.set(N,Ve),C.uniforms=te.uniforms;let lt=C.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(lt.clippingPlanes=gt.uniform),Bi(R,te),C.needsLights=an(R),C.lightsStateVersion=F,C.needsLights&&(lt.ambientLightColor.value=A.state.ambient,lt.lightProbe.value=A.state.probe,lt.directionalLights.value=A.state.directional,lt.directionalLightShadows.value=A.state.directionalShadow,lt.spotLights.value=A.state.spot,lt.spotLightShadows.value=A.state.spotShadow,lt.rectAreaLights.value=A.state.rectArea,lt.ltc_1.value=A.state.rectAreaLTC1,lt.ltc_2.value=A.state.rectAreaLTC2,lt.pointLights.value=A.state.point,lt.pointLightShadows.value=A.state.pointShadow,lt.hemisphereLights.value=A.state.hemi,lt.directionalShadowMap.value=A.state.directionalShadowMap,lt.directionalShadowMatrix.value=A.state.directionalShadowMatrix,lt.spotShadowMap.value=A.state.spotShadowMap,lt.spotLightMatrix.value=A.state.spotLightMatrix,lt.spotLightMap.value=A.state.spotLightMap,lt.pointShadowMap.value=A.state.pointShadowMap,lt.pointShadowMatrix.value=A.state.pointShadowMatrix),C.currentProgram=Ve,C.uniformsList=null,Ve}function Rn(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Ir.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Bi(R,K){let xe=dt.get(R);xe.outputColorSpace=K.outputColorSpace,xe.batching=K.batching,xe.batchingColor=K.batchingColor,xe.instancing=K.instancing,xe.instancingColor=K.instancingColor,xe.instancingMorph=K.instancingMorph,xe.skinning=K.skinning,xe.morphTargets=K.morphTargets,xe.morphNormals=K.morphNormals,xe.morphColors=K.morphColors,xe.morphTargetsCount=K.morphTargetsCount,xe.numClippingPlanes=K.numClippingPlanes,xe.numIntersection=K.numClipIntersection,xe.vertexAlphas=K.vertexAlphas,xe.vertexTangents=K.vertexTangents,xe.toneMapping=K.toneMapping}function vn(R,K,xe,C,A){K.isScene!==!0&&(K=de),se.resetTextureUnits();let Z=K.fog,F=C.isMeshStandardMaterial?K.environment:null,te=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Yr,N=(C.isMeshStandardMaterial?y:L).get(C.envMap||F),ut=C.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,Ve=!!xe.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),lt=!!xe.morphAttributes.position,Et=!!xe.morphAttributes.normal,Rt=!!xe.morphAttributes.color,Lt=Ms;C.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Lt=_.toneMapping);let Bt=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Ht=Bt!==void 0?Bt.length:0,wt=dt.get(C),ui=m.state.lights;if(Me===!0&&(H===!0||R!==M)){let li=R===M&&C.id===P;gt.setState(C,R,li)}let Ti=!1;C.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ui.state.version||wt.outputColorSpace!==te||A.isBatchedMesh&&wt.batching===!1||!A.isBatchedMesh&&wt.batching===!0||A.isBatchedMesh&&wt.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&wt.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&wt.instancing===!1||!A.isInstancedMesh&&wt.instancing===!0||A.isSkinnedMesh&&wt.skinning===!1||!A.isSkinnedMesh&&wt.skinning===!0||A.isInstancedMesh&&wt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&wt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&wt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&wt.instancingMorph===!1&&A.morphTexture!==null||wt.envMap!==N||C.fog===!0&&wt.fog!==Z||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==gt.numPlanes||wt.numIntersection!==gt.numIntersection)||wt.vertexAlphas!==ut||wt.vertexTangents!==Ve||wt.morphTargets!==lt||wt.morphNormals!==Et||wt.morphColors!==Rt||wt.toneMapping!==Lt||wt.morphTargetsCount!==Ht)&&(Ti=!0):(Ti=!0,wt.__version=C.version);let or=wt.currentProgram;Ti===!0&&(or=Ei(C,K,A));let nn=!1,ti=!1,zn=!1,Kt=or.getUniforms(),ki=wt.uniforms;if(We.useProgram(or.program)&&(nn=!0,ti=!0,zn=!0),C.id!==P&&(P=C.id,ti=!0),nn||M!==R){We.buffers.depth.getReversed()?(fe.copy(R.projectionMatrix),Pm(fe),Im(fe),Kt.setValue(D,"projectionMatrix",fe)):Kt.setValue(D,"projectionMatrix",R.projectionMatrix),Kt.setValue(D,"viewMatrix",R.matrixWorldInverse);let li=Kt.map.cameraPosition;li!==void 0&&li.setValue(D,it.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&Kt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Kt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,ti=!0,zn=!0)}if(A.isSkinnedMesh){Kt.setOptional(D,A,"bindMatrix"),Kt.setOptional(D,A,"bindMatrixInverse");let li=A.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Kt.setValue(D,"boneTexture",li.boneTexture,se))}A.isBatchedMesh&&(Kt.setOptional(D,A,"batchingTexture"),Kt.setValue(D,"batchingTexture",A._matricesTexture,se),Kt.setOptional(D,A,"batchingIdTexture"),Kt.setValue(D,"batchingIdTexture",A._indirectTexture,se),Kt.setOptional(D,A,"batchingColorTexture"),A._colorsTexture!==null&&Kt.setValue(D,"batchingColorTexture",A._colorsTexture,se));let Wn=xe.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ot.update(A,xe,or),(ti||wt.receiveShadow!==A.receiveShadow)&&(wt.receiveShadow=A.receiveShadow,Kt.setValue(D,"receiveShadow",A.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(ki.envMap.value=N,ki.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&K.environment!==null&&(ki.envMapIntensity.value=K.environmentIntensity),ti&&(Kt.setValue(D,"toneMappingExposure",_.toneMappingExposure),wt.needsLights&&Is(ki,zn),Z&&C.fog===!0&&Se.refreshFogUniforms(ki,Z),Se.refreshMaterialUniforms(ki,C,pe,W,m.state.transmissionRenderTarget[R.id]),Ir.upload(D,Rn(wt),ki,se)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Ir.upload(D,Rn(wt),ki,se),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Kt.setValue(D,"center",A.center),Kt.setValue(D,"modelViewMatrix",A.modelViewMatrix),Kt.setValue(D,"normalMatrix",A.normalMatrix),Kt.setValue(D,"modelMatrix",A.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let li=C.uniformsGroups;for(let _n=0,Qt=li.length;_n<Qt;_n++){let oo=li[_n];qt.update(oo,or),qt.bind(oo,or)}}return or}function Is(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function an(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(R,K,xe){dt.get(R.texture).__webglTexture=K,dt.get(R.depthTexture).__webglTexture=xe;let C=dt.get(R);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=xe===void 0,C.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){let xe=dt.get(R);xe.__webglFramebuffer=K,xe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,xe=0){b=R,T=K,E=xe;let C=!0,A=null,Z=!1,F=!1;if(R){let te=dt.get(R);if(te.__useDefaultFramebuffer!==void 0)We.bindFramebuffer(D.FRAMEBUFFER,null),C=!1;else if(te.__webglFramebuffer===void 0)se.setupRenderTarget(R);else if(te.__hasExternalTextures)se.rebindTextures(R,dt.get(R.texture).__webglTexture,dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ve=R.depthTexture;if(te.__boundDepthTexture!==Ve){if(Ve!==null&&dt.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(R)}}let N=R.texture;(N.isData3DTexture||N.isDataArrayTexture||N.isCompressedArrayTexture)&&(F=!0);let ut=dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ut[K])?A=ut[K][xe]:A=ut[K],Z=!0):R.samples>0&&se.useMultisampledRTT(R)===!1?A=dt.get(R).__webglMultisampledFramebuffer:Array.isArray(ut)?A=ut[xe]:A=ut,x.copy(R.viewport),U.copy(R.scissor),z=R.scissorTest}else x.copy(et).multiplyScalar(pe).floor(),U.copy(Mt).multiplyScalar(pe).floor(),z=Te;if(We.bindFramebuffer(D.FRAMEBUFFER,A)&&C&&We.drawBuffers(R,A),We.viewport(x),We.scissor(U),We.setScissorTest(z),Z){let te=dt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,te.__webglTexture,xe)}else if(F){let te=dt.get(R.texture),N=K||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.__webglTexture,xe||0,N)}P=-1},this.readRenderTargetPixels=function(R,K,xe,C,A,Z,F){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&F!==void 0&&(te=te[F]),te){We.bindFramebuffer(D.FRAMEBUFFER,te);try{let N=R.texture,ut=N.format,Ve=N.type;if(!rt.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-C&&xe>=0&&xe<=R.height-A&&D.readPixels(K,xe,C,A,At.convert(ut),At.convert(Ve),Z)}finally{let N=b!==null?dt.get(b).__webglFramebuffer:null;We.bindFramebuffer(D.FRAMEBUFFER,N)}}},this.readRenderTargetPixelsAsync=async function(R,K,xe,C,A,Z,F){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&F!==void 0&&(te=te[F]),te){let N=R.texture,ut=N.format,Ve=N.type;if(!rt.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-C&&xe>=0&&xe<=R.height-A){We.bindFramebuffer(D.FRAMEBUFFER,te);let lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,Z.byteLength,D.STREAM_READ),D.readPixels(K,xe,C,A,At.convert(ut),At.convert(Ve),0);let Et=b!==null?dt.get(b).__webglFramebuffer:null;We.bindFramebuffer(D.FRAMEBUFFER,Et);let Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rm(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Z),D.deleteBuffer(lt),D.deleteSync(Rt),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,xe=0){R.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);let C=Math.pow(2,-xe),A=Math.floor(R.image.width*C),Z=Math.floor(R.image.height*C),F=K!==null?K.x:0,te=K!==null?K.y:0;se.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,xe,0,0,F,te,A,Z),We.unbindTexture()},this.copyTextureToTexture=function(R,K,xe=null,C=null,A=0){R.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,R=arguments[1],K=arguments[2],A=arguments[3]||0,xe=null);let Z,F,te,N,ut,Ve,lt,Et,Rt,Lt=R.isCompressedTexture?R.mipmaps[A]:R.image;xe!==null?(Z=xe.max.x-xe.min.x,F=xe.max.y-xe.min.y,te=xe.isBox3?xe.max.z-xe.min.z:1,N=xe.min.x,ut=xe.min.y,Ve=xe.isBox3?xe.min.z:0):(Z=Lt.width,F=Lt.height,te=Lt.depth||1,N=0,ut=0,Ve=0),C!==null?(lt=C.x,Et=C.y,Rt=C.z):(lt=0,Et=0,Rt=0);let Bt=At.convert(K.format),Ht=At.convert(K.type),wt;K.isData3DTexture?(se.setTexture3D(K,0),wt=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(se.setTexture2DArray(K,0),wt=D.TEXTURE_2D_ARRAY):(se.setTexture2D(K,0),wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);let ui=D.getParameter(D.UNPACK_ROW_LENGTH),Ti=D.getParameter(D.UNPACK_IMAGE_HEIGHT),or=D.getParameter(D.UNPACK_SKIP_PIXELS),nn=D.getParameter(D.UNPACK_SKIP_ROWS),ti=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,N),D.pixelStorei(D.UNPACK_SKIP_ROWS,ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ve);let zn=R.isDataArrayTexture||R.isData3DTexture,Kt=K.isDataArrayTexture||K.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let ki=dt.get(R),Wn=dt.get(K),li=dt.get(ki.__renderTarget),_n=dt.get(Wn.__renderTarget);We.bindFramebuffer(D.READ_FRAMEBUFFER,li.__webglFramebuffer),We.bindFramebuffer(D.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let Qt=0;Qt<te;Qt++)zn&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(R).__webglTexture,A,Ve+Qt),R.isDepthTexture?(Kt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.get(K).__webglTexture,A,Rt+Qt),D.blitFramebuffer(N,ut,Z,F,lt,Et,Z,F,D.DEPTH_BUFFER_BIT,D.NEAREST)):Kt?D.copyTexSubImage3D(wt,A,lt,Et,Rt+Qt,N,ut,Z,F):D.copyTexSubImage2D(wt,A,lt,Et,Rt+Qt,N,ut,Z,F);We.bindFramebuffer(D.READ_FRAMEBUFFER,null),We.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(wt,A,lt,Et,Rt,Z,F,te,Bt,Ht,Lt.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(wt,A,lt,Et,Rt,Z,F,te,Bt,Lt.data):D.texSubImage3D(wt,A,lt,Et,Rt,Z,F,te,Bt,Ht,Lt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,A,lt,Et,Z,F,Bt,Ht,Lt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,A,lt,Et,Lt.width,Lt.height,Bt,Lt.data):D.texSubImage2D(D.TEXTURE_2D,A,lt,Et,Z,F,Bt,Ht,Lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ui),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ti),D.pixelStorei(D.UNPACK_SKIP_PIXELS,or),D.pixelStorei(D.UNPACK_SKIP_ROWS,nn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ti),A===0&&K.generateMipmaps&&D.generateMipmap(wt),We.unbindTexture()},this.copyTextureToTexture3D=function(R,K,xe=null,C=null,A=0){return R.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xe=arguments[0]||null,C=arguments[1]||null,R=arguments[2],K=arguments[3],A=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,xe,C,A)},this.initRenderTarget=function(R){dt.get(R).__webglFramebuffer===void 0&&se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?se.setTextureCube(R,0):R.isData3DTexture?se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?se.setTexture2DArray(R,0):se.setTexture2D(R,0),We.unbindTexture()},this.resetState=function(){T=0,E=0,b=null,We.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=we._getDrawingBufferColorSpace(e),t.unpackColorSpace=we._getUnpackColorSpace()}},Xa=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_h=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new O,qa=class g1{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Pn.fromBufferAttribute(this,r),Pn.applyMatrix4(t),this.setXYZ(r,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Pn.fromBufferAttribute(this,r),Pn.applyNormalMatrix(t),this.setXYZ(r,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Pn.fromBufferAttribute(this,r),Pn.transformDirection(t),this.setXYZ(r,Pn.x,Pn.y,Pn.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=xi(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Le(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Le(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Le(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Le(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=xi(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=xi(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=xi(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=xi(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Le(r,this.array),i=Le(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Le(r,this.array),i=Le(i,this.array),a=Le(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Le(r,this.array),i=Le(i,this.array),a=Le(a,this.array),n=Le(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new Ae(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new g1(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Io=class extends Qi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,uo=new O,br=new O,Sr=new O,wr=new bt,fo=new bt,pf=new ee,va=new O,po=new O,ya=new O,Cd=new bt,uc=new bt,Rd=new bt,Ya=class extends Cn{constructor(e=new Io){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new Oe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new _h(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new qa(r,3,0,!1)),Mr.setAttribute("uv",new qa(r,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new bt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Sr.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;Ma(va.set(-.5,-.5,0),Sr,n,br,i,a),Ma(po.set(.5,-.5,0),Sr,n,br,i,a),Ma(ya.set(.5,.5,0),Sr,n,br,i,a),Cd.set(0,0),uc.set(1,0),Rd.set(1,1);let s=e.ray.intersectTriangle(va,po,ya,!1,uo);if(s===null&&(Ma(po.set(-.5,.5,0),Sr,n,br,i,a),uc.set(0,1),s=e.ray.intersectTriangle(va,ya,po,!1,uo),s===null))return;let o=e.ray.origin.distanceTo(uo);o<e.near||o>e.far||t.push({distance:o,point:uo.clone(),uv:vs.getInterpolation(uo,va,po,ya,Cd,uc,Rd,new bt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ma(e,t,r,i,a,n){wr.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(fo.x=n*wr.x-a*wr.y,fo.y=a*wr.x+n*wr.y):fo.copy(wr),e.copy(t),e.x+=fo.x,e.y+=fo.y,e.applyMatrix4(pf)}var Pd=new O,Id=new qe,Ld=new qe,Cv=new O,Dd=new ee,ba=new O,dc=new Mi,Ud=new ee,fc=new qs,Za=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,ba),this.boundingBox.expandByPoint(ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let r=0;r<t.count;r++)this.getVertexPosition(r,ba),this.boundingSphere.expandByPoint(ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let r=this.material,i=this.matrixWorld;r!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(i),e.ray.intersectsSphere(dc)!==!1&&(Ud.copy(i).invert(),fc.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let r=0,i=t.count;r<i;r++){e.fromBufferAttribute(t,r);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===em?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let r=this.skeleton,i=this.geometry;Id.fromBufferAttribute(i.attributes.skinIndex,e),Ld.fromBufferAttribute(i.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=Ld.getComponent(a);if(n!==0){let s=Id.getComponent(a);Dd.multiplyMatrices(r.bones[s].matrixWorld,r.boneInverses[s]),t.addScaledVector(Cv.copy(Pd).applyMatrix4(Dd),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends Cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends xn{constructor(e=null,t=1,r=1,i,a,n,s,o,l=$n,h=$n,c,u){super(null,n,s,o,l,h,i,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nd=new ee,Rv=new ee,$a=class v1{constructor(t=[],r=[]){this.uuid=vi(),this.bones=t.slice(0),this.boneInverses=r,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,r=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),r.length===0)this.calculateInverses();else if(t.length!==r.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,r=this.bones.length;t<r;t++){let i=new ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,r=this.bones.length;t<r;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,r=this.bones.length;t<r;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,r=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:Rv;Nd.multiplyMatrices(o,r[n]),Nd.toArray(i,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new v1(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let r=new Float32Array(t*t*4);r.set(this.boneMatrices);let i=new kr(r,t,t,Bn,_i);return i.needsUpdate=!0,this.boneMatrices=r,this.boneTexture=i,this}getBoneByName(t){for(let r=0,i=this.bones.length;r<i;r++){let a=this.bones[r];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,r){this.uuid=t.uuid;for(let i=0,a=t.bones.length;i<a;i++){let n=t.bones[i],s=r[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new Lo),this.bones.push(s),this.boneInverses.push(new ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let r=this.bones,i=this.boneInverses;for(let a=0,n=r.length;a<n;a++){let s=r[a];t.bones.push(s.uuid);let o=i[a];t.boneInverses.push(o.toArray())}return t}},Vr=class extends Ae{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new ee,Fd=new ee,Sa=[],Od=new Ci,Pv=new ee,mo=new Re,go=new Mi,Hr=class extends Re{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,Pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Tr),Od.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Tr),go.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(r),e.ray.intersectsSphere(go)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Tr),Fd.multiplyMatrices(r,Tr),mo.matrixWorld=Fd,mo.raycast(e,Sa);for(let n=0,s=Sa.length;n<s;n++){let o=Sa[n];o.instanceId=a,o.object=this,t.push(o)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(i*this.count),i,this.count,qh,_i));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;a[o]=s,a.set(r,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Gr=class extends xn{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],c=r[i+1]-h,u=(n-h)/c;return(i+u)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new bt:new O);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){let r=new O,i=[],a=[],n=[],s=new O,o=new ee;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new O)}a[0]=new O,n[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),c<=l&&(l=c,r.set(0,1,0)),u<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(i[d-1],i[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(rn(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,f))}n[d].crossVectors(i[d],a[d])}if(t===!0){let d=Math.acos(rn(a[0].dot(a[e]),-1,1));d/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),n[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Do=class extends si{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new bt){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vh=class extends Do{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,f*=c,a(s,o,d,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var wa=new O,pc=new eu,mc=new eu,gc=new eu,ri=class extends si{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new O){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(wa.subVectors(i[0],i[1]).add(i[0]),l=wa);let c=i[s%a],u=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(wa.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),f<1e-4&&(f=g),v<1e-4&&(v=g),pc.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,f,g,v),mc.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,f,g,v),gc.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,f,g,v)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),mc.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),gc.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return r.set(pc.calc(o),mc.calc(o),gc.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function Iv(e,t){let r=1-e;return r*r*t}function Lv(e,t){return 2*(1-e)*e*t}function Dv(e,t){return e*e*t}function bo(e,t,r,i){return Iv(e,t)+Lv(e,r)+Dv(e,i)}function Uv(e,t){let r=1-e;return r*r*r*t}function Nv(e,t){let r=1-e;return 3*r*r*e*t}function Fv(e,t){return 3*(1-e)*e*e*t}function Ov(e,t){return e*e*e*t}function So(e,t,r,i,a){return Uv(e,t)+Nv(e,r)+Fv(e,i)+Ov(e,a)}var Ka=class extends si{constructor(e=new bt,t=new bt,r=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new bt){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(So(e,i.x,a.x,n.x,s.x),So(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yh=class extends si{constructor(e=new O,t=new O,r=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new O){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(So(e,i.x,a.x,n.x,s.x),So(e,i.y,a.y,n.y,s.y),So(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends si{constructor(e=new bt,t=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new bt){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new bt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mh=class extends si{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends si{constructor(e=new bt,t=new bt,r=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new bt){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(bo(e,i.x,a.x,n.x),bo(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends si{constructor(e=new O,t=new O,r=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new O){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(bo(e,i.x,a.x,n.x),bo(e,i.y,a.y,n.y),bo(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new bt){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],c=i[n>i.length-3?i.length-1:n+2];return r.set(zd(s,o.x,l.x,h.x,c.x),zd(s,o.y,l.y,h.y,c.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new bt().fromArray(i))}return this}},el=Object.freeze({__proto__:null,ArcCurve:vh,CatmullRomCurve3:ri,CubicBezierCurve:Ka,CubicBezierCurve3:yh,EllipseCurve:Do,LineCurve:Ja,LineCurve3:Mh,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Qa,SplineCurve:tl}),bh=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new el[i.type]().fromJSON(i))}return this}},Pi=class extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new bt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Ja(this.currentPoint.clone(),new bt(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new ja(this.currentPoint.clone(),new bt(e,t),new bt(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new Ka(this.currentPoint.clone(),new bt(e,t),new bt(r,i),new bt(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new tl(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new Do(e,t,r,i,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class _1 extends Oe{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=rn(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/r,u=new O,d=new bt,f=new O,g=new O,v=new O,m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=r;w++){let _=i+w*c*a,S=Math.sin(_),T=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*T,s.push(u.x,u.y,u.z),d.x=w/r,d.y=E/(t.length-1),o.push(d.x,d.y);let b=l[3*E+0]*S,P=l[3*E+1],M=l[3*E+0]*T;h.push(b,P,M)}}for(let w=0;w<r;w++)for(let _=0;_<t.length-1;_++){let S=_+w*t.length,T=S,E=S+t.length,b=S+t.length+1,P=S+1;n.push(T,E,P),n.push(b,P,E)}this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _1(t.points,t.segments,t.phiStart,t.phiLength)}},nl=class x1 extends Ss{constructor(t=1,r=1,i=4,a=8){let n=new Pi;n.absarc(0,-r/2,t,Math.PI*1.5,0),n.absarc(0,r/2,t,0,Math.PI*.5),super(n.getPoints(i),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:r,capSegments:i,radialSegments:a}}static fromJSON(t){return new x1(t.radius,t.length,t.capSegments,t.radialSegments)}},il=class y1 extends Oe{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],h=new O,c=new bt;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=r;u++,d+=3){let f=i+u/r*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=r;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new y1(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sl=class M1 extends Oe{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;w(),s===!1&&(t>0&&_(!0),r>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function w(){let S=new O,T=new O,E=0,b=(r-t)/i;for(let P=0;P<=n;P++){let M=[],x=P/n,U=x*(r-t)+t;for(let z=0;z<=a;z++){let V=z/a,B=V*l+o,q=Math.sin(B),W=Math.cos(B);T.x=U*q,T.y=-x*i+m,T.z=U*W,u.push(T.x,T.y,T.z),S.set(q,b,W).normalize(),d.push(S.x,S.y,S.z),f.push(V,1-x),M.push(g++)}v.push(M)}for(let P=0;P<a;P++)for(let M=0;M<n;M++){let x=v[M][P],U=v[M+1][P],z=v[M+1][P+1],V=v[M][P+1];(t>0||M!==0)&&(c.push(x,U,V),E+=3),(r>0||M!==n-1)&&(c.push(U,z,V),E+=3)}h.addGroup(p,E,0),p+=E}function _(S){let T=g,E=new bt,b=new O,P=0,M=S===!0?t:r,x=S===!0?1:-1;for(let z=1;z<=a;z++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let U=g;for(let z=0;z<=a;z++){let V=z/a*l+o,B=Math.cos(V),q=Math.sin(V);b.x=M*q,b.y=m*x,b.z=M*B,u.push(b.x,b.y,b.z),d.push(0,x,0),E.x=B*.5+.5,E.y=q*.5*x+.5,f.push(E.x,E.y),g++}for(let z=0;z<a;z++){let V=T+z,B=U+z;S===!0?c.push(B,B+1,V):c.push(B+1,B,V),P+=3}h.addGroup(p,P,S===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new M1(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class extends Pi{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new Pi().fromJSON(i))}return this}},zv={triangulate:function(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=mf(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,f;if(i&&(n=Gv(e,t,n,r)),e.length>80*r){o=h=e[0],l=c=e[1];for(let g=r;g<a;g+=r)u=e[g],d=e[g+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return Uo(n,s,r,o,l,f,0),s}};function mf(e,t,r,i,a){let n,s;if(a===ty(e,t,r,i)>0)for(n=t;n<r;n+=i)s=Bd(n,e[n],e[n+1],s);else for(n=r-i;n>=t;n-=i)s=Bd(n,e[n],e[n+1],s);return s&&ml(s,s.next)&&(Fo(s),s=s.next),s}function Ys(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(ml(r,r.next)||$e(r.prev,r,r.next)===0)){if(Fo(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function Uo(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Zv(e,i,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?kv(e,i,a,n):Bv(e)){t.push(l.i/r|0),t.push(e.i/r|0),t.push(h.i/r|0),Fo(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Vv(Ys(e),t,r),Uo(e,t,r,i,a,n,2)):s===2&&Hv(e,t,r,i,a,n):Uo(Ys(e),t,r,i,a,n,1);break}}}function Bv(e){let t=e.prev,r=e,i=e.next;if($e(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=f&&Ar(a,o,n,l,s,h,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kv(e,t,r,i){let a=e.prev,n=e,s=e.next;if($e(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,f=o<l?o<h?o:h:l<h?l:h,g=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,p=Sh(f,g,t,r,i),w=Sh(v,m,t,r,i),_=e.prevZ,S=e.nextZ;for(;_&&_.z>=p&&S&&S.z<=w;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Ar(o,c,l,u,h,d,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==a&&S!==s&&Ar(o,c,l,u,h,d,S.x,S.y)&&$e(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Ar(o,c,l,u,h,d,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=w;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==a&&S!==s&&Ar(o,c,l,u,h,d,S.x,S.y)&&$e(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Vv(e,t,r){let i=e;do{let a=i.prev,n=i.next.next;!ml(a,n)&&gf(a,i,i.next,n)&&No(a,n)&&No(n,a)&&(t.push(a.i/r|0),t.push(i.i/r|0),t.push(n.i/r|0),Fo(i),Fo(i.next),i=e=n),i=i.next}while(i!==e);return Ys(i)}function Hv(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Jv(s,o)){let l=xf(s,o);s=Ys(s,s.next),l=Ys(l,l.next),Uo(s,t,r,i,a,n,0),Uo(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Gv(e,t,r,i){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=mf(e,o,l,i,!1),h===h.next&&(h.steiner=!0),a.push(Kv(h));for(a.sort(Wv),n=0;n<a.length;n++)r=Xv(a[n],r);return r}function Wv(e,t){return e.x-t.x}function Xv(e,t){let r=qv(e,t);if(!r)return t;let i=xf(r,e);return Ys(i,i.next),Ys(r,r.next)}function qv(e,t){let r=t,i=-1/0,a,n=e.x,s=e.y;do{if(s<=r.y&&s>=r.next.y&&r.next.y!==r.y){let d=r.x+(s-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=n&&d>i&&(i=d,a=r.x<r.next.x?r:r.next,d===n))return a}r=r.next}while(r!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;r=a;do n>=r.x&&r.x>=l&&n!==r.x&&Ar(s<h?n:i,s,l,h,s<h?i:n,s,r.x,r.y)&&(u=Math.abs(s-r.y)/(n-r.x),No(r,e)&&(u<c||u===c&&(r.x>a.x||r.x===a.x&&Yv(a,r)))&&(a=r,c=u)),r=r.next;while(r!==o);return a}function Yv(e,t){return $e(e.prev,e,t.prev)<0&&$e(t.next,e,e.next)<0}function Zv(e,t,r,i){let a=e;do a.z===0&&(a.z=Sh(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,$v(a)}function $v(e){let t,r,i,a,n,s,o,l,h=1;do{for(r=e,e=null,n=null,s=0;r;){for(s++,i=r,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||r.z<=i.z)?(a=r,r=r.nextZ,o--):(a=i,i=i.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=i}n.nextZ=null,h*=2}while(s>1);return e}function Sh(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Kv(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function Ar(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function Jv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jv(e,t)&&(No(e,t)&&No(t,e)&&Qv(e,t)&&($e(e.prev,e,t.prev)||$e(e,t.prev,t))||ml(e,t)&&$e(e.prev,e,e.next)>0&&$e(t.prev,t,t.next)>0)}function $e(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function ml(e,t){return e.x===t.x&&e.y===t.y}function gf(e,t,r,i){let a=Ea($e(e,t,r)),n=Ea($e(e,t,i)),s=Ea($e(r,i,e)),o=Ea($e(r,i,t));return!!(a!==n&&s!==o||a===0&&Ta(e,r,t)||n===0&&Ta(e,i,t)||s===0&&Ta(r,e,i)||o===0&&Ta(r,t,i))}function Ta(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Ea(e){return e>0?1:e<0?-1:0}function jv(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&gf(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function No(e,t){return $e(e.prev,e,e.next)<0?$e(e,t,e.next)>=0&&$e(e,e.prev,t)>=0:$e(e,t,e.prev)<0||$e(e,e.next,t)<0}function Qv(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function xf(e,t){let r=new wh(e.i,e.x,e.y),i=new wh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Bd(e,t,r,i){let a=new wh(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Fo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function wh(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ty(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var wo=class b1{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return b1.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];kd(t),Vd(i,t);let s=t.length;r.forEach(kd);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Vd(i,r[l]);let o=zv.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function kd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Vd(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var ws=class S1 extends Oe{constructor(t=new es([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,c=r.steps!==void 0?r.steps:1,u=r.depth!==void 0?r.depth:1,d=r.bevelEnabled!==void 0?r.bevelEnabled:!0,f=r.bevelThickness!==void 0?r.bevelThickness:.2,g=r.bevelSize!==void 0?r.bevelSize:f-.1,v=r.bevelOffset!==void 0?r.bevelOffset:0,m=r.bevelSegments!==void 0?r.bevelSegments:3,p=r.extrudePath,w=r.UVGenerator!==void 0?r.UVGenerator:ey,_,S=!1,T,E,b,P;p&&(_=p.getSpacedPoints(c),S=!0,d=!1,T=p.computeFrenetFrames(c,!1),E=new O,b=new O,P=new O),d||(m=0,f=0,g=0,v=0);let M=o.extractPoints(h),x=M.shape,U=M.holes;if(!wo.isClockWise(x)){x=x.reverse();for(let Q=0,Ge=U.length;Q<Ge;Q++){let D=U[Q];wo.isClockWise(D)&&(U[Q]=D.reverse())}}let z=wo.triangulateShape(x,U),V=x;for(let Q=0,Ge=U.length;Q<Ge;Q++){let D=U[Q];x=x.concat(D)}function B(Q,Ge,D){return Ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Ge,D)}let q=x.length,W=z.length;function pe(Q,Ge,D){let k,Ee,rt,We=Q.x-Ge.x,yt=Q.y-Ge.y,dt=D.x-Q.x,se=D.y-Q.y,L=We*We+yt*yt,y=We*se-yt*dt;if(Math.abs(y)>Number.EPSILON){let I=Math.sqrt(L),ce=Math.sqrt(dt*dt+se*se),ue=Ge.x-yt/I,$=Ge.y+We/I,Se=D.x-se/ce,Ce=D.y+dt/ce,at=((Se-ue)*se-(Ce-$)*dt)/(We*se-yt*dt);k=ue+We*at-Q.x,Ee=$+yt*at-Q.y;let gt=k*k+Ee*Ee;if(gt<=2)return new bt(k,Ee);rt=Math.sqrt(gt/2)}else{let I=!1;We>Number.EPSILON?dt>Number.EPSILON&&(I=!0):We<-Number.EPSILON?dt<-Number.EPSILON&&(I=!0):Math.sign(yt)===Math.sign(se)&&(I=!0),I?(k=-yt,Ee=We,rt=Math.sqrt(L)):(k=We,Ee=yt,rt=Math.sqrt(L/2))}return new bt(k/rt,Ee/rt)}let X=[];for(let Q=0,Ge=V.length,D=Ge-1,k=Q+1;Q<Ge;Q++,D++,k++)D===Ge&&(D=0),k===Ge&&(k=0),X[Q]=pe(V[Q],V[D],V[k]);let Ne=[],et,Mt=X.concat();for(let Q=0,Ge=U.length;Q<Ge;Q++){let D=U[Q];et=[];for(let k=0,Ee=D.length,rt=Ee-1,We=k+1;k<Ee;k++,rt++,We++)rt===Ee&&(rt=0),We===Ee&&(We=0),et[k]=pe(D[k],D[rt],D[We]);Ne.push(et),Mt=Mt.concat(et)}for(let Q=0;Q<m;Q++){let Ge=Q/m,D=f*Math.cos(Ge*Math.PI/2),k=g*Math.sin(Ge*Math.PI/2)+v;for(let Ee=0,rt=V.length;Ee<rt;Ee++){let We=B(V[Ee],X[Ee],k);fe(We.x,We.y,-D)}for(let Ee=0,rt=U.length;Ee<rt;Ee++){let We=U[Ee];et=Ne[Ee];for(let yt=0,dt=We.length;yt<dt;yt++){let se=B(We[yt],et[yt],k);fe(se.x,se.y,-D)}}}let Te=g+v;for(let Q=0;Q<q;Q++){let Ge=d?B(x[Q],Mt[Q],Te):x[Q];S?(b.copy(T.normals[0]).multiplyScalar(Ge.x),E.copy(T.binormals[0]).multiplyScalar(Ge.y),P.copy(_[0]).add(b).add(E),fe(P.x,P.y,P.z)):fe(Ge.x,Ge.y,0)}for(let Q=1;Q<=c;Q++)for(let Ge=0;Ge<q;Ge++){let D=d?B(x[Ge],Mt[Ge],Te):x[Ge];S?(b.copy(T.normals[Q]).multiplyScalar(D.x),E.copy(T.binormals[Q]).multiplyScalar(D.y),P.copy(_[Q]).add(b).add(E),fe(P.x,P.y,P.z)):fe(D.x,D.y,u/c*Q)}for(let Q=m-1;Q>=0;Q--){let Ge=Q/m,D=f*Math.cos(Ge*Math.PI/2),k=g*Math.sin(Ge*Math.PI/2)+v;for(let Ee=0,rt=V.length;Ee<rt;Ee++){let We=B(V[Ee],X[Ee],k);fe(We.x,We.y,u+D)}for(let Ee=0,rt=U.length;Ee<rt;Ee++){let We=U[Ee];et=Ne[Ee];for(let yt=0,dt=We.length;yt<dt;yt++){let se=B(We[yt],et[yt],k);S?fe(se.x,se.y+_[c-1].y,_[c-1].x+D):fe(se.x,se.y,u+D)}}}G(),Me();function G(){let Q=a.length/3;if(d){let Ge=0,D=q*Ge;for(let k=0;k<W;k++){let Ee=z[k];ye(Ee[2]+D,Ee[1]+D,Ee[0]+D)}Ge=c+m*2,D=q*Ge;for(let k=0;k<W;k++){let Ee=z[k];ye(Ee[0]+D,Ee[1]+D,Ee[2]+D)}}else{for(let Ge=0;Ge<W;Ge++){let D=z[Ge];ye(D[2],D[1],D[0])}for(let Ge=0;Ge<W;Ge++){let D=z[Ge];ye(D[0]+q*c,D[1]+q*c,D[2]+q*c)}}i.addGroup(Q,a.length/3-Q,0)}function Me(){let Q=a.length/3,Ge=0;H(V,Ge),Ge+=V.length;for(let D=0,k=U.length;D<k;D++){let Ee=U[D];H(Ee,Ge),Ge+=Ee.length}i.addGroup(Q,a.length/3-Q,1)}function H(Q,Ge){let D=Q.length;for(;--D>=0;){let k=D,Ee=D-1;Ee<0&&(Ee=Q.length-1);for(let rt=0,We=c+m*2;rt<We;rt++){let yt=q*rt,dt=q*(rt+1),se=Ge+k+yt,L=Ge+Ee+yt,y=Ge+Ee+dt,I=Ge+k+dt;it(se,L,y,I)}}}function fe(Q,Ge,D){l.push(Q),l.push(Ge),l.push(D)}function ye(Q,Ge,D){J(Q),J(Ge),J(D);let k=a.length/3,Ee=w.generateTopUV(i,a,k-3,k-2,k-1);de(Ee[0]),de(Ee[1]),de(Ee[2])}function it(Q,Ge,D,k){J(Q),J(Ge),J(k),J(Ge),J(D),J(k);let Ee=a.length/3,rt=w.generateSideWallUV(i,a,Ee-6,Ee-3,Ee-2,Ee-1);de(rt[0]),de(rt[1]),de(rt[3]),de(rt[1]),de(rt[2]),de(rt[3])}function J(Q){a.push(l[Q*3+0]),a.push(l[Q*3+1]),a.push(l[Q*3+2])}function de(Q){n.push(Q.x),n.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return ny(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new el[a.type]().fromJSON(a)),new S1(i,t.options)}},ey={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],c=t[a*3+1];return[new bt(n,s),new bt(o,l),new bt(h,c)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[a*3],f=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new bt(s,1-l),new bt(h,1-u),new bt(d,1-g),new bt(v,1-p)]:[new bt(o,1-l),new bt(c,1-u),new bt(f,1-g),new bt(m,1-p)]}};function ny(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var Wr=class w1 extends Oe{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new O,d=new O,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let w=[],_=p/i,S=0;p===0&&s===0?S=.5/r:p===i&&l===Math.PI&&(S=-.5/r);for(let T=0;T<=r;T++){let E=T/r;u.x=-t*Math.cos(a+E*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+S,1-_),w.push(h++)}c.push(w)}for(let p=0;p<i;p++)for(let w=0;w<r;w++){let _=c[p][w+1],S=c[p][w],T=c[p+1][w],E=c[p+1][w+1];(p!==0||s>0)&&f.push(_,S,E),(p!==i-1||l<Math.PI)&&f.push(S,T,E)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new w1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ts=class E1 extends Oe{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n},i=Math.floor(i),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new O,u=new O,d=new O;for(let f=0;f<=i;f++)for(let g=0;g<=a;g++){let v=g/a*n,m=f/i*Math.PI*2;u.x=(t+r*Math.cos(m))*Math.cos(v),u.y=(t+r*Math.cos(m))*Math.sin(v),u.z=r*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=a;g++){let v=(a+1)*f+g-1,m=(a+1)*(f-1)+g-1,p=(a+1)*(f-1)+g,w=(a+1)*f+g;s.push(v,m,w),s.push(m,p,w)}this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new E1(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Zs=class T1 extends Oe{constructor(t=new Qa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),r=64,i=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:i,radialSegments:a,closed:n};let s=t.computeFrenetFrames(r,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new O,l=new O,h=new bt,c=new O,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){for(let _=0;_<r;_++)m(_);m(n===!1?r:0),w(),p()}function m(_){c=t.getPointAt(_/r,c);let S=s.normals[_],T=s.binormals[_];for(let E=0;E<=a;E++){let b=E/a*Math.PI*2,P=Math.sin(b),M=-Math.cos(b);l.x=M*S.x+P*T.x,l.y=M*S.y+P*T.y,l.z=M*S.z+P*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=r;_++)for(let S=1;S<=a;S++){let T=(a+1)*(_-1)+(S-1),E=(a+1)*_+(S-1),b=(a+1)*_+S,P=(a+1)*(_-1)+S;g.push(T,E,P),g.push(E,b,P)}}function w(){for(let _=0;_<=r;_++)for(let S=0;S<=a;S++)h.x=_/r,h.y=S/a,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new T1(new el[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},He=class extends Qi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ke=class extends He{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rl=class extends Qi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Aa(e,t,r){return!e||!r&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function iy(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Xr=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Th=class extends Xr{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case Du:a=e,s=2*t-r;break;case Uu:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Du:n=e,o=2*r-t;break;case Uu:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(r-t)/(i-t),g=f*f,v=g*f,m=-u*v+2*u*g-u*f,p=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*f+1,w=(-1-d)*v+(1.5+d)*g+.5*f,_=d*v-d*g;for(let S=0;S!==s;++S)a[S]=m*n[h+S]+p*n[l+S]+w*n[o+S]+_*n[c+S];return a}},Eh=class extends Xr{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},Ah=class extends Xr{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case eh:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&iy(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===zl,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*r,u=c-r,d=c+r;for(let f=0;f!==r;++f){let g=t[c+f];if(g!==t[u+f]||g!==t[d+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*r,u=n*r;for(let d=0;d!==r;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};bi.prototype.TimeBufferType=Float32Array,bi.prototype.ValueBufferType=Float32Array,bi.prototype.DefaultInterpolation=eh;var $s=class extends bi{constructor(e,t,r){super(e,t,r)}};$s.prototype.ValueTypeName="bool",$s.prototype.ValueBufferType=Array,$s.prototype.DefaultInterpolation=Da,$s.prototype.InterpolantFactoryMethodLinear=void 0,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends bi{};Ch.prototype.ValueTypeName="color";var Rh=class extends bi{};Rh.prototype.ValueTypeName="number";var Ph=class extends Xr{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)cn.slerpFlat(a,0,n,l-s,n,l,o);return a}},ol=class extends bi{InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}};ol.prototype.ValueTypeName="quaternion",ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends bi{constructor(e,t,r){super(e,t,r)}};Ks.prototype.ValueTypeName="string",Ks.prototype.ValueBufferType=Array,Ks.prototype.DefaultInterpolation=Da,Ks.prototype.InterpolantFactoryMethodLinear=void 0,Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends bi{};Ih.prototype.ValueTypeName="vector";var Lh=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],f=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},sy=new Lh,Dh=class{constructor(e){this.manager=e!==void 0?e:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uh=class extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xc=new ee,Hd=new O,Gd=new O,Nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gd),t.updateMatrixWorld(),xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fh=class extends Nh{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},al=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},nu="\\[\\]\\.:\\/",ry=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",oy="[^"+nu.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",iu),ly=/(WCOD+)?/.source.replace("WCOD",oy),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),uy=new RegExp("^"+ay+ly+cy+hy+"$"),dy=["material","materials","bones","map"],Oh=class{constructor(e,t,r){let i=r||Ye.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Ye=class Ds{constructor(t,r,i){this.path=r,this.parsedPath=i||Ds.parseTrackName(r),this.node=Ds.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Ds.Composite(t,r,i):new Ds(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(t){let r=uy.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);dy.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=Ds.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Oh,Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray],Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1),Wd=new ee,ll=class{constructor(e,t,r=0,i=1/0){this.ray=new qs(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(e,t=!0,r=[]){return zh(e,this,r,t),r.sort(Xd),r}intersectObjects(e,t=!0,r=[]){for(let i=0,a=e.length;i<a;i++)zh(e[i],this,r,t);return r.sort(Xd),r}};function Xd(e,t){return e.distance-t.distance}function zh(e,t,r,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(a=!1),a===!0&&i===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)zh(n[s],t,r,!0)}}var Js=class{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(rn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},cl=class extends Ji{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _f={type:"change"},ru={type:"start"},yf={type:"end"},gl=new qs,vf=new gi,fy=Math.cos(70*Zr.DEG2RAD),pn=new O,Vn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},su=1e-6,xl=class extends cl{constructor(e,t=null){super(e,t),this.state=ze.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Qs.ROTATE,TWO:Qs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new cn,this._lastTargetPosition=new O,this._quat=new cn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Js,this._sphericalDelta=new Js,this._scale=1,this._panOffset=new O,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new O,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=my.bind(this),this._onPointerDown=py.bind(this),this._onPointerUp=gy.bind(this),this._onContextMenu=Sy.bind(this),this._onMouseWheel=vy.bind(this),this._onKeyDown=yy.bind(this),this._onTouchStart=My.bind(this),this._onTouchMove=by.bind(this),this._onMouseDown=xy.bind(this),this._onMouseMove=_y.bind(this),this._interceptControlDown=wy.bind(this),this._interceptControlUp=Ty.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_f),this.update(),this.state=ze.NONE}update(e=null){let t=this.object.position;pn.copy(t).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(r)&&isFinite(i)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),i<-Math.PI?i+=Vn:i>Math.PI&&(i-=Vn),r<=i?this._spherical.theta=Math.max(r,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+i)/2?Math.max(r,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=n!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),t.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){let s=pn.length();n=this._clampDistance(s*this._scale);let o=s-n;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let s=new O(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(s),this.object.updateMatrixWorld(),n=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<fy?this.object.lookAt(this.target):(vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(vf,this.target))))}else if(this.object.isOrthographicCamera){let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>su||this._lastTargetPosition.distanceToSquared(this.target)>su?(this.dispatchEvent(_f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pn.setFromMatrixColumn(t,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,t){this.screenSpacePanning===!0?pn.setFromMatrixColumn(t,1):(pn.setFromMatrixColumn(t,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,t){let r=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;pn.copy(i).sub(this.target);let a=pn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/r.clientHeight,this.object.matrix),this._panUp(2*t*a/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let r=this.domElement.getBoundingClientRect(),i=e-r.left,a=t-r.top,n=r.width,s=r.height;this._mouse.x=i/n*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(r,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(r,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let r=this._getSecondPointerPosition(e),i=.5*(e.pageX+r.x),a=.5*(e.pageY+r.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(r,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let n=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(n,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new bt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}};function py(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function my(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function gy(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=ze.NONE;break;case 1:let t=this._pointers[0],r=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:r.x,pageY:r.y});break}}function xy(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ze.DOLLY;break;case js.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ze.ROTATE}break;case js.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(ru)}function _y(e){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function vy(e){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(e.preventDefault(),this.dispatchEvent(ru),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(yf))}function yy(e){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(e)}function My(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Qs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=ze.TOUCH_ROTATE;break;case Qs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Qs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ze.TOUCH_DOLLY_PAN;break;case Qs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(ru)}function by(e){switch(this._trackPointer(e),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ze.NONE}}function Sy(e){this.enabled!==!1&&e.preventDefault()}function wy(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ty(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dt=(e,t,r)=>new O(e,t,r),Be=(e,t=0,r=1)=>Math.max(t,Math.min(r,e)),ne=(e,t,r)=>e+(t-e)*r,Je=(e,t,r)=>{let i=Be((r-e)/(t-e));return i*i*(3-2*i)},Un={uXL:{value:0},uXR:{value:0},uSlump:{value:1}},Mf=2.75;function Oo(e,t,r=e){let i=Un.uXL.value,a=Un.uXR.value,n=e.x,s=e.y,o=e.z,l=o*t,h=Je(4,8.3,s),c=1-Be(l/3.75),u=Math.max((a-i)/2,1e-4),d=(n-(i+a)/2)/u,f=a>i?Math.sqrt(Be(1-d*d))*Math.min(1,u/5.5):0,g=Math.min(1,(a-i)/11),v=Math.exp(-((n/5.4)**2))*Je(2.4,9.3,s)*1.22*Un.uSlump.value*(1-.9*g),m=1-.72*Je(1.2,3.8,o);return r.set(n,s+.85*f*h*c-v*(1+.42*Math.min(o,1.6))*(.35+.65*m),t*(l+Mf*f*h*c)+v*m)}var Ey=`attribute float side; uniform float uXL, uXR, uSlump;
vec3 bagD(vec3 p, float s){ if (s == 0.) return p; float zz = p.z * s, w = smoothstep(4., 8.3, p.y), f = 1. - clamp(zz / 3.75, 0., 1.), L = max((uXR - uXL) * .5, 1e-4), q = (p.x - (uXL + uXR) * .5) / L;
 float pr = uXR > uXL ? sqrt(clamp(1. - q * q, 0., 1.)) * min(1., L / 5.5) : 0., o = min(1., (uXR - uXL) / 11.), k = exp(-(p.x / 5.4) * (p.x / 5.4)) * smoothstep(2.4, 9.3, p.y) * 1.22 * uSlump * (1. - .9 * o), h = 1. - .72 * smoothstep(1.2, 3.8, p.z);
 return vec3(p.x, p.y + .85 * pr * w * f - k * (1. + .42 * min(p.z, 1.6)) * (.35 + .65 * h), s * (zz + ${Mf.toFixed(2)} * pr * w * f) + k * h); }
vec3 bagN(vec3 p, vec3 n, float s){ if (s == 0.) return n; vec3 a = normalize(abs(n.y) < .9 ? cross(n, vec3(0., 1., 0.)) : cross(n, vec3(1., 0., 0.))), b = cross(n, a), c = bagD(p, s); return normalize(cross(bagD(p + a * .04, s) - c, bagD(p + b * .04, s) - c)); }
`;function Ii(e,t={}){return e.onBeforeCompile=r=>{Object.assign(r.uniforms,Un,t.uniforms||{}),r.vertexShader=Ey+(t.vpre||"")+`
`+r.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = bagN(position, normal, side);").replace("#include <begin_vertex>",`vec3 transformed = bagD(position, side); ${t.vert||""}`),t.fpre&&(r.fragmentShader=t.fpre+`
`+r.fragmentShader);for(let[i,a]of t.frag||[])r.fragmentShader=r.fragmentShader.replace(i,a);e.userData.shader=r},e.customProgramCacheKey=()=>"flex"+(t.key||""),e}var bf=[["#include <aomap_fragment>",`vec3 mr = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix); float mb = smoothstep(-.55, .25, mr.y) * mix(.38, 1., smoothstep(.10, .24, abs(mr.x * .9 + mr.z * .35 - .12))) + .35 * smoothstep(.55, .95, mr.y);
  reflectedLight.indirectSpecular *= mix(vec3(.16, .115, .07), vec3(1.22, 1.18, 1.1), clamp(mb, 0., 1.));`]],Sf=e=>(e.onBeforeCompile=t=>{for(let[r,i]of bf)t.fragmentShader=t.fragmentShader.replace(r,i)},e.customProgramCacheKey=()=>"polish",e),Ay=["#include <lights_fragment_begin>",`float kSh = 1.;
`+re.lights_fragment_begin.replace(/directLight\.color \*= (\( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*);/,"kSh = $1; directLight.color *= kSh;")],Cy={vpre:"attribute float ao; varying float vAO;",vert:"vAO = ao;",fpre:"varying float vAO;",frag:[["#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vAO; reflectedLight.indirectSpecular *= mix(.35, 1., vAO); reflectedLight.directSpecular *= smoothstep(0., .5, vAO);"]]},Ry=async e=>new Uint8Array(await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),ou=async e=>{let t=new Image,r=URL.createObjectURL(e);return t.src=r,await t.decode(),URL.revokeObjectURL(r),t};function Py(e,t){let r=0,i=n=>{let s=new Int32Array(n),o=0;for(let l=0;l<n;l++){let h=e[r+l]|e[r+n+l]<<8;o+=h>>>1^-(h&1),s[l]=o}return r+=n*2,s},a={};for(let n of t){let s=n.v,o=n.r.map(()=>i(s)),l=new Float32Array(s*3),h=new Float32Array(s*2),c=new Float32Array(s*3),u=n.r.map(([S,T],E)=>[S,T/(E<3?16383:8191)]),d=i(s),f=i(s),g=e.slice(r,r+s),v=new Float32Array(s);r+=s;for(let S=0;S<s;S++){for(let M=0;M<3;M++)l[S*3+M]=u[M][0]+o[M][S]*u[M][1];h[S*2]=u[3][0]+o[3][S]*u[3][1],h[S*2+1]=u[4][0]+o[4][S]*u[4][1],v[S]=e[r+S]-1;let T=d[S]/1023,E=f[S]/1023,b=1-Math.abs(T)-Math.abs(E);if(b<0){let M=T;T=(1-Math.abs(E))*(M<0?-1:1),E=(1-Math.abs(M))*(E<0?-1:1)}let P=Math.hypot(T,E,b)||1;c[S*3]=T/P,c[S*3+1]=E/P,c[S*3+2]=b/P}r+=s;let m=n.i,p=s<65536?new Uint16Array(m):new Uint32Array(m),w=0;for(let S=0;S<m;S++){let T=e[r+S]|e[r+m+S]<<8,E=w+1-(T>>>1^-(T&1));p[S]=E,E>w&&(w=E)}r+=m*2;let _=new Oe;for(let[S,T,E,b]of[["position",l,3],["normal",c,3],["uv",h,2],["side",v,1],["ao",g,1,!0]])_.setAttribute(S,new Ae(T,E,b));_.setIndex(new Ae(p,1)),_.computeBoundingSphere(),_.boundingSphere.radius+=4,a[n.name]=_}return a}var Iy=typeof createImageBitmap=="function"&&(!/^Apple/.test(navigator.vendor)||+(/Version\/(\d+)/.exec(navigator.userAgent)?.[1]||0)>=17),au=async e=>{let t=new xn;try{if(!Iy)throw 0;t.image=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t.flipY=!1}catch{t.image=await ou(e),t.flipY=!0}return t.needsUpdate=!0,t};async function wf(e,t){let r=Math.min(8,t.capabilities.getMaxAnisotropy()),i=async(Te,G,Me=!0)=>{let H=await au(await e[Te+".avif"]);return G&&(H.colorSpace=Qe),Me&&(H.wrapS=H.wrapT=yi),H.anisotropy=r,H},[a,n,s,o,l,h,c]=await Promise.all([e["bag.json"].then(Te=>Te.text()).then(JSON.parse),e["bag.bin"].then(Ry),i("stripes",!1,!1),i("hair"),i("leather"),i("twill"),i("cloth")]),u=Py(n,a.parts),d=new Ze;d.name="bag";let f={leather:new Ke({color:723466,roughness:.46,clearcoat:.4,clearcoatRoughness:.3,normalMap:l,normalScale:new bt(.32,.32)}),thread:new He({color:1052431,roughness:.62}),threadTan:new He({color:15324846,roughness:.75}),gold:new He({color:15123843,metalness:1,roughness:.13,envMapIntensity:1.25}),teeth:new He({color:15324064,metalness:1,roughness:.22,envMapIntensity:1.35}),tape:new He({color:789516,roughness:.92,side:Xe,normalMap:h,normalScale:new bt(.8,.8)}),lining:new He({color:15127476,roughness:.88,normalMap:c,normalScale:new bt(.8,.8)})};l.repeat.set(.42,.42),h.repeat.set(.9,.9),c.repeat.set(1/2.4,1/2.4);let g=Te=>{let G=Te.attributes.position,Me=new Float32Array(G.count*2);for(let H=0;H<G.count;H++)Me[H*2]=G.getZ(H),Me[H*2+1]=G.getX(H)+G.getY(H);Te.setAttribute("uv",new Ae(Me,2))};g(u.ridge),g(u.base);let v=Ii(new Po({depthPacking:Kh}),{key:"depth"}),m=(Te,G,Me={})=>{let H=new Re(u[Te],G);return H.name=Te,H.castShadow=Me.cast??!0,H.receiveShadow=!0,H.customDepthMaterial=v,H.userData.tap=Me.tap||Te,d.add(H),H},p={uStripe:{value:s},uHair:{value:o},uKey:{value:Dt(0,1,0)},uKeyC:{value:new ie(1,.95,.88)}},w=Te=>({key:"hide"+Te,uniforms:p,vpre:`attribute float ao; varying float vAO, vShell, vSide; varying vec2 vHide; varying vec3 vT; ${Te?"attribute float shell;":""}`,vert:`vAO = ao; vHide = uv; vSide = side; ${Te?"vShell = shell;":"vShell = 0.;"}
      float az = abs(position.z); float fur = max(smoothstep(1.16, 1.42, az), smoothstep(4.62, 4.2, position.y)) * smoothstep(.12, .5, position.y);
      float cn = exp(-(pow((abs(position.x) - 7.9) / 1.2, 2.) + pow((position.y - 8.7) / 1.1, 2.) + pow((az - 2.3) / 1., 2.)));
      transformed += objectNormal * vShell * (.19 + .16 * cn) * fur;
      vT = normalize(normalMatrix * (bagD(position + vec3(0., -.05, 0.) * (1. - abs(normal.y)) + vec3(0., 0., side * .05) * abs(normal.y), side) - bagD(position, side)));`,fpre:`varying float vAO, vShell, vSide; varying vec2 vHide; varying vec3 vT; uniform sampler2D uStripe, uHair; uniform vec3 uKey, uKeyC; float hR, hG, hTan;
`,frag:[["#include <map_fragment>",`
        vec2 hp = vHide; hp.x += .20 * sin(hp.y * .8 + 1.6 * sin(hp.x * .4)) + .10 * sin(hp.y * 1.9 + hp.x * 1.1) + .05 * sin(hp.y * 4.1 - hp.x * 2.3);
        vec2 hq = vec2(hp.x, -(hp.y + vShell * .30)) / 3.1; vec3 hr = texture2D(uHair, hq).rgb; hR = hr.r; hG = hr.g; float cl = texture2D(uHair, hq * .21 + .37).r;
        if (vShell > 0. && hR < vShell * .92) discard;
        vec2 su = vec2(vHide.x + (hG - .5) * .15 + (cl - .5) * .10, vHide.y + hr.b * .55 - .2); su = vec2((11.68 - su.x) / 23.36, clamp(su.y / 12.13, .004, .996) * .5); su.y = vSide > 0. ? 1. - su.y : .5 - su.y;
        float sd = (texture2D(uStripe, su).r - .5) * 1.8; hTan = smoothstep(-.02, .02, sd);
        vec3 tanC = mix(vec3(.46, .30, .145), vec3(.86, .665, .42), hG * .75 + hr.b * .25), blkC = mix(vec3(.0105, .0095, .0088), vec3(.088, .078, .070), hG * hG * hG);
        diffuseColor.rgb = mix(blkC, tanC, hTan) * mix(mix(.22, .50, hTan), mix(1.35, 1.12, hTan), smoothstep(.10, .85, hR + vShell * .22)) * mix(.93, 1.05, cl);`],["#include <roughnessmap_fragment>","float roughnessFactor = mix(.50, .62, hTan);"],["#include <normal_fragment_maps>",`
        vec3 T_ = normalize(vT), B_ = normalize(cross(normal, T_)); float slope = (texture2D(uHair, hq + vec2(1.2 / 1024., 0.)).r - texture2D(uHair, hq - vec2(1.2 / 1024., 0.)).r);
        float near_ = clamp(1.6 - length(fwidth(hq)) * 420., 0., 1.); normal = normalize(normal - B_ * slope * mix(2.4, 1.5, hTan) * near_ + T_ * (.30 + .18 * (hG - .5)));`],Ay,["#include <aomap_fragment>",`
        float a_ = mix(.25, 1., vAO); reflectedLight.indirectDiffuse *= a_; reflectedLight.indirectSpecular *= a_ * mix(.16 + .75 * hG * hG * smoothstep(.2, .8, hR), .42, hTan);
        vec3 Hh = normalize(uKey + normalize(vViewPosition)); float th = dot(normalize(T_ + normal * (.22 + .3 * (hG - .5))), Hh); float kk = pow(max(0., 1. - th * th), 34.) * smoothstep(-.1, .5, dot(geometryNormal, uKey));
        reflectedLight.directSpecular = reflectedLight.directSpecular * .35 + uKeyC * kk * mix(.10, 1., kSh) * mix(.026 + .13 * hG * hG * hG, .05 + .08 * hG, hTan) * smoothstep(.1, .8, hR) * a_;`]]}),_=m("hide",Ii(new He({roughness:.55,envMapIntensity:1}),w(0)),{tap:"hide"});_.material.shadowSide=Xe;let S=9,T=new al;T.index=u.hide.index;for(let Te in u.hide.attributes)T.setAttribute(Te,u.hide.attributes[Te]);T.instanceCount=S,T.setAttribute("shell",new Vr(Float32Array.from({length:S},(Te,G)=>(S-G)/S),1)),T.boundingSphere=u.hide.boundingSphere;let E=Ii(new He({roughness:.55}),w(1)),b=new Re(T,E);b.name="fur",b.receiveShadow=!0,b.raycast=()=>{},d.add(b);let P=(Te,G)=>Ii(Te,{...Cy,key:G});m("trim",P(Object.assign(f.leather.clone(),{side:Xe}),"l")),m("ridge",P(f.leather.clone(),"l")),m("base",P(f.leather.clone(),"l")),m("tape",P(f.tape,"t"),{tap:"zip"}),m("teeth",Ii(f.teeth,{key:"g",frag:bf}),{tap:"zip",cast:!1}),m("stitch",Ii(f.thread,{key:"p"}),{cast:!1});let M=[],x=(Te={})=>({key:"in"+(Te.key||""),vpre:"attribute float ao; varying float vAO;",vert:"vAO = ao;",fpre:"varying float vAO; uniform float uXL, uXR;",frag:[...Te.frag||[],["#include <aomap_fragment>",`
    float in_ = clamp(vAO, 0., 1.) * mix(.35, 1., clamp((uXR - uXL) / 14., 0., 1.)); vec3 deep = pow(vec3(max(in_, .02)), ${Te.warm?"vec3(.70, .82, 1.02)":"vec3(1.)"});
    reflectedLight.indirectDiffuse *= deep * ${Te.gain||"1."}; reflectedLight.indirectSpecular *= in_ * in_ * ${Te.spec||".5"}; reflectedLight.directDiffuse *= ${Te.warm?"vec3(1.04, .98, .92)":"vec3(1.)"} * smoothstep(.0, .35, vAO);`]]}),U=x({key:"cloth",warm:!0,gain:"vec3(1.36, 1.28, 1.30)",spec:".25",frag:[["#include <map_fragment>","vec3 cl_ = texture2D(normalMap, vNormalMapUv).xyz; float bl_ = texture2D(normalMap, vNormalMapUv * .043 + .31).z; diffuseColor.rgb *= mix(vec3(.60, .56, .50), vec3(1.20, 1.19, 1.17), cl_.z) * mix(.92, 1.06, bl_);"],["#include <normal_fragment_maps>","vec3 mapN = vec3((cl_.xy * 2. - 1.) * normalScale, 1.); normal = normalize(tbn * mapN);"]]}),z=Ii(f.lining,U);z.side=z.shadowSide=Xe;let V=(Te,G,Me)=>{let H=m(Te,G,Me);return M.push(H),H};V("lining",z),V("pocket",z),V("stitch_tan",Ii(f.threadTan,x({key:"t",warm:!0,gain:"1.2"})),{cast:!1}),V("stitch_label",Ii(new He({color:657672,roughness:.6}),x({key:"k"})),{cast:!1});let B=document.createElement("canvas");B.width=1024,B.height=484;let q=B.getContext("2d");q.fillStyle="#1b1710",q.fillRect(0,0,1024,484),q.fillStyle="#b98f45";let W=(Te,G,Me,H,fe)=>{q.font=`${fe} ${Me}px "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif`;let ye=[...Te].map(J=>q.measureText(J).width+H),it=512-(ye.reduce((J,de)=>J+de)-H)/2;q.textAlign="left",[...Te].forEach((J,de)=>{q.fillText(J,it,G),it+=ye[de]})};W("VERAFIED",258,84,17,500),W("NEW YORK",322,40,8,500);let pe=new Gr(B);pe.colorSpace=Qe,pe.anisotropy=r;let X=l.clone();X.repeat.set(1.5,.7),X.needsUpdate=!0,V("label",Ii(new Ke({map:pe,roughness:.5,clearcoat:.25,clearcoatRoughness:.45,normalMap:X,normalScale:new bt(.25,.25)}),x({key:"lab",spec:".8"})));let Ne=a.zip,et=a.len,Mt=a.end;return{root:d,M:f,geo:u,hide:_,fur:b,sg:T,SH:S,inside:M,zipAt:(Te,G=Dt(0,0,0))=>{let Me=1;for(;Me<Ne.length-1&&Ne[Me][0]<Te;)Me++;let H=Ne[Me-1],fe=Ne[Me],ye=Be((Te-H[0])/(fe[0]-H[0]));return G.set(ne(H[1],fe[1],ye),ne(H[2],fe[2],ye),0)},LZ:et,END:Mt,hideU:p,tex:{leather:l,twill:h}}}var Ef=Dt(0,0,1);function _l(e,t,r,{closed:i=!0,planar:a=!0,uv:n=.5}={}){let s=t.length,o=i?s+1:s,l=new Float32Array(e*o*3),h=new Float32Array(e*o*3),c=new Float32Array(e*o*2),u=[];for(let S=0;S<e-1;S++)for(let T=0;T<o-1;T++){let E=S*o+T,b=E+1,P=E+o;u.push(E,P,b,b,P,P+1)}let d=new Oe;d.setAttribute("position",new Ae(l,3)),d.setAttribute("normal",new Ae(h,3)),d.setAttribute("uv",new Ae(c,2)),d.setIndex(u);let f=new Re(d,r);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let g=t.map((S,T)=>{let E=t[(T+s-1)%s],b=t[(T+1)%s],P=b[1]-E[1],M=-(b[0]-E[0]),x=Math.hypot(P,M)||1;return[P/x,M/x]});t.reduce((S,T,E)=>{let b=t[(E+1)%s];return S+T[0]*b[1]-b[0]*T[1]},0)<0&&g.forEach(S=>{S[0]*=-1,S[1]*=-1});let v=Dt(0,0,0),m=Dt(0,0,0),p=Dt(0,0,0),w=Dt(0,1,0),_=null;return f.userData.shape=(S,T)=>{let E=0;w.set(0,1,0);for(let b=0;b<e;b++){v.copy(S[Math.min(e-1,b+1)]).sub(S[Math.max(0,b-1)]).normalize(),a?(p.copy(Ef),m.crossVectors(v,p).normalize()):(b===0&&(w.set(0,1,0),Math.abs(v.y)>.9&&w.set(1,0,0)),m.copy(w).addScaledVector(v,-w.dot(v)).normalize(),w.copy(m),p.crossVectors(v,m)),b&&(E+=S[b].distanceTo(S[b-1]));let P=T?T(b/(e-1)):1;for(let M=0;M<o;M++){let x=t[M%s],U=g[M%s],z=(b*o+M)*3;for(let[V,B]of[["x",0],["y",1],["z",2]])l[z+B]=S[b][V]+(m[V]*x[0]+p[V]*x[1])*P,h[z+B]=m[V]*U[0]+p[V]*U[1];c[(b*o+M)*2]=E*n,c[(b*o+M)*2+1]=M/s*1.6*n}}if(_===null){let b=Dt(l[0],l[1],l[2]),P=Dt(l[o*3],l[o*3+1],l[o*3+2]),M=Dt(l[3],l[4],l[5]);if(_=P.sub(b).cross(M.sub(b)).dot(Dt(h[0],h[1],h[2]))<0,_){let x=d.index.array;for(let U=0;U<x.length;U+=3){let z=x[U];x[U]=x[U+1],x[U+1]=z}d.index.needsUpdate=!0}}d.attributes.position.needsUpdate=d.attributes.normal.needsUpdate=d.attributes.uv.needsUpdate=!0,d.boundingSphere=null},f}var Tf=(e,t)=>Array.from({length:t},(r,i)=>[e*Math.cos(i/t*2*Math.PI),e*Math.sin(i/t*2*Math.PI)]);function Af(e,t){let{M:r,root:i,zipAt:a,LZ:n,END:s}=e,o=new Ze;i.add(o);let l=Sf(new He({color:16045467,metalness:1,roughness:.07,envMapIntensity:1.8})),h=new Ke({color:789259,roughness:.44,clearcoat:.35,clearcoatRoughness:.35,normalMap:e.tex.leather,normalScale:new bt(.35,.35)}),c=(C,A,Z,F,te=0,N=0,ut=0)=>{let Ve=new Re(A,Z);return Ve.position.set(te,N,ut),Ve.castShadow=Ve.receiveShadow=!0,Ve.userData.tap=F,C.add(Ve),Ve},u=84,d=[];for(let C=0;C<=14;C++){let A=-(Math.PI-.4)+C/14*2*(Math.PI-.4);d.push([.245*Math.cos(A),.245*Math.sin(A)])}d.push([-.32,.068],[-.42,.058],[-.435,0],[-.42,-.058],[-.32,-.068]);let f=[[7.72,-.45],[7.7,.3],[7.42,1.75],[6.15,4],[4.05,6.9],[1.75,9.3],[0,9.95]],g=[[7.72,-.45],[7.9,.3],[8.12,1.75],[7.65,3.9],[6,5.85],[3.3,7.15],[0,7.5]],v=new sl(.036,.036,.2,6,1);v.rotateZ(Math.PI/2);let m=[1,-1].map(C=>{let A=new Ze;A.position.set(0,8.95,2.2*C),o.add(A);let Z=_l(u,d,h);Z.userData.tap="handle",A.add(Z);let F=74,te=new Hr(v,r.threadLine||=new He({color:1644567,roughness:.6}),F*2);return te.frustumCulled=!1,A.add(te),{g:A,tube:Z,st:te,ns:F,sd:C}}),p=C=>{let A=f.map(([F,te],N)=>[ne(g[N][0],F,C),ne(g[N][1],te,C)]),Z=[...A.map(([F,te])=>Dt(F,te,0)),...A.slice(0,-1).reverse().map(([F,te])=>Dt(-F,te,0))];return new ri(Z,!1,"centripetal").getSpacedPoints(u-1)},w=new ee,_=Dt(0,0,0),S=Dt(0,0,0),T=-1,E=[];function b(C,A){let Z=Be((Un.uXR.value-Un.uXL.value)/14);for(let te of m){let N=Oo(Dt(7.7,8.9,2.2*te.sd),te.sd,Dt(0,0,0));te.g.position.set(0,N.y,N.z),te.g.rotation.x=te.sd>0?ne(.16+Z*1.05,-.21,C)+A:ne(-.1-Z*.75,.21,C)+A}if(Math.abs(C-T)<1e-4)return;T=C;let F=p(C);E=F;for(let te of m){te.tube.userData.shape(F);for(let N=0;N<te.ns;N++){let ut=(N+1.5)/(te.ns+2)*(u-1),Ve=Math.floor(ut),lt=ut-Ve;_.lerpVectors(F[Ve],F[Ve+1],lt),S.subVectors(F[Ve+1],F[Ve]).normalize();let Et=-S.y,Rt=S.x,Lt=Et*(0-_.x)+Rt*(3-_.y)>0?1:-1;for(let Bt of[0,1])w.makeBasis(S,Dt(Et,Rt,0),Ef).setPosition(_.x+Et*Lt*.36,_.y+Rt*Lt*.36,Bt?.058:-.058),te.st.setMatrixAt(N*2+Bt,w)}te.st.instanceMatrix.needsUpdate=!0}}let P=(C,A,Z)=>{let F=new es;return F.moveTo(-C/2+Z,-A/2),F.lineTo(C/2-Z,-A/2),F.quadraticCurveTo(C/2,-A/2,C/2,-A/2+Z),F.lineTo(C/2-.05,A/2-Z),F.quadraticCurveTo(C/2-.05,A/2,C/2-.05-Z,A/2),F.lineTo(-C/2+.05+Z,A/2),F.quadraticCurveTo(-C/2+.05,A/2,-C/2+.05,A/2-Z),F.lineTo(-C/2,-A/2+Z),F.quadraticCurveTo(-C/2,-A/2,-C/2+Z,-A/2),F},M=new ws(P(.66,.92,.16),{depth:.1,bevelThickness:.04,bevelSize:.04,bevelSegments:3,curveSegments:8}),x=(C,A,Z)=>{let F=new ri([Dt(-C,-A+C,0),Dt(-C,A-C,0),Dt(-C*.7,A-C*.3,0),Dt(0,A,0),Dt(C*.7,A-C*.3,0),Dt(C,A-C,0),Dt(C,-A+C,0),Dt(C*.7,-A+C*.3,0),Dt(0,-A,0),Dt(-C*.7,-A+C*.3,0)],!0);return new Zs(F,48,Z,10,!0)},U=new es;{let C=[[0,.12],[1.12,-1.78],[-1.12,-1.78]],A=.1;C.forEach((F,te)=>{let N=C[(te+1)%3],ut=C[(te+2)%3],Ve=(Rt,Lt)=>{let Bt=Math.hypot(Lt[0]-Rt[0],Lt[1]-Rt[1]);return[(Lt[0]-Rt[0])/Bt,(Lt[1]-Rt[1])/Bt]},lt=Ve(F,ut),Et=Ve(F,N);te?U.lineTo(F[0]+lt[0]*A,F[1]+lt[1]*A):U.moveTo(F[0]+lt[0]*A,F[1]+lt[1]*A),U.quadraticCurveTo(F[0],F[1],F[0]+Et[0]*A,F[1]+Et[1]*A)});let Z=new Pi;Z.absarc(0,-.27,.105,0,7,!1),U.holes.push(Z)}let z=new ws(U,{depth:.09,bevelThickness:.035,bevelSize:.035,bevelSegments:4,curveSegments:10});z.translate(0,0,-.045);let V=new Ss([[0,.06],[.2,.06],[.235,.02],[.24,-.04],[.24,-1.86],[.235,-1.92],[.2,-1.96],[0,-1.96]].map(([C,A])=>new bt(C,A)).reverse(),36),B=[-1,1].map(C=>{let A=new Ze,Z=c(A,M,l,"zip");o.add(A),e.inside.push(c(A,M,l,"zip",0,0,-.42)),c(A,new ts(.2,.5,.16),l,"zip",0,0,.2),c(A,new Ts(.2,.062,10,20,Math.PI),l,"zip",0,0,.22).rotation.set(Math.PI/2,Math.PI/2,0);let F=new Ze;o.add(F);let te=c(F,x(.17,.36,.052),l,"zip",0,-.24,0),N=new Ze;N.position.set(0,-.5,0),F.add(N);let ut=c(N,x(.13,.27,.045),l,"zip",0,0,0);return ut.rotation.y=Math.PI/2,c(N,C<0?z:V,l,"zip",0,C<0?-0:-.3,0),c(N,new Wr(1.3,8,6),new Ri({visible:!1}),"zip",0,-1,.3),{g:A,piv:F,pull:N,dir:C,q:0,v:0,a:0,lastX:null}}),q=Dt(0,0,0),W=Dt(0,0,0),pe=Dt(0,0,0),X=Dt(0,0,0),Ne=Dt(0,0,0),et=Dt(0,0,0),Mt=Dt(0,0,0),Te=new ee,G=(C,A)=>(a(C,A),Oo(A,1,A)),Me=!0;function H(C,A,Z){for(let N of B){let ut=n/2+N.dir*-.56,Ve=N.dir<0?n-s-.62:s+.62;N.at=ne(ut,Ve,C)}let F=a(B[0].at,q).x,te=a(B[1].at,W).x;C>.002?(Un.uXL.value=Math.min(F+.35,0),Un.uXR.value=Math.max(te-.35,0)):Un.uXL.value=Un.uXR.value=0;for(let N of B){G(N.at,q),G(Be(N.at-.3,0,n),W),G(Be(N.at+.3,0,n),pe),pe.sub(W).normalize(),N.dir>0&&pe.negate();let ut=a(N.at,W),Ve=Oo(W,1,Dt(0,0,0)),lt=Oo(a(N.at,W),-1,Dt(0,0,0));Ve.add(lt).multiplyScalar(.5);let Et=Math.exp(-((Ve.x/5)**2))*(1-C*.9);X.set(-pe.y*(N.dir<0?1:-1),pe.x*(N.dir<0?1:-1),0),X.y<0&&Math.abs(Ve.x)<8.4&&X.negate(),Math.abs(Ve.x)>=8.4&&X.x*Ve.x<0&&X.negate(),X.z+=Et*.42,X.addScaledVector(pe,-X.dot(pe)).normalize(),Mt.crossVectors(pe,X),Te.makeBasis(Mt,pe,X).setPosition(Ve.x+X.x*.1,Ve.y+X.y*.1,Ve.z+X.z*.1),N.g.matrixAutoUpdate=!1,N.g.matrix.copy(Te);let Rt=Je(7.2,8.7,Math.abs(Ve.x)),Lt=Math.sign(Ve.x)||1,Bt=.1+.37*Un.uSlump.value,Ht=Math.sqrt(1-Bt*Bt);Ne.set(Lt*Rt*.1,-ne(Bt,1,Rt),ne(Ht,0,Rt)).normalize(),et.set(Lt*Rt,ne(Ht,.1,Rt),ne(Bt,0,Rt)).normalize(),et.addScaledVector(Ne,-et.dot(Ne)).normalize();let wt=Me?0:(Ve.x-N.lastX)/Math.max(A,.004);N.lastX=Ve.x;let ui=Be((wt-(N.pv||0))*.05,-3,3);N.pv=wt,N.v+=(-N.a*70-N.v*3.2-ui*14+Z*60)*A,N.a=Be(N.a+N.v*A,-1.1,1.1),Mt.crossVectors(Ne,et).negate(),Te.makeBasis(Mt,W.copy(Ne).negate(),et),N.piv.quaternion.setFromRotationMatrix(Te),N.piv.position.copy(Ve).addScaledVector(X,.44),N.piv.rotateZ(N.a*.7+N.dir*.05),N.pull.rotation.z=N.a*.5,N.pull.rotation.x=-.06,N.pull.rotation.y=Rt*N.dir*.5+N.a*.3}Me=!1}let fe=[[-.05,.42],[-.03,.22],[-.03,-.22],[-.05,-.42],[.05,-.42],[.06,-.22],[.06,.22],[.05,.42]].map(([C,A])=>[C,A]);for(let C of[1,-1]){let A=new ri([[9.02,5.62],[9.24,5.66],[9.58,5.66],[9.8,5.44],[9.72,5.14],[9.42,5],[9.2,5.02],[9,5]].map(([F,te])=>Dt(C*F,te,0)),!1,"centripetal").getSpacedPoints(27),Z=_l(28,fe,h);Z.userData.shape(A),Z.userData.tap="strap",o.add(Z)}let ye=new Ze;t.scene.add(ye);let it=.215,J=100,de=9,Q=[[-13.6,-1.2],[-15.5,-7.5],[-8,-11.5],[1.5,-9],[10.5,-12.8],[17.5,-8],[18,2.5],[11.5,10.2],[3,8.8],[-4.5,11.4],[-9.6,9.4],[-5.5,6.6],[3.5,6.9],[11.6,5.4],[13.2,1.2]],Ge=new ri([Dt(-10.9,5,0),Dt(-11.7,2.4,-.2),...Q.map(([C,A])=>Dt(C,it,A)),Dt(11.7,2.4,.3),Dt(10.9,5,0)],!1,"centripetal").getSpacedPoints(J-1),D=107/(J-1),k=Ge.map(C=>C.clone()),Ee=Ge.map(C=>C.clone()),rt=[-1,1].map(C=>{let A=Array.from({length:de},(Z,F)=>Dt(C*(11.7+F*.9),Math.max(it,2.4-F*.7),.6+F*.35*(C>0?1:-.4)));return{s:C,X:A,O:A.map(Z=>Z.clone())}}),We=_l((J-1)*2+1,Tf(it,10),h,{planar:!1});We.userData.tap="strap",ye.add(We);let yt=rt.map(()=>{let C=_l(de*2+6,Tf(it,10),h,{planar:!1});return C.userData.tap="strap",ye.add(C),C}),dt=new Ss([[0,-1.18],[.22,-1.18],[.262,-1.14],[.27,-1.08],[.27,.06],[.25,.1],[.2,.1]].map(([C,A])=>new bt(C,A)),28),se=[0,1].map(()=>c(ye,new Ts(.66,.105,14,40),l,"strap")),L=[0,1].map(()=>c(ye,dt,l,"strap")),y=[0,1].map(()=>{let C=new Ze;for(let Z=0;Z<3;Z++)c(C,new Ts(.37,.215,12,26),h,"strap",0,(Z-1)*.385,0).rotation.set(Math.PI/2+.1,.08*(Z-1),0);let A=c(C,new nl(.2,.75,4,10),h,"strap",.28,0,.42);return A.rotation.z=.5,ye.add(C),C}),I=[Dt(0,0,0),Dt(0,0,0)],ce=3,ue=1,$=1,Se=0,Ce=0,at=0,gt=46,tt=53,mt=2.7,ot={k:0,want:0,held:!1,at:Dt(0,0,0),from:Dt(0,0,0),off:[],arc:[],up:!1},St=52.8,_t=6.2,At=Dt(0,0,0),Ct=Dt(2.5,it,17.5);for(let C=gt;C<=tt;C++){let A=(C-(gt+tt)/2)*D/mt;ot.arc.push(Dt(Math.sin(A)*mt,(Math.cos(A)-1)*mt,0)),ot.off.push(Dt(0,0,0))}let qt=Dt(0,0,0);function Y(C,A,Z,F){if(ot.want=C,C&&!ot.held){ot.held=!0,ot.up=!0,ot.k=0,ot.from.set(0,0,0);for(let lt=gt;lt<=tt;lt++)ot.from.addScaledVector(k[lt],1/(tt-gt+1));for(let lt=gt;lt<=tt;lt++)ot.off[lt-gt].copy(k[lt]).sub(ot.from)}if(!ot.held)return 0;let te=ot.k;!C&&ot.up&&(ot.up=!1,At.copy(Ct),te>.98&&ot.from.copy(Ct),ot.off.forEach((lt,Et)=>lt.set(ot.arc[Et].x,0,-ot.arc[Et].y*1.3))),C&&!ot.up&&(ot.up=!0),C||ot.from.lerp(At,1-Math.exp(-A*7)),ot.k=Be(ot.k+(C?A/2:-A/2.1));let N=ot.k,ut=1-(1-N)**2.6,Ve=5.32+St+_t;if(!C&&N<=0){ot.held=!1;for(let lt=gt;lt<=tt;lt++)Ee[lt].copy(k[lt]);return 0}return ot.at.set(ne(ot.from.x,F,Je(.08,.72,N)),ne(ot.from.y,Ve,C?ne(Je(0,1,N),ut,.5):Je(0,1,N)),ne(ot.from.z,0,Je(.22,.82,N))),Math.max(0,ot.at.y)}function pt(){let C=Je(0,.4,ot.k),A=Math.cos(ot.yaw||0),Z=Math.sin(ot.yaw||0);for(let F=gt;F<=tt;F++){let te=ot.arc[F-gt],N=ot.off[F-gt];k[F].set(ot.at.x+ne(N.x,te.x*A,C),Math.max(it,ot.at.y+ne(N.y,te.y,C)),ot.at.z+ne(N.z,-te.x*Z,C))}}let je=(C,A,Z)=>{let F=C.distanceTo(A);F>Z&&C.lerp(A,1-Z/F)},nt=(C,A,Z)=>{C.y<it&&(C.y=it,A.x=ne(C.x,A.x,Z),A.z=ne(C.z,A.z,Z),A.y=C.y)},xt=(C,A)=>{if(C.y>at+9||C.y<at)return;let Z=9.15+A,F=3.72+A,te=Z-Math.abs(C.x),N=F-Math.abs(C.z);te>0&&N>0&&(N<te?C.z=Math.sign(C.z||1)*F:C.x=Math.sign(C.x)*Z)},ft=(C,A,Z,F,te)=>{let N=A.x-C.x,ut=A.y-C.y,Ve=A.z-C.z,lt=Math.hypot(N,ut,Ve)||1e-6,Et=(lt-Z)/lt/(F+te);C.x+=N*Et*F,C.y+=ut*Et*F,C.z+=Ve*Et*F,A.x-=N*Et*te,A.y-=ut*Et*te,A.z-=Ve*Et*te},Ut=1/150;function kt(C){let A=C/Ut;Ut=C;let Z=(F,te,N)=>{N*=A;let ut=(F.x-te.x)*N,Ve=(F.y-te.y)*N,lt=(F.z-te.z)*N;te.copy(F),F.x+=ut,F.y+=Ve-981*C*C,F.z+=lt};for(let F=1;F<J-1;F++)Z(k[F],Ee[F],.985);for(let F of rt)for(let te=0;te<de;te++)Z(F.X[te],F.O[te],.985);for(let F=0;F<14;F++){if(k[0].copy(I[0]),k[J-1].copy(I[1]),ot.held&&pt(),F&1)for(let N=J-2;N>=0;N--)ft(k[N],k[N+1],D,N===0?0:1,N+1===J-1?0:1);else for(let N=0;N<J-1;N++)ft(k[N],k[N+1],D,N===0?0:1,N+1===J-1?0:1);for(let N=0;N<J-2;N++){let ut=k[N],Ve=k[N+2],lt=ut.distanceTo(Ve);lt<D*1.86&&ft(ut,Ve,ne(lt,D*1.86,.35),N===0?0:1,N+2===J-1?0:1)}for(let N=0;N<J-4;N++){if(ot.held&&N<tt&&N+4>gt)continue;let ut=k[N],Ve=k[N+4],lt=ut.distanceTo(Ve);lt<D*3.62&&ft(ut,Ve,ne(lt,D*3.62,.22),N===0?0:1,N+4===J-1?0:1)}let te=(N,ut)=>ot.held&&N<tt&&N+ut>gt;for(let N=0;N<J-9;N++){if(te(N,9))continue;let ut=k[N],Ve=k[N+9],lt=ut.distanceTo(Ve);lt<D*6.2&&ft(ut,Ve,ne(lt,D*6.2,.16),N===0?0:1,N+9===J-1?0:1)}for(let N of rt){let ut=N.s<0?k[ce]:k[J-1-ce];N.X[0].copy(ut),N.X[0].x+=N.s*.12,N.X[0].y-=.28;for(let Ve=0;Ve<de-1;Ve++)ft(N.X[Ve],N.X[Ve+1],.95,Ve?1:0,1);for(let Ve=0;Ve<de-2;Ve++){let lt=N.X[Ve].distanceTo(N.X[Ve+2]);lt<1.78&&ft(N.X[Ve],N.X[Ve+2],ne(lt,1.78,.4),Ve?1:0,1)}}if(F%5===4)for(let N=0;N<J;N++)for(let ut=N+5;ut<J;ut++){let Ve=k[N],lt=k[ut],Et=lt.x-Ve.x,Rt=lt.z-Ve.z;if(Et*Et+Rt*Rt>.2)continue;let Lt=Math.hypot(Et,lt.y-Ve.y,Rt);if(Lt<2*it){let Bt=lt.y>=Ve.y?lt:Ve;Bt.y+=(2*it-Lt)*.5}}for(let N=1;N<J-1;N++)xt(k[N],it),k[N].y<it&&(k[N].y=it);for(let N of rt)for(let ut=1;ut<de;ut++)xt(N.X[ut],it),N.X[ut].y<it&&(N.X[ut].y=it)}if(ot.held){for(let F=1;F<gt;F++){je(k[F],k[gt],(gt-F)*D*1.002),je(k[F],k[0],F*D*1.002);let te=J-1-F;je(k[te],k[tt],(te-tt)*D*1.002),je(k[te],k[J-1],F*D*1.002)}pt()}for(let F=1;F<J-1;F++)k[F].y<it+.01&&(Ee[F].x=ne(k[F].x,Ee[F].x,.55),Ee[F].z=ne(k[F].z,Ee[F].z,.55),Ee[F].y=k[F].y);for(let F of rt)for(let te=1;te<de;te++)F.X[te].y<it+.01&&(F.O[te].x=ne(F.X[te].x,F.O[te].x,.5),F.O[te].z=ne(F.X[te].z,F.O[te].z,.5),F.O[te].y=F.X[te].y)}let Nt=Dt(0,0,0),Vt=new cn,Zt=Dt(0,1,0),oi=Array.from({length:(J-1)*2+1},()=>Dt(0,0,0)),Xn=(C,A,Z,F,te)=>{for(let N of["x","y","z"])te[N]=(-C[N]+9*A[N]+9*Z[N]-F[N])/16};function zi(){for(let C=0;C<J;C++)oi[C*2].copy(k[C]),C<J-1&&Xn(k[Math.max(0,C-1)],k[C],k[C+1],k[Math.min(J-1,C+2)],oi[C*2+1]);We.userData.shape(oi,ue<1?()=>ue:void 0),rt.forEach((C,A)=>{let Z=C.s,F=Z<0?k[0]:k[J-1],te=Z<0?k[ce]:k[J-1-ce],N=[],ut=de*2+6;Nt.copy(te).sub(F).normalize();let Ve=Dt(-Nt.z,0,Nt.x).normalize(),lt=[F.clone().addScaledVector(Ve,.1),F.clone().lerp(te,.5).addScaledVector(Ve,.42),te.clone().addScaledVector(Ve,.22),...C.X.slice(1)];new ri(lt,!1,"centripetal").getSpacedPoints(ut-1).forEach(ui=>N.push(ui)),yt[A].userData.shape(N,ue<1?()=>ue:void 0),L[A].scale.setScalar(ue),y[A].scale.setScalar(ue),se[A].scale.setScalar(ue);let Et=N[ut-1],Rt=N[ut-4];L[A].position.copy(Et),L[A].quaternion.setFromUnitVectors(Zt,Nt.copy(Rt).sub(Et).normalize()),Nt.copy(k[Z<0?ce+1:J-2-ce]).sub(k[Z<0?ce-1:J-ce]).normalize(),y[A].position.copy(te).addScaledVector(Ve,.1),y[A].quaternion.setFromUnitVectors(Zt,Nt);let Lt=sn[A],Bt=k[Z<0?2:J-3];Nt.copy(Bt).sub(Lt).normalize(),se[A].position.copy(Lt).addScaledVector(Nt,.6);let Ht=Dt(0,0,1).addScaledVector(Nt,-Nt.z).normalize(),wt=Dt(0,0,0).crossVectors(Nt,Ht);Te.makeBasis(Nt,Ht,wt),se[A].quaternion.setFromRotationMatrix(Te)})}let sn=[Dt(0,0,0),Dt(0,0,0)],ls=[Dt(0,0,0),Dt(0,0,0)];function en(){i.updateWorldMatrix(!0,!1),[-1,1].forEach((C,A)=>{sn[A].set(C*9.66,5.32,0).applyMatrix4(i.matrixWorld),Nt.copy(k[C<0?2:J-3]).sub(sn[A]).normalize(),I[A].copy(sn[A]).addScaledVector(Nt,1.18)})}let Sn=!1;function wn(C,A,Z,F=0){at=Z,ot.yaw=F*.35,ot.held&&(Ce=0);let te=A||ot.held?0:1;if(Se+=Be(te-Se,-C/.75,C/.75),ye.visible=Se<.995,!ye.visible)return!1;if(!Sn){for(let Ve=0;Ve<90;Ve++)en(),kt(1/150);Sn=!0,Ce=0}en();let N=0;if(I.forEach((Ve,lt)=>{N+=Ve.distanceTo(ls[lt]),ls[lt].copy(Ve)}),N>.002&&(Ce=0),Ce<60){let Ve=Be(Math.ceil(C*150-.3),1,5),lt=Be(C/Ve,1/400,1/120);for(let Rt=0;Rt<Ve;Rt++)kt(lt);let Et=0;for(let Rt=0;Rt<J;Rt++)Et=Math.max(Et,k[Rt].distanceTo(Ee[Rt]));Ce=Et<.012?Ce+1:0,zi()}let ut=Se*Se*(3-2*Se);return ye.position.set(0,ut*46,-ut*26),ye.rotation.x=-ut*.5,Ce<60||Se>0&&Se<1}let Ei=null,Rn=Dt(0,0,0),Bi=Dt(0,0,0),vn=[Dt(0,0,0),Dt(0,0,0)];function Is(C,A,Z,F=1){if(ue=Math.max(.001,F),i.updateWorldMatrix(!0,!0),!!Ei){if(Se>0){Se=Math.max(0,Se-Z/.75);let te=Se*Se*(3-2*Se);ye.position.set(0,te*46,-te*26),ye.rotation.x=-te*.5}ye.visible=Se<.995&&F>.01;for(let te=0;te<J;te++)k[te].lerpVectors(i.localToWorld(Rn.copy(Ei.X[te])),A[te],C);en(),vn[0].copy(I[0]).sub(k[0]),vn[1].copy(I[1]).sub(k[J-1]);for(let te=0;te<J;te++){let N=te/(J-1);k[te].addScaledVector(vn[0],(1-N)**3).addScaledVector(vn[1],N**3),Ee[te].copy(k[te])}rt.forEach((te,N)=>{let ut=te.s<0?k[ce]:k[J-1-ce];for(let Ve=0;Ve<de;Ve++)i.localToWorld(Rn.copy(Ei.T[N][Ve])),i.worldToLocal(Bi.copy(ut)),Bi.y-=.28+Ve*.93,Bi.x=te.s*Math.max(Math.abs(Bi.x),9.9+Math.min(Ve,3)*.08),Bi.z+=.25*Math.min(Ve,2),i.localToWorld(Bi),te.X[Ve].lerpVectors(Rn,Bi,C),te.O[Ve].copy(te.X[Ve])}),en(),zi(),Ce=0}}let an=()=>{i.updateWorldMatrix(!0,!0),Ei={X:k.map(C=>i.worldToLocal(C.clone())),T:rt.map(C=>C.X.map(A=>i.worldToLocal(A.clone())))}},R=()=>{Ei=null,Ce=0,ue<1&&(ue=1,zi()),ye.visible=Se<.995},K=()=>{let C=0;for(let A of m)for(let Z of E)C=Math.max(C,A.g.position.y+Z.y*Math.cos(A.g.rotation.x));return C};function xe(C){i.updateWorldMatrix(!0,!0);let A={zip:[],handle:[],strap:[]};for(let Z=0;Z<=40;Z++)A.zip.push(G(n*Z/40,Dt(0,0,0)).applyMatrix4(i.matrixWorld));for(let Z of B)for(let F of[-.4,-1.2,-1.9])A.zip.push(Dt(0,F,0).applyMatrix4(Z.piv.matrixWorld));for(let Z of m)for(let F=6;F<u-6;F+=3)A.handle.push(E[F].clone().applyMatrix4(Z.g.matrixWorld));return C&&A.strap.push(...k,...rt[0].X,...rt[1].X),A}return{slide:C=>{for(let A of[...k,...Ee,...rt.flatMap(Z=>[...Z.X,...Z.O])])C(A);Ce=0},handleTop:K,wear:Is,pickUp:an,putDown:R,hand:ot,moveHand:Y,REACH:St,gone:()=>Se,targets:xe,poseHandles:b,poseZip:H,poseCord:wn,sliders:B,wake:()=>{Ce=0},W:ye,handles:m}}function Cf(e){if(e.steady)return e;e.steady=!0;let t=null,r=e.setSize,i=e.setPixelRatio,a=e.getSize,n={width:0,height:0,set(o,l){return this.width=o,this.height=l,this}},s=()=>{if(!t||e.getRenderTarget())return;let[o,l,h]=t,c=e.domElement,u=e.getPixelRatio();t=null,a.call(e,n),!(h===!1&&n.width===o&&n.height===l&&c.width===Math.floor(o*u)&&c.height===Math.floor(l*u))&&r.call(e,o,l,h)};e.setSize=(o,l,h)=>{t=[o,l,h]},e.setPixelRatio=o=>{let l=t;i.call(e,o),t=l||t};for(let o of["render","clear","getSize","getDrawingBufferSize","getViewport"]){let l=e[o];e[o]=(...h)=>(s(),l.apply(e,h))}return e}function Rf(e,t){let r=new il(1300,72);r.rotateX(-Math.PI/2);let i={t:{value:e},spin:{value:t},feet:{value:[Dt(0,0,0),Dt(0,0,0),Dt(0,0,0),Dt(0,0,0)]},on:{value:0}},a=new rl({transparent:!0,depthWrite:!1,toneMapped:!1});a.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=`varying vec3 vG, vW; varying vec4 vC;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vG = position; vW = (modelMatrix * vec4(position, 1.)).xyz; vC = gl_Position;`),s.fragmentShader=`varying vec3 vG, vW; varying vec4 vC; uniform sampler2D t; uniform float spin, on; uniform vec3 feet[4];
float h1(float n){ return fract(sin(n * 127.1) * 43758.5); } float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0., 1.)); }
`+s.fragmentShader.replace("#include <opaque_fragment>",`float shade = 1.;
#if NUM_DIR_LIGHT_SHADOWS > 0
 { DirectionalLightShadow q = directionalLightShadows[0]; shade = getShadow(directionalShadowMap[0], q.shadowMapSize, q.shadowIntensity, q.shadowBias, q.shadowRadius, vDirectionalShadowCoord[0]); }
#endif
 vec3 d = normalize(vec3(vG.x, -128., vG.z)); float r = length(vG.xz), au = (atan(d.z, d.x) + spin) * .15915494 + .5, av = asin(d.y) * .31830989 + .5; vec3 c = textureLod(t, vec2(au, av), 0.).rgb;
 // painted boards, 14 cm wide, running away from the window; they soften with distance the way the room does
 vec2 b = mat2(.8253, .5646, -.5646, .8253) * vG.xz; float near = 1. - smoothstep(70., 330., r), w = fwidth(b.x) + .02, row = floor(b.x / 14.), x = abs(fract(b.x / 14.) - .5) * 14., gap = smoothstep(7. - .16 - w * 1.2, 7., x) * min(1., .32 / w + .15);
 float lb = b.y + h1(row) * 180., end = abs(fract(lb / 180.) - .5) * 180., wy = fwidth(b.y) + .02; gap = max(gap, smoothstep(90. - .14 - wy * 1.2, 90., end) * min(1., .28 / wy + .1)); float plank = h1(row * 3.7 + floor(lb / 180.) * 11.3), fine = smoothstep(.30, .05, w);
 float grain = n2(vec2(b.x * 5. + plank * 40., b.y * .22)) * .6 + n2(vec2(b.x * 13., b.y * .5 + plank * 9.)) * .4;
 c *= 1. + near * ((plank - .5) * .055 + (grain - .5) * .075 * (.35 + .65 * fine)); c *= 1. - near * gap * .34;
 c = mix(c, vec3(dot(c, vec3(.3, .59, .11))), .35) * vec3(1.20, 1.06, .90);      // warm, like the light in the room
 float k = min(seg(vG.xz, feet[0].xz, feet[1].xz), seg(vG.xz, feet[2].xz, feet[3].xz)), touch = exp(-max(0., k - 3.2) * max(0., k - 3.2) / 5.) * .62 + exp(-k * k / 260.) * .26 + exp(-r * r / 2600.) * .10;
 c *= mix(vec3(1.), vec3(.60, .575, .57), (1. - shade) * on); c *= 1. - vec3(1., 1.02, 1.04) * min(.86, touch) * on;
 vec2 p = vC.xy / vC.w; outgoingLight = c * (1. - .11 * dot(p, p));  // it melts into the blurred room the way a floor does out of focus, by how low the eye looks
 float dn = (cameraPosition.y - vW.y) / distance(cameraPosition, vW), at = cameraPosition.y / length(cameraPosition); diffuseColor.a = opacity * smoothstep(.40, .93, dn / at + 30. / (r + 30.) * .55) * (1. - smoothstep(900., 1280., r));
#include <opaque_fragment>`)};let n=new Re(r,a);return n.receiveShadow=!0,n.renderOrder=-5,n.visible=!1,n.name="ground",n.raycast=()=>{},n.under=(s,o)=>{s.forEach((l,h)=>i.feet.value[h].copy(l)),i.on.value=o},n}var zo=`float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,vl=`float ln(float d, float w){ return exp(-d * d / (w * w)); } float ss(float a, float b, float x){ return smoothstep(a, b, x); }
void sm(inout vec3 b, float d, float a, float k){ if (abs(d) < abs(b.x)) b = vec3(d, a, k); }
// two rows of stitches with the thread crossing between them, in a shallow channel
float sewn(vec3 b, float e){ float d = abs(b.x), c = ss(.05, .012, e); if (b.z < 1.5) { float t = ln(d - .15, .045) * (.55 + .45 * sin(b.y * 44.)) + ss(.15, .10, d) * .55 * (.5 + .5 * sin(b.y * 44. + b.x * 26.)); return ln(d, .34) * .035 - ln(d, .20) * .055 + t * .030 * c; }
 if (b.z < 2.5) return -ln(d - .16, .07) * .035 + ln(d - .16, .05) * (.5 + .5 * sin(b.y * 40.)) * .03 * c; return ln(d - .34, .16) * .07 - ln(d, .16) * .12 + ln(d, .10) * .05 * (.5 + .5 * sin(b.y * 38.)) * c; }
// a small mark of our own: an open loop on two turned-out feet, with a leaf inside
float mark(vec2 q){ float a = atan(q.x, q.y), r = length(q), d = abs(r - .60 + .06 * cos(a * 2.)); if (abs(a) > 2.45) d = 9.; vec2 f = vec2(abs(q.x) - .60, q.y + .53); d = min(d, max(abs(f.y + .10 * cos(f.x * 5.)) - .0, abs(f.x) - .24)); vec2 l = vec2(abs(q.x) + .16, q.y + .02); d = min(d, max(length(l) - .30, 0.) + .02); return ss(.10, .055, d); }
`,Ly=vl+`
float armhole(vec3 p){ float dip = exp(-pow((p.y - 125.5) / 6.5, 2.)); return abs(p.x) - mix(mix(17.9, 15.9, ss(92., 106., p.y)), 15.2, ss(113., 118., p.y)) + dip * (p.z > 3. ? 2.3 * ss(3., 7., p.z) : 1.5 * ss(3., -2., p.z)); }
float front(float y){ return 5.9 + 4.6 * ss(103., 78., y) + 2.5 * ss(103., 117., y) + 5.4 * ss(115.5, 127., y); }
float rear(float y){ return 4.3 + 3.6 * ss(103., 118., y) + 6.4 * ss(114., 129., y); }
float neckTop(vec3 p){ return 146.36 - .18 * p.z; }
vec3 seams(vec3 p){ float ax = abs(p.x), a = armhole(p); vec3 b = vec3(9., 0., 1.);
 if (p.y > 115.) sm(b, a, p.y + p.z * .6, 1.);
 if (a < 0.) {
  if (p.z > 5.) { float c = front(p.y), g = (front(p.y + .4) - c) / .4; if (p.y < 127.) sm(b, (ax - c) / sqrt(1. + g * g), p.y * sqrt(1. + g * g), p.y > 84.5 && p.y < 97. ? 3. : 1.); }
  if (p.z < 3.) { float w = 101.4 - .030 * ax * ax, c = p.y > w ? rear(p.y) : 9., g = p.y > w ? (rear(p.y + .4) - c) / .4 : 0.; if (p.y < 129. && p.y > w) sm(b, (ax - c) / sqrt(1. + g * g), p.y * sqrt(1. + g * g), 1.); sm(b, p.y - w, p.x, 1.); }
  if (ax > 8.5 && p.y < 118.) sm(b, p.z - (2.6 + 1.4 * exp(-pow((p.y - 104.) / 8., 2.))), p.y, 1.);
  if (p.y > 131. && ax > 5.) sm(b, p.z + .2 - .12 * (ax - 6.), ax, 1.);
  sm(b, p.y - (139.3 + p.z * .10), atan(p.x, p.z) * 7., 1.);
  sm(b, p.y - neckTop(p) + .75, atan(p.x, p.z) * 6., 2.); sm(b, p.y - 82.2 - p.z * .05, atan(p.x, p.z - 3.) * 15., 2.);
 } else {
  if (p.y < 118. && p.z < .5) sm(b, ax - 20.4 - .5 * ss(112., 96., p.y), p.y, 1.);
  sm(b, p.y - 89.0 + p.z * .25, atan(p.x - sign(p.x) * 21.8, p.z - 2.5) * 3.4, 1.);
 }
 return b; }
float zipd(vec3 p){ return p.z > 0. ? abs(p.x) : 9.; }
float teeth(vec3 p){ return ss(-.2, .45, sin(p.y * 20.9 + (p.x > 0. ? 3.14159 : 0.))); }
float guard(vec3 p){ return p.z > 0. ? ss(1.05, .9, abs(p.x)) * ss(2.4, 2.25, neckTop(p) - p.y) : 0.; }
float rb(vec2 q, vec2 b, float r){ vec2 d = abs(q) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
// the zip's slider and its hanging pull, with a slot in it: how far outside the metal, minus is inside
float tabd(vec3 p){ if (p.z < 0.) return 9.; vec2 q = vec2(p.x, p.y - 141.); float w = .20 + .035 * (-.5 - q.y); return min(rb(q, vec2(.31, .37), .13), max(rb(q + vec2(0., 1.42), vec2(w, 1.12), .16), -rb(q + vec2(0., .72), vec2(.075, .24), .07))); }
float tab(vec3 p){ return ss(.02, -.02, tabd(p)); }
float hgt(vec3 p){ float e = max(length(fwidth(vP)), .004), z = zipd(p), g = max(guard(p), tab(p)), h = sewn(seams(p), e) * (1. - g);
 h += (ln(z - .74, .12) * .05 - ss(.62, .30, z) * .07 + ss(.24, .15, z) * (.05 + .05 * teeth(p) * ss(.09, .02, e))) * (1. - g) + ln(z - 1.25, .05) * -.022 + max(g - tab(p), 0.) * .09 + ss(.01, -.09, tabd(p)) * .16;
 h += .0045 * sin(p.x * 60.) * ss(.028, .010, e) + .05 * (n3(p * vec3(.55, .9, .55)) - .5);
 float bk = ss(0., -3., p.z) * ss(101., 96., p.y); if (bk > .01) h -= bk * .10 * ln(abs(p.x) - 2.75, .16); return h; }`,Dy=vl+`
vec3 seams(vec3 p){ vec3 b = vec3(9., 0., 1.); float ax = abs(p.x), in_ = mix(7.6, 8.4, ss(20., 45., p.y));
 if (p.y > 84.6 - 1.) sm(b, p.y - 84.6, atan(p.x, p.z) * 14., 1.);
 if (p.y > 73. && p.y < 84.6 && p.z < 1.) sm(b, p.x, p.y, 1.);
 if (p.y < 74.5 && ax < in_ + 2.) sm(b, p.z - mix(1.0, 3.2, ss(20., 70., p.y)), p.y, 1.);
 float g = length(vec2((p.y - 75.) * .55, p.z - 3.)) - 2.6; if (p.y > 69. && ax < 5.) sm(b, g, atan(p.y - 75., p.z - 3.) * 3., 1.);
 sm(b, p.y - 12.9, atan(ax - 11.7, p.z) * 4., 2.); return b; }
float hgt(vec3 p){ float e = max(length(fwidth(vP)), .004); return sewn(seams(p), e) + .0035 * sin(p.x * 66.) * ss(.028, .010, e) + .04 * (n3(p * vec3(.5, .8, .5)) - .5); }`;function Pf(e,t,r="",i=""){return e.onBeforeCompile=a=>{a.vertexShader=`attribute float shade; varying float vShade; varying vec3 vP;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = shade; vP = position;`),a.fragmentShader=`varying float vShade; varying vec3 vP;
`+zo+t+`
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float e = max(length(fwidth(vP)), .01), near = smoothstep(.45, .08, e); vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float h0 = hgt(vP), hx = hgt(vP + dFdx(vP)) - h0, hy = hgt(vP + dFdy(vP)) - h0; vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1); vec3 g = sign(det) * (hx * r1 + hy * r2); normal = normalize(abs(det) * normal - g * mix(.55, 1., near)); }`).replace("#include <aomap_fragment>","float so = mix(vShade * vShade, vShade, .35); reflectedLight.indirectDiffuse *= so; reflectedLight.indirectSpecular *= mix(.2, 1., so); reflectedLight.directDiffuse *= mix(.55, 1., vShade);"),i&&(a.fragmentShader=a.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+i))},e.customProgramCacheKey=()=>t.length+r+i,e}var If=`vec3 sb = seams(vP); float se = max(length(fwidth(vP)), .004), sd = abs(sb.x); diffuseColor.rgb *= 1. + .10 * (n3(vP * vec3(26., 7., 26.)) - .5) * smoothstep(.12, .03, se) + .05 * (n3(vP * .35) - .5);
float line = sb.z < 1.5 ? ln(sd, max(.10, se * .8)) * .42 : sb.z < 2.5 ? ln(sd - .16, max(.05, se * .7)) * .30 : ln(sd, max(.11, se * .8)) * .75; diffuseColor.rgb *= 1. - line; diffuseColor.rgb *= 1. + .22 * ln(sd - .15, .05) * (.5 + .5 * sin(sb.y * 44.)) * smoothstep(.05, .012, se);
`,Lf=()=>({coat:Pf(new Ke({color:9133673,roughness:.86,sheen:.55,sheenRoughness:.6,sheenColor:13609392,specularIntensity:.5}),Ly,If.replace("vec3 sb = seams(vP);","vec3 sb = seams(vP); float zz = zipd(vP), gd = guard(vP), tb = tab(vP); if (zz < 1.4) sb.x = max(abs(sb.x), 1.4 - zz);")+`
float zt = (1. - gd) * (1. - tb); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.105, .040, .052), smoothstep(.62, .52, zz) * .80 * zt); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.10, .045, .055), vec3(.36, .19, .22), teeth(vP)), smoothstep(.27, .22, zz) * zt * mix(.7, 1., smoothstep(.12, .03, se))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .63, .61), tb); diffuseColor.rgb *= 1. - (1. - tb) * ss(.16, .0, tabd(vP)) * .5;
float mk = vP.z < 0. ? mark((vP.xy - vec2(0., 85.6)) / 1.15) : 0.; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .72, .74), mk);`,"metalnessFactor = max(tb * .9, mk * .55); roughnessFactor = mix(roughnessFactor, .30, max(tb, mk));"),legs:Pf(new Ke({color:2828847,roughness:.74,sheen:.8,sheenRoughness:.5,sheenColor:7828860,specularIntensity:.7}),Dy,If+"float mk = vP.z < 0. ? mark((vP.xy - vec2(0., 88.2)) / 1.2) : 0.; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5), mk);","metalnessFactor = mk * .55; roughnessFactor = mix(roughnessFactor, .30, mk);")}),Uf=re,Uy=Uf.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","vec3 wr = vec3(.40, .17, .10), wl = clamp((dot(geometryNormal, directLight.direction) + wr) / ((1. + wr) * (1. + wr)), 0., 1.); reflectedLight.directDiffuse += wl * directLight.color * BRDF_Lambert( material.diffuseColor );"),Ny=Uf.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\([^;]*\)) : 1\.0;/g,"directLight.color *= ( directLight.visible && receiveShadow ) ? mix(pow(vec3($1), vec3(.62, .92, 1.)), vec3(1.), .58 * smoothstep(145.5, 149., vP.y)) : vec3(1.0);"),Nf=(e,t,r,i={})=>(e.onBeforeCompile=a=>{a.vertexShader=`attribute float shade; varying float vShade; varying vec3 vP;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = shade; vP = position;`),a.fragmentShader=`varying float vShade; varying vec3 vP;
`+zo+t+`
`+r(a.fragmentShader)},e.customProgramCacheKey=()=>"near"+t.length+r,Object.assign(e,i),e),Fy=`
float ball(vec3 c, float r){ vec3 d = (vec3(abs(vP.x), vP.yz) - c) / r; return exp(-dot(d, d)); }
float lipk(vec3 c){ return smoothstep(.57, .70, (c.r - c.g) / max(c.r, .01)) * smoothstep(3.35, 2.90, abs(vP.x)) * smoothstep(147.13, 147.73, vP.y) * smoothstep(150.36, 149.76, vP.y) * step(11.95, vP.z); }
float skinh(vec3 p, float lip){ float a = n3(p * 13.) * .6 + n3(p * 27.) * .4, w = n3(vec3(p.x * 16., p.y * 2.2, p.z * 3.)); return mix(a * .012 + n3(p * 3.1) * .008, w * .016 + a * .006, lip); }`,Oy=e=>Nf(new Ke({map:e.skin,color:16777215,roughness:.5,ior:1.42,sheen:.18,sheenRoughness:.45,sheenColor:16762024}),Fy,t=>t.replace("#include <lights_physical_pars_fragment>",Uy).replace("#include <lights_fragment_begin>",Ny).replace("#include <color_fragment>",`#include <color_fragment>
float scalp = 1. - smoothstep(.013, .034, dot(diffuseColor.rgb, vec3(.333))) , lip = 0., oil = 0., mth = smoothstep(1., .45, dot(vec2(vP.x / 2.83, (vP.y - 148.69 - .05 * vP.x * vP.x) / 1.02), vec2(vP.x / 2.83, (vP.y - 148.69 - .05 * vP.x * vP.x) / 1.02))) * step(4., vP.z), vS = max(vShade, mth * .7);
if (vP.y > 134.) { lip = lipk(diffuseColor.rgb); float m = n3(vP * .8) - .5, m2 = n3(vP * 3.7) - .5; vec3 c = diffuseColor.rgb;
 float blush = ball(vec3(4.82, 152.36, 12.56), 2.0) * .55 + ball(vec3(0.00, 151.87, 15.82), 1.0) * .30 + ball(vec3(0.00, 145.67, 13.50), 1.2) * .18; c *= mix(vec3(1.), vec3(1.0, .80, .76), blush);
 c *= mix(vec3(1.), vec3(1.05, .97, .92), m) * (1. + m2 * .05); c *= 1. - .10 * ball(vec3(5.72, 150.16, 9.86), 2.4);
 c *= mix(vec3(1.), vec3(.86, .76, .74), ball(vec3(3.30, 157.14, 13.75), .95) * .55);
 vec3 lc = vec3(.50, .195, .19) * (.62 + .9 * dot(c, vec3(.3, .5, .2))); c = mix(c, lc, lip * .30); c = mix(c, max(c, vec3(.36, .150, .135)), mth); diffuseColor.rgb = c;
 oil = ball(vec3(0.00, 158.31, 14.41), 2.8) * .8 + ball(vec3(0.00, 152.67, 15.62), 1.1) + ball(vec3(4.12, 153.86, 12.86), 1.1) * .6 + ball(vec3(0.00, 146.17, 13.80), .9) * .5; }
else { diffuseColor.rgb *= 1. + (n3(vP * 2.4) - .5) * .06; }`).replace("#include <opaque_fragment>",`outgoingLight *= 1. - .84 * scalp;
#include <opaque_fragment>`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor + .07 - .13 * clamp(oil, 0., 1.) + (n3(vP * 9.) - .5) * .16, .40, lip);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float e = max(length(fwidth(vP)), .004), k = smoothstep(.09, .025, e); if (k > 0.) { vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float h0 = skinh(vP, lip), hx = skinh(vP + dFdx(vP), lip) - h0, hy = skinh(vP + dFdy(vP), lip) - h0; vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1); normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2) * k); } }`).replace("#include <aomap_fragment>","vec3 so = pow(vec3(mix(vS * vS, vS, .45)), vec3(.62, 1., 1.12)); reflectedLight.indirectDiffuse *= so * (1. + .30 * smoothstep(145.5, 149., vP.y)); reflectedLight.indirectSpecular *= mix(.15, 1., so.g); reflectedLight.directDiffuse *= mix(vec3(.62, .52, .50), vec3(1.), vS); reflectedLight.directSpecular *= mix(.3, 1., vS); reflectedLight.indirectDiffuse = max(reflectedLight.indirectDiffuse, vec3(.13, .054, .049) * mth);")),zy=e=>{let t=Nf(new Ke({map:e.eyes,color:15327966,alphaTest:.5,roughness:.3,clearcoat:.75,clearcoatRoughness:.04,envMapIntensity:.7}),`varying vec3 vEN;
#define EYEX 3.06
#define EYEY 156.09
`,i=>i.replace("#include <color_fragment>",`#include <color_fragment>
{ float dx = abs(vP.x) - EYEX, dy = vP.y - EYEY; float lid = smoothstep(.05, .62, dy) * .62 + smoothstep(-.35, -.75, dy) * .25, side = smoothstep(.75, 1.45, abs(dx)) * .45; float dark = smoothstep(.30, .10, diffuseColor.r); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(2.3, 1.35, .85) + vec3(.012, .004, 0.), dark * smoothstep(.004, .03, diffuseColor.r)); diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .32, .30), clamp(lid + side, 0., .85)); }`).replace("#include <opaque_fragment>",`{ vec3 r = reflect(-normalize(vViewPosition), normalize(vEN)); vec3 l = normalize((viewMatrix * vec4(-.34, .60, .80, 0.)).xyz); float c = smoothstep(.986, .993, dot(r, l)) + .22 * smoothstep(.985, .995, dot(r, normalize((viewMatrix * vec4(.45, -.10, .88, 0.)).xyz))); outgoingLight += vec3(1., .97, .92) * c * .7 * smoothstep(.62, .45, vP.y - EYEY); }
#include <opaque_fragment>`)),r=t.onBeforeCompile;return t.onBeforeCompile=i=>{r(i),i.vertexShader=`varying vec3 vEN;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEN = normalMatrix * normalize(position - vec3(sign(position.x) * 3.06, 156.09, 11.72));`)},t},Df=(e,t,r,i)=>{let a=new He({map:e,color:t,transparent:!0,depthWrite:!1,side:Xe,roughness:.75,envMapIntensity:.5});return a.userData.thin=!0,a.onBeforeCompile=n=>{n.vertexShader=`varying vec3 vP;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position;`),n.fragmentShader=`varying vec3 vP;
`+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.a = pow(diffuseColor.a, ${i}) * ${r};`)},a.customProgramCacheKey=()=>"thin"+r+i,a},Ff=e=>({skin:Oy(e),eyes:zy(e),brows:Df(e.brows,1906196,"mix(.45, .82, smoothstep(1.1, 2.4, abs(vP.x)))","1.0"),lashes:Df(e.lashes,1182988,".78","1.7")});function Of(e){let t=new Ke({map:e.hair,color:16777215,alphaTest:.3,alphaToCoverage:!0,side:Xe,forceSinglePass:!0,blending:kh,blendSrc:ul,blendDst:hl,blendSrcAlpha:hl,blendDstAlpha:ul,roughness:.9,specularIntensity:0,envMapIntensity:.8});return t.onBeforeCompile=r=>{r.vertexShader=`attribute float shade; varying float vShade;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = shade;`),r.fragmentShader=`varying float vShade; vec3 hT; float hLean, hTone;
float band(vec3 t, vec3 n, float shift, vec3 L, vec3 V, float k){ float d = dot(normalize(t + n * shift), normalize(L + V)); return pow(max(0., 1. - d * d), k); }
`+r.fragmentShader.replace("#include <map_fragment>",`vec4 hs = texture2D(map, vMapUv); vec2 hd = pow(hs.rg, vec2(.4545)); hTone = hd.r; hLean = hd.g - .5;
vec2 hx = dFdx(vMapUv) * 1024., hy = dFdy(vMapUv) * 1024.; float lod = max(0., .5 * log2(max(dot(hx, hx), dot(hy, hy)))); hTone = mix(hTone, .47, clamp(lod * .13, 0., .6)); hLean *= clamp(1. - lod * .22, 0., 1.);
diffuseColor.rgb = mix(vec3(.0032, .0027, .0026), vec3(.0340, .0285, .0265), hTone) * mix(.45, 1.1, vShade); diffuseColor.a = hs.a * (1. + lod * .30);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);
{ vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 a = dFdx(vMapUv), b = dFdy(vMapUv); vec3 t = (q1 * a.x - q0 * b.x) * sign(a.x * b.y - a.y * b.x); float tl = length(t); t = tl > 1e-9 ? t / tl : vec3(0., -1., 0.); hT = normalize(t - normal * dot(t, normal) + vec3(1e-5)); normal = normalize(normal + cross(hT, normal) * hLean * .30); }`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= vShade; reflectedLight.indirectSpecular *= 0.;
{ vec3 V = normalize(vViewPosition), up = normalize((viewMatrix * vec4(-.25, 1., .45, 0.)).xyz); float j = hLean * .10, g = mix(.55, 1.35, hTone) * vShade; vec3 sp = vec3(.180, .176, .178) * band(hT, normal, .12 + j, up, V, 34.) * smoothstep(.12, .75, dot(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz));
 sp += vec3(.030, .029, .030) * band(hT, normal, .06 + j, V, V, 16.) + vec3(.026, .026, .028) * pow(1. - clamp(dot(normal, V), 0., 1.), 3.);
#if NUM_DIR_LIGHTS > 0
 float lit = clamp(reflectedLight.directDiffuse.g / max(diffuseColor.g, .002) * 1.6, 0., 1.); vec3 L = directionalLights[0].direction; float w = smoothstep(-.05, .55, dot(normal, L)) * lit;
 sp += (vec3(.100, .100, .104) * band(hT, normal, .10 + j, L, V, 70.) + vec3(.020, .020, .022) * band(hT, normal, -.16 + j, L, V, 12.)) * w;
#endif

#if NUM_DIR_LIGHTS > 2
 vec3 E = directionalLights[2].direction; sp += directionalLights[2].color * vec3(.026, .024, .022) * band(hT, normal, .08 + j, E, V, 26.) * smoothstep(-.25, .5, dot(normal, E));
#endif
 reflectedLight.directSpecular = sp * g; }`)},t.customProgramCacheKey=()=>"hair4",t}function zf(){let e=new Ke({color:16777215,roughness:.55,sheen:.15,sheenRoughness:.6,sheenColor:16777215,specularIntensity:.5});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float shade; varying float vShade, vPart; varying vec3 vP;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = shade; vP = position; vPart = floor(uv.x * 4.);`),t.fragmentShader=`varying float vShade, vPart; varying vec3 vP;
`+zo+vl+`
vec2 foot(vec3 p){ vec2 q = vec2(abs(p.x) - 17.68, p.z - (p.x > 0. ? 11.596 : 11.279)); return vec2(q.x * .232 + q.y * .9727 + 16.275, q.x * .9727 - q.y * .232); }
vec3 seams(vec3 p){ vec3 b = vec3(9., 0., 1.); vec2 f = foot(p); float al = f.x, c = f.y, ac = abs(c), y = p.y;
 if (al > 7.2 && al < 15.4) sm(b, (ac - 2.35 - .10 * (15. - al) * .4), al, 1.);
 float v = 16.5 - .16 * ac * ac * step(ac, 2.4) - step(2.4, ac) * (.92 + (ac - 2.4) * 2.6); if (al > 8.) sm(b, (al - v) * .75, c * 1.3 + y, 1.);
 float h = 6.0 - .55 * (y - 1.) + .04 * y * y; if (al < 9. && y > 0.) sm(b, al - h, y, 1.);
 return b; }
float hgt(vec3 p){ float e = max(length(fwidth(vP)), .004), h = 0.; vec2 f = foot(p);
 if (vPart < .5) { float y = p.y; h = -ln(y + .55, .05) * .05 + ln(y + .15, .05) * .03 * (.5 + .5 * sin(f.x * 13. + f.y * 13.)) * ss(.06, .015, e) - ln(y + 1.75, .06) * .05 + .006 * n3(p * 9.) * ss(.05, .01, e); }
 else if (vPart < 1.5) h = sewn(seams(p), e) + .007 * (n3(p * 17.) - .5) * ss(.05, .01, e) + .03 * (n3(p * vec3(.6, .9, .6)) - .5);
 else if (vPart < 2.5) h = .018 * sin((f.x + f.y) * 30.) * sin((f.x - f.y) * 30.) * ss(.04, .01, e);
 else h = .035 * sin(atan(p.z - (p.x > 0. ? .8 : .45), abs(p.x) - 12.6) * 58.) * ss(.12, .03, e);
 return h; }
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ vec2 f = foot(vP); float e = max(length(fwidth(vP)), .004); vec3 sb = vPart > .5 && vPart < 1.5 ? seams(vP) : vec3(9., 0., 1.); diffuseColor.rgb = vPart < .5 ? vec3(.80, .785, .755) : vPart < 1.5 ? vec3(.865, .86, .85) : vPart < 2.5 ? vec3(.90, .90, .895) : vec3(.80, .80, .81);
 diffuseColor.rgb *= 1. - ln(abs(sb.x), max(.07, e * .8)) * .26 - ln(abs(sb.x) - .15, max(.035, e * .7)) * .10; if (vPart < .5) diffuseColor.rgb *= 1. - ln(vP.y + .55, max(.045, e * .8)) * .30 - ln(vP.y + 1.75, max(.05, e * .8)) * .22;
 // three pairs of small vents on the inner side, and the eyelets the laces go through
 if (vPart > .5 && vPart < 1.5) { float ey = 1.; for (int i = 0; i < 6; i++) { float a = 8.6 + 1.12 * float(i); ey = min(ey, length(vec2(f.x - a, abs(f.y) - 1.98)) ); } diffuseColor.rgb *= 1. - ss(.20 + e, .13, ey) * .75; } }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = vPart < .5 ? .62 : vPart < 1.5 ? .50 : .92;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float e = max(length(fwidth(vP)), .01), near = smoothstep(.45, .08, e); vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float h0 = hgt(vP), hx = hgt(vP + dFdx(vP)) - h0, hy = hgt(vP + dFdy(vP)) - h0; vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1); vec3 g = sign(det) * (hx * r1 + hy * r2); normal = normalize(abs(det) * normal - g * mix(.55, 1., near)); }`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vShade * vShade; reflectedLight.indirectSpecular *= vShade * vShade; reflectedLight.directDiffuse *= mix(.45, 1., vShade); reflectedLight.indirectDiffuse *= mix(.62, 1., smoothstep(-2.6, 2., vP.y));")},e.customProgramCacheKey=()=>"shoes1",e}var be=(e,t,r)=>new O(e,t,r),Kn=()=>new cn,ns=Math.PI/180,yl=be(0,1,0),Bo=(e,t)=>Kn().setFromUnitVectors(e.clone().normalize(),t.clone().normalize()),Bf=(e,t)=>{let r=t.clone().normalize(),i=e.clone().addScaledVector(r,-e.dot(r)).normalize(),a=be(0,0,0).crossVectors(i,r);return Kn().setFromRotationMatrix(new ee().makeBasis(i,r,a))},By=(e,t)=>{let r=e.x*t.x+e.y*t.y+e.z*t.z,i=2*Math.atan2(r,e.w);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i},Ml=["cross","hand","arm"];function kf(e){let t=e.bones,r=t.length,i=Object.fromEntries(t.map((Te,G)=>[Te[0],G])),a=t.map(Te=>Te[1]),n=t.map(Te=>be(...Te[2])),s=t.map(Te=>be(...Te[3])),o=t.map((Te,G)=>{let Me=new Lo;return Me.name=Te[0],Me.position.copy(n[G]),a[G]>=0&&Me.position.sub(n[a[G]]),Me});o.forEach((Te,G)=>{a[G]>=0&&o[a[G]].add(Te)}),o[0].updateMatrixWorld(!0);let l=new $a(o),h={R:-1,L:1},c=e.cord.map(Te=>be(...Te)),u=be(...e.at),[d,f]=e.hold;function g(Te){let G=t.map(Kn),Me=t.map(Kn),H=n.map(se=>se.clone()),fe=be(0,0,0),ye=()=>{for(let se=0;se<r;se++)if(a[se]<0)Me[se].copy(G[se]),H[se].copy(n[se]).add(fe);else{let L=a[se];Me[se].multiplyQuaternions(Me[L],G[se]),H[se].copy(n[se]).sub(n[L]).applyQuaternion(Me[L]).add(H[L])}},it=(se,L,y,I)=>G[i[se]].setFromEuler(new on(L*ns,y*ns,I*ns,"YXZ")),J=(se,L)=>{let y=i[se];G[y].copy(Me[a[y]]).invert().multiply(L),Me[y].copy(L)},de=(se,L,y,I,ce)=>{let ue=be(0,0,0).subVectors(L,se),$=Math.min(ue.length(),(y+I)*.9995),Se=ue.normalize(),Ce=(y*y+$*$-I*I)/(2*$),at=Math.sqrt(Math.max(0,y*y-Ce*Ce)),gt=ce.clone().addScaledVector(Se,-ce.dot(Se)).normalize();return se.clone().addScaledVector(Se,Ce).addScaledVector(gt,at)},Q=(se,L,y,I)=>{let ce=i["upperleg01."+se],ue=i["lowerleg01."+se],$=i["foot."+se],Se=n[$].clone().add(L),Ce=de(H[ce],Se,n[ce].distanceTo(n[ue]),n[ue].distanceTo(n[$]),I);J("upperleg01."+se,Bo(n[ue].clone().sub(n[ce]),Ce.clone().sub(H[ce]))),ye();let at=Me[ue].clone();J("lowerleg01."+se,Bo(n[$].clone().sub(n[ue]).applyQuaternion(at),Se.clone().sub(H[ue])).multiply(at)),ye(),J("foot."+se,Kn().setFromAxisAngle(yl,y*ns)),ye()},Ge={};for(let se of"RL"){let L=i["wrist."+se],y=n[i["finger3-1."+se]].clone().sub(n[L]).normalize(),I=n[i["finger2-1."+se]].clone().sub(n[i["finger5-1."+se]]).normalize(),ce=be(0,0,0).crossVectors(I,y).multiplyScalar(-h[se]).normalize();Ge[se]={w:L,f:y,k:I,pm:ce}}let D=(se,L,y=0)=>{let{pm:I,k:ce}=Ge[se];for(let ue=2;ue<=5;ue++)for(let $=1;$<=3;$++){let Se=i[`finger${ue}-${$}.${se}`],Ce=s[Se].clone().sub(n[Se]).normalize(),at=be(0,0,0).crossVectors(Ce,I).normalize();G[Se].setFromAxisAngle(at,(L[$-1]+(ue-2)*(L[3]||0))*ns),$===1&&y&&G[Se].premultiply(Kn().setFromAxisAngle(I,(ue-3)*y*ns*h[se]))}},k=(se,L)=>{let y=Kn();L.forEach((I,ce)=>{let ue=i[`finger1-${ce+1}.${se}`],$=Bo(s[ue].clone().sub(n[ue]),be(I[0]*-h[se],I[1],I[2]));G[ue].copy(y).invert().multiply($),y=$})},Ee=se=>{let L=i["wrist."+se],y=[],I=be(0,0,0),ce=be(0,0,0);for(let $ of[2,3,4]){let Se=Kn(),Ce=n[i[`finger${$}-1.${se}`]].clone(),at=[Ce.clone()];for(let gt=1;gt<=3;gt++){let tt=i[`finger${$}-${gt}.${se}`];Se=Se.clone().multiply(G[tt]),Ce=Ce.clone().add((gt<3?n[i[`finger${$}-${gt+1}.${se}`]]:s[tt]).clone().sub(n[tt]).applyQuaternion(Se)),at.push(Ce.clone())}y.push(at)}for(let $ of y){for(let Se of $)I.addScaledVector(Se,1/12);ce.addScaledVector($[1],1/6).addScaledVector($[2],1/6)}let ue=I.clone().sub(ce);return ce.addScaledVector(ue.normalize(),1.35),ce.sub(n[L])},rt=(se,L,y,I,ce,ue=.68)=>{let $=i["upperarm01."+se],Se=i["lowerarm01."+se],Ce=i["lowerarm02."+se],at=Ge[se].w,gt=Bf(ce,I).multiply(Bf(Ge[se].k,Ge[se].f).invert()),tt=typeof L=="function"?L(gt):L,mt=de(H[$],tt,n[$].distanceTo(n[Se]),n[Se].distanceTo(n[at]),y),ot=Me[$].clone();J("upperarm01."+se,Bo(n[Se].clone().sub(n[$]).applyQuaternion(ot),mt.clone().sub(H[$])).multiply(ot)),ye();let St=Me[Se].clone(),_t=tt.clone().sub(H[Se]).normalize(),At=Bo(n[at].clone().sub(n[Se]).applyQuaternion(St),_t).multiply(St),Ct=By(gt.clone().multiply(At.clone().invert()),_t);return J("lowerarm01."+se,Kn().setFromAxisAngle(_t,Ct*.34).multiply(At)),ye(),J("lowerarm02."+se,Kn().setFromAxisAngle(_t,Ct*ue).multiply(At)),ye(),J("wrist."+se,gt),ye(),{wrist:H[at].clone(),elbow:H[Se].clone(),d:_t,tw:Ct}},We=(se,L)=>{let y=be(0,0,0);for(let I=0;I<4;I++)if(f[L][I]){let ce=d[L][I];y.addScaledVector(se.clone().sub(n[ce]).applyQuaternion(Me[ce]).add(H[ce]),f[L][I]/255)}return y};fe.set(2.3,-1.3,0),it("root",0,-4,4.4),it("spine04",0,-1.5,-3.2),it("spine02",-1,-2,-3.2),it("spine01",0,-2,-.6),it("neck01",0,-4,1.6),it("head",1,-5,3.2),ye();let yt={name:Te,tw:{}};Q("L",be(.3,0,-.6),0,be(.1,0,1)),Q("R",be(-2.2,0,6.2),-13,be(-.28,0,1));let dt=[[.3,-.85,.45],[.22,-.96,.22],[.16,-.98,.08]];if(Te==="cross"){D("R",[10,16,10,3]);let se=c.map(($,Se)=>We($,Se)),L=se.reduce(($,Se,Ce)=>Se.y>se[$].y?Ce:$,0),y=-1;se.forEach(($,Se)=>{$.z>5&&Math.abs($.y-120.5)<Math.abs((y<0?999:se[y].y)-120.5)&&(y=Se)}),yt.pull={c:y,d:be(0,0,2.7)};let I=se[y].clone().add(yt.pull.d),ce=se[Math.max(0,y-4)].clone().sub(se[Math.min(se.length-1,y+4)]).normalize();ce.y<0&&ce.negate(),D("L",[42,74,46,3]),k("L",[[.45,-.7,.55],[.55,-.8,.1],[.45,-.8,-.35]]);let ue=Ee("L");yt.tw.L=rt("L",$=>I.clone().sub(ue.clone().applyQuaternion($)),be(.42,-1,-.35),be(-.72,.64,.16),ce)}else if(Te==="hand"){let se=be(.7,0,.71);D("R",[38,82,48,0]),k("R",[[.42,-.8,.42],[.3,-.95,-.05],[.1,-.9,-.4]]);let L=Ee("R");yt.yaw=Math.atan2(-se.z,se.x),yt.gp=L,yt.tw.R=rt("R",be(-25.5,88.5,12),be(-.55,0,-1),be(-.03,-1,.02),se),D("L",[12,18,12,3])}else{let se=H[i["upperarm01.R"]],L=be(-.02,.3,.95).normalize(),y=be(-24.5,106.5,2.5).addScaledVector(L,n[i["lowerarm01.R"]].distanceTo(n[i["wrist.R"]]));D("R",[30,44,28,6]),k("R",dt),yt.tw.R=rt("R",y,be(-.45,-1,-.4),be(.3,-.22,1),be(-.5,.86,0)),yt.crook=11.5,D("L",[12,18,12,3])}return ye(),yt.q=G,yt.root=fe,yt}let v=Ml.map(g),m=[1,0,0],p=[1,0,0],w=v[0].q.map(Te=>Te.clone()),_=v[0].root.clone(),S=v[0].q.map(Te=>Te.clone()),T=v[0].root.clone(),E=0,b=1,P=0,M=Te=>Te*Te*Te*(Te*(6*Te-15)+10),x=c.map(Te=>Te.clone()),U=be(0,0,0),z=Ml.map(()=>new ee),V=Ml.map(()=>({p:be(0,0,0),q:Kn()})),B=be(0,0,0),q=Kn(),W=Kn(),pe=new on(0,0,0,"YXZ"),X=be(0,0,0),Ne=(Te,G,Me)=>{Me.set(0,0,0);for(let H=0;H<4;H++)if(f[G][H]){let fe=o[d[G][H]];Me.addScaledVector(U.copy(Te).sub(n[d[G][H]]).applyMatrix4(fe.matrixWorld),f[G][H]/255)}return Me},et=Te=>o[i[Te]],Mt=new ee;return{skel:l,bones:o,id:i,H:n,POSES:v,cord:x,pos:B,quat:q,w:m,get to(){return E},moving:()=>b<1,set(Te,G){let Me=Math.max(0,Ml.indexOf(Te));Me===E&&!G||(S.forEach((H,fe)=>w[fe].copy(H)),_.copy(T),m.forEach((H,fe)=>{p[fe]=H}),E=Me,b=G?1:0)},step(Te,G,Me,H,fe){b=Math.min(1,b+Te/.85),P+=Te;let ye=M(b);for(let k=0;k<r;k++)S[k].copy(w[k]).slerp(v[E].q[k],ye);T.lerpVectors(_,v[E].root,ye);for(let k=0;k<3;k++)m[k]=p[k]+((k===E?1:0)-p[k])*ye;for(let k=0;k<r;k++)o[k].quaternion.copy(S[k]);o[0].position.copy(n[0]).add(T),o[0].position.y+=e.lift||0;let it=Math.sin(P*1.45),J=Math.sin(P*.61),de=Math.sin(P*.43+1),Q=(k,Ee,rt,We)=>et(k).quaternion.multiply(W.setFromEuler(pe.set(Ee*ns,rt*ns,We*ns)));Q("spine02",-.45*it,.25*J,.2*de),Q("neck01",.3*it,.5*de,0),Q("head",.25*J,.9*de,.4*J);for(let k of"RL")Q("clavicle."+k,0,0,.5*it*h[k]);fe&&Mt.copy(fe.matrixWorld).invert(),o[0].parent?.updateMatrixWorld(!0);let Ge=c.length,D=v[0].pull;for(let k=0;k<Ge;k++){Ne(c[k],k,x[k]);let Ee=Math.exp(-(((k-D.c)/7)**2));m[0]>.01&&x[k].addScaledVector(D.d,Ee)}Ne(u,Ge,V[0].p),V[0].q.setFromAxisAngle(yl,H),pe.set(G.a*.045,G.tw*.1,G.f*.02),V[0].q.multiply(W.setFromEuler(pe));{let k=V[1],Ee=et("wrist.R");X.copy(v[1].gp).applyMatrix4(Ee.matrixWorld),k.q.setFromAxisAngle(yl,v[1].yaw),k.q.multiply(W.setFromEuler(pe.set(G.f*.06,G.tw*.34,G.a*.1))),k.p.set(0,-Me,0).applyQuaternion(k.q).add(X)}{let k=V[2],Ee=et("lowerarm01.R").matrixWorld,rt=et("wrist.R").matrixWorld,We=X.setFromMatrixPosition(Ee),yt=U.setFromMatrixPosition(rt),dt=yt.x-We.x,se=yt.y-We.y,L=yt.z-We.z,y=Math.hypot(dt,se,L),I=v[2].crook/y;k.q.setFromAxisAngle(yl,Math.atan2(dt,L)),k.q.multiply(W.setFromEuler(pe.set(G.f*.06,G.tw*.05,G.a*.1))),We.set(We.x+dt*I,We.y+se*I+4.1,We.z+L*I),k.p.set(0,-Me,0).applyQuaternion(k.q).add(We)}B.set(0,0,0),q.set(0,0,0,0);for(let k=0;k<3;k++)if(m[k]>1e-4){B.addScaledVector(V[k].p,m[k]);let Ee=V[k].q,rt=q.lengthSq()&&q.dot(Ee)<0?-1:1;q.set(q.x+Ee.x*m[k]*rt,q.y+Ee.y*m[k]*rt,q.z+Ee.z*m[k]*rt,q.w+Ee.w*m[k]*rt)}q.normalize();{let k=Math.max(...m);B.z+=(1-k)*9,B.x-=(1-k)*6}return ye}}}function ky({B:e,NB:t,U0:r,I:i,D:a}){let n=e.length,s=n/3,o=new Float32Array(n),l=new Float32Array(n),h=new Uint8Array(s),c=new Int8Array(s*4),u=new Float32Array(n),d=new Float32Array(s),f=new Float32Array(s),g=new Float32Array(n),v=[9,9,9],m=(p,w,_)=>{w.fill(0),u.fill(0);let S=i.length;for(let T=0;T<S;T+=3){let E=i[T]*3,b=i[T+1]*3,P=i[T+2]*3,M=p[E],x=p[E+1],U=p[E+2],z=p[b],V=p[b+1],B=p[b+2],q=p[P],W=p[P+1],pe=p[P+2],X=z-M,Ne=V-x,et=B-U,Mt=q-M,Te=W-x,G=pe-U,Me=Ne*G-et*Te,H=et*Mt-X*G,fe=X*Te-Ne*Mt,ye=M+z+q,it=x+V+W,J=U+B+pe;w[E]+=Me,w[E+1]+=H,w[E+2]+=fe,w[b]+=Me,w[b+1]+=H,w[b+2]+=fe,w[P]+=Me,w[P+1]+=H,w[P+2]+=fe,u[E]+=ye-3*M,u[E+1]+=it-3*x,u[E+2]+=J-3*U,u[b]+=ye-3*z,u[b+1]+=it-3*V,u[b+2]+=J-3*B,u[P]+=ye-3*q,u[P+1]+=it-3*W,u[P+2]+=J-3*pe}for(let T=0,E=0;E<s;T+=3,E++){let b=1/(Math.sqrt(w[T]*w[T]+w[T+1]*w[T+1]+w[T+2]*w[T+2])+1e-9);w[T]*=b,w[T+1]*=b,w[T+2]*=b,_[E]=u[T]*w[T]+u[T+1]*w[T+1]+u[T+2]*w[T+2]}};m(e,l,d);for(let p=0;p<n;p++)g[p]=t[p]-l[p];return{cur:o,cp:c,cu:h,forget(){v=[9,9,9]},rest([p,w,_]){if(Math.abs(p-v[0])+Math.abs(w-v[1])+Math.abs(_-v[2])<1e-5)return!1;v=[p,w,_];let S=[p*(2*p-1),w*(2*w-1),_*(2*_-1),4*p*w,4*p*_,4*w*_];o.set(e);for(let T=0;T<6;T++){let E=S[T]/200,b=T*n;if(Math.abs(E)>1e-7)for(let P=0;P<n;P++)o[P]+=a[b+P]*E}m(o,l,f);for(let T=0;T<s;T++){let E=1-.11*(f[T]-d[T]);E=(E<.45?.45:E>1.1?1.1:E)*r[T],h[T]=E>255?255:E}for(let T=0,E=0;E<s;T+=3,E++){let b=l[T]+g[T],P=l[T+1]+g[T+1],M=l[T+2]+g[T+2],x=127/(Math.sqrt(b*b+P*P+M*M)+1e-9),U=E*4;c[U]=Math.round(b*x),c[U+1]=Math.round(P*x),c[U+2]=Math.round(M*x)}return!0}}}function Vf({B:e,NB:t,U0:r,I:i,SI:a,SW:n,D:s,L:o,wasm:l,sticks:h}){let c=r.length,u=new Int32Array(o,0,4),[d,f,g]=u,v=new WebAssembly.Memory({initial:160}),m=new WebAssembly.Instance(new WebAssembly.Module(l),{env:{memory:v}}).exports,p=m.__heap_base.value,w=16,_=0,S=[9,9,9],T=6,E=0,b={},P=(B,q,W)=>{let pe=typeof W=="number"?W:W.length;p=p+31&-16;let X=p+pe*q.BYTES_PER_ELEMENT+64-v.buffer.byteLength;X>0&&v.grow(Math.ceil(X/65536)),m.put(_++,p),b[B]=[q,p,pe],typeof W!="number"&&new q(v.buffer,p,pe).set(W),p+=pe*q.BYTES_PER_ELEMENT},M=(B,q)=>{let W=new B(o,w,q);return w+=W.byteLength,w+=-w&3,W},x=Float32Array;P("B",x,e),P("NB",x,t),P("U0",Uint8Array,r),P("I",Uint16Array,i),P("SI",Uint8Array,a),P("SW",Uint8Array,n),P("D",Int16Array,s),P("sd",Uint16Array,M(Uint16Array,d)),P("lo",Uint8Array,M(Uint8Array,d)),P("gp",Uint8Array,M(Uint8Array,d));let U=M(Uint8Array,d);P("arm",Uint8Array,U),P("ed",Uint16Array,M(Uint16Array,f*2)),P("be",Uint16Array,M(Uint16Array,g*2)),P("wi",Uint16Array,M(Uint16Array,c*8)),P("ww",Uint8Array,M(Uint8Array,c*8));for(let[B,q]of[["cur",c*3],["cn",c*3],["h0",c],["ho",c],["na",c*4],["lap",c*4],["M",1024]])P(B,x,q);for(let B of["x","v","p","t","t0","nn","vt","off","sent"])P(B,x,d*4);P("A",x,d*12),P("el",x,f),P("bl",x,g),P("om",x,d),P("dm",x,d),P("P",x,c*3),P("Q",x,c*3),b.Q=[Int8Array,b.Q[1],c*4],P("U",Uint8Array,c),P("hit",x,5*4096);let z=Object.fromEntries(Object.entries(b).map(([B,[q,W,pe]])=>[B,new q(v.buffer,W,pe)])),V=[];for(let B=0;B<d;B++){let q=e[z.sd[B]*3+1];!U[B]&&q<126&&V.push(B)}return m.size(c,i.length,d,f,g),m.ready(),{get ms(){return E},V:z,step(B,q,W,pe,X,Ne,et,Mt){let Te=performance.now(),G=0;Math.abs(q[0]-S[0])+Math.abs(q[1]-S[1])+Math.abs(q[2]-S[2])>1e-5&&(S=[...q],m.rest(...q),G=1),z.M.set(B.subarray(0,1024));let Me=0;for(let[ye,it,J,de,Q,Ge,D,k,Ee]of h){let rt=(ue,$,Se,Ce,at)=>B[ue*16+at]*$+B[ue*16+4+at]*Se+B[ue*16+8+at]*Ce+B[ue*16+12+at],We=rt(ye,it,J,de,0),yt=rt(ye,it,J,de,1),dt=rt(ye,it,J,de,2),se=rt(Q,Ge,D,k,0)-We,L=rt(Q,Ge,D,k,1)-yt,y=rt(Q,Ge,D,k,2)-dt,I=1/(se*se+L*L+y*y),ce=z.t;for(let ue of V){let $=ue*4,Se=ce[$]-We,Ce=ce[$+1]-yt,at=ce[$+2]-dt,gt=(Se*se+Ce*L+at*y)*I;gt=gt<0?0:gt>1?1:gt;let tt=Se-se*gt,mt=Ce-L*gt,ot=at-y*gt,St=tt*tt+mt*mt+ot*ot;if(St<(Ee+2)*(Ee+2)&&Me<4096){let _t=Math.sqrt(St),At=Me++*5;z.hit[At]=ue,z.hit[At+1]=We+se*gt,z.hit[At+2]=yt+L*gt,z.hit[At+3]=dt+y*gt,z.hit[At+4]=_t<Ee?_t:Ee}}}W=Math.min(W,.042);let H=m.step(W,pe,X,G,Math.max(3,Math.min(12,Math.round(W*60*T))),Me);H&&(Ne.set(z.P),et.set(z.Q),Mt.set(z.U));let fe=performance.now()-Te;return E+=(fe-E)*.1,T=E>9?Math.max(3,T-.1):E<6?Math.min(6,T+.02):T,!!H}}}var Vy=e=>{let t;onmessage=({data:r})=>{if(r.wasm){t=e(r),postMessage({up:1});return}let i=t.step(r.M,r.w,r.dt,r.spin,r.turn,r.P,r.Q,r.U);postMessage({moved:i,P:r.P,Q:r.Q,U:r.U,ms:t.ms},[r.P.buffer,r.Q.buffer,r.U.buffer])}},bl=async(e,t=4)=>{try{let r=await fetch("wear/"+e);if(!r.ok)throw Error(e+" "+r.status);return await r.arrayBuffer()}catch(r){if(!t)throw r;return await new Promise(i=>setTimeout(i,1500)),bl(e,t-1)}},Hy=e=>[".L",".R"].flatMap(t=>{let[r,i,a]=["upperarm01","lowerarm01","wrist"].map(s=>e.id[s+t]),n=s=>e.H[s].toArray();return[[r,...n(r),r,...n(i),4.9],[i,...n(i),i,...n(a),4]]});function Hf(e,t,{live:r=!1,now:i=!1}={}){let a=e.geometry,n=a.attributes,s=e.material,o=n.position.array.slice(),l=Float32Array.from(n.normal.array,B=>B/127),h=n.shade.array.slice(),c=B=>{let q=new Int8Array(B.length/3*4);for(let W=0,pe=0;W<B.length;W+=3,pe+=4)for(let X=0;X<3;X++)q[pe+X]=Math.round(B[W+X]*127);return q},u=(B,q=3)=>{let W=new Ae(B,q,q!==3);return W.setUsage(rf),W};a.setAttribute("built",n.position),a.setAttribute("position",u(o.slice())),a.setAttribute("normal",u(c(l),4)),a.setAttribute("shade",u(h.slice(),1));let d=s.onBeforeCompile,f=s.customProgramCacheKey;s.onBeforeCompile=(B,q)=>{d.call(s,B,q),B.vertexShader=`attribute vec3 built;
`+B.vertexShader.replace("vP = position","vP = built")},s.customProgramCacheKey=()=>f.call(s)+"built";let g={live:!1,ms:0,why:""},v=(...B)=>{let q=t.w.reduce((W,pe)=>W+pe*pe,0)<.9999;return["position","normal","shade"].map((W,pe)=>{let X=a.attributes[W],Ne=X.array;return pe===2&&g.live&&!q&&m?B[pe]:(pe===2&&(m=!q),X.array=B[pe],X.needsUpdate=!0,Ne)})},m=!1,p=0,w=null,_=null,S=null,T=[o.slice(),c(l),h.slice()],E=0,b=0,P=0,M=null,x=null,U=0,z=0,V=B=>{g.why=B,g.live=!1,_?.terminate(),_=null,w.forget()};return e.onBeforeRender=(B,q,W)=>{let pe=W.matrixWorld.elements,X=e.matrixWorld.elements;x=Math.atan2(pe[12]-X[12],pe[14]-X[14])},(async()=>{let B=await bl("drape.bin");if(B.byteLength!==o.length*12)throw Error("drape.bin is for another jacket: run figure/src/cloth.sh");let q={B:o,NB:l,U0:h,I:a.index.array,D:new Int16Array(B)};if(w=ky(q),!r)return;let[W,pe]=await Promise.all([bl("live.bin"),bl("cloth.wasm")]),X={...q,SI:n.skinIndex.array,SW:n.skinWeight.array,L:W,wasm:pe,sticks:Hy(t)};if(i){S=Vf(X),g.live=!0;return}_=new Worker(URL.createObjectURL(new Blob([`(${Vy})(${Vf})`],{type:"text/javascript"}))),_.onerror=Ne=>V("worker: "+Ne.message),_.onmessage=({data:Ne})=>{if(Ne.up){g.live=!0;return}if(E=0,g.ms=Ne.ms,P=Ne.ms>22?P+1:Math.max(0,P-1),P>45){V("slow");return}let et=[Ne.P,Ne.Q,Ne.U];T=Ne.moved?v(...et):et},_.postMessage(X)})().catch(B=>{g.why=String(B.message||B)}),g.update=B=>{if(!w)return;if(b=Math.min(.05,b+B),!g.live){if(!(Math.max(...t.w)>.99999)&&p-- >0)return;let W=performance.now();w.rest(t.w)&&(v(w.cur.slice(),w.cp.slice(),w.cu.slice()),g.ms=performance.now()-W,p=Math.min(3,Math.floor(g.ms/4)));return}if(E||b<=0)return;if(x!==null){if(M!==null){let W=Math.atan2(Math.sin(x-M),Math.cos(x-M));Math.abs(W)>.6&&(W=0);let pe=Math.max(-7,Math.min(7,-W/b)),X=U;U+=(pe-U)*(1-Math.exp(-b*26)),Math.abs(U)<.004&&(U=0),z=Math.max(-55,Math.min(55,(U-X)/b))}M=x}t.bones[0].updateMatrixWorld(!0),t.skel.update();let q=t.skel.boneMatrices;_?(E=1,_.postMessage({M:q,w:[...t.w],dt:b,spin:U,turn:z,P:T[0],Q:T[1],U:T[2]},T.map(W=>W.buffer))):(S.step(q,t.w,b,U,z,...T)&&(T=v(...T)),g.ms=S.ms),b=0},g}var Gf=e=>(e=Be(e),e*e*e*(e*(6*e-15)+10)),Sl=async(e,t,r=5)=>{try{let i=await fetch("wear/"+e);if(!i.ok)throw Error(e+" "+i.status);return await i[t]()}catch(i){if(!r)throw i;return await new Promise(a=>setTimeout(a,1500)),Sl(e,t,r-1)}},Wf=["skin.avif","eyes.webp","hair.webp","brows.png","lashes.png"];async function Gy(e){let t=new Image,r=URL.createObjectURL(e);t.src=r,await t.decode().catch(()=>new Promise((a,n)=>{t.complete&&t.naturalWidth?a():(t.onload=a,t.onerror=n)}));let i=new xn(t);return i.colorSpace=Qe,i.anisotropy=4,i.needsUpdate=!0,i}async function Xf(e=async()=>{}){let[t,r,...i]=await Promise.all([Sl("figure.json","json"),Sl("figure.bin","arrayBuffer"),...Wf.map(b=>Sl(b,"blob").then(Gy))]),a=Object.fromEntries(Wf.map((b,P)=>[b.split(".")[0],i[P]])),n=new Ze,s=0,o=(b,P)=>{let M=new b(r,s,P);return s+=M.byteLength,s+=-s&3,M},l=[],h=[],c=new Ri({colorWrite:!1,transparent:!0}),u=kf(t),d=u.skel;n.add(u.bones[0]),n.updateMatrixWorld(!0);let f=(b,P)=>{let M=new Za(b,P);return M.bind(d,new ee),M.frustumCulled=!1,M.raycast=()=>{},b.boundingSphere=new Mi(Dt(0,90,0),140),M.boundingSphere=b.boundingSphere,M},g={...Lf(),...Ff(a),hair:Of(a),shoes:zf()};g.limb=g.skin;for(let[b,P,M,x]of t.parts){let U=o(Int16Array,P*3),z=o(Uint16Array,M),V=o(Int8Array,P*3),B=o(Uint8Array,P),q=x?o(Uint16Array,P*2):null,W=o(Uint8Array,P*4),pe=o(Uint8Array,P*4),X=new Oe,Ne=new Float32Array(P*3);for(let G=0;G<Ne.length;G++)Ne[G]=U[G]/150;X.setAttribute("position",new Ae(Ne,3)),X.setAttribute("normal",new Ae(V,3,!0)),X.setAttribute("shade",new Ae(B,1,!0)),q&&X.setAttribute("uv",new Ae(q,2,!0)),X.setAttribute("skinIndex",new Ae(W,4)),X.setAttribute("skinWeight",new Ae(pe,4,!0)),X.setIndex(new Ae(z,1));let et=b==="coat"||b==="legs"||b==="skin"||b==="limb"||b==="shoes",Mt=f(X,g[b]);if(Mt.castShadow=Mt.receiveShadow=!0,Mt.name=b,Mt.renderOrder=et?2:b==="hair"?4:3,!et){b!=="hair"&&(Mt.castShadow=!1),n.add(Mt);continue}let Te=f(X,c);Te.renderOrder=1,Te.visible=!1,l.push(Te),n.add(Te,Mt)}{let[b,P,M]=t.hoop,x=new He({color:16045467,metalness:1,roughness:.12,envMapIntensity:1.6}),U=new Ts(1.15,.13,12,40);g.hoop=x;for(let z of[-1,1]){let V=new Re(U,x);V.position.set(z*b,P-.95,-M),V.rotation.y=Math.PI/2-z*.25,V.castShadow=V.receiveShadow=!0,V.renderOrder=3,h.push(V),V.position.sub(u.H[u.id.head]),u.bones[u.id.head].add(V)}}let v=Hf(n.getObjectByName("coat"),u,{live:!(window.isPhone??!0)&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&!location.search.includes("still"),now:location.search.includes("shot")});n.visible=!1;let m=t.face,p=Dt(-26,46,62),w=Dt(0,0,0),_=Dt(0,0,0),S=b=>{n.visible=b>.002;for(let P in g){let M=g[P],x=b<.999||!!M.userData.thin;M.transparent!==x&&(M.transparent=x,M.needsUpdate=!0),M.opacity=b}for(let P of l)P.visible=b<.999;for(let P of[...n.children,...h])!l.includes(P)&&P.material&&!P.material.userData.thin&&P.material!==g.eyes&&(P.castShadow=b>.6)},T=async(b,P,M,x,U=async()=>{})=>{let z=V=>new Promise(B=>setTimeout(B,V));for(let V of Object.values(a))await U(),b.initTexture(V);for(let V of[.5,1])await U(),S(V),n.visible=!1,await Promise.race([b.compileAsync(n,M,P),z(9e3)]);for(let V of[1,.5])await U(),S(V),x(),S(0)},E={group:n,jacket:v,soles:()=>["L","R"].flatMap(b=>{let P=u.id["foot."+b],M=b==="L"?1:-1,x=u.bones[P].matrixWorld;return[[13.95,-4.2],[18,12.9]].map(([U,z])=>Dt(M*U,0,z).sub(u.H[P]).applyMatrix4(x).setY(0))}),bones:u,cord:u.cord,strap:1,warm:T,hold(b,P){u.set(b,P)},get at(){return u.to},update(b,P={a:0,tw:0,f:0},M=19){u.step(b,P,M,m,n),v.update(b)},pose(b,P,M,x=1/60,U=19){let z=Gf(P);return u.step(x,M,U,m,n),v.update(x),w.lerpVectors(b.position,p,z),_.lerpVectors(p,u.pos,z),b.position.lerpVectors(w,_,z),b.quaternion.slerp(u.quat,Gf(P*1.15)),E.strap=ne(1,Je(.55,1,u.w[0]),Je(.25,.6,P)),S(Je(.42,.86,P)),z}};return u.set("cross",!0),u.step(0,{a:0,tw:0,f:0},19,m,n),E}var ko=new O;function ai(e,t,r,i,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;ko.copy(t),ko[i]=0,ko.normalize();let h=.5*s/(s+o),c=1-ko.angleTo(e)/l;return Math.sign(ko[r])===1?c*h:o/(s+o)+h+h*(1-c)}var wl=class A1 extends ts{constructor(t=1,r=1,i=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,r/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:i,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,h=new O,c=new O(t,r,i).divideScalar(2).subScalar(n),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new O,m=.5/s;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[p+0]=c.x*Math.sign(l.x)+h.x*n,u[p+1]=c.y*Math.sign(l.y)+h.y*n,u[p+2]=c.z*Math.sign(l.z)+h.z*n,d[p+0]=h.x,d[p+1]=h.y,d[p+2]=h.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[w+0]=ai(v,h,"z","y",n,i),f[w+1]=1-ai(v,h,"y","z",n,r);break;case 1:v.set(-1,0,0),f[w+0]=1-ai(v,h,"z","y",n,i),f[w+1]=1-ai(v,h,"y","z",n,r);break;case 2:v.set(0,1,0),f[w+0]=1-ai(v,h,"x","z",n,t),f[w+1]=ai(v,h,"z","x",n,i);break;case 3:v.set(0,-1,0),f[w+0]=1-ai(v,h,"x","z",n,t),f[w+1]=1-ai(v,h,"z","x",n,i);break;case 4:v.set(0,0,1),f[w+0]=1-ai(v,h,"x","y",n,t),f[w+1]=1-ai(v,h,"y","x",n,r);break;case 5:v.set(0,0,-1),f[w+0]=ai(v,h,"x","y",n,t),f[w+1]=1-ai(v,h,"y","x",n,r);break}}static fromJSON(t){return new A1(t.width,t.height,t.depth,t.segments,t.radius)}},Vo=.016666666666666666,qf=10,is=Vo/qf;function Yf({box:e,edge:t=1e9,gravity:r=520}){let i=[],a=[],n=[],s=[],o=[],l=[],h=[],c=[],u=[],d=[],f=[],g=[],v=[],m=[],p=[],w,_,S,T,E,b,P,M,x,U=0,z=0,V,B,q,W,pe,X,Ne,et={time:0,sheets:g,box:e};et.point=(H,fe,ye,{weight:it=1,r:J=.05,drag:de=0,free:Q=0,near:Ge=J}={})=>(i.push(H,fe,ye),n.push(1/it),s.push(J),o.push(de),l.push(Ge),h.push(Q),U++),et.link=(H,fe,ye=null,it=0)=>{c.push(H),u.push(fe),f.push(it),d.push(ye??Math.hypot(i[H*3]-i[fe*3],i[H*3+1]-i[fe*3+1],i[H*3+2]-i[fe*3+2]))},et.solid=H=>{for(let fe=0;fe<H.length;fe++)for(let ye=fe+1;ye<H.length;ye++)et.link(H[fe],H[ye]);return H},et.hand=(H,fe,ye,it)=>v.push({ids:H,from:fe,to:ye,path:it}),et.kick=(H,fe,ye)=>m.push({ids:H,at:fe,fn:ye,done:!1}),et.front=(H,fe)=>p.push({ids:H,off:fe}),et.get=(H,fe)=>fe.set(_[H*3],_[H*3+1],_[H*3+2]),et.show=H=>{for(let fe=0;fe<_.length;fe++)_[fe]=w[fe]+(T[fe]-w[fe])*H;Mt(_,S)},et.sheet=(H,fe,ye,{weight:it=1,r:J=.05,drag:de=0,stretch:Q=0,bend:Ge=1e-5,flat:D=1,wrinkle:k=0,fold:Ee=null,free:rt=()=>0,near:We=J,rand:yt=()=>.5}={})=>{let dt=H.length,se=fe.length,L=U,y={x:0,y:0,z:0,set(Se,Ce,at){return this.x=Se,this.y=Ce,this.z=at,this}};for(let Se of fe)for(let Ce of H)ye(Ce,Se,y),et.point(y.x,y.y,y.z,{weight:it,r:J,drag:de,near:We,free:rt(Ce,Se)});let I=(Se,Ce)=>L+Ce*dt+Se,ce=(Se,Ce,at,gt)=>Math.hypot(H[Se]-H[at],fe[Ce]-fe[gt]),ue=(Se,Ce,at,gt,tt,mt)=>{let ot=I(Se,Ce),St=I(at,gt),_t=Math.hypot(i[ot*3]-i[St*3],i[ot*3+1]-i[St*3+1],i[ot*3+2]-i[St*3+2]);et.link(ot,St,(_t+(ce(Se,Ce,at,gt)-_t)*mt)*(1+(yt()-.5)*k),tt)};for(let Se=0;Se<se;Se++)for(let Ce=0;Ce<dt;Ce++)if(Ce+1<dt&&ue(Ce,Se,Ce+1,Se,Q,D),Se+1<se&&ue(Ce,Se,Ce,Se+1,Q,D),Ce+1<dt&&Se+1<se&&(ue(Ce,Se,Ce+1,Se+1,Q*4+Ge*.02,D),ue(Ce+1,Se,Ce,Se+1,Q*4+Ge*.02,D)),Ce+2<dt&&ue(Ce,Se,Ce+2,Se,Ge,D),Se+2<se){let at=Ee!==null&&fe[Se]<Ee&&fe[Se+2]>Ee;ue(Ce,Se,Ce,Se+2,at?Ge*.15:Ge,D),at&&(d[d.length-1]*=.93)}let $={base:L,us:H,vs:fe,nu:dt,nv:se,free:rt,at(Se,Ce,at,gt,tt){let mt=1;for(;mt<dt-1&&H[mt]<Se;)mt++;let ot=1;for(;ot<se-1&&fe[ot]<Ce;)ot++;let St=(Se-H[mt-1])/(H[mt]-H[mt-1]),_t=(Ce-fe[ot-1])/(fe[ot]-fe[ot-1]),At=[I(mt-1,ot-1)*3,I(mt,ot-1)*3,I(mt-1,ot)*3,I(mt,ot)*3],Ct=(1-St)*(1-_t),qt=St*(1-_t),Y=(1-St)*_t,pt=St*_t,je=(kt,Nt)=>kt[At[0]+Nt]*Ct+kt[At[1]+Nt]*qt+kt[At[2]+Nt]*Y+kt[At[3]+Nt]*pt,nt=je(S,0),xt=je(S,1),ft=je(S,2),Ut=1/(Math.hypot(nt,xt,ft)||1);nt*=Ut,xt*=Ut,ft*=Ut,gt.set(je(_,0)+nt*at,je(_,1)+xt*at,je(_,2)+ft*at),tt.set(nt,xt,ft)}};return g.push($),$},et.ready=()=>{T=new Float64Array(i),P=new Float64Array(i),w=new Float64Array(i),_=new Float64Array(i),S=new Float64Array(U*3),E=new Float64Array(i),b=new Float64Array(U*3),M=new Float64Array(n),x=new Float64Array(U),X=new Float64Array(U*3),z=c.length,Ne=Array.from({length:z},(fe,ye)=>ye);let H=5;for(let fe=z-1;fe>0;fe--){H=H*16807%2147483647;let ye=H%(fe+1);[Ne[fe],Ne[ye]]=[Ne[ye],Ne[fe]]}return V=new Int32Array(Ne.map(fe=>c[fe])),B=new Int32Array(Ne.map(fe=>u[fe])),q=new Float64Array(Ne.map(fe=>d[fe])),W=new Float64Array(Ne.map(fe=>f[fe]/(is*is))),pe=new Float64Array(o),Mt(),Mt(_,S),et};function Mt(H=T,fe=X){for(let ye of g){let{base:it,nu:J,nv:de}=ye;for(let Q=0;Q<de;Q++)for(let Ge=0;Ge<J;Ge++){let D=(it+Q*J+Math.max(0,Ge-1))*3,k=(it+Q*J+Math.min(J-1,Ge+1))*3,Ee=(it+Math.max(0,Q-1)*J+Ge)*3,rt=(it+Math.min(de-1,Q+1)*J+Ge)*3,We=H[k]-H[D],yt=H[k+1]-H[D+1],dt=H[k+2]-H[D+2],se=H[rt]-H[Ee],L=H[rt+1]-H[Ee+1],y=H[rt+2]-H[Ee+2],I=(it+Q*J+Ge)*3,ce=yt*y-dt*L,ue=dt*se-We*y,$=We*L-yt*se,Se=1/(Math.hypot(ce,ue,$)||1);fe[I]=ce*Se,fe[I+1]=ue*Se,fe[I+2]=$*Se}}}let Te={x:0,y:0,z:0,set(H,fe,ye){return this.x=H,this.y=fe,this.z=ye,this}},G={x:0,y:0,z:0};function Me(H){for(let J=0;J<U;J++)x[J]=H>=h[J]?M[J]:0;for(let J of v)if(H>=J.from&&H<J.to)for(let de of J.ids)x[de]=0;for(let J of m)if(!J.done&&H>=J.at){J.done=!0;for(let de of J.ids)J.fn(T[de*3],T[de*3+1],T[de*3+2],Te),b[de*3]+=Te.x,b[de*3+1]+=Te.y,b[de*3+2]+=Te.z}for(let J=0;J<U;J++){let de=J*3;if(E[de]=T[de],E[de+1]=T[de+1],E[de+2]=T[de+2],!!x[J]){if(b[de+1]-=r*is,pe[J]){let Q=b[de]*X[de]+b[de+1]*X[de+1]+b[de+2]*X[de+2],Ge=-Q*Math.min(1,pe[J]*(4+Math.abs(Q))*is);b[de]+=X[de]*Ge,b[de+1]+=X[de+1]*Ge,b[de+2]+=X[de+2]*Ge}T[de]+=b[de]*is,T[de+1]+=b[de+1]*is,T[de+2]+=b[de+2]*is}}for(let J of v)if(H>=J.from&&H<J.to)for(let de of J.ids){let Q=de*3;G.x=P[Q],G.y=P[Q+1],G.z=P[Q+2],J.path(H-J.from,G,Te),T[Q]=Te.x,T[Q+1]=Te.y,T[Q+2]=Te.z}for(let J=0;J<z;J++){let de=V[J],Q=B[J],Ge=x[de],D=x[Q],k=Ge+D;if(!k)continue;let Ee=de*3,rt=Q*3,We=T[rt]-T[Ee],yt=T[rt+1]-T[Ee+1],dt=T[rt+2]-T[Ee+2],se=Math.sqrt(We*We+yt*yt+dt*dt)||1e-6,L=(se-q[J])/(k+W[J])/se;T[Ee]+=We*L*Ge,T[Ee+1]+=yt*L*Ge,T[Ee+2]+=dt*L*Ge,T[rt]-=We*L*D,T[rt+1]-=yt*L*D,T[rt+2]-=dt*L*D}let{x:fe,y:ye,z:it}=e;for(let J=0;J<U;J++){if(!x[J])continue;let de=J*3,Q=l[J],Ge=t-Math.hypot(T[de],T[de+2]),D=s[J]+(Ge<1.3?.11:0),k=0;if(Math.abs(T[de])<fe+Q&&T[de+1]<ye+Q&&Math.abs(T[de+2])<it+Q){let Ee=fe+Q-Math.abs(T[de]),rt=ye+Q-T[de+1],We=it+Q-Math.abs(T[de+2]);rt<Ee&&rt<We?T[de+1]+=rt:Ee<We?T[de]+=Math.sign(T[de]||1)*Ee:T[de+2]+=Math.sign(T[de+2]||1)*We,k=.06}if(T[de+1]<D){let Ee=t-Ge;if(Ge>-.12)if(T[de+1]>D-.9)T[de+1]=D,k=.22;else{let rt=(t+.12)/(Ee||1);T[de]*=rt,T[de+2]*=rt}}k&&(T[de]-=(T[de]-E[de])*k,T[de+2]-=(T[de+2]-E[de+2])*k)}for(let J of p){let de=1e9,Q=-1e9;for(let Ge of J.ids)de=Math.min(de,T[Ge*3+1]),Q=Math.max(Q,T[Ge*3+2]);if(de<ye+.15&&Q>it)for(let Ge of J.ids)x[Ge]&&(T[Ge*3+2]=Math.max(T[Ge*3+2],it+J.off))}for(let J=0;J<U;J++){let de=J*3,Q=.9985/is;b[de]=(T[de]-E[de])*Q,b[de+1]=(T[de+1]-E[de+1])*Q,b[de+2]=(T[de+2]-E[de+2])*Q}}return et.step=()=>{w.set(T),Mt();for(let H=0;H<qf;H++)Me(et.time+H*is);et.time+=Vo},et.count=()=>[U,z],et}var Wy="#dcb469",Xy="#5b1020",cu="#e9c98c",er=e=>()=>(e=e*16807%2147483647)/2147483647;function Li(e,t){let r=document.createElement("canvas");return r.width=e,r.height=t,[r,r.getContext("2d",{willReadFrequently:!1})]}var Zf=(e,t,r)=>{e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(t*.5,-r,t,0),e.quadraticCurveTo(t*.5,r,0,0),e.fill()};function qy(e,t){e.lineWidth=t*.035,e.lineCap="round",e.beginPath(),e.moveTo(-t*.5,0),e.quadraticCurveTo(0,-t*.12,t*.5,0),e.stroke();for(let r=0;r<5;r++){let i=-t*.36+r*t*.18,a=-t*.06*Math.sin((r+.7)/5*Math.PI);for(let n of[-1,1])e.save(),e.translate(i,a),e.rotate(n*.85),Zf(e,t*(.26-r*.022),t*.055),e.restore()}e.save(),e.translate(t*.48,0),Zf(e,t*.16,t*.04),e.restore()}function Yy(e,t){e.beginPath(),e.moveTo(0,t*.95),e.bezierCurveTo(-t*1.5,t*.05,-t*.95,-t*1.05,0,-t*.35),e.bezierCurveTo(t*.95,-t*1.05,t*1.5,t*.05,0,t*.95),e.fill()}function lu(e,t,r,i,a,n){for(let s of[-t,0,t])for(let o of[-t,0,t])r+s+a<0||r+s-a>t||i+o+a<0||i+o-a>t||(e.save(),e.translate(r+s,i+o),n(e),e.restore())}function $f(e,t,r){e.fillStyle=r?"rgb(0,150,0)":Xy,e.fillRect(0,0,t,t),e.fillStyle=e.strokeStyle=r?"rgb(0,74,235)":Wy;let i=er(91),a=t/768,n=(s,o)=>{for(let l=0;l<4;l++)for(let h=0;h<4;h++){let c=(h+l%2*.5+.25)*t/4+(i()-.5)*s*a,u=(l+.5)*t/4+(i()-.5)*s*a;lu(e,t,c,u,t/4,d=>o(d,h,l,t/4))}};n(8,(s,o,l,h)=>{s.rotate(((o+l)%2?-1:1)*.7+l%2*Math.PI),qy(s,h*.82)}),n(26,(s,o,l,h)=>{s.translate(h*.5,h*.5),s.rotate(((o+l)%2?-1:1)*.35),Yy(s,h*.085)})}function Kf(e){let[t,r]=Li(e,e),[i,a]=Li(e,e);$f(r,e,!1),$f(a,e,!0);let n=er(7);for(let g=0;g<16e3;g++)r.fillStyle=n()<.5?"rgba(255,255,255,.045)":"rgba(0,0,0,.055)",r.fillRect(n()*e,n()*e,(1+n()*3)*e/768,1.2*e/768);let s=512,[o,l]=Li(s,s);l.fillStyle="#808080",l.fillRect(0,0,s,s);for(let g=0;g<260;g++){let v=n()*s,m=n()*s,p=8+n()*46,w=n()<.5;lu(l,s,v,m,p,_=>{let S=_.createRadialGradient(0,0,0,0,0,p);S.addColorStop(0,w?"rgba(255,255,255,.09)":"rgba(0,0,0,.09)"),S.addColorStop(1,"rgba(128,128,128,0)"),_.fillStyle=S,_.fillRect(-p,-p,p*2,p*2)})}for(let g=0;g<40;g++){let v=n()*s,m=n()*s,p=n()*6.3,w=20+n()*90;lu(l,s,v,m,w,_=>{_.rotate(p);for(let[S,T,E]of[["rgba(255,255,255,.12)",3.4,0],["rgba(255,255,255,.16)",1.4,0],["rgba(0,0,0,.12)",1.6,2.4]])_.lineWidth=T,_.strokeStyle=S,_.beginPath(),_.moveTo(-w/2,E),_.quadraticCurveTo(0,5+E,w/2,E),_.stroke()})}let h=l.getImageData(0,0,s,s).data,[c,u]=Li(s,s),d=u.createImageData(s,s),f=(g,v)=>h[((v+s)%s*s+(g+s)%s)*4];for(let g=0;g<s;g++)for(let v=0;v<s;v++){let m=(f(v+2,g)-f(v-2,g))/40,p=(f(v,g+2)-f(v,g-2))/40,w=Math.hypot(m,p,1),_=(g*s+v)*4;d.data[_]=128-127*m/w,d.data[_+1]=128+127*p/w,d.data[_+2]=128+127/w,d.data[_+3]=255}return u.putImageData(d,0,0),[t,i,c]}function Jf(){let[e,t]=Li(256,256),r=er(3);t.fillStyle="#ececec",t.fillRect(0,0,256,256);for(let i=0;i<256;i++){let a=224+r()*31;t.fillStyle=`rgb(${a},${a},${a})`,t.fillRect(i,0,1,256)}for(let i of[10,236])t.fillStyle="#fff",t.fillRect(i,0,10,256),t.fillStyle="#bdbdbd",t.fillRect(i+(i<99?12:-5),0,4,256);return t.fillStyle="#c9c9c9",t.fillRect(0,0,5,256),t.fillRect(251,0,5,256),e}function jf(){let[e,t]=Li(256,256),r=er(17);t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=4)for(let a=0;a<256;a+=4){let n=((i+a)/4%2?150:106)+(r()-.5)*46;t.fillStyle=`rgb(${n},${n},${n})`,t.fillRect(i,a,4,4)}return e}function Qf(e,t,r){let i=r/e,a=[0,1,2].map(()=>Li(r,Math.round(t*i)));return a.forEach(([n,s],o)=>{s.fillStyle=["#1a1412","rgb(0,168,0)","#606060"][o],s.fillRect(0,0,n.width,n.height),s.strokeStyle=["#e0b663","rgb(0,80,240)","#c8c8c8"][o],s.lineJoin="round";let l=n.width/2,h=n.height/2;for(let[c,u]of[[.62,.07],[.8,.022]])s.lineWidth=u*i,s.beginPath(),s.roundRect(c*i,c*i,n.width-2*c*i,n.height-2*c*i,.3*i),s.stroke();s.fillStyle=s.strokeStyle,s.textAlign="center",s.textBaseline="middle",s.font=`${4.6*i}px "Dancing Script", cursive`,s.fillText("A",l-.1*i,h+.22*i),s.lineWidth=.05*i,s.beginPath(),s.arc(l,h,2.9*i,0,7),s.stroke()}),a.map(n=>n[0])}var Zy=[768,460];function tp(e,t,r){let[i,a]=Zy,[n,s]=Li(i,a),o=()=>{s.fillStyle="#f6efdf",s.fillRect(0,0,i,a);let l=er(12);for(let c=0;c<5e3;c++)s.fillStyle=l()<.5?"rgba(120,90,50,.07)":"rgba(255,255,255,.35)",s.fillRect(l()*i,l()*a,1+l()*4,1.5);s.strokeStyle="#a8843f",s.lineWidth=3,s.strokeRect(128,30,i-158,a-60),s.beginPath(),s.arc(68,a/2,34,0,7),s.fillStyle="#b99a5b",s.fill(),s.textAlign="center",s.textBaseline="middle";let h=128+(i-158)/2;for(let[c,u,d,f]of[[`For ${e}`,160,.4,"#1d140c"],[`From ${t}`,104,.73,"#4e3319"]]){s.fillStyle=f,s.font=`600 ${u}px "Dancing Script", cursive`;let g=s.measureText(c).width,v=i-250;g>v&&(s.font=`600 ${u*v/g}px "Dancing Script", cursive`),s.fillText(c,h,a*d)}r?.()};return o(),[n,o]}function ep(e,t=256){let[r,i]=Li(t,t),a=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[n,s]of e)a.addColorStop(n,s);return i.fillStyle=a,i.fillRect(0,0,t,t),r}function np(e=256){let[t,r]=Li(e,e),i=e/1.7,a=(e-i)/2;r.shadowOffsetX=e*2,r.fillStyle="#000";for(let[n,s,o]of[[34,.42,6],[14,.3,1],[5,.35,-2]])r.shadowBlur=n,r.shadowColor=`rgba(20,12,6,${s})`,r.beginPath(),r.roundRect(a-o-e*2,a-o,i+o*2,i+o*2,10),r.fill();return t}var Tl=2.35,Nn=12.4,hn=9.1,_e=10.3,ke=.13,Pe=1.35,Ho=3.7,yn=.022,Jn=.06,$y=.15,ip=.5,Kr=.6,Go=1.42,Ie=1.7,Ky=3.3,ae=(e=0,t=0,r=0)=>new O(e,t,r),ss=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),Di=e=>(e=ss(e),e*e*(3-2*e)),Es=(e,t,r)=>Di((e-t)/(r-t)),Jr=(e,t,r)=>e+(t-e)*r,mn=(e,t,r)=>Array.from({length:r+1},(i,a)=>e+(t-e)*a/r),nr=class{constructor(e,t,r){this.n=[ae(0,0,1),ae(1),ae(0,0,-1),ae(-1)][e],this.t=[ae(1),ae(0,0,-1),ae(-1),ae(0,0,1)][e],this.R=t,this.half=r}at(e,t,r,i,a){let n=_e-ke,s=ss((t-n)/(ke*Math.PI/2))*Math.PI/2,o=this.R,l=t;if(t>n){o=this.R-ke+Math.cos(s)*ke,l=n+Math.sin(s)*ke;let p=t-n-ke*Math.PI/2;p>0&&(o-=p)}let h=Math.abs(e)-(this.half-ke),c=e,u=0;h>0&&(u=ss(h/ke)*Math.PI/4,c=Math.sign(e)*(this.half-ke+ke*Math.sin(u)));let d=Math.cos(s),f=Math.sin(s),g=r-ke*(1-Math.cos(u)),v=Math.cos(u),m=Math.sin(u)*Math.sign(e);i.set(this.n.x*(o+d*g)+this.t.x*c,l+f*g,this.n.z*(o+d*g)+this.t.z*c),a.set(this.n.x*d*v+this.t.x*m,f*v,this.n.z*d*v+this.t.z*m)}},El=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.edge=[],this.free=[],this.idx=[],this.at=[]}add(e,t,r,i,a,{map:n=(u,d)=>[u,d,0],uv:s,shade:o=()=>1,tilt:l,free:h,ends:c}){let u=this.pos.length/3,d=ae(),f=ae(),g=[ae(),ae(),ae()],v=ae(),m=(T,E,b,P)=>{let[M,x,U]=n(T,E);e.at(M,x,r+(U||0),b,P),l&&(P.addScaledVector(e.t,l[0]),P.y+=l[1],P.normalize())};for(let T of a)for(let E of i){let[b,P,M]=n(E,T),x=o(b,P,E,T);m(E,T,d,f),this.pos.push(d.x,d.y,d.z),this.nor.push(f.x,f.y,f.z),this.uv.push(...s(b,P,E,T)),this.col.push(x,x,x),this.edge.push(...c?c(b,P):[9,9],b,P),this.free.push(h(b,P)),this.at.push([t,b,P,M||0])}let p=i.length-1>>1,w=a.length-1>>1;m(i[p],a[w],g[0],v),m(i[p+1],a[w],g[1],f),m(i[p],a[w+1],g[2],f);let _=g[1].sub(g[0]).cross(g[2].sub(g[0])).dot(v)<0,S=i.length;for(let T=0;T<a.length-1;T++)for(let E=0;E<S-1;E++){let b=u+T*S+E,P=b+1,M=b+S,x=M+1;_?this.idx.push(b,M,P,P,M,x):this.idx.push(b,P,M,P,x,M)}}geometry(){let e=this.g=new Oe,t=(r,i,a)=>e.setAttribute(r,new le(i,a));return t("position",this.pos,3),t("normal",this.nor,3),t("uv",this.uv,2),t("color",this.col,3),t("edge",this.edge,4),t("free",this.free,1),e.setIndex(this.idx),this.first=Math.min(...this.free),e}update(e){if(e<this.first)return;let t=this.g.attributes.position.array,r=this.g.attributes.normal.array,i=ae(),a=ae();for(let n=0;n<this.free.length;n++){let s=Di((e-this.free[n])/.14);if(s<=0)continue;let[o,l,h,c]=this.at[n],u=n*3;o.at(l,h,c,i,a),t[u]=i.x,t[u+1]=i.y,t[u+2]=i.z;for(let[d,f]of[[0,a.x],[1,a.y],[2,a.z]])r[u+d]=Jr(this.nor[u+d],f,s)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};function sp({scene:e,camera:t,renderer:r,name:i,from:a,still:n,hint:s,edge:o=1e9,fine:l=!0}){let h=[],c=j=>(h.push(j),j),u=new Ze,d=Math.min(8,r.capabilities.getMaxAnisotropy()),f=(j,ct,st)=>{let ht=c(new Gr(j));return ct&&(ht.colorSpace=Qe),ht.anisotropy=d,st&&(ht.wrapS=ht.wrapT=yi,ht.repeat.set(st,st)),ht},g=(j,ct,st=u,ht=!0)=>{let vt=new Re(j,ct);return vt.frustumCulled=!1,vt.castShadow=ht,vt.receiveShadow=!0,st.add(vt),vt},v=Math.atan2(t.position.x,t.position.z)-.5;u.rotation.y=v,u.scale.setScalar(Tl),e.add(u);let m=er(41),p={value:0},w=ke*.9+yn*3,_=Nn-w*2,S=hn-w*2,T=_e-w*1.4,E=1.9,b=_+.16,P=S+.16,M=_e+yn*7+Pe*.05,x=Yf({box:{x:_/2,y:T,z:S/2},edge:o/Tl}),U=[new nr(0,hn/2,Nn/2),new nr(1,Nn/2,hn/2),new nr(2,hn/2,Nn/2),new nr(3,Nn/2,hn/2)],z=[_e+hn/2-ke*.43,_e-ke*.3,_e+hn/2-ke*.43,_e-ke*.3],V=[Kr,Kr+.36,Kr+.1,Kr+.43],B=[1.6,-.8,-1.2,.6],q=[0,1,2,3].map(j=>(ct,st)=>st<=.01?1e9:V[j]+(z[j]-st)/46+Math.abs(ct-B[j])*.011),W=U.map((j,ct)=>{let st=j.half,ht=[...mn(0,_e-ke,11),...ct%2?[z[ct]]:mn(_e+ke*.57,z[ct],7)],vt=ae();return x.sheet(mn(-st,st,ct%2?12:15),ht,(Tt,Pt,It)=>j.at(Tt,Pt,0,It,vt),{weight:.5,r:.1,drag:.045,bend:4e-6,wrinkle:.045,fold:_e-ke*.2,free:q[ct],rand:m})}),pe=(j,ct,st,ht)=>{let vt=[];return j.vs.forEach((Tt,Pt)=>j.us.forEach((It,Xt)=>{Tt>=ht&&It>=ct&&It<=st&&vt.push(j.base+Pt*j.nu+Xt)})),vt},X=(j,ct,st,ht,vt,Tt)=>(Pt,It,Xt)=>{let zt=ss(Pt/.34),Ft=zt*zt*(3-2*zt),$t=st*Ft;Xt.set(It.x+j.x*$t+ct.x*Tt*Ft,It.y+ht*Math.sin(Math.PI*Math.min(1,zt*.8))-vt*Ft*Ft,It.z+j.z*$t+ct.z*Tt*Ft)};x.hand(pe(W[0],.2,3.4,z[0]-1.5),V[0],V[0]+.3,X(U[0].n,U[0].t,11.5,3.4,3.2,-1.6)),x.hand(pe(W[2],-3,.4,z[2]-1.5),V[2],V[2]+.28,X(U[2].n,U[2].t,10.5,3.2,2.4,1.5)),x.hand(pe(W[1],-2,.6,z[1]-1.2),V[1],V[1]+.2,X(U[1].n,U[1].t,7,.8,1.6,1.2)),x.hand(pe(W[3],-.6,2,z[3]-1.2),V[3],V[3]+.2,X(U[3].n,U[3].t,7,.8,1.6,-1.2));let Ne=yn*7,et=[x.point(0,M,0,{weight:6,r:.1,free:Jn}),x.point(0,M+Ho*.62,0,{weight:2,r:.1,free:Jn}),...mn(0,Math.PI*2,6).slice(0,6).map(j=>x.point(Math.cos(j)*Ho*.82,M+Ho*.22,-Math.sin(j)*Ho*.82,{weight:2,r:.1,free:Jn}))];x.solid(et);let Mt=[0,1,2,3].map(j=>{let ct=new nr(j,j%2?Nn/2:hn/2,99),st=_e+(j%2?Nn:hn)/2-ke*.43,ht=ae(),vt=(Pt,It)=>It<.01?$y:Jn,Tt=x.sheet([-Pe/2,0,Pe/2],mn(0,st,26),(Pt,It,Xt)=>ct.at(Pt,It,Ne+j%2*yn,Xt,ht),{weight:.35,r:.07,near:w+Ne-.01,drag:.02,bend:3e-6,flat:.75,free:vt,rand:m,wrinkle:.01});for(let Pt of[0,1,2])x.link(Tt.base+78+Pt,et[0]);return{P:ct,S:Tt,end:st,free:vt}}),Te=(j,ct,st)=>(ht,vt,Tt)=>{let Pt=Jr(_e+hn/2,_e-Math.min(_e*st,Pe*5),vt),It=j*(Pe*.55+ct*Di(vt*1.25))+ht*Pe*(.6+.42*Di(vt*2))+Math.sin(vt*8+j*3)*Pe*.12,Xt=Ne+yn*(j<-.7?3:6)+Pe*(.24*Math.sin(vt*Math.PI*2.2+j*1.3)**2*Di(vt*3)+.1*(1-Di(vt*4)));U[0].at(ss(It,-Nn/2+Pe*.4,Nn/2),Math.max(0,Pt),Xt,Tt,ae())},G=[[-1,3.4,.52],[-.55,1.5,.74]].map(([j,ct,st])=>{let ht=Te(j,ct,st),vt=x.sheet([-.5,0,.5],mn(0,1,20),ht,{weight:.35,r:.07,near:w+Ne-.01,drag:.02,bend:12e-6,flat:0,free:()=>Jn,rand:m});for(let Tt of[0,1,2])x.link(vt.base+Tt,et[0]);return vt}),Me=6.6,H=Me*.6,fe=ae(Pe*.95,_e-2.1,hn/2+Ne+yn*14+.08),ye=new cn().setFromEuler(new on(-.02,-.03,-.2)),it=(j,ct)=>ae(j*Me,ct*H,0).applyQuaternion(ye).add(fe),J=[[0,0],[-.06,.46],[-.06,-.46],[.9,.46],[.9,-.46],[.42,0],[.15,.46],[.4,.46],[.65,.46],[.15,-.46],[.4,-.46],[.65,-.46],[.2,0],[.65,0],[.9,0],[.9,.23],[.9,-.23]].map(([j,ct])=>{let st=it(j,ct);return x.point(st.x,st.y,st.z,{weight:.5,r:.06,near:w+Ne+yn*8,free:Jn})});x.solid(J),x.front(J,w+Ne+yn*8),x.kick(J.slice(2),Jn,(j,ct,st,ht)=>ht.set(6,0,30-(ct-fe.y)*9));let de=new ri([ae(0,M+Pe*.2,Pe*.2),ae(Pe*.55,_e+Ne+Pe*.35,hn*.3),ae(Pe*.85,_e+Ne+yn*8,hn/2-ke),ae(Pe*.95,_e-ke*2,hn/2+Ne+yn*8),fe]),Q=mn(0,1,9).slice(0,9).map(j=>{let ct=de.getPointAt(j);return x.point(ct.x,ct.y,ct.z,{weight:.12,r:.05,near:w+Ne,free:Jn})});Q.push(J[0]),Q.forEach((j,ct)=>ct&&x.link(Q[ct-1],j)),x.link(Q[0],et[0]);let Ge=ae(0,M,0),D=new cn,k=new on,Ee=ae();x.hand(et,0,ip,(j,ct,st)=>{let ht=ss((j-Jn)/(ip-Jn)),vt=ht*ht*(2.2-1.2*ht),Tt=Math.sin(ss(j/Jn)*Math.PI)*-.16;D.setFromEuler(k.set(-.5*vt,.7*vt,-1.05*vt)),Ee.set(ct.x,ct.y,ct.z).sub(Ge).applyQuaternion(D),st.set(Ee.x+(l?12.5:19)*vt*ht**.4,M+Ee.y+Tt+9.5*Math.sin(ht*1.75),Ee.z-5*vt)});let rt=T+.14-E/2,We=[];for(let j of[-1,1])for(let ct of[-1,1])for(let st of[-1,1])We.push(x.point(j*b/2,rt+ct*E/2,st*P/2,{weight:2,r:.03,free:Ie}));x.solid(We),x.hand(We,Go,Ie,(j,ct,st)=>{let ht=j/(Ie-Go),vt=.02+.3*ht*ht;st.set(ct.x,ct.y+vt*(.55+.45*Math.sin(j*62+ct.x*.35))*Di(ht*3),ct.z)}),x.kick(We,Ie,(j,ct,st,ht)=>{let vt=[-10.6,.9,1.1],Tt=[j,ct-rt,st];ht.set(-14+vt[1]*Tt[2]-vt[2]*Tt[1],132+vt[2]*Tt[0]-vt[0]*Tt[2],-52+vt[0]*Tt[1]-vt[1]*Tt[0])}),x.ready();let[yt,dt,se]=Kf(l?1536:1024),L=6.8,y=c(new He({map:f(yt,!0,1/L),metalnessMap:f(dt,!1,1/L),metalness:1,roughness:1,normalMap:f(se,!1,1/11),normalScale:new bt(.55,.55),vertexColors:!0,side:Xe,envMapIntensity:1.05}));y.roughnessMap=y.metalnessMap,y.polygonOffsetFactor=-1,y.polygonOffsetUnits=-3500,y.onBeforeCompile=j=>{j.uniforms.uT=p,j.vertexShader=`attribute vec4 edge;attribute float free;varying vec4 vE;varying float vF;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vE=edge;vF=free;`),j.fragmentShader=`uniform float uT;varying vec4 vE;varying float vF;float h11(float x){return fract(sin(x*127.1)*43758.5453);}float n11(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h11(i),h11(i+1.),f);}float jag(float x){return .55*n11(x*1.1)+.28*n11(x*3.7+9.)+.17*n11(x*11.+3.);}
`+j.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float open=smoothstep(-.02,.06,uT-vF),rip=min(vE.x-.62*open*jag(vE.w+sign(vE.z)*23.),vE.y-.5*open*jag(vE.z+61.));if(open>.0&&rip<0.)discard;float torn=step(.02,open)*(1.-smoothstep(.02,.1+.14*n11((vE.z+vE.w)*9.),rip));float crease=open*exp(-pow((vE.w-${_e.toFixed(2)})/.05,2.));`).replace("#include <color_fragment>",`#include <color_fragment>
if(!gl_FrontFacing)diffuseColor.rgb=vec3(.74,.67,.55)*(1.-.22*crease);diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.5*crease),vec3(.86,.81,.7),torn);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(!gl_FrontFacing)totalEmissiveRadiance+=vec3(.12,.1,.074);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if(!gl_FrontFacing){metalnessFactor=0.;roughnessFactor=.92;}metalnessFactor*=1.-torn;roughnessFactor=mix(roughnessFactor,.95,torn);`)};let I=j=>.66+.34*Di(j/(_e*.22)),ce=U.map(()=>new El),ue=j=>mn(0,1,j),$=j=>(ct,st)=>[U[j].half-Math.abs(ct),z[j]-st];for(let j of[0,2])ce[j].add(U[j],W[j],0,mn(-Nn/2,Nn/2,30),[...mn(0,_e-ke,20),_e-ke*.5,_e,...mn(_e+ke*.57,z[j],13)],{uv:(ct,st)=>[(j?Nn+hn:0)+ct,st],shade:(ct,st)=>I(st),free:q[j],ends:$(j)});for(let j of[1,3]){let ct=hn/2,st=z[j],ht=ce[j],vt=zt=>j===1?Nn/2+hn/2+zt:-Nn/2-hn/2+zt,Tt={free:q[j],ends:$(j)},Pt=(zt,Ft,$t,ei,Oi,hi)=>ht.add(U[j],W[j],0,zt,Ft,{...Tt,map:$t,uv:ei,shade:Oi,tilt:hi}),It=mn(0,st,18);Pt(mn(-ct,ct,22),It,(zt,Ft)=>[zt,Ft,0],(zt,Ft)=>[vt(zt),Ft],(zt,Ft)=>I(Ft)*.93);let Xt=Math.min(ct*.82,_e*.62);for(let zt of[-1,1])Pt(ue(8),ue(14),(Ft,$t)=>[zt*(ct-Ft*Xt*(1-Math.abs($t*2-1)*.985)),st*$t,yn],(Ft,$t)=>[vt(Ft)+zt*1.3,$t],(Ft,$t,ei)=>I($t)*(ei>.99?1.5:.82+.25*ei),[zt*.22,0]);for(let[zt,Ft,$t,ei]of[[!0,_e*.56,yn*2.4,.4],[!1,_e*.6,yn*4.2,0]]){let Oi=Ot=>ct*(1-.7*Ot),hi=Ot=>zt?st-Ot*Ft:Ot*Ft;Pt(ue(12),[0,1],(Ot,jt)=>[(Ot*2-1)*(Oi(1)+yn*6),hi(1)+(zt?-1:1)*jt*.3,$t-yn*.4],(Ot,jt)=>[vt(Ot),jt],(Ot,jt,Yt,ci)=>I(jt)*(ci?.9:.45));for(let Ot of[-1,1])Pt([0,1],ue(8),(jt,Yt)=>[Ot*(Oi(Yt)+jt*.28),hi(Yt),$t-yn*.3],(jt,Yt)=>[vt(jt),Yt],(jt,Yt,ci)=>I(Yt)*(ci?.9:.4));Pt([0,.014,...mn(.05,.95,18),.986,1],[0,.12,.24,.35,.48,.6,.72,.82,.965,.97,1],(Ot,jt)=>[(Ot*2-1)*Oi(jt),hi(jt),$t],(Ot,jt)=>zt?[vt(0)-(_e-jt)*.9+ei,_e+Ot]:[vt(Ot)+ei,jt+hn*.5],(Ot,jt,Yt,ci)=>I(jt)*(ci>.968||Yt<.01||Yt>.99?1.7:.85+.25*ci),[0,zt?.2:-.14])}}ce.forEach(j=>g(c(j.geometry()),y));let Se=f(Jf(),!0);Se.wrapS=Se.wrapT=yi;let Ce=c(new Ke({color:cu,map:Se,roughness:.36,metalness:.3,side:Xe,vertexColors:!0,sheen:.7,sheenRoughness:.35,sheenColor:new ie(cu).lerp(new ie("#fff"),.55),clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:1.1})),at=new El,gt=mn(-Pe/2,Pe/2,6);Mt.forEach(({P:j,S:ct,end:st,free:ht},vt)=>at.add(j,ct,Ne+vt%2*yn,gt,[...mn(0,_e-ke,24),_e-ke*.5,_e,...mn(_e+ke*.57,st,16)],{map:(Tt,Pt)=>[Tt,Pt,-((Tt/Pe)**2)*Pe*.06+Pe*.015],uv:(Tt,Pt)=>[Tt/Pe+.5,Pt/(Pe*3)],shade:(Tt,Pt)=>I(Pt),free:ht})),G.forEach(j=>{let ct={t:ae(1),at:(st,ht,vt,Tt,Pt)=>j.at(st,ht,vt,Tt,Pt)};at.add(ct,j,0,mn(-.5,.5,6),mn(0,1,40),{map:(st,ht)=>[st,ht>.94?ht-(.5-Math.abs(st))*.2*(ht-.94)/.06:ht,0],uv:(st,ht)=>[st+.5,ht*3],shade:(st,ht)=>.75+.25*Di(ht*5),free:()=>Jn})}),g(c(at.geometry()),Ce);let tt=new Ze;u.add(tt);{let j=[],ct=[],st=[],ht=[],vt=ae(),Tt=ae(),Pt=ae(),It=ae(),Xt=ae(),zt=ae(),Ft=0,$t=([Ot,jt,Yt,ci,hs,cs],bn,di)=>{let us=Ho*jt,Tn=us*(1-Math.cos(2*Math.PI*bn))/2,a1=us*ci*Math.sin(2*Math.PI*bn)*Math.sin(Math.PI*bn)**.6,o1=Tn*Math.cos(Yt)-a1*Math.sin(Yt),R1=Math.max(.04,Tn*Math.sin(Yt)+a1*Math.cos(Yt)+.1+us*ci*.3*Math.sin(Math.PI*bn));return di.set(Math.cos(Ot)*o1,R1,-Math.sin(Ot)*o1)};for(let Ot of[[.12,1.06,.16,.4,1.22,.3],[Math.PI-.16,1.08,.16,.4,1.22,-.3],[-.86,.92,.3,.42,1.15,-.26],[Math.PI+.92,.9,.32,.42,1.15,.26],[1.02,.82,.52,.44,1.1,.22],[Math.PI-1.1,.8,.56,.44,1.1,-.24],[-1.72,.62,.85,.46,1,.1],[1.86,.6,.95,.46,1,-.1],[.2,.5,1.25,.5,.92,0]]){for(let jt=0;jt<=44;jt++){let Yt=jt/44;$t(Ot,Yt,vt),$t(Ot,ss(Yt-.012),Tt),$t(Ot,ss(Yt+.012),Pt),It.subVectors(Pt,Tt).normalize(),Xt.set(Math.sin(Ot[0]),Ot[5]*Math.sin(Math.PI*Yt),Math.cos(Ot[0])).addScaledVector(It,-Xt.dot(It)).normalize(),zt.crossVectors(It,Xt).normalize();let ci=Math.sin(Math.PI*Yt),hs=.3+.76*ci**.6,cs=(1-ci)**3;for(let bn=0;bn<=8;bn++){let di=bn/8-.5;j.push(vt.x+Xt.x*di*Pe*Ot[4]*hs+zt.x*Pe*(.18*di*di*(1-cs)+.1*cs*Math.cos(di*15.7)),vt.y+Xt.y*di*Pe*Ot[4]*hs+zt.y*Pe*(.18*di*di*(1-cs)+.1*cs*Math.cos(di*15.7)),vt.z+Xt.z*di*Pe*Ot[4]*hs+zt.z*Pe*(.18*di*di*(1-cs)+.1*cs*Math.cos(di*15.7))),ct.push(di+.5,Yt*4);let us=.55+.45*Di(ci*1.7);if(st.push(us,us,us),bn<8&&jt<44){let Tn=Ft+jt*9+bn;ht.push(Tn,Tn+1,Tn+8+1,Tn+1,Tn+8+2,Tn+8+1)}}}Ft+=405}let ei=c(new Oe);ei.setAttribute("position",new le(j,3)),ei.setAttribute("uv",new le(ct,2)),ei.setAttribute("color",new le(st,3)),ei.setIndex(ht),ei.computeVertexNormals(),g(ei,Ce,tt);let Oi=c(new Wr(Pe*.5,28,18)),hi=Oi.attributes.position;for(let Ot=0;Ot<hi.count;Ot++){let jt=hi.getX(Ot),Yt=hi.getY(Ot),ci=hi.getZ(Ot),hs=1+.06*Math.sin(ci*9+Math.atan2(Yt,jt)*2);hi.setXYZ(Ot,jt*1.12*hs,Yt*.92*hs,ci*1.22)}Oi.setAttribute("color",new le(new Array(hi.count*3).fill(1),3)),Oi.computeVertexNormals(),g(Oi,Ce,tt).position.set(0,Pe*.42,0)}tt.position.set(0,M,0);let mt=null,[ot,St]=tp(i,a,()=>{mt&&(mt.needsUpdate=!0)});mt=f(ot,!0),document.fonts.load('600 60px "Dancing Script"').then(St);let _t=(j,ct)=>[(j/768-68/768)*Me*.985/1,(.5-ct/460)*H],At=new es([[110,6],[744,6],[756,10],[762,24],[762,436],[756,450],[744,454],[110,454],[6,340],[6,120]].map(j=>new bt(..._t(...j)))),Ct=new Pi;Ct.absarc(0,0,19/768*Me,0,Math.PI*2,!0),At.holes.push(Ct);let qt=c(new ws(At,{depth:.05,bevelEnabled:!1,curveSegments:20}));{let j=qt.attributes.position,ct=qt.attributes.uv;for(let st=0;st<j.count;st++)ct.setXY(st,j.getX(st)/(Me*.985)+68/768,j.getY(st)/H+.5);qt.translate(0,0,-.025)}let Y=g(qt,c(new He({map:mt,roughness:.85,emissive:"#fff",emissiveMap:mt,emissiveIntensity:.1})));Y.position.copy(fe),Y.quaternion.copy(ye);let pt=c(new He({color:"#c9a45a",roughness:.4,metalness:.7})),je=g(new Zs(de,40,.035,5),pt),nt=f(jf(),!1,1.6),xt=c(new Ke({color:"#1a1412",roughness:.62,bumpMap:nt,bumpScale:.35,sheen:.35,sheenRoughness:.6,sheenColor:new ie("#8a7568")})),ft=c(new He({color:"#e9dfc8",roughness:.9,emissive:"#ffb75c",emissiveIntensity:0,side:Xe})),Ut=(j,ct,st,ht=es)=>{let vt=new ht,Tt=j/2,Pt=ct/2;return vt.moveTo(-Tt+st,-Pt),vt.lineTo(Tt-st,-Pt),vt.absarc(Tt-st,-Pt+st,st,-Math.PI/2,0),vt.lineTo(Tt,Pt-st),vt.absarc(Tt-st,Pt-st,st,0,Math.PI/2),vt.lineTo(-Tt+st,Pt),vt.absarc(-Tt+st,Pt-st,st,Math.PI/2,Math.PI),vt.lineTo(-Tt,-Pt+st),vt.absarc(-Tt+st,-Pt+st,st,Math.PI,Math.PI*1.5),vt},kt=(j,ct,st,ht)=>{let vt=Ut(j-.06,ct-.06,.2);vt.holes.push(Ut(j-ht*2,ct-ht*2,.12,Pi));let Tt=new ws(vt,{depth:st-.06,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:6});return Tt.rotateX(-Math.PI/2),Tt.translate(0,.03,0),c(Tt)},Nt=(j,ct,st)=>{let ht=Ut(j,ct,.12).getPoints(6),vt=new Oe,Tt=[],Pt=[];ht.forEach((zt,Ft)=>{Tt.push(zt.x,0,zt.y,zt.x,st,zt.y),Ft&&Pt.push(Ft*2-2,Ft*2,Ft*2-1,Ft*2-1,Ft*2,Ft*2+1)});let It=ht.length;Pt.push(It*2-2,0,It*2-1,It*2-1,0,1),vt.setAttribute("position",new le(Tt,3)),vt.setIndex(Pt);let Xt=vt.toNonIndexed();return Xt.computeVertexNormals(),vt.dispose(),c(Xt)};g(kt(_,S,T-.02,.24),xt),g(Nt(_-.6,S-.6,T-.05),ft,u,!1);let Vt=g(c(new ii(_-.4,S-.4).rotateX(-Math.PI/2)),ft,u,!1);Vt.position.y=.15;let Zt=new Ze;u.add(Zt),Zt.position.y=rt,g(kt(b,P,E-.2,.2),xt,Zt).position.y=-E/2;let oi=g(c(new wl(b,.24,P,4,.1)),xt,Zt);oi.position.y=E/2-.12;let Xn=c(new He({color:"#d9b061",metalness:1,roughness:.3}));g(kt(b+.03,P+.03,.16,.06),Xn,Zt,!1).position.y=-E/2+.1,g(kt(_+.03,S+.03,.16,.06),Xn,u,!1).position.y=.3;let[zi,sn,ls]=Qf(b-.1,P-.1,l?1400:900),en=g(c(new ii(b-.2,P-.2).rotateX(-Math.PI/2)),c(new Ke({map:f(zi,!0),roughnessMap:f(sn),metalness:1,roughness:1,bumpMap:f(ls),bumpScale:.6})),Zt,!1);en.material.metalnessMap=en.material.roughnessMap,en.position.y=E/2+.004;let Sn=g(c(new ii(b-.4,P-.4).rotateX(Math.PI/2)),ft,Zt,!1);Sn.position.y=E/2-.25,g(Nt(b-.5,P-.5,E-.3),ft,Zt,!1).position.y=-E/2+.05;let wn=g(c(new ii(Nn*1.7,hn*1.7).rotateX(-Math.PI/2)),c(new Ri({map:f(np()),transparent:!0,depthWrite:!1})),u,!1);wn.position.y=.015,wn.renderOrder=-1,wn.receiveShadow=!1;let Ei={value:0},Rn=c(new Dn({transparent:!0,depthWrite:!1,side:Xe,blending:Lr,uniforms:{lit:Ei,t:p},vertexShader:"attribute float ring;varying vec3 n,v;varying vec2 u;varying float r;void main(){u=uv;r=ring;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform float lit,t;varying vec3 n,v;varying vec2 u;varying float r;float h(float x){return fract(sin(x*91.7)*4375.5);}float N(float x,float w){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(mod(i,w)),h(mod(i+1.,w)),f);}void main(){float f=abs(dot(normalize(n),normalize(v)));float ray=.35+.65*N(u.x*26.+t*(.5+r)+r*7.,26.)*N(u.x*61.-t*.8,61.);float a=smoothstep(0.,.2,u.y)*pow(1.-u.y,1.7)*pow(f,1.8)*ray*lit;gl_FragColor=vec4(vec3(1.,.78,.42)*a*.075,1.);
#include <colorspace_fragment>
}`})),Bi=(()=>{let j=[],ct=[],st=[],ht=[],vt=[],Tt=0;for(let Xt of[.28,.46,.64,.8,.93]){for(let zt=0;zt<=12;zt++)for(let Ft=0;Ft<=72;Ft++){let $t=Ft/72*Math.PI*2,ei=zt/12,Oi=Math.cos($t),hi=Math.sin($t),Ot=Math.pow(Math.abs(Oi)**4+Math.abs(hi)**4,-.25),jt=Xt*(1+Math.max(0,ei-.2)*1.5);if(j.push(Oi*Ot*_*.47*jt,ei*17,hi*Ot*S*.47*jt),ct.push(Oi,-.3,hi),st.push(Ft/72,ei),ht.push(Xt),Ft<72&&zt<12){let Yt=Tt+zt*73+Ft;vt.push(Yt,Yt+1,Yt+72+1,Yt+1,Yt+72+2,Yt+72+1)}}Tt+=949}let Pt=c(new Oe);Pt.setAttribute("position",new le(j,3)),Pt.setAttribute("normal",new le(ct,3)),Pt.setAttribute("uv",new le(st,2)),Pt.setAttribute("ring",new le(ht,1)),Pt.setIndex(vt);let It=new Re(Pt,Rn);return It.frustumCulled=!1,It.position.y=T-3,It.renderOrder=4,It.visible=!1,u.add(It),It})(),vn={value:0},Is=(()=>{let j=Ut(_+.03,S+.03,.22).getPoints(8),ct=[],st=[],ht=[],vt=T-E+.5;j.push(j[0]),j.forEach((It,Xt)=>{ct.push(It.x,vt-2.2,It.y,It.x,vt,It.y),st.push(Xt,0,Xt,1),Xt&&ht.push(Xt*2-2,Xt*2,Xt*2-1,Xt*2-1,Xt*2,Xt*2+1)});let Tt=c(new Oe);Tt.setAttribute("position",new le(ct,3)),Tt.setAttribute("uv",new le(st,2)),Tt.setIndex(ht);let Pt=new Re(Tt,c(new Dn({transparent:!0,depthWrite:!1,side:Xe,blending:Lr,uniforms:{leak:vn},vertexShader:"varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float leak;varying float y;void main(){gl_FragColor=vec4(vec3(1.,.62,.24)*(pow(y,5.)*1.1+pow(y,24.)*2.2)*leak,1.);
#include <colorspace_fragment>
}`})));return Pt.frustumCulled=!1,Pt.visible=!1,Pt.renderOrder=3,u.add(Pt),Pt})(),an=new Ya(c(new Io({map:f(ep([[0,"rgba(255,226,160,.9)"],[.12,"rgba(255,206,120,.55)"],[.35,"rgba(255,176,84,.2)"],[.65,"rgba(255,150,60,.05)"],[1,"rgba(255,140,50,0)"]]),!0),blending:Lr,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0})));an.renderOrder=6,an.visible=!1,u.add(an);let R=l?340:240,K=c(new ii(.62,.3,4,1));{let j=K.attributes.position;for(let ct=0;ct<j.count;ct++)j.setZ(ct,.09*(1-(j.getX(ct)/.31)**2));K.computeVertexNormals()}let xe=new Hr(K,c(new He({roughness:.34,metalness:.5,side:Xe,envMapIntensity:1.3})),R);xe.frustumCulled=!1,xe.castShadow=!0,xe.visible=!1,u.add(xe);let C=[],A=["#e3b45a","#e3b45a","#f0d79a","#a3233a","#f3ead6","#d99a44"].map(j=>new ie(j));for(let j=0;j<R;j++){xe.setColorAt(j,A[j%6]);let ct=m()*6.283,st=m()**.7*74;C.push({x:(m()-.5)*_*.6,y:T*(.45+m()*.4),z:(m()-.5)*S*.6,vx:Math.cos(ct)*st,vy:120+m()*250,vz:Math.sin(ct)*st,q:new cn().setFromEuler(new on(m()*6,m()*6,m()*6)),ax:ae(m()-.5,m()-.5,m()-.5).normalize(),w:6+m()*13,ph:m()*6,down:!1,wait:m()*.1,lie:.06+m()*.22,yaw:m()*6})}let Z=new cn,F=new ee,te=ae(),N=ae(1,1,1),ut=new on;function Ve(j,ct){for(let st=0;st<R;st++){let ht=C[st];if(ct-Ie<ht.wait){F.makeScale(0,0,0),xe.setMatrixAt(st,F);continue}if(!ht.down){let vt=Math.hypot(ht.vx,ht.vy,ht.vz),Tt=Math.min(.9,(1.1+vt*.017)*j);ht.vx+=(Math.sin(ct*7+ht.ph)*16-ht.vx)*Tt,ht.vz+=(Math.cos(ct*6+ht.ph*2)*16-ht.vz)*Tt,ht.vy+=-ht.vy*Tt-190*j,ht.x+=ht.vx*j,ht.y+=ht.vy*j,ht.z+=ht.vz*j,ht.q.premultiply(Z.setFromAxisAngle(ht.ax,ht.w*j));let Pt=Math.abs(ht.x)<_/2&&Math.abs(ht.z)<S/2,It=Pt?.4:ht.lie;ht.y<It&&(ht.y=It,ht.down=!0,ht.q.setFromEuler(ut.set(-Math.PI/2+(ht.ph-3)*.07,0,ht.yaw)))}xe.setMatrixAt(st,F.compose(te.set(ht.x,ht.y,ht.z),ht.q,N))}xe.instanceMatrix.needsUpdate=!0}let lt=ae(),Et=ae(),Rt=ae(),Lt=ae(),Bt=ae(),Ht=new ee,wt=(j,ct,st,ht,vt)=>{Rt.subVectors(x.get(st,lt),x.get(ct,Et)).normalize(),Lt.subVectors(x.get(vt,lt),x.get(ht,Et)),Lt.addScaledVector(Rt,-Lt.dot(Rt)).normalize(),Bt.crossVectors(Rt,Lt),j.quaternion.setFromRotationMatrix(Ht.makeBasis(Rt,Lt,Bt))},ui=1,Ti=0,or=0,nn=!1,ti=!1,zn=1,Kt,ki=new Promise(j=>{Kt=j});function Wn(){let j=or;if(y.polygonOffset=j>Kr+.3,p.value=j,ce.forEach(vt=>vt.update(j)),at.update(j),j>0){wt(tt,et[5],et[2],et[0],et[1]),x.get(et[0],tt.position),wt(Y,J[2],J[4],J[2],J[1]),x.get(J[0],Y.position),je.geometry.dispose(),je.geometry=new Zs(new ri(Q.map(vt=>x.get(vt,ae()))),40,.035,5),wt(Zt,We[0],We[4],We[0],We[2]),Zt.position.set(0,0,0);for(let vt of We)Zt.position.addScaledVector(x.get(vt,lt),.125)}let ct=Es(j,Go,Ie),st=Es(j,Ie,Ie+.95),ht=Math.max(ct*.3,Es(j,Ie-.02,Ie+.16));vn.value=ct*(.55+.45*Math.sin(j*62))*(1-Es(j,Ie,Ie+.12)),Ei.value=ui*Es(j,Ie-.02,Ie+.16)*(1-.55*Es(j,Ie+.5,Ie+1.5)),Bi.visible=Ei.value>.002,Is.visible=vn.value>.002,an.visible=j>Ie-.02,an.position.set(0,T*Jr(.8,1.1,st),0),an.scale.setScalar(Jr(9,24,Es(j,Go,Ie+.5))),an.material.opacity=ui*Es(j,Ie-.02,Ie+.16)*Jr(.5,.16,st),ft.emissiveIntensity=ht*Jr(.95,.4,st),wn.material.opacity=1-.25*ht}function li(j){if(nn){let ct=or;for(let st=0;Ti<j&&st<5;st++)x.step(),Ti+=Vo;or=Math.min(j,Ti),x.show(1-(Ti-or)/Vo),or>Ie&&(xe.visible=!0,Ve(or-ct,or)),Ti>=Ky&&!ti&&(ti=!0,Qt.remove(),_n.remove(),Rp(),Kt())}Wn()}let _n=document.createElement("style");_n.textContent='.open-hint{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 34px);transform:translateX(-50%);z-index:9;font:600 17px/1.2 -apple-system,"SF Pro Text",system-ui,sans-serif;white-space:nowrap;color:#2b2118;background:rgba(255,250,240,.94);border:1px solid rgba(120,90,40,.28);border-radius:999px;padding:14px 26px;box-shadow:0 6px 22px rgba(30,20,10,.2);cursor:pointer;transition:opacity .3s;animation:breathe 2.4s ease-in-out infinite}.open-hint:focus-visible{outline:3px solid #b8892f;outline-offset:3px}.open-hint.gone{opacity:0;pointer-events:none}@keyframes breathe{50%{transform:translateX(-50%) scale(1.045)}}@media (prefers-reduced-motion:reduce){.open-hint{animation:none}}',document.head.append(_n);let Qt=document.createElement("button");Qt.type="button",Qt.className="open-hint",Qt.textContent=s,Qt.setAttribute("aria-label",`${s}. For ${i}, from ${a}`),document.body.append(Qt);function oo(j){if(nn){Ti>.35&&(zn=3);return}nn=!0,Qt.classList.add("gone"),Qt.blur(),n?(ti=!0,Qt.remove(),_n.remove(),Rp(),Kt()):r1.sound?.(j,{PULL:Jn,TEAR:Kr,RATTLE:Go,POP:Ie})}let Ps=null,Fl=j=>j.target.closest?.("a,button,input,textarea,[role=button]"),Eu=()=>{window.filmOn||oo(!0)},Ko={pointerdown:j=>{Fl(j)||(Ps=[j.clientX,j.clientY,j.timeStamp])},pointerup:j=>{Ps&&!Fl(j)&&Math.hypot(j.clientX-Ps[0],j.clientY-Ps[1])<14&&j.timeStamp-Ps[2]<900&&Eu(),Ps=null},keydown:j=>{if((j.key==="Enter"||j.key===" ")&&!(Fl(j)&&j.target!==Qt)&&!j.repeat){if(window.filmOn)return;j.preventDefault(),Eu()}}},Rp=()=>{for(let j in Ko)removeEventListener(j,Ko[j])};for(let j in Ko)addEventListener(j,Ko[j]);Qt.addEventListener("click",j=>{j.stopPropagation(),Eu()}),Wn();let r1={update:li,open:oo,quiet(){Qt.classList.add("gone")},done:ki,group:u,sim:x,get time(){return or},hide(){u.visible=!1},get fast(){return zn},get opened(){return nn},set dim(j){ui=j},drop(){u.removeFromParent(),je.geometry.dispose(),xe.dispose(),h.forEach(j=>j.dispose()),h.length=0}};return r1}function rp(e){let t;try{t=new(window.AudioContext||window.webkitAudioContext),t.resume?.()}catch{return}let r=t.currentTime+.02,i=t.sampleRate,a=t.createBuffer(1,i,i),n=a.getChannelData(0),s=t.createGain();s.gain.value=.2,s.connect(t.destination);let o=1;for(let c=0;c<i;c++)c%90===0&&(o=Math.random()**2.5),n[c]=(Math.random()*2-1)*o;let l=(c,u,d,f,g,v)=>{let m=t.createBufferSource(),p=t.createBiquadFilter(),w=t.createGain(),_=r+c;m.buffer=a,p.type="bandpass",p.Q.value=g,p.frequency.setValueAtTime(d,_),p.frequency.exponentialRampToValueAtTime(f,_+u),w.gain.setValueAtTime(1e-4,_),w.gain.exponentialRampToValueAtTime(v,_+u*.25),w.gain.exponentialRampToValueAtTime(1e-4,_+u),m.connect(p).connect(w).connect(s),m.start(_,Math.random()*.4,u)};l(e.PULL,.45,2200,6500,2.5,.7),l(e.PULL+.3,.3,5e3,2500,1.5,.35);for(let[c,u]of[[0,1],[.1,.7],[.36,.8],[.43,.8]])for(let d=0;d<4;d++)l(e.TEAR+c+d*.07,.12+Math.random()*.12,1800+Math.random()*3200,1100+Math.random()*2600,.8,u*(.45+Math.random()*.4));let h=(c,u,d,f)=>{let g=t.createOscillator(),v=t.createGain(),m=r+c;g.frequency.setValueAtTime(u,m),g.frequency.exponentialRampToValueAtTime(u*.5,m+f),v.gain.setValueAtTime(d,m),v.gain.exponentialRampToValueAtTime(5e-4,m+f),g.connect(v).connect(s),g.start(m),g.stop(m+f)};[0,.09,.16,.22].forEach((c,u)=>h(e.RATTLE+c,210+u*25,.22+u*.08,.07)),h(e.POP,320,1,.16),l(e.POP,.5,900,5200,.7,.8),[1318.5,1760,2217.5,2637].forEach((c,u)=>{let d=t.createOscillator(),f=t.createGain(),g=r+e.POP+.08+u*.09;d.frequency.value=c,f.gain.setValueAtTime(1e-4,g),f.gain.exponentialRampToValueAtTime(.14,g+.02),f.gain.exponentialRampToValueAtTime(1e-4,g+1.1),d.connect(f).connect(s),d.start(g),d.stop(g+1.2)}),h(e.LAND,170,.5,.12),setTimeout(()=>t.close().catch(()=>{}),9e3)}var as=e=>document.querySelector(e),Si=new URLSearchParams(location.search),rr=as("#stage"),qo=matchMedia("(prefers-reduced-motion:reduce)").matches,eo=window.isPhone??!0,Fi=window.trail||(()=>{}),Wt={open:0,lift:0,hang:0,strap:1,worn:0},Ni={open:0,lift:0},to={open:0,lift:0};function Rs(){as("#zip").textContent=Wt.open?"Close":"Open",as("#lift").textContent=Wt.lift?"Set down":"Lift by handles",as("#hang").textContent=Wt.hang?"Set down":"Lift by strap",as("#worn").textContent=Wt.worn?"Back to the table":"See it worn",document.body.classList.toggle("worn",!!Wt.worn);for(let e of document.querySelectorAll("nav [data-hold]"))e.setAttribute("aria-pressed",e.dataset.hold===ve.hold);as("#strap").textContent=Wt.strap?"Take strap off":"Put strap on"}await window.film?.started;var Ue=new Wa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Si.has("shot")});Cf(Ue);var jr=Math.min(Si.has("dpr")?+Si.get("dpr"):2,devicePixelRatio||1);Ue.setPixelRatio(jr),Ue.toneMapping=Hh,Ue.toneMappingExposure=1,Ue.shadowMap.enabled=!0,Ue.shadowMap.type=Bh,rr.prepend(Ue.domElement),Ue.domElement.addEventListener("webglcontextlost",()=>{let e=0;try{e=+sessionStorage.lost||0,sessionStorage.lost=e+1}catch{}e<3&&setTimeout(()=>document.hidden?addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload(),300)});var tn=new Xa,me=new Ln(24,1,4,600),ge=new xl(me,Ue.domElement);Object.assign(ge,{enableDamping:!0,dampingFactor:.07,enablePan:!1,minPolarAngle:.25,maxPolarAngle:1.53,rotateSpeed:.75});var gu=window.files,hu=e=>gu[e].then(au),op={K:16,M:12.6441},[uu,ro,Yo,Jy,wi]=await Promise.all([gu["light.avif"].then(ou),hu("room.avif"),hu("marble.jpg"),hu("table_ao.avif"),wf(gu,Ue)]),Qn=()=>window.filmOn?new Promise(e=>{let t=setTimeout(e,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(t),e()},0))}):null;await Qn();var vu=2.93;{let e=new Br(Ue),t=uu.naturalWidth,r=uu.naturalHeight,i=Object.assign(document.createElement("canvas"),{width:t,height:r}),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(uu,0,0);let n=a.getImageData(0,0,t,r).data,s=Float32Array.from({length:256},(u,d)=>(2**(d/255*op.M)-1)/op.K),o=Uint16Array.from({length:256},(u,d)=>Qh.toHalfFloat(s[d])),l=Qh.toHalfFloat(1),h=new Uint16Array(t*r*4);for(let u=0;u<r;u++)for(let d=0;d<t;d++){let f=(u*t+d)*4,g=((r-1-u)*t+d)*4;h[g]=o[n[f]],h[g+1]=o[n[f+1]],h[g+2]=o[n[f+2]],h[g+3]=l}let c=new kr(h,t,r,Bn,tr,To);c.minFilter=c.magFilter=Zn,c.needsUpdate=!0,tn.environment=e.fromEquirectangular(c).texture,c.dispose(),e.dispose(),tn.environmentRotation.y=vu,tn.environmentIntensity=.7}await Qn(),ro.colorSpace=Qe,ro.wrapS=yi,ro.generateMipmaps=!1,ro.minFilter=Zn;var no=new Re(new ii(2,2),new Dn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:ro},ray:{value:new bt},m:{value:new oe},spin:{value:vu}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:"varying vec2 p; uniform sampler2D t; uniform vec2 ray; uniform mat3 m; uniform float spin; void main(){ vec3 d = normalize(m * vec3(p * ray, -1.)); float u = (atan(d.z, d.x) + spin) * .15915494 + .5, v = asin(clamp(d.y, -1., 1.)) * .31830989 + .5; gl_FragColor = textureLod(t, vec2(u, v), 0.); gl_FragColor.rgb *= 1. - .22 * dot(p, p) * .5; gl_FragColor = linearToOutputTexel(gl_FragColor); }"}));no.frustumCulled=!1,no.renderOrder=-10,tn.add(no);var De=new qr(16776182,2);De.position.set(-30,40,20),De.target.position.set(0,4,0),De.castShadow=!0,De.shadow.mapSize.setScalar(eo||Si.has("shot")?2048:4096),De.shadow.radius=7,De.shadow.blurSamples=16,De.shadow.bias=-4e-4,De.shadow.normalBias=.05,Object.assign(De.shadow.camera,{left:-26,right:26,top:26,bottom:-22,near:10,far:110}),tn.add(De,De.target);var yu=new qr(16769725,.8);yu.position.set(26,18,-30),tn.add(yu),wi.hideU.uKeyC.value.setRGB(1,.95,.87),await Qn(),Yo.colorSpace=Qe,Yo.wrapS=Yo.wrapT=yi,Yo.anisotropy=8;var As=33,jy=[[0,0],[As-.5,0],[As-.2,-.06],[As,-.3],[As+.02,-1],[As-.05,-1.7],[As-.3,-2],[As-1.2,-2.2],[0,-2.2]].map(([e,t])=>new bt(e,t)),xu=new Ss(jy.reverse(),120);{let e=xu.attributes.position,t=xu.attributes.uv;for(let r=0;r<e.count;r++)t.setXY(r,e.getX(r)/62+.31+e.getY(r)*.01,e.getZ(r)/62+.55)}var pp={uAO:{value:Jy},uLift:{value:0}},mp=new Ke({map:Yo,color:15660027,roughness:.3,clearcoat:.55,clearcoatRoughness:.1,envMapIntensity:.95});mp.onBeforeCompile=e=>{Object.assign(e.uniforms,pp),e.vertexShader=`varying vec3 vW;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),e.fragmentShader=`varying vec3 vW; uniform sampler2D uAO; uniform float uLift;
`+e.fragmentShader.replace("#include <aomap_fragment>","clearcoatSpecularDirect *= .12; reflectedLight.directSpecular *= .25; float ta = texture2D(uAO, vec2(vW.x / 44. + .5, .5 - vW.z / 44.)).r; ta = mix(pow(ta, 1.7), 1., clamp(uLift / 9., 0., .8)); reflectedLight.indirectDiffuse *= ta; reflectedLight.indirectSpecular *= mix(.25, 1., ta); reflectedLight.directDiffuse *= mix(.12, 1., ta);")};var Mu=new Re(xu,mp);Mu.receiveShadow=!0,tn.add(Mu),await Qn();var Fn=new Ze;Fn.add(wi.root),tn.add(Fn);var Mn=Af(wi,{scene:tn}),ve={k:0,fig:null,wide:!1,hold:"cross"},On={rest:{t:Dt(0,7.4,0),az:-.34,el:.2,w:25,h:21.5},open:{t:Dt(0,7.6,0),az:-.18,el:.86,w:24,h:24},lift:{t:Dt(0,14,0),az:-.34,el:.1,w:26,h:34},hang:{t:Dt(0,31,0),az:-.34,el:.06,w:25,h:61},worn:{t:Dt(-1.5,114,0),az:-.4,el:.05,w:51,h:116},box:{t:Dt(0,14.5,0),az:-.34,el:.19,w:41,h:40},pop:{t:Dt(0,21,0),az:-.34,el:.24,w:48,h:58},air:{t:Dt(0,0,0),az:-.34,el:.05,w:27,h:32}},Qr=()=>Jt.on?"box":Wt.worn?"worn":Wt.open?"open":Wt.lift?"lift":Wt.hang?"hang":"rest",gp=224,bu=()=>innerWidth>innerHeight&&innerHeight<500,Cs=0;function xp(e){let t=bu()&&!Jt.on?1:0;if(Cs===t&&!me.view?.enabled==!t)return;Cs=t>Cs?Math.min(1,Cs+e/.7):Math.max(0,Cs-e/.7);let r=rr.clientWidth,i=rr.clientHeight;Cs?me.setViewOffset(r,i,gp/2*Je(0,1,Cs),0,r,i):me.clearViewOffset()}function Su(e){let t=Math.tan(Zr.degToRad(me.fov/2)),r=rr.clientHeight;if(bu()){let a=e===On.box||e===On.pop||e===On.air;return Math.max(e.w/2/(t*me.aspect*(a?1:1-gp/rr.clientWidth)),e.h/2/(t*(1-(a?110:36)/r)))}let i=1-(e===On.worn?170:innerWidth>=760?210:eo||ve.fig?300:230)/Math.max(r,420);return Math.max(e.w/2/(t*me.aspect),e.h/2/(t*i))}var Jt={on:!1,rate:1,gone:null,base:0,turn:0,t:0,box:null,wait:0},Gn=null,jn=new Js,io=Dt(0,0,0);function ir(e,t=1100){let r=On[e],i=Su(r);io.copy(me.position).sub(ge.target),jn.setFromVector3(io);let a=r.az;if(Wt.open||Wt.lift||Wt.hang){for(a=jn.theta;a>Math.PI;)a-=2*Math.PI;e==="open"&&Math.abs(a)>1.2&&Math.abs(a)<2&&(a=Math.sign(a)*1.2)}ge.minDistance=i*.28,ge.maxDistance=Math.max(i*1.35,jn.radius),Gn={t:0,ms:qo?1:t,from:{t:ge.target.clone(),r:jn.radius,th:jn.theta,ph:jn.phi},to:{t:r.t,r:i,th:a,ph:Math.PI/2-r.el}}}function _p(e){if(Jt.on){wu();return}let t=Su(e);ge.target.copy(e.t),me.position.setFromSphericalCoords(t,Math.PI/2-e.el,e.az).add(e.t),ge.minDistance=t*.28,ge.maxDistance=t*1.35,ge.update()}function vp(){let e=rr.clientWidth,t=rr.clientHeight;Ue.setSize(e,t),me.aspect=e/t,me.view&&(me.clearViewOffset(),Cs=bu()&&!Jt.on?.999:0,xp(1)),me.updateProjectionMatrix(),_p(On[Qr()])}addEventListener("resize",vp),vp();var Ui={zip(){Wt.open=Wt.open?0:1,Wt.open&&(Wt.lift=Wt.hang=0),ir(Qr(),1300)},lift(){Wt.lift=Wt.lift?0:1,Wt.lift&&(Wt.open=Wt.hang=0,he.v+=1.5),ir(Qr(),1200)},hang(){Wt.hang=Wt.hang?0:1,Wt.hang&&(Wt.open=Wt.lift=0,Wt.strap=1,Mn.wake()),ir(Qr(),1900)},worn(){ve.fig&&(Wt.worn=Wt.worn?0:1,Wt.worn&&(ve.k||Mn.pickUp(),Wt.open=Wt.lift=Wt.hang=0,Wt.strap=1,Fi("worn")),ir(Qr(),2300))},hold(e){!ve.fig||!Wt.worn||(ve.hold=e,ve.fig.hold(e),Object.assign(On.worn,e==="hand"?{t:Dt(-3,105,0),h:134}:{t:Dt(-1.5,114,0),h:116}),Fi("hold "+e),ir("worn",1100))},strap(){Wt.strap=Wt.strap?0:1,!Wt.strap&&Wt.hang&&(Wt.hang=0,ir(Qr(),1900)),Mn.wake()}},he={a:0,v:0,x:0,xv:0,f:0,fv:0,tw:0,tv:0};for(let e of["zip","lift","hang","strap","worn"])as("#"+e).onclick=()=>{Ui[e](),Rs(),$o()};for(let e of document.querySelectorAll("nav [data-hold]"))e.onclick=()=>{Ui.hold(e.dataset.hold),Rs(),$o()};eo&&(document.body.classList.add("pocket"),as("#table").onclick=()=>{Fi("to the camera page"),location.href="ar/index.html"+(Si.has("as")?"?as="+Si.get("as"):"")});function $o(){document.body.classList.add("used")}var ap=new ll,lp=new bt,un=null;function yp(e){let t=Ue.domElement.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=Dt(0,0,0);lp.set(r/t.width*2-1,1-i/t.height*2),ap.setFromCamera(lp,me);let n=null,s=24;for(let[l,h]of Object.entries(Mn.targets(Wt.strap)))for(let c of h){a.copy(c).project(me);let u=Math.hypot((a.x+1)/2*t.width-r,(1-a.y)/2*t.height-i);u<s&&(s=u,n=l)}let o=ap.intersectObject(wi.hide,!1)[0];return n==="strap"&&o&&o.distance<me.position.distanceTo(ge.target)&&s>12&&(n=null),{k:n,hit:o}}var so=Ue.domElement;so.addEventListener("pointerdown",e=>{if(!Jt.on){if(un){un.many=!0;return}un={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,...yp(e)},Gn=null}}),so.addEventListener("pointermove",e=>{if(!un||Wt.worn||un.id!==e.pointerId||un.many||un.done||un.k!=="strap"&&un.k!=="handle")return;let t=e.clientX-un.x,r=e.clientY-un.y;if(Math.hypot(t,r)<26)return;if(Math.abs(r)<Math.abs(t)*1.4){un.k=null;return}let i=un.k==="strap"?"hang":"lift",a=Wt.lift||Wt.hang;(r<0?!a:Wt[i])&&(un.done=!0,ge.enabled=!1,Ui[i](),Rs(),$o())});var Mp=e=>{un&&un.id===e.pointerId&&(un=null),ge.enabled=!0};if(so.addEventListener("pointercancel",Mp),so.addEventListener("pointerup",e=>{let t=un;if(Mp(e),!t||t.id!==e.pointerId||t.many||t.done||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8||performance.now()-t.t>450)return;let{k:r,hit:i}=t;if(!(!r&&!i)){if($o(),Wt.worn)he.v+=1.6,he.tv+=1.2,_u=1;else if(r==="zip")Ui.zip();else if(r==="handle")Wt.hang?Ui.hang():Ui.lift();else if(r==="strap")Wt.lift?Ui.lift():Ui.hang();else{let a=i.point.x>Fn.position.x?1:-1;he.xv+=a*1.1,(Wt.hang||Wt.lift)&&(he.v+=a*.9,he.tv+=a*.9),_u=1}Rs()}}),!eo){as("#hint").innerHTML="<span>Turn it with your mouse, scroll to come closer, or click the zipper.</span>",so.addEventListener("pointermove",t=>{if(t.buttons)return;let{k:r,hit:i}=yp(t);so.style.cursor=r&&!Wt.worn?"pointer":i?"grab":""});let e=(t,r)=>{io.copy(me.position).sub(ge.target),jn.setFromVector3(io),Gn={t:0,ms:260,from:{t:ge.target.clone(),r:jn.radius,th:jn.theta,ph:jn.phi},to:{t:ge.target.clone(),r:jn.radius,th:jn.theta+t,ph:Be(jn.phi+r,ge.minPolarAngle,ge.maxPolarAngle)}}};addEventListener("keydown",t=>{if(Jt.on||window.filmOn||t.metaKey||t.ctrlKey||t.altKey||t.target.matches?.("input,textarea"))return;let r={o:"zip",h:"lift",s:"hang",t:"strap",w:"worn"}[t.key.toLowerCase()],i={ArrowLeft:[-.35,0],ArrowRight:[.35,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[t.key];if(r){if(Wt.worn&&r!=="worn")return;Ui[r](),Rs()}else if(i)e(...i);else return;t.preventDefault(),$o()})}var _u=0,cp=(e,t,r,i)=>{to[e]+=((Wt[e]-Ni[e])*t-to[e]*r)*i,Ni[e]+=to[e]*i},du=0,Al=0,os=0,hp=0,Rl=wi.SH,rs=0,fu=new on(0,0,0,"ZXY"),Cl=Dt(0,0,0);Fn.rotation.order="ZXY";function Ll(e,t){let r=Math.max(1,Math.ceil(e/.008)),i=e/r;for(let E=0;E<r;E++)cp("open",26,8.6,i),cp("lift",30,9.5,i),he.v+=(-he.a*(rs>.5?15:26)-he.v*(rs>.5?1.1:1.5))*i,he.a+=he.v*i,he.xv+=(-he.x*130-he.xv*7)*i,he.fv+=(-he.f*15-he.fv*1.3)*i,he.f+=he.fv*i,he.tv+=(-he.tw*5-he.tv*.8)*i,he.tw+=he.tv*i,he.x+=he.xv*i,_u*=1-3*i;let a=Be(Ni.open),n=Be(Ni.lift,-.02,1.1),s=Je(0,.42,n),o=Be((n-.34)/.66,0,1.1),l=o*7.5,h=Mn.moveHand(Wt.hang&&Mn.gone()<.06&&a<.3,e,0,0),c=h-Mn.REACH-5.32,u=c<-.8?0:c<.8?(c+.8)**2/3.2:c,d=rs;rs=Be(u/1.6),d<.02&&rs>=.02&&Wt.hang&&(he.v+=.75,he.fv-=.55,he.tv+=.85);let f=Math.max(l,u),g=Math.max(Be(o),rs),v=Be(g*1.6),m=u>l?h-u:19,p=he.a*(u>l?.11:.16)*v+he.x*.022*(1-v);Un.uSlump.value=ne(1,u>l?.8:.35,g),fu.set(he.f*.1*rs,he.tw*.55*rs,p),Fn.rotation.copy(fu),Cl.set(0,-m,0).applyEuler(fu),Fn.position.set(Cl.x*v,f+(m+Cl.y)*v,Cl.z*v),!v&&he.x&&(Fn.position.y=Math.abs(Math.sin(Fn.rotation.z))*8.6),xp(e);let w=Jt.on;w&&(Sp(e),Fn.position.y=Jt.base,Fn.rotation.y+=Jt.turn);let _=!Wt.hang&&rs<.01&&Ni.lift<.02&&Ni.open<.02;if(ve.fig&&(Wt.worn||ve.k)){Wt.worn&&ve.k===0&&!_?Mn.pickUp():ve.k=Be(ve.k+(Wt.worn?e:-e)/(qo?.02:2.2));let E=ve.k>.3;E!==ve.wide&&(ve.wide=E,Tp(E)),i1(ve.k)}let S=ve.fig&&ve.k?ve.fig.pose(Fn,ve.k,he,e,Mn.handleTop()):0,T=S?(1-ve.fig.bones.w[0])*Je(.1,.6,ve.k):0;S&&(Un.uSlump.value=ne(1,.8,S)),n1(),Mn.poseZip(a,e,he.x*.08+he.a*.1*v),Mn.poseHandles(Math.max(Be(s),T),(1-Math.max(s,T))*he.x*.05);for(let E of wi.inside)E.visible=a>.004;if(S?(Mn.wear(S,ve.fig.cord,e,ve.fig.strap),ve.was=!0):(ve.was&&(ve.was=!1,Mn.putDown()),Mn.poseCord(e,Wt.strap,f,Fn.rotation.y)),pp.uLift.value=Jt.box||S>.02?99:Jt.on?Jt.base:f,!w)if(Gn){Gn.t+=e*1e3/Gn.ms;let E=Je(0,1,Gn.t),b=Gn.from,P=Gn.to;ge.target.lerpVectors(b.t,P.t,E);let M=P.th-b.th;M=Math.atan2(Math.sin(M),Math.cos(M)),io.setFromSphericalCoords(ne(b.r,P.r,E),ne(b.ph,P.ph,E),b.th+M*E),me.position.copy(ge.target).add(io),me.lookAt(ge.target),Gn.t>=1&&(Gn=null)}else ge.update(e)}var bp=(e,t,r)=>Je(t,r,e),pu=e=>(e=Be(e),e*e*e*(e*(6*e-15)+10)),Hn={rise:Ie+.12,top:Ie+2,drop:Ie+2.06,land:Ie+3.86},up=.9,dp=11.5,mu=(e,t,r)=>({y:ne(e.y,t.y,r),r:ne(e.r,t.r,r),el:ne(e.el,t.el,r),az:ne(e.az,t.az,r)}),Pl=e=>({y:e.t.y,r:Su(e),el:e.el,az:e.az});function Qy(){let e=Pl(On.air),t=e.el+Zr.degToRad(me.fov/2);return e.y=_e*Tl+6+(e.r+16)*Math.tan(t)-e.r*Math.sin(e.el),e}function wu(){let e=Jt.t,t=Qy(),r=mu(Pl(On.box),Pl(On.pop),bp(e,.75,Ie+.1)),i=pu((e-Hn.rise)/(Hn.top-Hn.rise)),a=pu((e-Hn.drop)/(Hn.land-Hn.drop));Jt.base=ne(ne(up,t.y-dp,i),0,a),Jt.turn=(On.box.az-.5)*(1-pu((e-Hn.rise-.2)/(Hn.land-Hn.rise-.5))),Jt.up=i*(1-a);let n=r.y-up;r=mu(mu(r,t,i),Pl(On.rest),a),r.y=Jt.base+ne(ne(n,dp,i),On.rest.t.y,a),ge.target.set(0,r.y,0),me.position.setFromSphericalCoords(r.r,Math.PI/2-r.el,r.az).add(ge.target),me.lookAt(ge.target);let s=Jt.base*Jt.base/(Jt.base+12);De.position.y=40+s,De.target.position.y=4+s,Jt.box||Dl(ne(44,26,a),ne(-40,10,a))}function Sp(e){let t=Jt.box;t&&!t.opened&&window.film?.open&&!window.filmOn&&(Jt.wait+=e,t.quiet(),Jt.wait>1.5&&t.open()),t&&(Jt.fast=t.fast),Jt.rate+=((t?Jt.fast:Math.min(Jt.fast,1.6))-Jt.rate)*(1-Math.exp(-e*7)),t?t.opened?(Jt.t=Math.min(Jt.t+e*Jt.rate,t.time+.083),t.dim=1-bp(Jt.t,Ie+.9,Ie+1.9),t.update(Jt.t)):t.update(0):Jt.t+=e*Jt.rate,Fn.visible=Jt.t>Ie-.06,t&&(qo?t.opened:Jt.t>Hn.top)&&(t.hide(),Jt.gone=t,Jt.box=null,qo&&(Jt.t=Hn.land+1)),Jt.t>Hn.land-.1&&Wt.lift&&(Wt.lift=0,he.xv+=.5),wu(),Jt.t>=Hn.land+.06&&t1()}function t1(){Jt.on=!1,Fn.visible=!0,Jt.base=0,Ni.lift=to.lift=0,Wt.lift=0,Wt.strap=1,Mn.wake(),De.position.y=40,De.target.position.y=4,Dl(26,10),_p(On.rest),ge.enabled=!0,document.body.classList.remove("boxed"),os=0,Rs(),Fi("unwrapped"),Tu()}var wp=0,Il=0;for(let e of["pointerdown","pointermove","pointerup","wheel"])addEventListener(e,()=>{wp=performance.now()},{capture:!0,passive:!0});var e1=()=>Jt.on||!!un||!!Gn||performance.now()-wp<700||Math.abs(to.lift)+Math.abs(to.open)>.02||Math.abs(he.v)+Math.abs(he.xv)>.25,Wo=async()=>{let e=performance.now();do await new Promise(t=>setTimeout(t,60));while(e1()&&performance.now()-e<9e3)},Xo=null,n1=()=>{if(!Xo)return;let e=ve.k>.5;e&&(Xo.under(ve.fig.soles(),Je(.5,.8,ve.k)),Xo.material.opacity=Je(.5,.74,ve.k)),Xo.visible=e,Mu.visible=ve.k<.53};async function Tu(){if(!(ve.fig||Il)){Il=1;try{await new Promise(r=>setTimeout(r,900)),await Wo(),Jt.gone?.drop(),Jt.gone=null;let e=await Xf(Wo);e.group.visible=!1,await Wo(),tn.add(e.group);let t=Rf(ro,vu);tn.add(t),t.visible=!0,await Promise.race([Ue.compileAsync(t,me,tn),new Promise(r=>setTimeout(r,6e3))]),t.visible=!1,Xo=t,await Wo(),await e.warm(Ue,tn,me,sr,Wo),ve.fig=e,document.body.classList.add("dressed"),Fi("mannequin ready")}catch(e){Fi("mannequin did not load",{why:String(e.message||e)})}Il=0,os=0}}var Zo=new qr(16763279,0);tn.add(Zo,Zo.target),Zo.position.set(150,235,-170),Zo.target.position.set(0,100,0);var i1=e=>{let t=Je(.15,.85,e);De.intensity=2+.45*t,tn.environmentIntensity=.7-.1*t,yu.intensity=.8*(1-t),Zo.intensity=3.2*t};function Tp(e){me.far=e?2600:600,me.updateProjectionMatrix(),e?(De.position.set(-185,245,95),De.target.position.set(0,82,0),Object.assign(De.shadow.camera,{left:-72,right:72,top:100,bottom:-100,near:60,far:560}),De.shadow.normalBias=.22,De.shadow.camera.updateProjectionMatrix()):(De.position.set(-30,40,20),De.target.position.set(0,4,0),De.shadow.camera.far=110,Dl(26,10))}function Dl(e,t){Object.assign(De.shadow.camera,{left:-e,right:e,top:e,bottom:4-e,near:t}),De.shadow.normalBias=.05+.11*Be((e-26)/18),De.shadow.camera.updateProjectionMatrix()}async function Ep(){await Promise.race([document.fonts.load('60px "Dancing Script"'),new Promise(e=>setTimeout(e,3e3))]).catch(()=>{}),Jt.on=!0,Jt.fast=1,Wt.lift=Ni.lift=1,Wt.strap=0,Mn.poseCord(5,0,0,0),ge.enabled=!1,document.body.classList.add("boxed"),Dl(44,-40),wu(),Jt.box=sp({scene:tn,camera:me,renderer:Ue,name:"Andrea",from:"David",still:qo,hint:eo?"Tap to open":"Click to open",edge:As,fine:!eo}),Jt.box.sound=(e,t)=>{(e||window.film&&!window.film.v.muted)&&rp({...t,LAND:Hn.land-.05})}}var fp=Dt(0,0,0);function sr(){me.updateMatrixWorld(),fp.copy(De.position).sub(De.target.position).normalize().transformDirection(me.matrixWorldInverse),wi.hideU.uKey.value.copy(fp);let e=Math.tan(Zr.degToRad(25));no.material.uniforms.ray.value.set(e*me.aspect,e),no.material.uniforms.m.value.setFromMatrix4(me.matrixWorld);let t=me.position.distanceTo(ge.target);wi.sg.instanceCount=Math.min(Rl,t>200?6:Ni.open>.05?7:99),Ue.render(tn,me)}await Qn(),Rs(),window.andrea={Wn:ve,figure:Tu,wideLight:Tp,G:Jt,box:Ep,unwrap:Sp,S:Wt,now:Ni,act:Ui,step:Ll,draw:sr,camera:me,controls:ge,renderer:Ue,scene:tn,bag:wi,fit:Mn,go:ir,words:Rs,POSE:On,info:()=>({tris:Ue.info.render.triangles,calls:Ue.info.render.calls}),pose(e,t,r,i,a,n){Gn=null,ge.target.set(i??ge.target.x,a??ge.target.y,n??ge.target.z);let s=r||me.position.distanceTo(ge.target);ge.minDistance=1,ge.maxDistance=900,me.position.setFromSphericalCoords(s,Math.PI/2-t,e).add(ge.target),me.lookAt(ge.target)}};async function Ap(){if(!window.filmOn)return sr();let e=[],t=new Set;tn.traverse(r=>{r.isMesh&&r!==no&&r.layers.isEnabled(0)&&e.push(r)});for(let r of e)r.layers.disable(0);sr(),await Qn();for(let r=0;r<e.length;r++){if(!window.filmOn){for(let i of e)i.layers.enable(0);return sr()}for(let i of[e[r].material].flat())for(let a in i){let n=i[a];n?.isTexture&&n.image&&!t.has(n)&&(t.add(n),Ue.initTexture(n),await Qn())}e[r].layers.enable(0),sr(),await Qn()}}async function Cp(e){if(window.filmOn){let t=[];tn.traverse(i=>{i.isMesh&&t.push(i)});let r=new Set;for(let i of t){if(r.has(i.material)||!window.filmOn)continue;r.add(i.material);let a=i.children;i.children=[],Ue.compile(i,me,tn),i.children=a,await Qn()}}await Promise.race([Ue.compileAsync(tn,me),new Promise(t=>setTimeout(t,e))])}var Ul=e=>performance.mark(e);Ul("built"),Fi("scene built"),Ll(1/60,0),await Qn(),await Cp(12e3),Ul("shaders"),Fi("shaders",{programs:Ue.info.programs.length});for(let e of wi.inside)e.visible=!0;await Ap();for(let e of wi.inside)e.visible=!1;await Qn(),Ul("drawn"),(!(Si.has("shot")||Si.has("bag"))||Si.has("box"))&&(await Ep(),await Qn(),Ll(1/60,0),Fn.visible=!0,await Qn(),await Cp(8e3),await Ap(),Ul("boxed")),Fi("ready"),window.ready?.(),document.body.classList.add("ready"),Si.has("bag")&&Tu(),Si.has("shot")||Ue.setAnimationLoop(e=>{if(window.filmOn){du=e,os=0;return}(Jt.on&&!(Jt.box&&!Jt.box.opened)||Il)&&(os=0);let t=Math.min(.05,(e-du)/1e3||.016);du=e,Ll(t,e/1e3),sr(),os===150&&Fi("smooth",{fps:Math.round(15e4/(e-hp)),ratio:jr,shells:Rl,w:Ue.domElement.width,h:Ue.domElement.height}),os||(hp=e),++os>40&&!document.hidden&&(Al=ne(Al,t,.06),os>100&&Al>.024&&!un&&!Gn&&(Rl>5?Rl=5:jr>1.3&&(jr=Math.max(1.25,jr-.35),Ue.setPixelRatio(jr)),os=41,Al=.016))});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
