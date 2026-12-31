(()=>{var hi=0,Wc=1,bn=2;var Oa=1;var Ha=100;var oo=204,ao=205;var Va=0,Wa=1,Ga=2,Xs=3,qa=4,Xa=5,Ya=6,Za=7,Fl=0;var Qa="attached",Ul="detached",Gc=300;var Gt=1e3,ci=1001,Ys=1002,Fn=1003,qc=1004;var Xc=1005;var jt=1006,Yc=1007;var Wn=1008;var Zc=1009;var is=1015;var ur=1023;var ko=1028;var ui=2300,di=2301,Dr=2302,Ka=2400,ja=2401,Ja=2402,zl=2500;var Qc=0,dr=1,ss=2;var Bl=0;var Oo="",Me="srgb",ot="srgb-linear",Kc="linear",co="srgb";var Qn=7680;var $a=519;var lo=35044,jc=35048;var Nn=2e3,fo=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ec=1234567,Bi=Math.PI/180,Vi=180/Math.PI;function nt(){let c=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[c&255]+Ne[c>>8&255]+Ne[c>>16&255]+Ne[c>>24&255]+"-"+Ne[e&255]+Ne[e>>8&255]+"-"+Ne[e>>16&15|64]+Ne[e>>24&255]+"-"+Ne[t&63|128]+Ne[t>>8&255]+"-"+Ne[t>>16&255]+Ne[t>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function we(c,e,t){return Math.max(e,Math.min(t,c))}function Ho(c,e){return(c%e+e)%e}function kl(c,e,t,n,i){return n+(c-e)*(i-n)/(t-e)}function Ol(c,e,t){return c!==e?(t-c)/(e-c):0}function ki(c,e,t){return(1-t)*c+t*e}function Hl(c,e,t,n){return ki(c,e,1-Math.exp(-t*n))}function Vl(c,e=1){return e-Math.abs(Ho(c,e*2)-e)}function Wl(c,e,t){return c<=e?0:c>=t?1:(c=(c-e)/(t-e),c*c*(3-2*c))}function Gl(c,e,t){return c<=e?0:c>=t?1:(c=(c-e)/(t-e),c*c*c*(c*(c*6-15)+10))}function ql(c,e){return c+Math.floor(Math.random()*(e-c+1))}function Xl(c,e){return c+Math.random()*(e-c)}function Yl(c){return c*(.5-Math.random())}function Zl(c){c!==void 0&&(ec=c);let e=ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ql(c){return c*Bi}function Kl(c){return c*Vi}function jl(c){return(c&c-1)===0&&c!==0}function Jl(c){return Math.pow(2,Math.ceil(Math.log(c)/Math.LN2))}function $l(c){return Math.pow(2,Math.floor(Math.log(c)/Math.LN2))}function e0(c,e,t,n,i){let s=Math.cos,r=Math.sin,o=s(t/2),a=r(t/2),l=s((e+n)/2),f=r((e+n)/2),h=s((e-n)/2),u=r((e-n)/2),d=s((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":c.set(o*f,a*h,a*u,o*l);break;case"YZY":c.set(a*u,o*f,a*h,o*l);break;case"ZXZ":c.set(a*h,a*u,o*f,o*l);break;case"XZX":c.set(o*f,a*p,a*d,o*l);break;case"YXY":c.set(a*d,o*f,a*p,o*l);break;case"ZYZ":c.set(a*p,a*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vt(c,e){switch(e.constructor){case Float32Array:return c;case Uint32Array:return c/4294967295;case Uint16Array:return c/65535;case Uint8Array:return c/255;case Int32Array:return Math.max(c/2147483647,-1);case Int16Array:return Math.max(c/32767,-1);case Int8Array:return Math.max(c/127,-1);default:throw new Error("Invalid component type.")}}function te(c,e){switch(e.constructor){case Float32Array:return c;case Uint32Array:return Math.round(c*4294967295);case Uint16Array:return Math.round(c*65535);case Uint8Array:return Math.round(c*255);case Int32Array:return Math.round(c*2147483647);case Int16Array:return Math.round(c*32767);case Int8Array:return Math.round(c*127);default:throw new Error("Invalid component type.")}}var Jc={DEG2RAD:Bi,RAD2DEG:Vi,generateUUID:nt,clamp:we,euclideanModulo:Ho,mapLinear:kl,inverseLerp:Ol,lerp:ki,damp:Hl,pingpong:Vl,smoothstep:Wl,smootherstep:Gl,randInt:ql,randFloat:Xl,randFloatSpread:Yl,seededRandom:Zl,degToRad:Ql,radToDeg:Kl,isPowerOfTwo:jl,ceilPowerOfTwo:Jl,floorPowerOfTwo:$l,setQuaternionFromProperEuler:e0,normalize:te,denormalize:vt},C=class c{constructor(e=0,t=0){c.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},q=class c{constructor(e,t,n,i,s,r,o,a,l){c.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=s,f[5]=a,f[6]=n,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],g=i[3],x=i[6],v=i[1],b=i[4],y=i[7],w=i[2],_=i[5],T=i[8];return s[0]=r*m+o*v+a*w,s[3]=r*g+o*b+a*_,s[6]=r*x+o*y+a*T,s[1]=l*m+f*v+h*w,s[4]=l*g+f*b+h*_,s[7]=l*x+f*y+h*T,s[2]=u*m+d*v+p*w,s[5]=u*g+d*b+p*_,s[8]=u*x+d*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],f=e[8];return t*r*f-t*o*l-n*s*f+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],f=e[8],h=f*r-o*l,u=o*a-f*s,d=l*s-r*a,p=t*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*l-f*n)*m,e[2]=(o*n-i*r)*m,e[3]=u*m,e[4]=(f*t-i*a)*m,e[5]=(i*s-o*t)*m,e[6]=d*m,e[7]=(n*a-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ir.makeScale(e,t)),this}rotate(e){return this.premultiply(Ir.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ir=new q;function t0(c){for(let e=c.length-1;e>=0;--e)if(c[e]>=65535)return!0;return!1}function ho(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var Ve={enabled:!0,workingColorSpace:ot,spaces:{},convert:function(c,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===co&&(c.r=Wt(c.r),c.g=Wt(c.g),c.b=Wt(c.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(c.applyMatrix3(this.spaces[e].toXYZ),c.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===co&&(c.r=fi(c.r),c.g=fi(c.g),c.b=fi(c.b))),c},fromWorkingColorSpace:function(c,e){return this.convert(c,this.workingColorSpace,e)},toWorkingColorSpace:function(c,e){return this.convert(c,e,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===Oo?Kc:this.spaces[c].transfer},getLuminanceCoefficients:function(c,e=this.workingColorSpace){return c.fromArray(this.spaces[e].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,e,t){return c.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}};function Wt(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function fi(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var tc=[.64,.33,.3,.6,.15,.06],nc=[.2126,.7152,.0722],ic=[.3127,.329],sc=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[ot]:{primaries:tc,whitePoint:ic,transfer:Kc,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:nc,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:tc,whitePoint:ic,transfer:co,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:nc,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Kn,uo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Kn===void 0&&(Kn=ho("canvas")),Kn.width=e.width,Kn.height=e.height;let n=Kn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Kn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Wt(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wt(t[n]/255)*255):t[n]=Wt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,Zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=nt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Lr(i[r].image)):s.push(Lr(i[r]))}else s=Lr(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Lr(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?uo.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,yt=class c extends Un{constructor(e=c.DEFAULT_IMAGE,t=c.DEFAULT_MAPPING,n=ci,i=ci,s=jt,r=Wn,o=ur,a=Zc,l=c.DEFAULT_ANISOTROPY,f=Oo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=nt(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new C(0,0),this.repeat=new C(1,1),this.center=new C(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null;yt.DEFAULT_MAPPING=Gc;yt.DEFAULT_ANISOTROPY=1;var j=class c{constructor(e=0,t=0,n=0,i=1){c.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,a=e.elements,l=a[0],f=a[4],h=a[8],u=a[1],d=a[5],p=a[9],m=a[2],g=a[6],x=a[10];if(Math.abs(f-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,w=(x+1)/2,_=(f+u)/4,T=(h+m)/4,S=(p+g)/4;return b>y&&b>w?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=_/n,s=T/n):y>w?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=_/i,s=S/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=S/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-m)/v,this.z=(u-f)/v,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends Un{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new j(0,0,e,t),this.scissorTest=!1,this.viewport=new j(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var ge=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],f=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(o===0){e[t+0]=a,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(h!==m||a!==u||l!==d||f!==p){let g=1-o,x=a*u+l*d+f*p+h*m,v=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){let w=Math.sqrt(b),_=Math.atan2(w,x*v);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w}let y=o*v;if(a=a*g+u*y,l=l*g+d*y,f=f*g+p*y,h=h*g+m*y,g===1-o){let w=1/Math.sqrt(a*a+l*l+f*f+h*h);a*=w,l*=w,f*=w,h*=w}}e[t]=a,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],f=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return e[t]=o*p+f*h+a*d-l*u,e[t+1]=a*p+f*u+l*h-o*d,e[t+2]=l*p+f*d+o*u-a*h,e[t+3]=f*p-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,a=Math.sin,l=o(n/2),f=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],f=t[6],h=t[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,a=t._y,l=t._z,f=t._w;return this._x=n*f+r*o+i*l-s*a,this._y=i*f+r*a+s*o-n*l,this._z=s*f+r*l+n*a-i*o,this._w=r*f-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),f=Math.atan2(l,o),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class c{constructor(e=0,t=0,n=0){c.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*n),f=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*f,this.y=n+a*f+o*l-s*h,this.z=i+a*h+s*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nr.copy(this).projectOnVector(e),this.sub(Nr)}reflect(e){return this.sub(Nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(we(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nr=new M,oc=new ge,Qe=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,mt):mt.fromBufferAttribute(s,r),mt.applyMatrix4(e.matrixWorld),this.expandByPoint(mt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mt),mt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pi),Ms.subVectors(this.max,Pi),jn.subVectors(e.a,Pi),Jn.subVectors(e.b,Pi),$n.subVectors(e.c,Pi),rn.subVectors(Jn,jn),on.subVectors($n,Jn),Rn.subVectors(jn,$n);let t=[0,-rn.z,rn.y,0,-on.z,on.y,0,-Rn.z,Rn.y,rn.z,0,-rn.x,on.z,0,-on.x,Rn.z,0,-Rn.x,-rn.y,rn.x,0,-on.y,on.x,0,-Rn.y,Rn.x,0];return!Fr(t,jn,Jn,$n,Ms)||(t=[1,0,0,0,1,0,0,0,1],!Fr(t,jn,Jn,$n,Ms))?!1:(bs.crossVectors(rn,on),t=[bs.x,bs.y,bs.z],Fr(t,jn,Jn,$n,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zt=[new M,new M,new M,new M,new M,new M,new M,new M],mt=new M,ys=new Qe,jn=new M,Jn=new M,$n=new M,rn=new M,on=new M,Rn=new M,Pi=new M,Ms=new M,bs=new M,Cn=new M;function Fr(c,e,t,n,i){for(let s=0,r=c.length-3;s<=r;s+=3){Cn.fromArray(c,s);let o=i.x*Math.abs(Cn.x)+i.y*Math.abs(Cn.y)+i.z*Math.abs(Cn.z),a=e.dot(Cn),l=t.dot(Cn),f=n.dot(Cn);if(Math.max(-Math.max(a,l,f),Math.min(a,l,f))>o)return!1}return!0}var s0=new Qe,Di=new M,Ur=new M,De=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):s0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Di.subVectors(e,this.center);let t=Di.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Di,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Di.copy(e.center).add(Ur)),this.expandByPoint(Di.copy(e.center).sub(Ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bt=new M,zr=new M,ws=new M,an=new M,Br=new M,Ts=new M,kr=new M,pi=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bt.copy(this.origin).addScaledVector(this.direction,t),Bt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zr.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),an.copy(this.origin).sub(zr);let s=e.distanceTo(t)*.5,r=-this.direction.dot(ws),o=an.dot(this.direction),a=-an.dot(ws),l=an.lengthSq(),f=Math.abs(1-r*r),h,u,d,p;if(f>0)if(h=r*a-o,u=r*o-a,p=s*f,h>=0)if(u>=-p)if(u<=p){let m=1/f;h*=m,u*=m,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u<=-p?(h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l):u<=p?(h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l):(h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l);else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(zr).addScaledVector(ws,u),d}intersectSphere(e,t){Bt.subVectors(e.center,this.origin);let n=Bt.dot(this.direction),i=Bt.dot(Bt)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bt)!==null}intersectTriangle(e,t,n,i,s){Br.subVectors(t,e),Ts.subVectors(n,e),kr.crossVectors(Br,Ts);let r=this.direction.dot(kr),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;an.subVectors(this.origin,e);let a=o*this.direction.dot(Ts.crossVectors(an,Ts));if(a<0)return null;let l=o*this.direction.dot(Br.cross(an));if(l<0||a+l>r)return null;let f=-o*an.dot(kr);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},U=class c{constructor(e,t,n,i,s,r,o,a,l,f,h,u,d,p,m,g){c.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,a,l,f,h,u,d,p,m,g)}set(e,t,n,i,s,r,o,a,l,f,h,u,d,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=o,x[13]=a,x[2]=l,x[6]=f,x[10]=h,x[14]=u,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ei.setFromMatrixColumn(e,0).length(),s=1/ei.setFromMatrixColumn(e,1).length(),r=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*f,d=r*h,p=o*f,m=o*h;t[0]=a*f,t[4]=-a*h,t[8]=l,t[1]=d+p*l,t[5]=u-m*l,t[9]=-o*a,t[2]=m-u*l,t[6]=p+d*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*f,d=a*h,p=l*f,m=l*h;t[0]=u+m*o,t[4]=p*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*f,t[9]=-o,t[2]=d*o-p,t[6]=m+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*f,d=a*h,p=l*f,m=l*h;t[0]=u-m*o,t[4]=-r*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=r*f,t[9]=m-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*f,d=r*h,p=o*f,m=o*h;t[0]=a*f,t[4]=p*l-d,t[8]=u*l+m,t[1]=a*h,t[5]=m*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*l,p=o*a,m=o*l;t[0]=a*f,t[4]=m-u*h,t[8]=p*h+d,t[1]=h,t[5]=r*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*h+p,t[10]=u-m*h}else if(e.order==="XZY"){let u=r*a,d=r*l,p=o*a,m=o*l;t[0]=a*f,t[4]=-h,t[8]=l*f,t[1]=u*h+m,t[5]=r*f,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*f,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,o0)}lookAt(e,t,n){let i=this.elements;return Ye.subVectors(e,t),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),cn.crossVectors(n,Ye),cn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),cn.crossVectors(n,Ye)),cn.normalize(),Ss.crossVectors(Ye,cn),i[0]=cn.x,i[4]=Ss.x,i[8]=Ye.x,i[1]=cn.y,i[5]=Ss.y,i[9]=Ye.y,i[2]=cn.z,i[6]=Ss.z,i[10]=Ye.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],b=n[7],y=n[11],w=n[15],_=i[0],T=i[4],S=i[8],R=i[12],A=i[1],D=i[5],k=i[9],V=i[13],H=i[2],K=i[6],J=i[10],Le=i[14],ke=i[3],ce=i[7],le=i[11],se=i[15];return s[0]=r*_+o*A+a*H+l*ke,s[4]=r*T+o*D+a*K+l*ce,s[8]=r*S+o*k+a*J+l*le,s[12]=r*R+o*V+a*Le+l*se,s[1]=f*_+h*A+u*H+d*ke,s[5]=f*T+h*D+u*K+d*ce,s[9]=f*S+h*k+u*J+d*le,s[13]=f*R+h*V+u*Le+d*se,s[2]=p*_+m*A+g*H+x*ke,s[6]=p*T+m*D+g*K+x*ce,s[10]=p*S+m*k+g*J+x*le,s[14]=p*R+m*V+g*Le+x*se,s[3]=v*_+b*A+y*H+w*ke,s[7]=v*T+b*D+y*K+w*ce,s[11]=v*S+b*k+y*J+w*le,s[15]=v*R+b*V+y*Le+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*a*h-i*l*h-s*o*u+n*l*u+i*o*d-n*a*d)+m*(+t*a*d-t*l*u+s*r*u-i*r*d+i*l*f-s*a*f)+g*(+t*l*h-t*o*d-s*r*h+n*r*d+s*o*f-n*l*f)+x*(-i*o*f-t*a*h+t*o*u+i*r*h-n*r*u+n*a*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=h*g*l-m*u*l+m*a*d-o*g*d-h*a*x+o*u*x,b=p*u*l-f*g*l-p*a*d+r*g*d+f*a*x-r*u*x,y=f*m*l-p*h*l+p*o*d-r*m*d-f*o*x+r*h*x,w=p*h*a-f*m*a-p*o*u+r*m*u+f*o*g-r*h*g,_=t*v+n*b+i*y+s*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=v*T,e[1]=(m*u*s-h*g*s-m*i*d+n*g*d+h*i*x-n*u*x)*T,e[2]=(o*g*s-m*a*s+m*i*l-n*g*l-o*i*x+n*a*x)*T,e[3]=(h*a*s-o*u*s-h*i*l+n*u*l+o*i*d-n*a*d)*T,e[4]=b*T,e[5]=(f*g*s-p*u*s+p*i*d-t*g*d-f*i*x+t*u*x)*T,e[6]=(p*a*s-r*g*s-p*i*l+t*g*l+r*i*x-t*a*x)*T,e[7]=(r*u*s-f*a*s+f*i*l-t*u*l-r*i*d+t*a*d)*T,e[8]=y*T,e[9]=(p*h*s-f*m*s-p*n*d+t*m*d+f*n*x-t*h*x)*T,e[10]=(r*m*s-p*o*s+p*n*l-t*m*l-r*n*x+t*o*x)*T,e[11]=(f*o*s-r*h*s-f*n*l+t*h*l+r*n*d-t*o*d)*T,e[12]=w*T,e[13]=(f*m*i-p*h*i+p*n*u-t*m*u-f*n*g+t*h*g)*T,e[14]=(p*o*i-r*m*i-p*n*a+t*m*a+r*n*g-t*o*g)*T,e[15]=(r*h*i-f*o*i+f*n*a-t*h*a-r*n*u+t*o*u)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,a=e.z,l=s*r,f=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,f*o+n,f*a-i*r,0,l*a-i*o,f*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,f=r+r,h=o+o,u=s*l,d=s*f,p=s*h,m=r*f,g=r*h,x=o*h,v=a*l,b=a*f,y=a*h,w=n.x,_=n.y,T=n.z;return i[0]=(1-(m+x))*w,i[1]=(d+y)*w,i[2]=(p-b)*w,i[3]=0,i[4]=(d-y)*_,i[5]=(1-(u+x))*_,i[6]=(g+v)*_,i[7]=0,i[8]=(p+b)*T,i[9]=(g-v)*T,i[10]=(1-(u+m))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ei.set(i[0],i[1],i[2]).length(),r=ei.set(i[4],i[5],i[6]).length(),o=ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],gt.copy(this);let l=1/s,f=1/r,h=1/o;return gt.elements[0]*=l,gt.elements[1]*=l,gt.elements[2]*=l,gt.elements[4]*=f,gt.elements[5]*=f,gt.elements[6]*=f,gt.elements[8]*=h,gt.elements[9]*=h,gt.elements[10]*=h,t.setFromRotationMatrix(gt),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=Nn){let a=this.elements,l=2*s/(t-e),f=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),d,p;if(o===Nn)d=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(o===fo)d=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=f,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=Nn){let a=this.elements,l=1/(t-e),f=1/(n-i),h=1/(r-s),u=(t+e)*l,d=(n+i)*f,p,m;if(o===Nn)p=(r+s)*h,m=-2*h;else if(o===fo)p=s*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*f,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=m,a[14]=-p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ei=new M,gt=new U,r0=new M(0,0,0),o0=new M(1,1,1),cn=new M,Ss=new M,Ye=new M,ac=new U,cc=new ge,it=class c{constructor(e=0,t=0,n=0,i=c.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],f=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};it.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,lc=new M,ti=new ge,kt=new U,Es=new M,Ii=new M,c0=new M,l0=new ge,fc=new M(1,0,0),hc=new M(0,1,0),uc=new M(0,0,1),dc={type:"added"},f0={type:"removed"},ni={type:"childadded",child:null},Or={type:"childremoved",child:null},xe=class c extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=nt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let e=new M,t=new it,n=new ge,i=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new q}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(hc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(hc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kt.lookAt(Ii,Es,this.up):kt.lookAt(Es,Ii,this.up),this.quaternion.setFromRotationMatrix(kt),i&&(kt.extractRotation(i.matrixWorld),ti.setFromRotationMatrix(kt),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dc),ni.child=e,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),Or.child=e,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dc),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,f=a.length;l<f;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),f=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){let a=[];for(let l in o){let f=o[l];delete f.metadata,a.push(f)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xe.DEFAULT_UP=new M(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xt=new M,Ot=new M,Hr=new M,Ht=new M,ii=new M,si=new M,pc=new M,Vr=new M,Wr=new M,Gr=new M,qr=new j,Xr=new j,Yr=new j,Ln=class c{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xt.subVectors(e,t),i.cross(xt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xt.subVectors(i,t),Ot.subVectors(n,t),Hr.subVectors(e,t);let r=xt.dot(xt),o=xt.dot(Ot),a=xt.dot(Hr),l=Ot.dot(Ot),f=Ot.dot(Hr),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*f)*u,p=(r*f-o*a)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ht)===null?!1:Ht.x>=0&&Ht.y>=0&&Ht.x+Ht.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){return this.getBarycoord(e,t,n,i,Ht)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Ht.x),a.addScaledVector(r,Ht.y),a.addScaledVector(o,Ht.z),a)}static getInterpolatedAttribute(e,t,n,i,s,r){return qr.setScalar(0),Xr.setScalar(0),Yr.setScalar(0),qr.fromBufferAttribute(e,t),Xr.fromBufferAttribute(e,n),Yr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(qr,s.x),r.addScaledVector(Xr,s.y),r.addScaledVector(Yr,s.z),r}static isFrontFacing(e,t,n,i){return xt.subVectors(n,t),Ot.subVectors(e,t),xt.cross(Ot).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xt.subVectors(this.c,this.b),Ot.subVectors(this.a,this.b),xt.cross(Ot).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return c.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return c.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return c.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return c.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return c.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;ii.subVectors(i,n),si.subVectors(s,n),Vr.subVectors(e,n);let a=ii.dot(Vr),l=si.dot(Vr);if(a<=0&&l<=0)return t.copy(n);Wr.subVectors(e,i);let f=ii.dot(Wr),h=si.dot(Wr);if(f>=0&&h<=f)return t.copy(i);let u=a*h-f*l;if(u<=0&&a>=0&&f<=0)return r=a/(a-f),t.copy(n).addScaledVector(ii,r);Gr.subVectors(e,s);let d=ii.dot(Gr),p=si.dot(Gr);if(p>=0&&d<=p)return t.copy(s);let m=d*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(si,o);let g=f*p-d*h;if(g<=0&&h-f>=0&&d-p>=0)return pc.subVectors(s,i),o=(h-f)/(h-f+(d-p)),t.copy(i).addScaledVector(pc,o);let x=1/(g+m+u);return r=m*x,o=u*x,t.copy(n).addScaledVector(ii,r).addScaledVector(si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Zr(c,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?c+(e-c)*6*t:t<1/2?e:t<2/3?c+(e-c)*6*(2/3-t):c}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Me){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=Ho(e,1),t=we(t,0,1),n=we(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Zr(r,s,e+1/3),this.g=Zr(r,s,e),this.b=Zr(r,s,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Me){let n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}copyLinearToSRGB(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Me){return Ve.fromWorkingColorSpace(Fe.copy(this),e),Math.round(we(Fe.r*255,0,255))*65536+Math.round(we(Fe.g*255,0,255))*256+Math.round(we(Fe.b*255,0,255))}getHexString(e=Me){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Fe.copy(this),t);let n=Fe.r,i=Fe.g,s=Fe.b,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,f=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=f<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=f,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Fe.copy(this),t),e.r=Fe.r,e.g=Fe.g,e.b=Fe.b,e}getStyle(e=Me){Ve.fromWorkingColorSpace(Fe.copy(this),e);let t=Fe.r,n=Fe.g,i=Fe.b;return e!==Me?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ln),this.setHSL(ln.h+e,ln.s+t,ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ln),e.getHSL(_s);let n=ki(ln.h,_s.h,t),i=ki(ln.s,_s.s,t),s=ki(ln.l,_s.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new B;B.NAMES=$c;var h0=0,At=class extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=nt(),this.name="",this.blending=Oa,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=ao,this.blendEquation=Ha,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oa&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==ao&&(n.blendDst=this.blendDst),this.blendEquation!==Ha&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$a&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends At{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new it,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ye=new M,As=new C,pe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix3(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix4(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.applyNormalMatrix(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ye.fromBufferAttribute(this,t),ye.transformDirection(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=te(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vt(t,this.array)),t}setX(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vt(t,this.array)),t}setY(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vt(t,this.array)),t}setW(e,t){return this.normalized&&(t=te(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array),i=te(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=te(t,this.array),n=te(n,this.array),i=te(i,this.array),s=te(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lo&&(e.usage=this.usage),e}};var go=class extends pe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends pe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var X=class extends pe{constructor(e,t,n){super(new Float32Array(e),t,n)}},u0=0,tt=new U,Qr=new xe,ri=new M,Ze=new Qe,Li=new Qe,_e=new M,re=class c extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=nt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t0(e)?xo:go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new q().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tt.makeRotationFromQuaternion(e),this.applyMatrix4(tt),this}rotateX(e){return tt.makeRotationX(e),this.applyMatrix4(tt),this}rotateY(e){return tt.makeRotationY(e),this.applyMatrix4(tt),this}rotateZ(e){return tt.makeRotationZ(e),this.applyMatrix4(tt),this}translate(e,t,n){return tt.makeTranslation(e,t,n),this.applyMatrix4(tt),this}scale(e,t,n){return tt.makeScale(e,t,n),this.applyMatrix4(tt),this}lookAt(e){return Qr.lookAt(e),Qr.updateMatrix(),this.applyMatrix4(Qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new X(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new De);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Li.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(Ze.min,Li.min),Ze.expandByPoint(_e),_e.addVectors(Ze.max,Li.max),Ze.expandByPoint(_e)):(Ze.expandByPoint(Li.min),Ze.expandByPoint(Li.max))}Ze.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)_e.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_e));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)_e.fromBufferAttribute(o,l),a&&(ri.fromBufferAttribute(e,l),_e.add(ri)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let S=0;S<n.count;S++)o[S]=new M,a[S]=new M;let l=new M,f=new M,h=new M,u=new C,d=new C,p=new C,m=new M,g=new M;function x(S,R,A){l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),u.fromBufferAttribute(s,S),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),f.sub(l),h.sub(l),d.sub(u),p.sub(u);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(D),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(D),o[S].add(m),o[R].add(m),o[A].add(m),a[S].add(g),a[R].add(g),a[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let S=0,R=v.length;S<R;++S){let A=v[S],D=A.start,k=A.count;for(let V=D,H=D+k;V<H;V+=3)x(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new M,y=new M,w=new M,_=new M;function T(S){w.fromBufferAttribute(i,S),_.copy(w);let R=o[S];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),y.crossVectors(_,R);let D=y.dot(a[S])<0?-1:1;r.setXYZW(S,b.x,b.y,b.z,D)}for(let S=0,R=v.length;S<R;++S){let A=v[S],D=A.start,k=A.count;for(let V=D,H=D+k;V<H;V+=3)T(e.getX(V+0)),T(e.getX(V+1)),T(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new M,s=new M,r=new M,o=new M,a=new M,l=new M,f=new M,h=new M;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),m=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),o.add(f),a.add(f),l.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_e.fromBufferAttribute(e,t),_e.normalize(),e.setXYZ(t,_e.x,_e.y,_e.z)}toNonIndexed(){function e(o,a){let l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(a.length*f),d=0,p=0;for(let m=0,g=a.length;m<g;m++){o.isInterleavedBufferAttribute?d=a[m]*o.data.stride+o.offset:d=a[m]*f;for(let x=0;x<f;x++)u[p++]=l[d++]}return new pe(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new c,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(i[a]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=new U,Pn=new pi,Rs=new De,gc=new M,Cs=new M,Ps=new M,Ds=new M,Kr=new M,Is=new M,xc=new M,Ls=new M,Ue=class extends xe{constructor(e=new re,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Is.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let f=o[a],h=s[a];f!==0&&(Kr.fromBufferAttribute(h,e),r?Is.addScaledVector(Kr,f):Is.addScaledVector(Kr.sub(t),f))}t.add(Is)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(s),Pn.copy(e.ray).recast(e.near),!(Rs.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(Rs,gc)===null||Pn.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(s).invert(),Pn.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&Pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pn)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let _=o.getX(y),T=o.getX(y+1),S=o.getX(y+2);i=Ns(this,x,e,n,l,f,h,_,T,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);i=Ns(this,r,e,n,l,f,h,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let g=u[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=b;y<w;y+=3){let _=y,T=y+1,S=y+2;i=Ns(this,x,e,n,l,f,h,_,T,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=g,b=g+1,y=g+2;i=Ns(this,r,e,n,l,f,h,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function d0(c,e,t,n,i,s,r,o){let a;if(e.side===Wc?a=n.intersectTriangle(r,s,i,!0,o):a=n.intersectTriangle(i,s,r,e.side===hi,o),a===null)return null;Ls.copy(o),Ls.applyMatrix4(c.matrixWorld);let l=t.ray.origin.distanceTo(Ls);return l<t.near||l>t.far?null:{distance:l,point:Ls.clone(),object:c}}function Ns(c,e,t,n,i,s,r,o,a,l){c.getVertexPosition(o,Cs),c.getVertexPosition(a,Ps),c.getVertexPosition(l,Ds);let f=d0(c,e,t,n,Cs,Ps,Ds,xc);if(f){let h=new M;Ln.getBarycoord(xc,Cs,Ps,Ds,h),i&&(f.uv=Ln.getInterpolatedAttribute(i,o,a,l,h,new C)),s&&(f.uv1=Ln.getInterpolatedAttribute(s,o,a,l,h,new C)),r&&(f.normal=Ln.getInterpolatedAttribute(r,o,a,l,h,new M),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:a,c:l,normal:new M,materialIndex:0};Ln.getNormal(Cs,Ps,Ds,u.normal),f.face=u,f.barycoord=h}return f}var Rt=class c extends re{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new X(l,3)),this.setAttribute("normal",new X(f,3)),this.setAttribute("uv",new X(h,2));function p(m,g,x,v,b,y,w,_,T,S,R){let A=y/T,D=w/S,k=y/2,V=w/2,H=_/2,K=T+1,J=S+1,Le=0,ke=0,ce=new M;for(let le=0;le<J;le++){let se=le*D-V;for(let Ge=0;Ge<K;Ge++){let An=Ge*A-k;ce[m]=An*v,ce[g]=se*b,ce[x]=H,l.push(ce.x,ce.y,ce.z),ce[m]=0,ce[g]=0,ce[x]=_>0?1:-1,f.push(ce.x,ce.y,ce.z),h.push(Ge/T),h.push(1-le/S),Le+=1}}for(let le=0;le<S;le++)for(let se=0;se<T;se++){let Ge=u+se+K*le,An=u+se+K*(le+1),Cr=u+(se+1)+K*(le+1),xs=u+(se+1)+K*le;a.push(Ge,An,xs),a.push(An,Cr,xs),ke+=6}o.addGroup(d,ke,R),d+=ke,u+=Le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function p0(c){let e={};for(let t in c){e[t]={};for(let n in c[t]){let i=c[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qe(c){let e={};for(let t=0;t<c.length;t++){let n=p0(c[t]);for(let i in n)e[i]=n[i]}return e}var mi=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=new M,vc=new C,yc=new C,qt=class extends mi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vi*2*Math.atan(Math.tan(Bi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fn.x,fn.y).multiplyScalar(-e/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fn.x,fn.y).multiplyScalar(-e/fn.z)}getViewSize(e,t){return this.getViewBounds(e,vc,yc),t.subVectors(yc,vc)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jr=new M,m0=new M,g0=new q,hn=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jr.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||g0.getNormalMatrix(e),i=this.coplanarPoint(jr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dn=new De,Fs=new M,Wi=class{constructor(e=new hn,t=new hn,n=new hn,i=new hn,s=new hn,r=new hn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){let n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],a=i[3],l=i[4],f=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],g=i[11],x=i[12],v=i[13],b=i[14],y=i[15];if(n[0].setComponents(a-s,u-l,g-d,y-x).normalize(),n[1].setComponents(a+s,u+l,g+d,y+x).normalize(),n[2].setComponents(a+r,u+f,g+p,y+v).normalize(),n[3].setComponents(a-r,u-f,g-p,y-v).normalize(),n[4].setComponents(a-o,u-h,g-m,y-b).normalize(),t===Nn)n[5].setComponents(a+o,u+h,g+m,y+b).normalize();else if(t===fo)n[5].setComponents(o,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(e){return Dn.center.set(0,0,0),Dn.radius=.7071067811865476,Dn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fs.x=i.normal.x>0?e.max.x:e.min.x,Fs.y=i.normal.y>0?e.max.y:e.min.y,Fs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gi=class c extends re{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,f=a+1,h=e/o,u=t/a,d=[],p=[],m=[],g=[];for(let x=0;x<f;x++){let v=x*u-r;for(let b=0;b<l;b++){let y=b*h-s;p.push(y,-v,0),m.push(0,0,1),g.push(b/o),g.push(1-x/a)}}for(let x=0;x<a;x++)for(let v=0;v<o;v++){let b=v+l*x,y=v+l*(x+1),w=v+1+l*(x+1),_=v+1+l*x;d.push(b,y,_),d.push(y,w,_)}this.setIndex(d),this.setAttribute("position",new X(p,3)),this.setAttribute("normal",new X(m,3)),this.setAttribute("uv",new X(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.width,e.height,e.widthSegments,e.heightSegments)}},x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`struct PhysicalMaterial {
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
}`,g1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,Sf=`#if DEPTH_PACKING == 3200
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
}`,Ef=`#define DISTANCE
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
}`,_f=`#define DISTANCE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,If=`uniform vec3 diffuse;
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
}`,Lf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Uf=`#define MATCAP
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
}`,zf=`#define NORMAL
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
}`,Bf=`#define NORMAL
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
}`,kf=`#define PHONG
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
}`,Of=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,Wf=`#define TOON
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
}`,Gf=`#define TOON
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
}`,qf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,Zf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Z={alphahash_fragment:x0,alphahash_pars_fragment:v0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:b0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:S0,batching_pars_vertex:E0,batching_vertex:_0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:P0,bumpmap_pars_fragment:D0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:F0,color_fragment:U0,color_pars_fragment:z0,color_pars_vertex:B0,color_vertex:k0,common:O0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:V0,displacementmap_pars_vertex:W0,displacementmap_vertex:G0,emissivemap_fragment:q0,emissivemap_pars_fragment:X0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:Q0,envmap_common_pars_fragment:K0,envmap_pars_fragment:j0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:l1,envmap_vertex:$0,fog_vertex:e1,fog_pars_vertex:t1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:a1,lights_pars_begin:c1,lights_toon_fragment:f1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:d1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:x1,lights_fragment_end:v1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:w1,map_fragment:T1,map_pars_fragment:S1,map_particle_fragment:E1,map_particle_pars_fragment:_1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:P1,morphnormal_vertex:D1,morphtarget_pars_vertex:I1,morphtarget_vertex:L1,normal_fragment_begin:N1,normal_fragment_maps:F1,normal_pars_fragment:U1,normal_pars_vertex:z1,normal_vertex:B1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:W1,opaque_fragment:G1,packing:q1,premultiplied_alpha_fragment:X1,project_vertex:Y1,dithering_fragment:Z1,dithering_pars_fragment:Q1,roughnessmap_fragment:K1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:$1,shadowmap_vertex:ef,shadowmask_pars_fragment:tf,skinbase_vertex:nf,skinning_pars_vertex:sf,skinning_vertex:rf,skinnormal_vertex:of,specularmap_fragment:af,specularmap_pars_fragment:cf,tonemapping_fragment:lf,tonemapping_pars_fragment:ff,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:pf,uv_vertex:mf,worldpos_vertex:gf,background_vert:xf,background_frag:vf,backgroundCube_vert:yf,backgroundCube_frag:Mf,cube_vert:bf,cube_frag:wf,depth_vert:Tf,depth_frag:Sf,distanceRGBA_vert:Ef,distanceRGBA_frag:_f,equirect_vert:Af,equirect_frag:Rf,linedashed_vert:Cf,linedashed_frag:Pf,meshbasic_vert:Df,meshbasic_frag:If,meshlambert_vert:Lf,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Uf,meshnormal_vert:zf,meshnormal_frag:Bf,meshphong_vert:kf,meshphong_frag:Of,meshphysical_vert:Hf,meshphysical_frag:Vf,meshtoon_vert:Wf,meshtoon_frag:Gf,points_vert:qf,points_frag:Xf,shadow_vert:Yf,shadow_frag:Zf,sprite_vert:Qf,sprite_frag:Kf},I={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new C(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new C(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Mc={basic:{uniforms:qe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:qe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new B(0)}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:qe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:qe([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:qe([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new B(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:qe([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:qe([I.points,I.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:qe([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:qe([I.common,I.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:qe([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:qe([I.sprite,I.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distanceRGBA:{uniforms:qe([I.common,I.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distanceRGBA_vert,fragmentShader:Z.distanceRGBA_frag},shadow:{uniforms:qe([I.lights,I.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Mc.physical={uniforms:qe([Mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new C(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new C},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new C},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var pn=class extends mi{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=f*this.view.offsetY,a=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var In=(1+Math.sqrt(5))/2,oi=1/In,Rd=[new M(-In,oi,0),new M(In,oi,0),new M(-oi,0,In),new M(oi,0,In),new M(0,In,-oi),new M(0,In,oi),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var Cd=new Float32Array(16),Pd=new Float32Array(9),Dd=new Float32Array(4);var Id={[Va]:Wa,[Ga]:Ya,[qa]:Za,[Xs]:Xa,[Wa]:Va,[Ya]:Ga,[Za]:qa,[Xa]:Xs};var Ct=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Bn=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new it,this.environmentIntensity=1,this.environmentRotation=new it,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=nt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},He=new M,qi=class c{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)He.fromBufferAttribute(this,t),He.applyMatrix4(e),this.setXYZ(t,He.x,He.y,He.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)He.fromBufferAttribute(this,t),He.applyNormalMatrix(e),this.setXYZ(t,He.x,He.y,He.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)He.fromBufferAttribute(this,t),He.transformDirection(e),this.setXYZ(t,He.x,He.y,He.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=te(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=te(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array),i=te(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=te(t,this.array),n=te(n,this.array),i=te(i,this.array),s=te(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new pe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new c(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bc=new M,wc=new j,Tc=new j,jf=new M,Sc=new U,Us=new M,Jr=new De,Ec=new U,$r=new pi,Qs=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qa,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qe),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Us),this.boundingBox.expandByPoint(Us)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new De),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Us),this.boundingSphere.expandByPoint(Us)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1&&(Ec.copy(i).invert(),$r.copy(e.ray).applyMatrix4(Ec),!(this.boundingBox!==null&&$r.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new j,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ul?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wc.fromBufferAttribute(i.attributes.skinIndex,e),Tc.fromBufferAttribute(i.attributes.skinWeight,e),bc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let r=Tc.getComponent(s);if(r!==0){let o=wc.getComponent(s);Sc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(jf.copy(bc).applyMatrix4(Sc),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xi=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},kn=class extends yt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=Fn,f=Fn,h,u){super(null,r,o,a,l,f,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_c=new U,Jf=new U,Ks=class c{constructor(e=[],t=[]){this.uuid=nt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new U;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Jf;_c.multiplyMatrices(o,t[s]),_c.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kn(t,e,e,ur,is);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Xi),this.bones.push(r),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},bt=class extends pe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ai=new U,Ac=new U,zs=[],Rc=new Qe,$f=new U,Ni=new Ue,Fi=new De,mn=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qe),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ai),Rc.copy(e.boundingBox).applyMatrix4(ai),this.boundingBox.union(Rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new De),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ai),Fi.copy(e.boundingSphere).applyMatrix4(ai),this.boundingSphere.union(Fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(n),e.ray.intersectsSphere(Fi)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ai),Ac.multiplyMatrices(n,ai),Ni.matrixWorld=Ac,Ni.raycast(e,zs);for(let r=0,o=zs.length;r<o;r++){let a=zs[r];a.instanceId=s,a.object=this,t.push(a)}zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(i*this.count),i,this.count,ko,is));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;s[a]=o,s.set(n,a+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yi=class extends At{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new B(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},js=new M,Js=new M,Cc=new U,Ui=new pi,Bs=new De,eo=new M,Pc=new M,xi=class extends xe{constructor(e=new re,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)js.fromBufferAttribute(t,i-1),Js.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=js.distanceTo(Js);e.setAttribute("lineDistance",new X(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(i),Bs.radius+=s,e.ray.intersectsSphere(Bs)===!1)return;Cc.copy(i).invert(),Ui.copy(e.ray).applyMatrix4(Cc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let m=d,g=p-1;m<g;m+=l){let x=f.getX(m),v=f.getX(m+1),b=ks(this,e,Ui,a,x,v);b&&t.push(b)}if(this.isLineLoop){let m=f.getX(p-1),g=f.getX(d),x=ks(this,e,Ui,a,m,g);x&&t.push(x)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let m=d,g=p-1;m<g;m+=l){let x=ks(this,e,Ui,a,m,m+1);x&&t.push(x)}if(this.isLineLoop){let m=ks(this,e,Ui,a,p-1,d);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ks(c,e,t,n,i,s){let r=c.geometry.attributes.position;if(js.fromBufferAttribute(r,i),Js.fromBufferAttribute(r,s),t.distanceSqToSegment(js,Js,eo,Pc)>n)return;eo.applyMatrix4(c.matrixWorld);let a=e.ray.origin.distanceTo(eo);if(!(a<e.near||a>e.far))return{distance:a,point:Pc.clone().applyMatrix4(c.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:c}}var Dc=new M,Ic=new M,$s=class extends xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Dc.fromBufferAttribute(t,i),Ic.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dc.distanceTo(Ic);e.setAttribute("lineDistance",new X(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},er=class extends xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zi=class extends At{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new U,vo=new pi,Os=new De,Hs=new M,vi=class extends xe{constructor(e=new re,t=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Os.radius+=s,e.ray.intersectsSphere(Os)===!1)return;Lc.copy(i).invert(),vo.copy(e.ray).applyMatrix4(Lc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,m=d;p<m;p++){let g=l.getX(p);Hs.fromBufferAttribute(h,g),Nc(Hs,g,a,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let p=u,m=d;p<m;p++)Hs.fromBufferAttribute(h,p),Nc(Hs,p,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Nc(c,e,t,n,i,s,r){let o=vo.distanceSqToPoint(c);if(o<t){let a=new M;vo.closestPointToPoint(c,a),a.applyMatrix4(n);let l=i.ray.origin.distanceTo(a);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var st=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,r;t?r=t:r=e*n[s-1];let o=0,a=s-1,l;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let f=n[i],u=n[i+1]-f,d=(r-f)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new C:new M);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new M,i=[],s=[],r=[],o=new M,a=new U;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new M)}s[0]=new M,r[0]=new M;let l=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(we(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(we(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qi=class extends st{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new C){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends Qi{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let c=0,e=0,t=0,n=0;function i(s,r,o,a){c=s,e=o,t=-3*s+3*r-2*o-a,n=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,l){i(r,o,l*(o-s),l*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,l,f,h){let u=(r-s)/l-(o-s)/(l+f)+(o-r)/f,d=(o-r)/f-(a-r)/(f+h)+(a-o)/h;u*=f,d*=f,i(r,o,u,d)},calc:function(s){let r=s*s,o=r*s;return c+e*s+t*r+n*o}}}var Vs=new M,to=new Vo,no=new Vo,io=new Vo,Mo=class extends st{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new M){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let l,f;this.closed||o>0?l=i[(o-1)%s]:(Vs.subVectors(i[0],i[1]).add(i[0]),l=Vs);let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?f=i[(o+2)%s]:(Vs.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),to.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,p,m,g),no.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,p,m,g),io.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,p,m,g)}else this.curveType==="catmullrom"&&(to.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),no.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),io.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(to.calc(a),no.calc(a),io.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new M().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fc(c,e,t,n,i){let s=(n-e)*.5,r=(i-t)*.5,o=c*c,a=c*o;return(2*t-2*n+s+r)*a+(-3*t+3*n-2*s-r)*o+s*c+t}function eh(c,e){let t=1-c;return t*t*e}function th(c,e){return 2*(1-c)*c*e}function nh(c,e){return c*c*e}function Oi(c,e,t,n){return eh(c,e)+th(c,t)+nh(c,n)}function ih(c,e){let t=1-c;return t*t*t*e}function sh(c,e){let t=1-c;return 3*t*t*c*e}function rh(c,e){return 3*(1-c)*c*c*e}function oh(c,e){return c*c*c*e}function Hi(c,e,t,n,i){return ih(c,e)+sh(c,t)+rh(c,n)+oh(c,i)}var tr=class extends st{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Hi(e,i.x,s.x,r.x,o.x),Hi(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends st{constructor(e=new M,t=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new M){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Hi(e,i.x,s.x,r.x,o.x),Hi(e,i.y,s.y,r.y,o.y),Hi(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nr=class extends st{constructor(e=new C,t=new C){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends st{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends st{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Oi(e,i.x,s.x,r.x),Oi(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends st{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Oi(e,i.x,s.x,r.x),Oi(e,i.y,s.y,r.y),Oi(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends st{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new C){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],f=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Fc(o,a.x,l.x,f.x,h.x),Fc(o,a.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this}},So=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:Mo,CubicBezierCurve:tr,CubicBezierCurve3:bo,EllipseCurve:Qi,LineCurve:nr,LineCurve3:wo,QuadraticBezierCurve:ir,QuadraticBezierCurve3:To,SplineCurve:sr}),Eo=class extends st{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let f=a[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new So[i.type]().fromJSON(i))}return this}},Xt=class extends Eo{constructor(e){super(),this.type="Path",this.currentPoint=new C,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nr(this.currentPoint.clone(),new C(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ir(this.currentPoint.clone(),new C(e,t),new C(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new tr(this.currentPoint.clone(),new C(e,t),new C(n,i),new C(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,a){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,i,s,r,o,a),this}absellipse(e,t,n,i,s,r,o,a){let l=new Qi(e,t,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wt=class c extends re{constructor(e=[new C(0,-.5),new C(.5,0),new C(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=we(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],f=1/t,h=new M,u=new C,d=new M,p=new M,m=new M,g=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,d.x=x*1,d.y=-g,d.z=x*0,m.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:a.push(m.x,m.y,m.z);break;default:g=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,d.x=x*1,d.y=-g,d.z=x*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),a.push(d.x,d.y,d.z),m.copy(p)}for(let v=0;v<=t;v++){let b=n+v*f*i,y=Math.sin(b),w=Math.cos(b);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*y,h.y=e[_].y,h.z=e[_].x*w,r.push(h.x,h.y,h.z),u.x=v/t,u.y=_/(e.length-1),o.push(u.x,u.y);let T=a[3*_+0]*y,S=a[3*_+1],R=a[3*_+0]*w;l.push(T,S,R)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,w=y,_=y+e.length,T=y+e.length+1,S=y+1;s.push(w,_,S),s.push(T,S,_)}this.setIndex(s),this.setAttribute("position",new X(r,3)),this.setAttribute("uv",new X(o,2)),this.setAttribute("normal",new X(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.points,e.segments,e.phiStart,e.phiLength)}};var gn=class c extends re{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],u=[],d=[],p=0,m=[],g=n/2,x=0;v(),r===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new X(h,3)),this.setAttribute("normal",new X(u,3)),this.setAttribute("uv",new X(d,2));function v(){let y=new M,w=new M,_=0,T=(t-e)/n;for(let S=0;S<=s;S++){let R=[],A=S/s,D=A*(t-e)+e;for(let k=0;k<=i;k++){let V=k/i,H=V*a+o,K=Math.sin(H),J=Math.cos(H);w.x=D*K,w.y=-A*n+g,w.z=D*J,h.push(w.x,w.y,w.z),y.set(K,T,J).normalize(),u.push(y.x,y.y,y.z),d.push(V,1-A),R.push(p++)}m.push(R)}for(let S=0;S<i;S++)for(let R=0;R<s;R++){let A=m[R][S],D=m[R+1][S],k=m[R+1][S+1],V=m[R][S+1];(e>0||R!==0)&&(f.push(A,D,V),_+=3),(t>0||R!==s-1)&&(f.push(D,k,V),_+=3)}l.addGroup(x,_,0),x+=_}function b(y){let w=p,_=new C,T=new M,S=0,R=y===!0?e:t,A=y===!0?1:-1;for(let k=1;k<=i;k++)h.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let k=0;k<=i;k++){let H=k/i*a+o,K=Math.cos(H),J=Math.sin(H);T.x=R*J,T.y=g*A,T.z=R*K,h.push(T.x,T.y,T.z),u.push(0,A,0),_.x=K*.5+.5,_.y=J*.5*A+.5,d.push(_.x,_.y),p++}for(let k=0;k<i;k++){let V=w+k,H=D+k;y===!0?f.push(H,H+1,V):f.push(H+1,H,V),S+=3}l.addGroup(x,S,y===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ze=class extends Xt{constructor(e){super(e),this.uuid=nt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xt().fromJSON(i))}return this}},ah={triangulate:function(c,e,t=2){let n=e&&e.length,i=n?e[0]*t:c.length,s=el(c,0,i,t,!0),r=[];if(!s||s.next===s.prev)return r;let o,a,l,f,h,u,d;if(n&&(s=uh(c,e,s,t)),c.length>80*t){o=l=c[0],a=f=c[1];for(let p=t;p<i;p+=t)h=c[p],u=c[p+1],h<o&&(o=h),u<a&&(a=u),h>l&&(l=h),u>f&&(f=u);d=Math.max(l-o,f-a),d=d!==0?32767/d:0}return Ki(s,r,t,o,a,d,0),r}};function el(c,e,t,n,i){let s,r;if(i===Th(c,e,t,n)>0)for(s=e;s<t;s+=n)r=Uc(s,c[s],c[s+1],r);else for(s=t-n;s>=e;s-=n)r=Uc(s,c[s],c[s+1],r);return r&&pr(r,r.next)&&(Ji(r),r=r.next),r}function On(c,e){if(!c)return c;e||(e=c);let t=c,n;do if(n=!1,!t.steiner&&(pr(t,t.next)||fe(t.prev,t,t.next)===0)){if(Ji(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ki(c,e,t,n,i,s,r){if(!c)return;!r&&s&&xh(c,n,i,s);let o=c,a,l;for(;c.prev!==c.next;){if(a=c.prev,l=c.next,s?lh(c,n,i,s):ch(c)){e.push(a.i/t|0),e.push(c.i/t|0),e.push(l.i/t|0),Ji(c),c=l.next,o=l.next;continue}if(c=l,c===o){r?r===1?(c=fh(On(c),e,t),Ki(c,e,t,n,i,s,2)):r===2&&hh(c,e,t,n,i,s):Ki(On(c),e,t,n,i,s,1);break}}}function ch(c){let e=c.prev,t=c,n=c.next;if(fe(e,t,n)>=0)return!1;let i=e.x,s=t.x,r=n.x,o=e.y,a=t.y,l=n.y,f=i<s?i<r?i:r:s<r?s:r,h=o<a?o<l?o:l:a<l?a:l,u=i>s?i>r?i:r:s>r?s:r,d=o>a?o>l?o:l:a>l?a:l,p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&li(i,o,s,a,r,l,p.x,p.y)&&fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lh(c,e,t,n){let i=c.prev,s=c,r=c.next;if(fe(i,s,r)>=0)return!1;let o=i.x,a=s.x,l=r.x,f=i.y,h=s.y,u=r.y,d=o<a?o<l?o:l:a<l?a:l,p=f<h?f<u?f:u:h<u?h:u,m=o>a?o>l?o:l:a>l?a:l,g=f>h?f>u?f:u:h>u?h:u,x=_o(d,p,e,t,n),v=_o(m,g,e,t,n),b=c.prevZ,y=c.nextZ;for(;b&&b.z>=x&&y&&y.z<=v;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==r&&li(o,f,a,h,l,u,b.x,b.y)&&fe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&li(o,f,a,h,l,u,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==r&&li(o,f,a,h,l,u,b.x,b.y)&&fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&li(o,f,a,h,l,u,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fh(c,e,t){let n=c;do{let i=n.prev,s=n.next.next;!pr(i,s)&&tl(i,n,n.next,s)&&ji(i,s)&&ji(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ji(n),Ji(n.next),n=c=s),n=n.next}while(n!==c);return On(n)}function hh(c,e,t,n,i,s){let r=c;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Mh(r,o)){let a=nl(r,o);r=On(r,r.next),a=On(a,a.next),Ki(r,e,t,n,i,s,0),Ki(a,e,t,n,i,s,0);return}o=o.next}r=r.next}while(r!==c)}function uh(c,e,t,n){let i=[],s,r,o,a,l;for(s=0,r=e.length;s<r;s++)o=e[s]*n,a=s<r-1?e[s+1]*n:c.length,l=el(c,o,a,n,!1),l===l.next&&(l.steiner=!0),i.push(yh(l));for(i.sort(dh),s=0;s<i.length;s++)t=ph(i[s],t);return t}function dh(c,e){return c.x-e.x}function ph(c,e){let t=mh(c,e);if(!t)return e;let n=nl(t,c);return On(n,n.next),On(t,t.next)}function mh(c,e){let t=e,n=-1/0,i,s=c.x,r=c.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===s))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,a=i.x,l=i.y,f=1/0,h;t=i;do s>=t.x&&t.x>=a&&s!==t.x&&li(r<l?s:n,r,a,l,r<l?n:s,r,t.x,t.y)&&(h=Math.abs(r-t.y)/(s-t.x),ji(t,c)&&(h<f||h===f&&(t.x>i.x||t.x===i.x&&gh(i,t)))&&(i=t,f=h)),t=t.next;while(t!==o);return i}function gh(c,e){return fe(c.prev,c,e.prev)<0&&fe(e.next,c,c.next)<0}function xh(c,e,t,n){let i=c;do i.z===0&&(i.z=_o(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==c);i.prevZ.nextZ=null,i.prevZ=null,vh(i)}function vh(c){let e,t,n,i,s,r,o,a,l=1;do{for(t=c,c=null,s=null,r=0;t;){for(r++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(a=l;o>0||a>0&&n;)o!==0&&(a===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,a--),s?s.nextZ=i:c=i,i.prevZ=s,s=i;t=n}s.nextZ=null,l*=2}while(r>1);return c}function _o(c,e,t,n,i){return c=(c-t)*i|0,e=(e-n)*i|0,c=(c|c<<8)&16711935,c=(c|c<<4)&252645135,c=(c|c<<2)&858993459,c=(c|c<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,c|e<<1}function yh(c){let e=c,t=c;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==c);return t}function li(c,e,t,n,i,s,r,o){return(i-r)*(e-o)>=(c-r)*(s-o)&&(c-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(s-o)>=(i-r)*(n-o)}function Mh(c,e){return c.next.i!==e.i&&c.prev.i!==e.i&&!bh(c,e)&&(ji(c,e)&&ji(e,c)&&wh(c,e)&&(fe(c.prev,c,e.prev)||fe(c,e.prev,e))||pr(c,e)&&fe(c.prev,c,c.next)>0&&fe(e.prev,e,e.next)>0)}function fe(c,e,t){return(e.y-c.y)*(t.x-e.x)-(e.x-c.x)*(t.y-e.y)}function pr(c,e){return c.x===e.x&&c.y===e.y}function tl(c,e,t,n){let i=Gs(fe(c,e,t)),s=Gs(fe(c,e,n)),r=Gs(fe(t,n,c)),o=Gs(fe(t,n,e));return!!(i!==s&&r!==o||i===0&&Ws(c,t,e)||s===0&&Ws(c,n,e)||r===0&&Ws(t,c,n)||o===0&&Ws(t,e,n))}function Ws(c,e,t){return e.x<=Math.max(c.x,t.x)&&e.x>=Math.min(c.x,t.x)&&e.y<=Math.max(c.y,t.y)&&e.y>=Math.min(c.y,t.y)}function Gs(c){return c>0?1:c<0?-1:0}function bh(c,e){let t=c;do{if(t.i!==c.i&&t.next.i!==c.i&&t.i!==e.i&&t.next.i!==e.i&&tl(t,t.next,c,e))return!0;t=t.next}while(t!==c);return!1}function ji(c,e){return fe(c.prev,c,c.next)<0?fe(c,e,c.next)>=0&&fe(c,c.prev,e)>=0:fe(c,e,c.prev)<0||fe(c,c.next,e)<0}function wh(c,e){let t=c,n=!1,i=(c.x+e.x)/2,s=(c.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==c);return n}function nl(c,e){let t=new Ao(c.i,c.x,c.y),n=new Ao(e.i,e.x,e.y),i=c.next,s=e.prev;return c.next=e,e.prev=c,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Uc(c,e,t,n){let i=new Ao(c,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ji(c){c.next.prev=c.prev,c.prev.next=c.next,c.prevZ&&(c.prevZ.nextZ=c.nextZ),c.nextZ&&(c.nextZ.prevZ=c.prevZ)}function Ao(c,e,t){this.i=c,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Th(c,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(c[r]-c[s])*(c[s+1]+c[r+1]),r=s;return i}var dn=class c{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return c.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];zc(e),Bc(n,e);let r=e.length;t.forEach(zc);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,Bc(n,t[a]);let o=ah.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}};function zc(c){let e=c.length;e>2&&c[e-1].equals(c[0])&&c.pop()}function Bc(c,e){for(let t=0;t<e.length;t++)c.push(e[t].x),c.push(e[t].y)}var Ke=class c extends re{constructor(e=new ze([new C(.5,.5),new C(-.5,.5),new C(-.5,-.5),new C(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new X(i,3)),this.setAttribute("uv",new X(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sh,b,y=!1,w,_,T,S;x&&(b=x.getSpacedPoints(f),y=!0,u=!1,w=x.computeFrenetFrames(f,!1),_=new M,T=new M,S=new M),u||(g=0,d=0,p=0,m=0);let R=o.extractPoints(l),A=R.shape,D=R.holes;if(!dn.isClockWise(A)){A=A.reverse();for(let L=0,F=D.length;L<F;L++){let z=D[L];dn.isClockWise(z)&&(D[L]=z.reverse())}}let V=dn.triangulateShape(A,D),H=A;for(let L=0,F=D.length;L<F;L++){let z=D[L];A=A.concat(z)}function K(L,F,z){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(F,z)}let J=A.length,Le=V.length;function ke(L,F,z){let G,O,$,ee=L.x-F.x,de=L.y-F.y,Oe=z.x-L.x,Pe=z.y-L.y,Ci=ee*ee+de*de,Pr=ee*Pe-de*Oe;if(Math.abs(Pr)>Number.EPSILON){let Ut=Math.sqrt(Ci),Fa=Math.sqrt(Oe*Oe+Pe*Pe),Ua=F.x-de/Ut,za=F.y+ee/Ut,Ll=z.x-Pe/Fa,Nl=z.y+Oe/Fa,Ba=((Ll-Ua)*Pe-(Nl-za)*Oe)/(ee*Pe-de*Oe);G=Ua+ee*Ba-L.x,O=za+de*Ba-L.y;let ka=G*G+O*O;if(ka<=2)return new C(G,O);$=Math.sqrt(ka/2)}else{let Ut=!1;ee>Number.EPSILON?Oe>Number.EPSILON&&(Ut=!0):ee<-Number.EPSILON?Oe<-Number.EPSILON&&(Ut=!0):Math.sign(de)===Math.sign(Pe)&&(Ut=!0),Ut?(G=-de,O=ee,$=Math.sqrt(Ci)):(G=ee,O=de,$=Math.sqrt(Ci/2))}return new C(G/$,O/$)}let ce=[];for(let L=0,F=H.length,z=F-1,G=L+1;L<F;L++,z++,G++)z===F&&(z=0),G===F&&(G=0),ce[L]=ke(H[L],H[z],H[G]);let le=[],se,Ge=ce.concat();for(let L=0,F=D.length;L<F;L++){let z=D[L];se=[];for(let G=0,O=z.length,$=O-1,ee=G+1;G<O;G++,$++,ee++)$===O&&($=0),ee===O&&(ee=0),se[G]=ke(z[G],z[$],z[ee]);le.push(se),Ge=Ge.concat(se)}for(let L=0;L<g;L++){let F=L/g,z=d*Math.cos(F*Math.PI/2),G=p*Math.sin(F*Math.PI/2)+m;for(let O=0,$=H.length;O<$;O++){let ee=K(H[O],ce[O],G);Lt(ee.x,ee.y,-z)}for(let O=0,$=D.length;O<$;O++){let ee=D[O];se=le[O];for(let de=0,Oe=ee.length;de<Oe;de++){let Pe=K(ee[de],se[de],G);Lt(Pe.x,Pe.y,-z)}}}let An=p+m;for(let L=0;L<J;L++){let F=u?K(A[L],Ge[L],An):A[L];y?(T.copy(w.normals[0]).multiplyScalar(F.x),_.copy(w.binormals[0]).multiplyScalar(F.y),S.copy(b[0]).add(T).add(_),Lt(S.x,S.y,S.z)):Lt(F.x,F.y,0)}for(let L=1;L<=f;L++)for(let F=0;F<J;F++){let z=u?K(A[F],Ge[F],An):A[F];y?(T.copy(w.normals[L]).multiplyScalar(z.x),_.copy(w.binormals[L]).multiplyScalar(z.y),S.copy(b[L]).add(T).add(_),Lt(S.x,S.y,S.z)):Lt(z.x,z.y,h/f*L)}for(let L=g-1;L>=0;L--){let F=L/g,z=d*Math.cos(F*Math.PI/2),G=p*Math.sin(F*Math.PI/2)+m;for(let O=0,$=H.length;O<$;O++){let ee=K(H[O],ce[O],G);Lt(ee.x,ee.y,h+z)}for(let O=0,$=D.length;O<$;O++){let ee=D[O];se=le[O];for(let de=0,Oe=ee.length;de<Oe;de++){let Pe=K(ee[de],se[de],G);y?Lt(Pe.x,Pe.y+b[f-1].y,b[f-1].x+z):Lt(Pe.x,Pe.y,h+z)}}}Cr(),xs();function Cr(){let L=i.length/3;if(u){let F=0,z=J*F;for(let G=0;G<Le;G++){let O=V[G];vs(O[2]+z,O[1]+z,O[0]+z)}F=f+g*2,z=J*F;for(let G=0;G<Le;G++){let O=V[G];vs(O[0]+z,O[1]+z,O[2]+z)}}else{for(let F=0;F<Le;F++){let z=V[F];vs(z[2],z[1],z[0])}for(let F=0;F<Le;F++){let z=V[F];vs(z[0]+J*f,z[1]+J*f,z[2]+J*f)}}n.addGroup(L,i.length/3-L,0)}function xs(){let L=i.length/3,F=0;Na(H,F),F+=H.length;for(let z=0,G=D.length;z<G;z++){let O=D[z];Na(O,F),F+=O.length}n.addGroup(L,i.length/3-L,1)}function Na(L,F){let z=L.length;for(;--z>=0;){let G=z,O=z-1;O<0&&(O=L.length-1);for(let $=0,ee=f+g*2;$<ee;$++){let de=J*$,Oe=J*($+1),Pe=F+G+de,Ci=F+O+de,Pr=F+O+Oe,Ut=F+G+Oe;Il(Pe,Ci,Pr,Ut)}}}function Lt(L,F,z){a.push(L),a.push(F),a.push(z)}function vs(L,F,z){Nt(L),Nt(F),Nt(z);let G=i.length/3,O=v.generateTopUV(n,i,G-3,G-2,G-1);Ft(O[0]),Ft(O[1]),Ft(O[2])}function Il(L,F,z,G){Nt(L),Nt(F),Nt(G),Nt(F),Nt(z),Nt(G);let O=i.length/3,$=v.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);Ft($[0]),Ft($[1]),Ft($[3]),Ft($[1]),Ft($[2]),Ft($[3])}function Nt(L){i.push(a[L*3+0]),i.push(a[L*3+1]),i.push(a[L*3+2])}function Ft(L){s.push(L.x),s.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Eh(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new So[i.type]().fromJSON(i)),new c(n,e.options)}},Sh={generateTopUV:function(c,e,t,n,i){let s=e[t*3],r=e[t*3+1],o=e[n*3],a=e[n*3+1],l=e[i*3],f=e[i*3+1];return[new C(s,r),new C(o,a),new C(l,f)]},generateSideWallUV:function(c,e,t,n,i,s){let r=e[t*3],o=e[t*3+1],a=e[t*3+2],l=e[n*3],f=e[n*3+1],h=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],m=e[s*3],g=e[s*3+1],x=e[s*3+2];return Math.abs(o-f)<Math.abs(r-l)?[new C(r,1-a),new C(l,1-h),new C(u,1-p),new C(m,1-x)]:[new C(o,1-a),new C(f,1-h),new C(d,1-p),new C(g,1-x)]}};function Eh(c,e,t){if(t.shapes=[],Array.isArray(c))for(let n=0,i=c.length;n<i;n++){let s=c[n];t.shapes.push(s.uuid)}else t.shapes.push(c.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yi=class c extends re{constructor(e=new ze([new C(0,.5),new C(-.5,-.5),new C(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],o=0,a=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(o,a,f),o+=a,a=0;this.setIndex(n),this.setAttribute("position",new X(i,3)),this.setAttribute("normal",new X(s,3)),this.setAttribute("uv",new X(r,2));function l(f){let h=i.length/3,u=f.extractPoints(t),d=u.shape,p=u.holes;dn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=p.length;g<x;g++){let v=p[g];dn.isClockWise(v)===!0&&(p[g]=v.reverse())}let m=dn.triangulateShape(d,p);for(let g=0,x=p.length;g<x;g++){let v=p[g];d=d.concat(v)}for(let g=0,x=d.length;g<x;g++){let v=d[g];i.push(v.x,v.y,0),s.push(0,0,1),r.push(v.x,v.y)}for(let g=0,x=m.length;g<x;g++){let v=m[g],b=v[0]+h,y=v[1]+h,w=v[2]+h;n.push(b,y,w),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _h(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new c(n,e.curveSegments)}};function _h(c,e){if(e.shapes=[],Array.isArray(c))for(let t=0,n=c.length;t<n;t++){let i=c[t];e.shapes.push(i.uuid)}else e.shapes.push(c.uuid);return e}var Hn=class c extends re{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,f=[],h=new M,u=new M,d=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],b=x/n,y=0;x===0&&r===0?y=.5/t:x===n&&a===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let _=w/t;h.x=-e*Math.cos(i+_*s)*Math.sin(r+b*o),h.y=e*Math.cos(r+b*o),h.z=e*Math.sin(i+_*s)*Math.sin(r+b*o),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(_+y,1-b),v.push(l++)}f.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=f[x][v+1],y=f[x][v],w=f[x+1][v],_=f[x+1][v+1];(x!==0||r>0)&&d.push(b,y,_),(x!==n-1||a<Math.PI)&&d.push(y,w,_)}this.setIndex(d),this.setAttribute("position",new X(p,3)),this.setAttribute("normal",new X(m,3)),this.setAttribute("uv",new X(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class c extends re{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],a=[],l=[],f=new M,h=new M,u=new M;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let m=p/i*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(m),h.y=(e+t*Math.cos(g))*Math.sin(m),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),u.subVectors(h,f).normalize(),a.push(u.x,u.y,u.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let m=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,x=(i+1)*(d-1)+p,v=(i+1)*d+p;r.push(m,g,v),r.push(g,x,v)}this.setIndex(r),this.setAttribute("position",new X(o,3)),this.setAttribute("normal",new X(a,3)),this.setAttribute("uv",new X(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new c(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vn=class extends At{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new B(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new it,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},je=class extends Vn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new C(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qs(c,e,t){return!c||!t&&c.constructor===e?c:typeof e.BYTES_PER_ELEMENT=="number"?new e(c):Array.prototype.slice.call(c)}function Ah(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function Rh(c){function e(i,s){return c[i]-c[s]}let t=c.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kc(c,e,t){let n=c.length,i=new c.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let a=0;a!==e;++a)i[r++]=c[o+a]}return i}function il(c,e,t,n){let i=1,s=c[0];for(;s!==void 0&&s[n]===void 0;)s=c[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=c[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=c[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=c[i++];while(s!==void 0)}var xn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends xn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ka,endingEnd:Ka}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case ja:s=e,o=2*t-n;break;case Ja:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ja:r=e,a=2*n-t;break;case Ja:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,x=-u*g+2*u*m-u*p,v=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,b=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let w=0;w!==o;++w)s[w]=x*r[f+w]+v*r[l+w]+b*r[a+w]+y*r[h+w];return s}},Co=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,f=(n-t)/(i-t),h=1-f;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*f;return s}},Po=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},rt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ui:t=this.InterpolantFactoryMethodDiscrete;break;case di:t=this.InterpolantFactoryMethodLinear;break;case Dr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ui;case this.InterpolantFactoryMethodLinear:return di;case this.InterpolantFactoryMethodSmooth:return Dr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0&&Ah(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dr,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(i)a=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){a=!0;break}}}if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};rt.prototype.TimeBufferType=Float32Array;rt.prototype.ValueBufferType=Float32Array;rt.prototype.DefaultInterpolation=di;var vn=class extends rt{constructor(e,t,n){super(e,t,n)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=ui;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends rt{};rr.prototype.ValueTypeName="color";var Yt=class extends rt{};Yt.prototype.ValueTypeName="number";var Do=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let f=l+o;l!==f;l+=4)ge.slerpFlat(s,0,r,l-o,r,l,a);return s}},Zt=class extends rt{InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};Zt.prototype.ValueTypeName="quaternion";Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends rt{constructor(e,t,n){super(e,t,n)}};yn.prototype.ValueTypeName="string";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=ui;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qt=class extends rt{};Qt.prototype.ValueTypeName="vector";var or=class{constructor(e="",t=-1,n=[],i=zl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=nt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Ph(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(rt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let o=0;o<s;o++){let a=[],l=[];a.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let f=Rh(a);a=kc(a,1,f),l=kc(l,1,f),!i&&a[0]===0&&(a.push(s),l.push(l[0])),r.push(new Yt(".morphTargetInfluences["+t[o].name+"]",a,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let l=e[o],f=l.name.match(s);if(f&&f.length>1){let h=f[1],u=i[h];u||(i[h]=u=[]),u.push(l)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,m){if(d.length!==0){let g=[],x=[];il(d,g,x,p),g.length!==0&&m.push(new h(u,g,x))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode,a=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let m=0;m<u[p].morphTargets.length;m++)d[u[p].morphTargets[m]]=-1;for(let m in d){let g=[],x=[];for(let v=0;v!==u[p].morphTargets.length;++v){let b=u[p];g.push(b.time),x.push(b.morphTarget===m?1:0)}i.push(new Yt(".morphTargetInfluence["+m+"]",g,x))}a=d.length*r}else{let d=".bones["+t[h].name+"]";n(Qt,d+".position",u,"pos",i),n(Zt,d+".quaternion",u,"rot",i),n(Qt,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,a,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ch(c){switch(c.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yt;case"vector":case"vector2":case"vector3":case"vector4":return Qt;case"color":return rr;case"quaternion":return Zt;case"bool":case"boolean":return vn;case"string":return yn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+c)}function Ph(c){if(c.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ch(c.type);if(c.times===void 0){let t=[],n=[];il(c.keys,t,n,"value"),c.times=t,c.values=n}return e.parse!==void 0?e.parse(c):new e(c.name,c.times,c.values,c.interpolation)}var un={enabled:!1,files:{},add:function(c,e){this.enabled!==!1&&(this.files[c]=e)},get:function(c){if(this.enabled!==!1)return this.files[c]},remove:function(c){delete this.files[c]},clear:function(){this.files={}}},Io=class{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return a?a(f):f},this.setURLModifier=function(f){return a=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},Dh=new Io,Kt=class{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vt={},Lo=class extends Error{constructor(e,t){super(e),this.response=t}},$i=class extends Kt{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=un.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Vt[e]!==void 0){Vt[e].push({onLoad:t,onProgress:n,onError:i});return}Vt[e]=[],Vt[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,a=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Vt[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,m=0,g=new ReadableStream({start(x){v();function v(){h.read().then(({done:b,value:y})=>{if(b)x.close();else{m+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let _=0,T=f.length;_<T;_++){let S=f[_];S.onProgress&&S.onProgress(w)}x.enqueue(y),v()}},b=>{x.error(b)})}}});return new Response(g)}else throw new Lo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{un.add(e,l);let f=Vt[e];delete Vt[e];for(let h=0,u=f.length;h<u;h++){let d=f[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let f=Vt[e];if(f===void 0)throw this.manager.itemError(e),l;delete Vt[e];for(let h=0,u=f.length;h<u;h++){let d=f[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var No=class extends Kt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=un.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;let o=ho("img");function a(){f(),un.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){f(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var ar=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let s=new yt,r=new No(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},es=class extends xe{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new B(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var so=new U,Oc=new M,Hc=new M,ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C(512,512),this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new C(1,1),this._viewportCount=1,this._viewports=[new j(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),so.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=class extends ts{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Vi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cr=class extends es{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Fo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vc=new U,zi=new M,ro=new M,Uo=class extends ts{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new C(4,2),this._viewportCount=6,this._viewports=[new j(2,1,1,1),new j(0,1,1,1),new j(3,1,1,1),new j(1,1,1,1),new j(3,0,1,1),new j(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(zi),ro.copy(n.position),ro.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ro),n.updateMatrixWorld(),i.makeTranslation(-zi.x,-zi.y,-zi.z),Vc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}},lr=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Uo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zo=class extends ts{constructor(){super(new pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new zo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ns=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hr=class extends Kt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=un.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let a=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return un.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),un.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});un.add(e,a),s.manager.itemStart(e)}};var Wo="\\[\\]\\.:\\/",Ih=new RegExp("["+Wo+"]","g"),Go="[^"+Wo+"]",Lh="[^"+Wo.replace("\\.","")+"]",Nh=/((?:WC+[\/:])*)/.source.replace("WC",Go),Fh=/(WCOD+)?/.source.replace("WCOD",Lh),Uh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),zh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),Bh=new RegExp("^"+Nh+Fh+Uh+zh+"$"),kh=["material","materials","bones","map"],Bo=class{constructor(e,t,n){let i=n||ie.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ie=class c{constructor(e,t,n){this.path=t,this.parsedPath=n||c.parseTrackName(t),this.node=c.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new c.Composite(e,t,n):new c(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ih,"")}static parseTrackName(e){let t=Bh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);kh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=c.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Bo;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ld=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Oh=[["\u0411\u0435\u0440\u0435\u0437\u0438\u043D\u0430","\u041C\u0438\u043D\u0441\u043A",[7209.8,17710,7234.7,17711.8,7258.7,17708.3,7281.4,17697.9,7305.4,17692.9,7330.4,17692.6,7355.1,17693.4,7378,17703.6,7400.9,17713.7,7424.1,17719.1,7448.3,17712.7,7472.6,17707,7497.5,17706.4]],["\u0423\u0437\u0431\u043E\u0440\u044C\u0435","\u041C\u0438\u043D\u0441\u043A",[9891.1,-14414.7,9886.9,-14390,9882.7,-14365.4,9876.9,-14341.3,9864.7,-14319.5,9845.7,-14303.3,9826.6,-14287.2,9807.4,-14271.2,9788.5,-14254.8,9771.3,-14236.8,9756.6,-14216.7,9741.8,-14196.5,9727,-14176.3]],["\u0420\u0430\u0441\u043F\u0443\u0442\u044C\u0435","\u041C\u0438\u043D\u0441\u043A",[6193.7,39589.5,6188.2,39613.8,6182.9,39638.3,6178.2,39662.8,6173.5,39687.4,6168.9,39711.9,6164.7,39736.6,6160.9,39761.3,6157.1,39786,6153.2,39810.7,6146.8,39834.9,6140.5,39859.1,6134.2,39883.3]],["\u041C\u0430\u043B\u0438\u043D\u043E\u0432\u043A\u0430","\u041C\u0438\u043D\u0441\u043A",[16095.7,-32527.5,16120.1,-32523.5,16140.3,-32535.5,16141.5,-32560,16142.7,-32584.2,16154.1,-32606.4,16169.3,-32625.6,16189.4,-32640.4,16210.2,-32654.2,16232.1,-32666.4,16252.8,-32680.1,16272.1,-32696,16290.4,-32713]],["\u0414\u0443\u0431\u0440\u0430\u0432\u0430","\u0411\u0440\u0435\u0441\u0442",[-256192.5,213529.1,-256209.5,213510.8,-256227.7,213494.1,-256251.1,213485.2,-256274.8,213477.5,-256298.6,213469.7,-256322.4,213462.2,-256346.4,213455.1,-256369.9,213447,-256384,213462.4,-256388.7,213486.9,-256404,213505.8,-256426.4,213516.9]],["\u041A\u0430\u043C\u0435\u043D\u044E\u043A\u0438","\u0411\u0440\u0435\u0441\u0442",[-254820.9,145250.5,-254839.9,145266.7,-254858.9,145282.9,-254878,145299.2,-254897,145315.4,-254916,145331.6,-254935.1,145347.8,-254954.1,145364,-254973.1,145380.2,-254992.1,145396.4,-255011.2,145412.7,-255030.2,145428.9,-255049.2,145445.1]],["\u041A\u0430\u0440\u0430\u0448\u0435\u0432\u043E","\u0413\u0440\u043E\u0434\u043D\u043E",[-210047.5,22604.4,-210066.9,22620.1,-210086.3,22635.9,-210108.2,22647.1,-210131.9,22655.3,-210155.5,22663.5,-210171.6,22682,-210186.4,22702.1,-210201.3,22722.2,-210216.1,22742.3,-210231,22762.4,-210248,22780.7,-210265.4,22798.7]],["\u0414\u0443\u0431\u0440\u043E\u0432\u0430","\u0413\u0440\u043E\u0434\u043D\u043E",[-242442.6,8443.5,-242452.1,8466.4,-242461.5,8489.4,-242471,8512.3,-242474.5,8535.4,-242466.2,8558.8,-242461.4,8583.1,-242459,8607.8,-242455.7,8632.4,-242452,8656.9,-242447,8681.1,-242437.6,8704,-242431.2,8728]],["\u041C\u0438\u0445\u0430\u043B\u0438","\u0412\u0438\u0442\u0435\u0431\u0441\u043A",[155070.2,-159879.8,155073,-159904.6,155068.4,-159929,155059.9,-159952.5,155051,-159975.8,155042,-159999.2,155032,-160022,155021.7,-160044.8,155012.7,-160068.1,155006,-160092.2,155009.2,-160116.7,155014.5,-160141.1,155022.6,-160164.8]],["\u0413\u0440\u0435\u0431\u0435\u043D\u0438\u0446\u0430","\u0412\u0438\u0442\u0435\u0431\u0441\u043A",[172767.5,-168840.4,172764.8,-168815.5,172762.3,-168790.6,172759.1,-168765.8,172755.5,-168741.1,172752,-168716.4,172748.4,-168691.6,172745.6,-168666.8,172744.3,-168641.8,172743.1,-168616.9,172742,-168591.9,172743.9,-168567.2,172743.4,-168543.2]],["\u0411\u043E\u0440\u0435\u0446","\u0413\u043E\u043C\u0435\u043B\u044C",[231969.4,172145.5,231994.3,172143.7,232019.3,172142,232044.2,172140.3,232069.2,172138.5,232094.1,172136.2,232118.9,172133.9,232143.8,172131.6,232168.7,172129.2,232193.6,172126.9,232218.5,172124.6,232243.4,172122.3,232268.3,172119.9]],["\u041F\u0443\u0442\u0435\u0432\u043E\u0434\u043D\u0430\u044F \u0417\u0432\u0435\u0437\u0434\u0430","\u0413\u043E\u043C\u0435\u043B\u044C",[226742.2,191760.1,226718.8,191751.5,226694.7,191744.8,226670.6,191738.1,226648.7,191726.9,226628.4,191712.2,226608.2,191697.5,226588,191682.9,226567.7,191668.2,226552.4,191648.8,226538.5,191628,226524.7,191607.2,226509.5,191587.5]],["\u0421\u0438\u043D\u044C\u043A\u043E\u0432\u043E","\u041C\u043E\u0433\u0438\u043B\u0451\u0432",[128755.8,20596.2,128755.6,20621.2,128755.4,20646.2,128757,20670.8,128767.9,20693.3,128778.9,20715.8,128789.8,20738.3,128798,20761.8,128805.5,20785.7,128812,20809.7,128812.6,20834.7,128813.3,20859.7,128810.9,20884.5]],["\u0427\u0435\u0440\u0451\u043C\u0443\u0448\u043A\u0438","\u041C\u043E\u0433\u0438\u043B\u0451\u0432",[191119.3,-2564.4,191118,-2578.7,191116.9,-2593.1,191116.1,-2607.5,191113.1,-2621.5,191111.6,-2635.8,191111,-2650.1,191110.4,-2664.5,191111.2,-2678.9,191112.4,-2693.2,191113.7,-2707.6,191109.1,-2721,191103.6,-2734.3]],["\u041D\u043E\u0432\u044B\u0435 \u0414\u0435\u043D\u0438\u0441\u043E\u0432\u0438\u0447\u0438","",[103037.8,-37613.8,103017.7,-37598.9,102997.6,-37584.1,102977.5,-37569.3,102957.8,-37553.9,102939.8,-37536.5,102921.8,-37519.1,102903.8,-37501.8,102885.9,-37484.4,102867.3,-37467.7,102848.2,-37451.6,102829.1,-37435.5,102810,-37419.4]],["\u0418\u043D\u0434\u043E\u043C","",[61000.4,23126,61025.3,23123.3,61050.1,23120.6,61075,23117.9,61099.9,23115.2,61124.7,23112.5,61149.6,23109.8,61174.4,23107.1,61199.3,23104.4,61224.1,23101.7,61249,23099,61273.8,23096.3,61298.7,23093.6]],["\u041A\u043E\u043B\u043A\u0438","",[-40307.3,121834.8,-40299.3,121858.5,-40291.3,121882.2,-40283.3,121905.9,-40275.3,121929.6,-40267.3,121953.3,-40259.3,121977,-40251.4,122000.7,-40243.6,122024.4,-40236.2,122048.3,-40228.7,122072.2,-40221.2,122096,-40213.8,122119.9]],["\u0429\u0443\u0447\u0438\u0439 \u0411\u043E\u0440","",[-95605.6,-13609.8,-95613.5,-13586,-95613,-13561.1,-95612.6,-13536.1,-95602.1,-13513.8,-95589.9,-13492,-95573.5,-13473.3,-95556.5,-13454.9,-95539.5,-13436.5,-95522.2,-13418.6,-95504.8,-13400.6,-95489.4,-13381,-95475.5,-13360.2]],["\u041B\u0435\u043D\u0438\u043D\u0430","",[75198.3,53719,75195.2,53694.2,75192.1,53669.4,75189,53644.6,75185.9,53619.8,75182.7,53595,75179.6,53570.2,75176.5,53545.3,75173.4,53520.5,75170.3,53495.7,75167.2,53470.9,75164.1,53446.1,75161,53421.3]],["\u041B\u0430\u0437\u0430\u0440\u0438","",[92512.8,-173598.4,92488.6,-173604.6,92464.4,-173610.8,92440.2,-173617,92416,-173623.3,92391.8,-173629.5,92367.5,-173635.7,92343.8,-173643.2,92321.6,-173654.7,92299.5,-173666.3,92277.3,-173677.9,92255.2,-173689.5,92233,-173701.1]],["\u0421\u0443\u043D\u0447\u0438\u0446\u044B","",[-113780.7,26777.8,-113765.6,26758.7,-113744.2,26745.8,-113722.8,26732.9,-113699.7,26723.2,-113676.6,26713.8,-113653.4,26704.4,-113630.6,26694.1,-113607.9,26683.7,-113592.4,26664,-113599.3,26646.6,-113618.4,26630.4,-113637.4,26614.2]],["\u041A\u0430\u043F\u0443\u0441\u0442\u044B","",[-153796.5,101837.6,-153803.7,101813.6,-153812.4,101790.2,-153821.7,101767,-153831,101743.8,-153840.3,101720.6,-153848.8,101697.1,-153855.2,101673,-153861.7,101648.8,-153868.1,101624.6,-153875.3,101600.7,-153882.5,101576.7,-153889.6,101552.8]],["\u0413\u0438\u0440\u043E\u0432\u043E","",[-96698.5,86947.5,-96680.5,86930.1,-96661.4,86914,-96644.8,86895.4,-96629.6,86875.6,-96612.7,86857.7,-96591.2,86845,-96571,86830.5,-96552.1,86814.4,-96528.5,86806.4,-96505.5,86796.4,-96481.9,86790.5,-96457.7,86794.3]],["\u041A\u043E\u0440\u043C\u0430","",[-12681.5,231516.8,-12693.4,231538.8,-12706.5,231559.9,-12723.9,231577.9,-12741.2,231595.9,-12759.3,231613.2,-12778.2,231629.5,-12796.4,231646.6,-12813,231665.2,-12829.6,231683.9,-12846.2,231702.6,-12862.8,231721.3,-12878,231741.2]],["\u0422\u0430\u0440\u0430\u0441\u0438\u043A\u0438","",[57011.6,-22632.5,57011.3,-22655.6,57022.7,-22677.6,57015.2,-22700,57015.1,-22724.9,57004.6,-22747.6,56994.1,-22770.3,56985.7,-22793.8,56975.7,-22816.5,56962.8,-22837.9,56945.6,-22855.6,56939.3,-22878.2,56937.6,-22903.1]],["\u0421\u0435\u043A\u0435\u0440\u0438\u0447\u0438","",[94613.1,159032.6,94638.1,159034,94663.1,159035.3,94688,159036.7,94713,159038.1,94737.9,159039.5,94762.9,159039.9,94787.6,159036.2,94812.3,159032.6,94837.1,159028.9,94861.8,159025.3,94886.5,159021.6,94911.3,159022]]].map((c,e)=>{let t=c[2],n=[0];for(let s=2;s<t.length;s+=2)n.push(n.at(-1)+Math.hypot(t[s]-t[s-2],t[s+1]-t[s-1]));let i=t.length>>2<<1;return{n:c[0],c:c[1],p:t,U:n,L:n.at(-1),s:e*1.37%6.28,x:t[i],z:t[i+1],i:e}});var Tt={uTime:{value:0},uSnow:{value:0},uRain:{value:1},uWet:{value:1},uNight:{value:1},uCam:{value:new M},uCar:{value:new M},uL0:{value:null},uL1:{value:null},uLc0:{value:new M(0,0,260)},uLc1:{value:new M(0,0,1600)},uNoise:{value:null},uSkyTop:{value:new B},uSkyMid:{value:new B},uSkyHor:{value:new B},uSkyGlow:{value:new B},uAmb:{value:new B},uAmbG:{value:new B},uCity:{value:new B},uFog:{value:28e-5},uGround:{value:null},uRefl:{value:null},uReflM:{value:new U},uRes:{value:new C(1,1)},uTrail:{value:null},uTrailC:{value:new M(0,0,256)},uTrail1:{value:null},uTrailN:{value:new M(0,0,64)},uLit:{value:1},uWire:{value:0},uMirror:{value:0},uH:{value:null},uHf:{value:null},uHc:{value:new M(0,0,0)},uNr:{value:new M(0,0,94)},uBase:{value:0},uShT:{value:null},uShM:{value:new U},uShCM:{value:new U().makeTranslation(9,9,9)},uShCr:{value:7},uSun:{value:0},uShP:{value:0},uSunD:{value:new M(-.52,.5,.69).normalize()},uNeon:{value:0},uDef:{value:null},uDefC:{value:new j(0,0,23,0)},uMS:{value:Array.from({length:12},()=>new j)},uMU:{value:new Array(12).fill(0)},uMSd:{value:0},uML:{value:1},uMN:{value:0},uMB:{value:new j},uMudC:{value:0},uBurn:{value:0},uWhP:{value:new j},uWk:{value:Array.from({length:4},()=>new j(0,0,0,0))},uRip:{value:Array.from({length:12},()=>new j(0,0,-99,0))}},St=`
uniform float uTime,uSnow,uRain,uWet,uNight,uFog,uLit,uNeon;uniform vec3 uCam,uLc0,uLc1,uSkyTop,uSkyMid,uSkyHor,uSkyGlow,uAmb,uAmbG,uCity;uniform sampler2D uL0,uL1,uNoise;uniform highp sampler2D uShT;uniform mat4 uShM,uShCM;uniform float uShCr;uniform float uSun,uShP;uniform vec3 uSunD;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec4 ns(vec2 p){return texture2D(uNoise,p);}
// \u043D\u0435\u043E\u043D\u043E\u0432\u0430\u044F \u043F\u0430\u043B\u0438\u0442\u0440\u0430: \u0431\u0438\u0440\u044E\u0437\u0430, \u043C\u0430\u0434\u0436\u0435\u043D\u0442\u0430, \u0444\u0438\u043E\u043B\u0435\u0442, \u044F\u043D\u0442\u0430\u0440\u044C
vec3 nc(float h){h=fract(h)*4.;return h<1.35?vec3(.02,.85,1.):h<2.6?vec3(1.,.05,.55):h<3.5?vec3(.42,.12,1.):vec3(1.,.42,.04);}
vec3 skyCol(vec3 d){float y=max(d.y,0.);vec3 c=mix(uSkyHor,uSkyMid,smoothstep(0.,.16,y));c=mix(c,uSkyTop,smoothstep(.08,.55,y));float g=max(dot(normalize(vec3(d.x,0.,d.z)+1e-4),normalize(vec3(-.8,0.,.35))),0.);c+=uSkyGlow*g*g*exp(-y*7.);c+=uCity*exp(-y*16.);if(uSun>.001){vec3 b=mix(vec3(.62,.74,.86),vec3(.17,.36,.72),smoothstep(0.,.55,y));float s=max(dot(d,uSunD),0.);b+=vec3(1.,.82,.55)*(pow(s,6.)*.28+pow(s,90.)*.8+pow(s,2200.)*30.);c=mix(c,b,uSun);}return c;}
// \u0441\u043E\u043B\u043D\u0446\u0435: x \u2014 \u0434\u043E\u043B\u044F \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430 \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u0442\u0435\u043D\u0438
float shd(vec3 w,vec3 N,float bs){vec4 q=uShM*vec4(w+N*bs,1.);vec2 e=abs(q.xy-.5);float m=max(e.x,e.y);if(m>.495)return 1.;float s=0.;float t=1./float(textureSize(uShT,0).y);float r0=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<9;i++){float k=float(i),r=sqrt((k+.5)/9.)*2.6,a=k*2.39996+r0;s+=step(q.z-.00045,textureLod(uShT,(q.xy+vec2(cos(a),sin(a))*r*t)*vec2(.8,1.),0.).r);}s=mix(s/9.,1.,smoothstep(.44,.495,m));vec4 c=uShCM*vec4(w+N*.012,1.);if(all(lessThan(abs(c.xyz-.5),vec3(.49)))){float k=0.,h=mix(.012,.035,clamp(distance(w,uCam)*.03,0.,1.))/uShCr;for(int i=0;i<7;i++){float j=float(i),r=sqrt((j+.5)/7.)*2.6,a=j*2.39996+r0;vec2 g=clamp(c.xy+vec2(cos(a),sin(a))*r*h,.004,.996);k+=step(c.z-.00055,textureLod(uShT,vec2(.8+.2*g.x,.25*g.y),0.).r);}s=min(s,k/7.);}return s;}
vec3 sunL(vec3 w,vec3 N,float bs){if(uSun<.01)return vec3(0.);float n=max(dot(N,uSunD),0.);if(n<.001)return vec3(0.);return vec3(1.,.90,.74)*2.35*uSun*n*shd(w,N,bs);}

vec4 lightAt(vec2 p){vec2 a=(p-uLc0.xy)/uLc0.z+.5,b=(p-uLc1.xy)/uLc1.z+.5;vec2 e=abs(a-.5);float k=1.-smoothstep(.40,.48,max(e.x,e.y));vec2 f=abs(b-.5);float m=1.-smoothstep(.42,.5,max(f.x,f.y));vec4 l1=texture2D(uL1,b)*m;vec4 o=mix(l1,texture2D(uL0,a),k)*vec4(vec3(uLit),1.);if(uNeon>.001){vec2 z=p*.0052+vec2(sin(p.y*.0031),sin(p.x*.0027))*1.6;float a1=.5+.5*sin(z.x*6.2832*.62),a2=.5+.5*sin(z.y*6.2832*.47+1.);vec3 t=mix(mix(vec3(.04,.80,1.),vec3(1.,.10,.58),smoothstep(.25,.75,a1)),vec3(.46,.20,1.),a2*.45);o.rgb=mix(o.rgb,dot(o.rgb,vec3(.4))*(t*1.35+.22),uNeon);}return o;}
vec3 fogged(vec3 c,vec3 w){vec3 v=w-uCam;float d=length(v);float hh=exp(-max(max(w.y,uCam.y)-30.,0.)*.004);float f=1.-exp(-pow(d*uFog*mix(.35,1.,hh),1.35));vec3 dir=v/max(d,.001);dir.y=max(dir.y,.0)+.015;return min(max(mix(c,skyCol(normalize(dir))*.95,f),vec3(0.)),vec3(60.));}
`,rs=`uniform highp sampler2D uH;uniform float uBase;
uniform highp sampler2D uHf;uniform vec3 uHc;
// \u0432\u0431\u043B\u0438\u0437\u0438 \u2014 \u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0435\u0442\u043A\u0430 12,5 \u043C \u043F\u043E \u043A\u043E\u043B\u044C\u0446\u0443, \u0434\u0430\u043B\u044C\u0448\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u2014 \u043A\u0440\u0443\u043F\u043D\u0430\u044F \u0441\u0435\u0442\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u044B
float hgN(vec2 p){vec2 q=p/12.5,b=floor(q),f=q-b;ivec2 c=ivec2(mod(b,1920.)),d=ivec2(mod(b+1.,1920.));return mix(mix(texelFetch(uH,c,0).r,texelFetch(uH,ivec2(d.x,c.y),0).r,f.x),mix(texelFetch(uH,ivec2(c.x,d.y),0).r,texelFetch(uH,d,0).r,f.x),f.y);}
float hgF(vec2 p){vec2 q=clamp(p/250.+256.,vec2(0.),vec2(510.99));ivec2 c=ivec2(q);vec2 f=q-vec2(c);return mix(mix(texelFetch(uHf,c,0).r,texelFetch(uHf,c+ivec2(1,0),0).r,f.x),mix(texelFetch(uHf,c+ivec2(0,1),0).r,texelFetch(uHf,c+ivec2(1,1),0).r,f.x),f.y);}
float hgt(vec2 p){float r=length(p-uHc.xy);float k=smoothstep(uHc.z-500.,uHc.z,r),h=0.;if(k<1.)h=hgN(p);if(k>0.)h=mix(h,hgF(p),k);return h;}
`;var zd=rs+"attribute vec4 aC;attribute float aH;varying vec3 vC,vP,vN;varying float vF,vA;",Bd=St+`varying vec3 vC,vP,vN;varying float vF,vA;uniform vec3 uCar;varying float vIn;void main(){if(uShP>.5){gl_FragColor=vec4(1.);return;}
 if(vIn>.5){float hh=h21(gl_FragCoord.xy);if(length(uCam-vP)<.6+.8*hh)discard;vec2 ab=uCar.xz-uCam.xz,ap=vP.xz-uCam.xz;float L2=dot(ab,ab);if(uCam.y<9.&&L2>4.&&L2<900.){float t=dot(ap,ab)/L2;if(t>.0&&t<.86&&hh<.78*(1.-smoothstep(.5,1.4,length(ap-ab*t))))discard;}}
 vec3 N=normalize(vN),V=normalize(uCam-vP);float F=floor(vF+.5);vec3 amb=mix(uAmbG,uAmb,N.y*.5+.5)+sunL(vec3(vP.x,vA,vP.z),N,.10);vec4 L=lightAt(vP.xz+N.xz*.6);float dn=.55+.45*max(N.y,0.);vec3 lamp=L.rgb*exp(-max(vP.y-4.5,0.)*.24)*dn;vec3 c=vC;float n=ns(vP.xz*.3+vP.y*.2).r;c*=.82+.36*n;
 float sn=uSnow*smoothstep(.45,.8,N.y+n*.2-.1);
 if(F>75.&&F<90.){vec3 e=vC*uNight*.62*(.75+.25*sin((vP.x+vP.z)*9.));gl_FragColor=vec4(fogged(e+vC*amb*.3,vP),1.);return;}
 if(F>98.&&F<100.){vec3 R=reflect(-V,N);R.y=abs(R.y);float fr=.04+.9*pow(max(0.,1.-max(dot(N,V),0.)),5.);float q=dot(vP.xz,vec2(-N.z,N.x));float cu=.5+.5*sin(q*31.+sin(q*7.)*1.5);float s=ns(vec2(q*.12,vP.y*.1)).g;vec3 e=vC*(.34+.5*s+.10*cu)*mix(.10,.95,uNight)+vec3(.03,.04,.05)*(1.-uNight)+skyCol(R)*fr;gl_FragColor=vec4(fogged(e,vP),1.);return;}
 if(F>92.&&F<98.){// \u0432\u0438\u0442\u0440\u0438\u043D\u0430: \u043A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C \u2014 \u043F\u043E\u0434\u0438\u0443\u043C \u0441 \u0442\u043E\u0432\u0430\u0440\u043E\u043C, \u0441\u0442\u0435\u043B\u043B\u0430\u0436\u0438, \u043F\u043E\u043B, \u043F\u043E\u0442\u043E\u043B\u043E\u043A \u0441\u043E \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0430\u043C\u0438
  vec3 R=reflect(-V,N);R.y=abs(R.y);float fr=.05+.95*pow(max(0.,1.-max(dot(N,V),0.)),5.);vec3 T=vec3(-N.z,0.,N.x);vec2 o=vec2(dot(vP,T),vP.y-(pow(vC.g,1./2.2)*255.-200.)/20.);vec3 r=vec3(-dot(V,T),-V.y,max(dot(V,N),.10));float px=1.-smoothstep(.014,.07,fwidth(o.x)+fwidth(o.y));
  float bay=4.6,X=fract(o.x/bay)*bay,b0=floor(o.x/bay),ts=(r.x>0.?bay-X:-X)/(abs(r.x)<1e-3?1e-3:r.x),tb=3.4/r.z,tv=(r.y>0.?2.95-o.y:-.02-o.y)/(abs(r.y)<1e-3?1e-3:r.y),t=min(tb,min(ts,tv));vec3 h=vec3(o+r.xy*t,r.z*t);vec3 cl;
  if(t==tv){if(r.y>0.){float g=smoothstep(.10,.07,abs(fract(h.z/1.5)-.5))*smoothstep(.46,.42,abs(fract(h.x/1.5)-.5));cl=vec3(.62,.61,.58)+vec3(2.2,2.1,1.9)*g*px;}else{vec2 q=abs(fract(h.xz/.6)-.5);cl=vec3(.46,.42,.37)*(1.-.25*step(.485,max(q.x,q.y))*px);}}
  else{float w=t==ts?h.z:h.x;float sh=fract(h.y/.46),id=floor(h.y/.46);float it=h21(vec2(floor(w/.17)+id*7.,id+b0)),ih=.30+.5*it;vec3 gd=mix(vec3(.42,.38,.33)*(.5+it),.34+.24*cos(6.28*(it*3.+vec3(0.,.33,.67))),.42);float on=step(sh,ih)*step(.07,fract(w/.17))*step(h.y,2.2)*step(.25,h.y);cl=mix(vec3(.60,.56,.50),gd,on*px*.9);cl=mix(cl,vec3(.30,.24,.18),step(.93,sh)*step(h.y,2.35)*px);if(h.y>2.3)cl=vec3(.66,.62,.56);cl*=.62+.38*sh;}
  cl*=1.12-.10*h.z;
  {float t1=.5/r.z;vec2 p=o+r.xy*t1;if(t1<t){float k=floor(p.x/.62),g=h21(vec2(k,b0*3.+1.)),f=abs(fract(p.x/.62)-.5);if(p.y<.62)cl=vec3(.70,.68,.64)*(p.y>.58?1.2:.8);else if(g>.35&&f<.16+.14*g&&p.y<.70+.75*g){cl=mix(vec3(.55,.50,.44)*(.4+g),.32+.24*cos(6.28*(g*5.+vec3(.1,.4,.7))),.4)*(1.1-.5*f);}}}
  vec3 e=cl*vec3(1.08,.97,.80)*(mix(.20,.62,uNight)+.10*min(uAmb,vec3(1.2))*(1.-uNight));fr=max(fr,mix(.22,.05,uNight));e=e*(1.-fr)+skyCol(R)*fr;gl_FragColor=vec4(fogged(e,vP),1.);return;}
 if(F>165.&&F<175.){vec3 R=reflect(-V,N);vec3 c=vC;float fr=.55+.45*pow(max(0.,1.-max(dot(N,V),0.)),4.);vec3 sk=skyCol(vec3(R.x,abs(R.y),R.z));sk=mix(sk,uAmbG*.8+vec3(1.,.72,.4)*.12*uNight,smoothstep(.1,-.3,R.y));vec3 L2=normalize(vec3(-.45,.7,.35));float sp=pow(max(dot(R,L2),0.),40.);vec3 o=c*(sk*fr*1.6+amb*.35)+vec3(1.,.72,.38)*uNight*c*(.42*max(0.,.6-N.y))+sp*mix(vec3(1.4),vec3(.5,.42,.3),uNight)*(c+.2);gl_FragColor=vec4(fogged(o,vP),1.);return;}
 if(F>138.&&F<150.){float an=atan(N.z,N.x)*.24,y=vP.y;float a=ns(vec2(an*1.6,y*.10)).r,px=1.-smoothstep(.02,.12,fwidth(y)+fwidth(an));vec2 q=vec2(an*3.,y*.55);
  if(F<142.){float bs=smoothstep(2.0,.2,y+a*1.2-.5);c=vec3(.74,.72,.67)*(.80+.34*ns(vec2(an*2.,y*.9)).g);float e1=ns(vec2(an*1.7+.3,y*3.1)).b,e2=ns(vec2(an*2.9,y*7.3)).b;c=mix(c,vec3(.13,.115,.105),(smoothstep(.66,.74,e1)*.8+smoothstep(.68,.76,e2)*.55)*px);float t2=ns(vec2(an*1.3+.7,y*.31)).g*.62+ns(vec2(an*4.1,y*1.7)).b*.38;t2=smoothstep(.60,.67,t2+.05*smoothstep(6.,1.,y));c=mix(c,vec3(.045,.040,.037)*(.7+.9*e1),t2*.94);float ck=smoothstep(.40,.56,ns(vec2(an*5.,y*.5)).b);c=mix(c,mix(vec3(.050,.045,.040),vec3(.20,.18,.16),ck),bs*.9);}
  else{float v=ns(vec2(an*5.5,y*.22)).b,v2=ns(vec2(an*2.3,y*.55)).g,cr=smoothstep(.34,.58,v*.65+v2*.35);if(F<146.){float up=smoothstep(3.6,8.5,y+a*2.);c=mix(vec3(.115,.082,.060)*(.55+.75*cr),vec3(.34,.165,.075)*(.80+.40*v),up);}else c=vC*(.62+.75*mix(.5,cr,px));c=mix(c,vec3(.075,.095,.035),.55*smoothstep(1.5,.1,y+a*1.4-.5)*smoothstep(.40,.60,v2));}}
 if(vF>61.&&vF<71.){float h=(vF-62.)/8.,u=dot(vP.xz,vec2(-N.z,N.x));float cr=ns(vec2(u*.055,.3)).r*.6+ns(vec2(u*.21,h*.4)).g*.4;float pk=1.-abs(fract(u/6.3+cr*.8)-.5)*2.;if(h>.52+.30*pk*(.4+cr)+.35*(cr-.3))discard;float tr=smoothstep(.55,.75,ns(vec2(u*.9,h*.25)).b)*(1.-smoothstep(.35,.7,h));c*=1.05+1.5*ns(vec2(u*.16,h*2.6)).g*(.5+.7*pk);c=mix(c,vec3(.13,.115,.10),tr*.55);}
 else if(F>49.&&F<54.){vec2 T=vec2(-N.z,N.x);float l=length(T);vec2 u=l>.5?vec2(dot(vP.xz,T/l),vP.y):vP.xz;vec2 b=vec2(u.x/.26,u.y/.078);b.x+=.5*floor(mod(b.y,2.));vec2 e=abs(fract(b)-.5);float px=fwidth(b.y),k=1.-smoothstep(.2,.7,px);c*=1.+(h21(floor(b))-.5)*.5*k;c=mix(c,vec3(.36,.32,.28),max(smoothstep(.38,.46,e.y),smoothstep(.45,.49,e.x))*.55*k);c*=.72+.55*ns(u*.11).g;}
 else if(F>54.&&F<58.){vec3 w=abs(N);vec3 q=vP*.35;float a=ns(q.zy).g*w.x+ns(q.xz).g*w.y+ns(q.xy).g*w.z,d=ns(q.zy*5.).b*w.x+ns(q.xz*5.).b*w.y+ns(q.xy*5.).b*w.z;float st=ns(vec2(dot(vP.xz,vec2(.7,.7))*.5,vP.y*.02)).r;c*=(.62+.42*a+.34*d)*(1.-.30*smoothstep(.5,.8,st)*(1.-N.y)*step(F,56.5));}
 else if(F>22.&&F<26.){vec2 T=vec2(-N.z,N.x);float l=length(T);vec3 S=normalize(vec3(0.,1.,0.)-N*N.y+vec3(1e-4,0.,0.));vec2 u=l>.05?vec2(dot(vP.xz,T/l),dot(vP,S)):vP.xz;vec2 b=vec2(u.x/.27,u.y/.36);vec2 f=fract(b);float px=max(fwidth(b.x),fwidth(b.y)),k=1.-smoothstep(.25,.8,px);c*=1.+(h21(floor(b))-.5)*.42*k;c*=1.-k*(.42*smoothstep(.30,.02,f.y)-.10+.34*smoothstep(.28,.5,abs(f.x-.5)));c*=.70+.55*ns(u*.13).g;c=mix(c,vec3(.20,.20,.13),.24*smoothstep(.42,1.,ns(u*.07+3.).r));} // \u0447\u0435\u0440\u0435\u043F\u0438\u0446\u0430
 else if(F>28.&&F<33.){c*=.6+.8*ns(vP.xz*.21).g;c=mix(c,vec3(.13,.12,.05),.5*ns(vP.xz*.06).r);}
 if(F>105.&&F<135.){vec3 e=vC*(F<115.?2.6:1.5)*mix(.35,1.,uNight);if(F>120.){float s=ns(vP.xz*.2+vP.y*.31).g;e*=.55+.9*s;}gl_FragColor=vec4(fogged(e,vP),1.);return;}
 vec3 fl=vec3(0.);if(F>35.&&F<45.)fl=vec3(1.,.70,.36)*uNight*(.46+.40*max(-N.y,0.)-.38*max(N.y,0.)+.4*exp(-vP.y*.14));
 c=mix(c,vec3(.74,.78,.86),sn);vec3 o=c*(amb+lamp+fl);if(F>155.){vec3 R=reflect(-V,N);float fr=.08+.9*pow(max(0.,1.-max(dot(N,V),0.)),5.);R.y=abs(R.y);o=o*.4+skyCol(R)*fr*1.2+lamp*.03;}else o+=uWet*(1.-sn)*.05*skyCol(reflect(-V,N))*(.3+N.y);
 gl_FragColor=vec4(fogged(o,vP),1.);}`;var kd=rs+`
#ifdef GRID
uniform vec2 uSnap;
#else
attribute vec2 aP;attribute vec4 aR,aK;attribute vec2 aT;
#endif
#ifdef DECK
attribute float aY;
#endif
varying vec2 vW,vT;varying vec4 vR;flat varying vec4 vK;void main(){
#ifdef GRID
 vW=position.xz+uSnap;vR=vec4(0.);vK=vec4(99.5,0.,0.,0.);vT=vec2(0.);float y=hgt(vW);
#else
 vW=aP;vR=aR;vK=aK;vT=aT;
 #ifdef DECK
 float y=aY;
 #else
 float y=hgt(aP);
 #endif
#endif
 vec4 v=viewMatrix*vec4(vW.x,y,vW.y,1.);gl_Position=projectionMatrix*v;
#ifndef GRID
 float d=max(length(v.xyz),.5);float hc=abs(cameraPosition.y-y);float b=min(.4,max((BIAS)/d,DLT/max(hc,.7)));gl_Position.z=projectionMatrix[2][2]*v.z+projectionMatrix[3][2]/(1.-b);
#endif
}`,Wh={value:new C};function me(c){return c&&c.__esModule?c.default:c}var Xo=6,Yh=4,Xd={uniforms:{sceneDepth:{value:null},levels:{value:[]},baseSize:{value:new C}},depthWrite:!1,depthTest:!1,vertexShader:`
    void main() {
        gl_Position = vec4(position, 1.0);
    }`,fragmentShader:`
    #define DEPTH_MIP_LEVELS ${Xo}
    uniform highp sampler2D sceneDepth;
    uniform vec4 levels[DEPTH_MIP_LEVELS];
    uniform vec2 baseSize;
    void main() {
        ivec2 atlasTexel = ivec2(gl_FragCoord.xy);
        float depth = 0.0;
        for (int level = DEPTH_MIP_LEVELS - 1; level >= 0; level--) {
            ivec2 texel = atlasTexel - ivec2(levels[level].xy);
            if (any(lessThan(texel, ivec2(0))) || any(greaterThanEqual(texel, ivec2(levels[level].zw)))) {
                continue;
            }
            // Level k + 1 texel (x, y) keeps level k texel (2x + (y & 1 ^ 1), 2y + (x & 1 ^ 1)).
            for (int below = level - 1; below >= -1; below--) {
                ivec2 belowSize = below < 0 ? ivec2(baseSize) : ivec2(levels[max(below, 0)].zw);
                texel = min(2 * texel + ivec2((texel.y & 1) ^ 1, (texel.x & 1) ^ 1), belowSize - 1);
            }
            depth = texelFetch(sceneDepth, texel, 0).x;
            break;
        }
        gl_FragColor = vec4(depth, 0.0, 0.0, 1.0);
    }`};var Yd={uniforms:{sceneDiffuse:{value:null},sceneDepth:{value:null},sceneNormal:{value:null},projMat:{value:new U},viewMat:{value:new U},projViewMat:{value:new U},projectionMatrixInv:{value:new U},viewMatrixInv:{value:new U},cameraPos:{value:new M},resolution:{value:new C},biasAdjustment:{value:new C},time:{value:0},samples:{value:[]},bluenoise:{value:null},distanceFalloff:{value:1},radius:{value:5},near:{value:.1},far:{value:1e3},ortho:{value:!1},screenSpaceRadius:{value:!1},frame:{value:0},depthMipAtlas:{value:null},depthMipLevels:{value:[]}},depthWrite:!1,depthTest:!1,vertexShader:`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1);
}`,fragmentShader:`
    #define SAMPLES 16
    #define FSAMPLES 16.0
uniform sampler2D sceneDiffuse;
uniform highp sampler2D sceneNormal;
uniform highp sampler2D sceneDepth;
uniform mat4 projectionMatrixInv;
uniform mat4 viewMatrixInv;
uniform mat4 projMat;
uniform mat4 viewMat;
uniform mat4 projViewMat;
uniform vec3 cameraPos;
uniform vec2 resolution;
uniform vec2 biasAdjustment;
uniform float time;
uniform vec3[SAMPLES] samples;
uniform float radius;
uniform float distanceFalloff;
uniform float near;
uniform float far;
uniform float frame;
uniform bool ortho;
uniform bool screenSpaceRadius;
uniform sampler2D bluenoise;
#ifdef DEPTH_MIP
uniform highp sampler2D depthMipAtlas;
uniform vec4 depthMipLevels[${Xo}];
#endif
    varying vec2 vUv;
    highp float linearize_depth(highp float d, highp float zNear,highp float zFar)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }
    highp float linearize_depth_ortho(highp float d, highp float nearZ, highp float farZ) {
      return nearZ + (farZ - nearZ) * d;
    }
    highp float linearize_depth_log(highp float d, highp float nearZ,highp float farZ) {
      float depth = pow(2.0, d * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      /*return ortho ? linearize_depth_ortho(
        linDepth,
        nearZ,
        farZ
      ) :linearize_depth(linDepth, nearZ, farZ);*/
       #ifdef ORTHO

       return linearize_depth_ortho(d, nearZ, farZ);

        #else
        return linearize_depth(linDepth, nearZ, farZ);
        #endif
    }

    vec3 getWorldPosLog(vec3 posS) {
      vec2 uv = posS.xy;
      float z = posS.z;
      float nearZ =near;
      float farZ = far;
      float depth = pow(2.0, z * log2(farZ + 1.0)) - 1.0;
      float a = farZ / (farZ - nearZ);
      float b = farZ * nearZ / (nearZ - farZ);
      float linDepth = a + b / depth;
      vec4 clipVec = vec4(uv, linDepth, 1.0) * 2.0 - 1.0;
      vec4 wpos = projectionMatrixInv * clipVec;
      return wpos.xyz / wpos.w;
    }
    float depthToClipZ(float depth) {
      #ifdef REVERSEDEPTH
        return depth;
      #else
        return depth * 2.0 - 1.0;
      #endif
    }
    bool isBackgroundDepth(float depth) {
      #ifdef REVERSEDEPTH
        return depth == 0.0;
      #else
        return depth == 1.0;
      #endif
    }
    vec3 getWorldPos(float depth, vec2 coord) {
      #ifdef LOGDEPTH
        #ifndef ORTHO
          return getWorldPosLog(vec3(coord, depth));
        #endif
      #endif
      #ifdef ORTHO
        float z = depthToClipZ(depth);
        vec4 clipSpacePosition = vec4(coord * 2. - 1., z, 1.);
        vec4 viewSpacePosition = projectionMatrixInv * clipSpacePosition;
        viewSpacePosition.xyz /= viewSpacePosition.w;
        return viewSpacePosition.xyz;
      #else
        vec2 ndc = coord * 2. - 1.;
        float ndcZ = depthToClipZ(depth);
        mat4 Q = projectionMatrixInv;
        vec3 view = vec3(Q[0][0] * ndc.x + Q[3][0], Q[1][1] * ndc.y + Q[3][1], Q[3][2]);
        float invW = 1. / (Q[2][3] * ndcZ + Q[3][3]);
        return view * invW;
      #endif
  }

  vec3 computeNormal(vec3 worldPos, vec2 vUv) {
    ivec2 p = ivec2(vUv * resolution);
    float c0 = texelFetch(sceneDepth, p, 0).x;
    float l2 = texelFetch(sceneDepth, p - ivec2(2, 0), 0).x;
    float l1 = texelFetch(sceneDepth, p - ivec2(1, 0), 0).x;
    float r1 = texelFetch(sceneDepth, p + ivec2(1, 0), 0).x;
    float r2 = texelFetch(sceneDepth, p + ivec2(2, 0), 0).x;
    float b2 = texelFetch(sceneDepth, p - ivec2(0, 2), 0).x;
    float b1 = texelFetch(sceneDepth, p - ivec2(0, 1), 0).x;
    float t1 = texelFetch(sceneDepth, p + ivec2(0, 1), 0).x;
    float t2 = texelFetch(sceneDepth, p + ivec2(0, 2), 0).x;

    float dl = abs((2.0 * l1 - l2) - c0);
    float dr = abs((2.0 * r1 - r2) - c0);
    float db = abs((2.0 * b1 - b2) - c0);
    float dt = abs((2.0 * t1 - t2) - c0);

    vec3 ce = getWorldPos(c0, vUv).xyz;

    vec3 dpdx = (dl < dr) ? ce - getWorldPos(l1, (vUv - vec2(1.0 / resolution.x, 0.0))).xyz
                          : -ce + getWorldPos(r1, (vUv + vec2(1.0 / resolution.x, 0.0))).xyz;
    vec3 dpdy = (db < dt) ? ce - getWorldPos(b1, (vUv - vec2(0.0, 1.0 / resolution.y))).xyz
                          : -ce + getWorldPos(t1, (vUv + vec2(0.0, 1.0 / resolution.y))).xyz;

    return normalize(cross(dpdx, dpdy));
}

mat3 makeRotationZ(float theta) {
	float c = cos(theta);
	float s = sin(theta);
	return mat3(c, - s, 0,
			s,  c, 0,
			0,  0, 1);
  }

void main() {
      vec4 diffuse = texture2D(sceneDiffuse, vUv);
      float depth = texture2D(sceneDepth, vUv).x;
      if (isBackgroundDepth(depth)) {
        gl_FragColor = vec4(vec3(1.0), 1.0);
        return;
      }
      vec3 worldPos = getWorldPos(depth, vUv);
      #ifdef HALFRES
        vec3 normal = texture2D(sceneNormal, vUv).rgb;
      #else
        vec3 normal = computeNormal(worldPos, vUv);
      #endif
      vec4 noise = texture2D(bluenoise, gl_FragCoord.xy / 128.0);
      vec2 harmoniousNumbers = vec2(
        1.618033988749895,
        1.324717957244746
      );
      noise.rg += harmoniousNumbers * frame;
      noise.rg = fract(noise.rg);
        vec3 helperVec = vec3(0.0, 1.0, 0.0);
        if (dot(helperVec, normal) > 0.99) {
          helperVec = vec3(1.0, 0.0, 0.0);
        }
        vec3 tangent = normalize(cross(helperVec, normal));
        vec3 bitangent = cross(normal, tangent);
        mediump mat3 tbn = mat3(tangent, bitangent, normal) *  makeRotationZ( noise.r * 3.1415962 * 2.0) ;

      mediump float occluded = 0.0;
      mediump float totalWeight = 0.0;
      float radiusToUse = screenSpaceRadius ? distance(
        worldPos,
        getWorldPos(depth, vUv +
          vec2(radius, 0.0) / resolution)
      ) : radius;
      float distanceFalloffToUse =screenSpaceRadius ?
          radiusToUse * distanceFalloff
      : radiusToUse * distanceFalloff * 0.2;
      float bias = (min(
        0.1,
        distanceFalloffToUse * 0.1
      ) / near) * fwidth(length(worldPos)) / radiusToUse;
      bias = biasAdjustment.x + biasAdjustment.y * bias;
      mediump float offsetMove = noise.g;
      mediump float offsetMoveInv = 1.0 / FSAMPLES;
      float farTimesNear = far * near;
      float farMinusNear = far - near;
      
      for(int i = 0; i < SAMPLES; i++) {
        mediump vec3 sampleDirection = tbn * samples[i];

        float moveAmt = fract(offsetMove);
        offsetMove += offsetMoveInv;
        vec3 samplePos = worldPos + radiusToUse * moveAmt * sampleDirection;
        vec4 offset = projMat * vec4(samplePos, 1.0);
        offset.xyz /= offset.w;
        offset.xy = offset.xy * 0.5 + 0.5;
        #ifndef REVERSEDEPTH
        offset.z = offset.z * 0.5 + 0.5;
        #endif
        
        // Every sample reads depth (clamped on screen) and off-screen ones are dropped with a
        // select, not a branch, so the compiler can issue all depth reads up front.
        bool insideScreen = all(greaterThan(offset.xyz * (1.0 - offset.xyz), vec3(0.0)));
        {
          vec2 sampleUv = clamp(offset.xy, 0.0, 1.0);
          #ifdef DEPTH_MIP
          // Far samples read a coarser depth level (see DepthMipAtlas.js) to stay in cache.
          vec2 screenDelta = (offset.xy - vUv) * resolution;
          int mipLevel = int(clamp(
            floor(0.5 * log2(max(dot(screenDelta, screenDelta), 1.0))) - ${Yh}.0,
            0.0,
            ${Xo}.0
          ));
          float sampleDepth;
          if (mipLevel == 0) {
            sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          } else {
            vec4 level = depthMipLevels[mipLevel - 1];
            ivec2 texel = min(ivec2(sampleUv * level.zw), ivec2(level.zw) - 1);
            sampleDepth = texelFetch(depthMipAtlas, ivec2(level.xy) + texel, 0).x;
          }
          #else
          float sampleDepth = textureLod(sceneDepth, sampleUv, 0.0).x;
          #endif

          /*#ifdef LOGDEPTH
          float distSample = linearize_depth_log(sampleDepth, near, far);
      #else
          #ifdef ORTHO
              float distSample = near + farMinusNear * sampleDepth;
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
      #endif*/
      #ifdef REVERSEDEPTH
          float distSample = -getWorldPos(sampleDepth, offset.xy).z;
      #else
        #ifdef ORTHO
          float distSample = near + sampleDepth * farMinusNear;
        #else
          #ifdef LOGDEPTH
              float distSample = linearize_depth_log(sampleDepth, near, far);
          #else
              float distSample = (farTimesNear) / (far - sampleDepth * farMinusNear);
          #endif
        #endif
      #endif
      
      #ifdef REVERSEDEPTH
          float distWorld = -samplePos.z;
      #else
        #ifdef ORTHO
          float distWorld = near + offset.z * farMinusNear;
        #else
          float distWorld = (farTimesNear) / (far - offset.z * farMinusNear);
        #endif
      #endif
          
          mediump float rangeCheck = smoothstep(0.0, 1.0, distanceFalloffToUse / (abs(distSample - distWorld)));
          vec2 diff = gl_FragCoord.xy - floor(offset.xy * resolution);
          occluded += insideScreen ? rangeCheck * float(distSample != distWorld) * float(sampleDepth != depth) * step(distSample + bias, distWorld) * step(
            1.0,
            dot(diff, diff)
          ) : 0.0;
          
          totalWeight += insideScreen ? 1.0 : 0.0;
        }
      }
      float occ = clamp(1.0 - occluded / (totalWeight == 0.0 ? 1.0 : totalWeight), 0.0, 1.0);
      gl_FragColor = vec4(occ, 0.5 + 0.5 * normal);
}`};var cl={};cl=JSON.parse('{"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[0.43783164,0.390473098,-0.366750836,0.457545847,1.24783957,0.00699784793],"globalFeatureInverseStandardDeviation":[10.7762499,1.88629949,1.64968634,3.29934478,3.21772695,4.03633451],"globalFeatureMean":[0.919787943,-0.511195958,0.0420053862,-0.00501916651,0.605369925,0.619415224],"globalWeights":[-0.498237908,0.00670673652,0.00152060343,0.00128561188,0.00402788538,0.00678816251,-0.0771772712,-0.0279826578,0.0977897272,0.00205942709,-0.0353725255,-0.182206243,0.190576792,-0.0336237699,-0.00070780341,0.0742666349,0.173491925,0.145801112,-0.329374939,-0.0119222291,-0.0662056282,0.0013825919,0.00677041663,0.0263287611,0.0992663652,0.0201859679,0.0383115783,-0.000026359543,-0.00154593715,-0.0176638458,0.0704428256,0.0043666712,0.0124633005,-0.0001957161,0.0172951035,0.0125593673],"headBias":[-0.18811132,0.0948965773,-0.150786236,-0.428572297,-0.00361282472,-0.0960760415],"headWeights":[-0.349779695,-0.677614272,-3.78093934,1.48417652,1.78316295,0.60994488,-0.288706988,0.444337457,-3.04828668,0.999919236,0.297454536,2.67425728,1.08167505,-0.211544037,1.94777036,-2.04720473,-1.61533034,-1.81531906,-0.268871456,-1.20682883,0.586696744,0.227941558,1.23713028,-0.84190625,0.180674821,0.381884187,0.599859357,0.418890119,-0.745973527,0.140275851,0.912337899,-0.469980091,-1.29117024,-0.33387661,-0.44176051,-0.569980681,-0.0321310423,-0.940412164,1.12141001,0.311931401,-0.0938786566,-0.372619629,-0.846192956,1.06840897,0.411292642,-0.28959462,0.549422562,0.665704966,-1.43473649,-0.926213086,-3.85320234,2.13647246,4.16946936,2.28430319,0.588012576,0.62458235,0.94133085,-0.169601411,0.492336214,-0.474020123,1.69022059,-0.638055801,-1.68348992,-1.15128028,-2.47793055,-1.34734607,0.529119134,-1.73358035,0.523224115,-0.403759301,3.13058639,0.303418279,-0.56067276,-1.78167748,-2.9246037,1.78488731,2.90296459,0.368824869,0.331644475,0.83219707,-0.573884368,-0.00551610626,-0.354529232,1.12002647,0.302889019,0.321854949,-2.37430382,-0.667644799,-1.48869014,-0.385823399,0.0377837978,-1.04985082,1.54539227,0.000523873721,2.00845528,-0.349108458,-0.870733619,-0.272413194,-1.36521316,1.2990303,1.95638001,-0.188038722,2.37597728,-0.85083878,4.10536909,-2.24729896,-2.61444163,-2.2991221,0.985709906,-0.822150469,1.76610732,0.471102774,-0.672168076,2.13004088,-2.19398046,1.77379632,-2.80547023,0.770871639,0.179960966,0.744262457,-0.174077839,-2.23472333,-0.768576086,1.2851423,0.0923231766,3.01212621,-3.76283717,0.036338076,-1.36663747,1.42400813,-0.524636805,1.24904919,3.52172256,0.470047891,4.02753925,-2.8899672,-0.43113178,-1.76285839,1.62054408,0.93694371,-0.310192972,-0.37270534,-0.217828333,-1.79468119],"headWidth":6,"keyProjectionWeights":[-3.33902812,-0.536267698,2.01714158,1.52569818,0.234675318,-0.0199190751,-0.522996366,0.777009666,-2.96427703,-1.68269777,-1.74668443,-1.21742725,-0.149665803,-0.253768742,-0.130375057,-2.44589424,2.78267646,0.564957738,-0.106041111,1.34391129,2.39121079,-1.09815037,-0.0162310768,-0.94102025,0.592346966,-0.877611339,0.822100461,-0.396209598,1.37087905,0.662701786,-0.33238855,1.07927334,1.17617404,2.15566349,0.447210789,-1.01478684],"name":"frame-invariant-w6-10m","outputBias":-0.000645435241,"outputWeights":[-0.372818261,-0.117125496,-0.0229131225,0.205260545,0.0575807579,0.0352538787],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[0.975692391,-0.855476856,-2.6112597,-1.33616245,0.3828471,3.75650811,-3.08311939,-0.183637097,0.799926639,5.05472469,-0.380684286,1.42757761,-0.550761044,-0.420882851,-2.77289224,0.530017316,0.332260936,6.08533239,-0.96134764,-0.0830586925,-3.43319321,1.98897922,0.527699769,10.3556395,3.0345726,-3.55960488,-1.13525546,-3.76720428,1.21770573,12.4426403,-2.60355425,-2.64093018,0.656545401,4.99599934,1.86864853,-6.22469091,-1.83889711,-0.437748134,0.187218606,4.74110746,2.51226878,8.91660213,-3.11046505,-0.588799357,-0.207253695,2.83699632,0.271253496,18.6212864,1.72839391,-1.38337183,1.96843684,-2.33901262,2.90269828,-1.4839524,-1.8591361,2.04251933,1.77161074,5.4193306,-1.36599183,-3.14757466,-0.182765603,1.29674315,-1.05521429,2.25401402,-0.206811205,-0.963144422,5.71507502,-5.14344263,-0.273849398,-4.3076787,6.69000673,3.99203897,0.315123528,-1.32465971,-3.10114861,-0.0378758125,1.19637573,4.44451952,-3.18032098,1.86546385,-2.12358069,4.2800293,-0.502741039,2.31843925,-6.06618166,2.66684651,4.63418913,9.45241642,-1.13186729,-1.45928359,4.54390574,-3.34962153,4.75198603,-6.77375507,2.47302985,12.7788935,3.34261918,-0.862356305,-1.74229538,-4.1722517,1.20036793,11.4210844,-0.552534938,0.389627963,3.99119306,2.24200583,-0.331534415,-5.28202963,0.189935967,0.173227698,2.12633395,0.24529539,-0.0643746853,3.959975,2.03217721,-1.84745824,0.705346525,-1.83792317,0.959801376,-2.78693771,1.99272621,-1.12983501,1.57759488,-5.68606377,0.390426129,1.56775129,-4.77044725,1.86877048,-1.27339029,8.22656536,-2.00721741,4.65022182,-0.240057006,-1.57647789,0.402640164,1.49630237,1.89653265,-2.45852304,1.37989998,-3.74320769,2.44625449,-2.83335567,6.08127356,-1.23896909],"summaryQueries":[0.105387516,0.454028875,-0.430081159,-0.00702179037,0.264354616,-0.228132203,-0.205108106,-0.776229739,-0.466881812,-0.23857826,0.0964843929,-0.13933751,-0.360518366,-0.146551028,0.245282218,0.021966394,0.156582892,-0.213874325,-0.596480668,-0.122390099,0.559692681,-0.455402851,-0.391503394,0.411942124],"supportedAOSamples":[4,64],"supportedDenoiseSamples":[2,16],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[0.804488063,0.790003598,2.48642254,10.2363062,0.122284018],"tapFeatureMean":[0.467297286,0.156966567,0.804100096,0.919606507,1.74726188],"tapFeatureVersion":5,"tapInputBias":[0.0971546993,-0.196101248,-0.284570098,-0.523338139,0.00586045114,0.0224223025],"tapInputWeights":[0.00661610765,-0.472614795,-0.0546437837,-0.533988655,-1.52223134,-3.41688681,10.5672903,-0.0541227944,0.0142248608,-3.16285706,-0.262887836,-0.757909834,0.036780443,-0.0345010608,-2.91157413,-0.578761101,0.264023542,0.585413754,-0.157820433,-1.02857625,0.0244998131,0.0972569212,0.384179115,0.0317516029,-1.87528634,-2.34754252,11.6873474,-0.0754929557,-0.0365382731,-3.03491616],"tokenWidth":6,"valueProjectionWeights":[1.72991586,0.549711049,-3.3594563,-2.85523748,0.253419191,-1.82095242,1.27579415,0.107942834,-2.52012038,-1.24624097,-0.0739918947,1.59550142,0.0109700505,-0.268934995,0.866448998,0.158989862,0.0336840302,1.64906037,0.925075948,0.61349386,-3.0673039,-2.29413342,0.776243091,-0.186843738,0.648555934,-0.561347127,0.0298922714,-0.641319573,0.356067508,1.07836664,-0.447507739,-0.293157369,0.91070205,0.472602487,-1.01833785,0.504232585],"viewFeatures":true}');var ll={};ll=JSON.parse('{"aoCountFeature":true,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[-0.23487520217895508,0.48950883746147156,-0.30546849966049194,0.3173615634441376,0.40140286087989807,0.13670527935028076],"globalFeatureInverseStandardDeviation":[10.773446083068848,1.9641679525375366,1.6521402597427368,3.2980902194976807,3.2336764335632324,4.083446502685547,2.738823413848877],"globalFeatureMean":[0.9217362403869629,-0.4923144578933716,0.025043003261089325,-0.005237828008830547,0.6033159494400024,0.6232529282569885,2.4497241973876953],"globalWeights":[0.0254850871860981,-0.005317260976880789,-0.007180850952863693,-0.011134599335491657,0.16255147755146027,0.09508438408374786,-0.03838718682527542,-0.3525480031967163,-0.0013057778123766184,-0.16403229534626007,-0.0007288795313797891,0.037009816616773605,-0.009373570792376995,-0.01332339271903038,0.014168626628816128,-0.017612656578421593,-0.03153218328952789,-0.06766011565923691,0.0719003677368164,0.15814851224422455,0.0037323313299566507,-0.07866669446229935,0.06905446946620941,0.19048629701137543,0.02467098832130432,0.16497652232646942,-0.14165738224983215,0.09195740520954132,-0.35943859815597534,0.008146993815898895,0.0015961445169523358,0.0015487642958760262,0.01159310806542635,0.06655143946409225,0.005057391710579395,0.018260549753904343,0.033460550010204315,0.02979891747236252,0.0037130878772586584,0.04297925531864166,0.17526447772979736,0.009302761405706406],"headBias":[-0.49185827374458313,0.01934732310473919,0.0871024876832962,-0.21218806505203247,-0.602699875831604,-0.12136935442686081],"headWeights":[1.1111266613006592,-0.22586572170257568,0.7198730707168579,-1.0440499782562256,0.6581113338470459,-0.5818682909011841,-0.6787620186805725,-0.23400487005710602,1.6469072103500366,0.49851536750793457,-0.30568569898605347,-0.9663941264152527,0.5640100836753845,0.6568309664726257,-1.4944493770599365,-0.6121277809143066,0.026223815977573395,1.0962004661560059,-0.2954123020172119,-0.7416629195213318,-1.0015654563903809,0.1011672243475914,-0.2750880718231201,0.18900208175182343,1.8824331760406494,-0.26637592911720276,1.5055253505706787,-1.4948325157165527,0.7318506240844727,0.6958283185958862,-2.680665969848633,0.649141788482666,-0.4300307631492615,2.736664295196533,-2.1459434032440186,-0.18622294068336487,-0.15705765783786774,0.1756553202867508,-0.8836584687232971,-1.3167157173156738,0.48064854741096497,0.24636563658714294,0.8171942830085754,-0.96866375207901,-0.12311527878046036,0.08907859772443771,1.195731520652771,-0.6010469794273376,-0.31442177295684814,0.06256319582462311,-1.1403552293777466,1.0083950757980347,-0.576816201210022,-0.25378674268722534,0.6654301285743713,0.16491831839084625,-0.6477665305137634,-0.08394690603017807,-1.187951922416687,2.8633618354797363,-1.0537290573120117,-0.6821820735931396,-0.27677592635154724,-0.4933861494064331,0.21415925025939941,-0.6251292824745178,1.0035784244537354,0.8126304745674133,1.3597149848937988,-0.7649092674255371,1.516508936882019,-1.4109125137329102,-0.7758139967918396,-0.0921848714351654,-0.44705119729042053,0.5487695932388306,-0.3681693375110626,-0.3481566309928894,-3.7185323238372803,1.2142832279205322,-0.9279266595840454,2.0219886302948,0.7140060663223267,2.4866034984588623,2.372790575027466,-0.6958968639373779,0.3724961578845978,-0.9226368069648743,-1.1621181964874268,-1.0456132888793945,-0.3726767897605896,-0.6010353565216064,-0.5882084369659424,0.04617524892091751,-1.1128591299057007,-0.7252252697944641,0.13949793577194214,0.21132798492908478,-0.0711992084980011,-0.9696488380432129,0.810234785079956,-0.2613503932952881,-1.744551420211792,-1.3586777448654175,0.23254269361495972,2.1415467262268066,-1.0351390838623047,1.022532343864441,1.313363790512085,0.4526016414165497,-0.748141348361969,-1.034693956375122,0.25396692752838135,-0.07268429547548294,0.5651341676712036,0.349802166223526,0.82906174659729,-0.6540957689285278,1.0928452014923096,-0.6196309924125671,-2.2302732467651367,0.3302135467529297,-2.3436026573181152,2.132598876953125,-0.9235839247703552,-0.6759827136993408,2.1004369258880615,-1.3787437677383423,1.6141383647918701,-3.3350090980529785,3.1086294651031494,0.2884121239185333,0.6482406854629517,-0.13405828177928925,0.6876323819160461,1.7825440168380737,-0.6432068943977356,-0.7366701364517212,0.15928620100021362,1.4169843196868896,0.14321061968803406,-0.9000707268714905,-1.8254214525222778,0.9403988122940063],"headWidth":6,"keyProjectionWeights":[1.968758225440979,0.06029555946588516,1.6496589183807373,0.1969003528356552,0.5812652707099915,-0.49263983964920044,-1.4162286520004272,0.6467267870903015,0.9389017820358276,-0.5666568279266357,0.09210626035928726,0.0154453469440341,1.9790271520614624,-0.6524197459220886,0.3852829337120056,-1.0139862298965454,1.4543485641479492,-1.4742259979248047,0.8402373790740967,-1.6299901008605957,0.5867784023284912,0.180627703666687,0.055871233344078064,-0.4523128867149353,-0.5280774235725403,1.2441636323928833,-1.3873804807662964,0.446940541267395,-1.6125956773757935,0.6829583644866943,-0.19958287477493286,0.5077139139175415,1.8004628419876099,-1.0888164043426514,-2.082960844039917,1.764892339706421],"name":"low-end-ao4-8-taps2-8-w6-10m","outputBias":-0.00394976744428277,"outputWeights":[0.09832457453012466,-0.1482764333486557,-0.08873635530471802,-0.403469443321228,-0.07190576940774918,0.09040576219558716],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[-0.7426049709320068,-0.5719303488731384,-3.193450927734375,-0.9577654600143433,0.40415704250335693,-6.56830358505249,-1.1922619342803955,2.4809250831604004,1.2940878868103027,3.264608383178711,-3.5458452701568604,1.3190993070602417,0.7067117691040039,0.32265281677246094,3.1459200382232666,-2.2284884452819824,1.82660710811615,-2.1711184978485107,-2.0983083248138428,-1.545684814453125,-0.24569042026996613,0.03336392343044281,-0.7557753324508667,-4.336874008178711,0.7772427201271057,1.1340705156326294,0.39808061718940735,-0.6557901501655579,-0.717821478843689,0.36376991868019104,-4.532812595367432,2.2300631999969482,-2.299959421157837,-0.1159333810210228,-1.139514684677124,2.038274049758911,-2.1567769050598145,-1.2255606651306152,-2.2613525390625,-0.06955213844776154,0.686713695526123,-2.4105632305145264,1.5480830669403076,0.08907312154769897,2.8444554805755615,0.7416970729827881,-0.2882023751735687,-0.07773427665233612,1.5392664670944214,1.045050024986267,1.26668119430542,-0.4849325120449066,0.35273799300193787,-0.03617783635854721,-0.13010932505130768,-1.1637448072433472,0.429253488779068,0.06385817378759384,0.2689800560474396,-1.339846134185791,-0.4639604985713959,1.805208683013916,0.8485044836997986,0.4042709171772003,-2.134558916091919,0.14060381054878235,0.7928856015205383,-0.014814537018537521,-0.7591497898101807,-0.09340336173772812,0.33959105610847473,0.3742930293083191,-1.9727059602737427,-0.8598183393478394,-1.752785086631775,0.2700415551662445,1.018426537513733,-2.5465080738067627,0.39994364976882935,-0.2866238057613373,1.853872537612915,-0.18617753684520721,0.3271365165710449,-0.4264972507953644,0.15499892830848694,0.7698414325714111,-2.9017550945281982,-0.3716241717338562,-0.46667245030403137,0.051073987036943436,0.25917312502861023,-0.4696865975856781,-1.3365131616592407,0.13455919921398163,0.09333230555057526,-0.7994267344474792,-1.4478063583374023,1.7429078817367554,0.47980016469955444,0.34636157751083374,-1.822554588317871,-1.5870182514190674,-0.9792371988296509,-0.2771056294441223,-3.4887828826904297,0.16184262931346893,0.11151053011417389,0.016441740095615387,0.4298795163631439,-0.012944431975483894,-2.3875114917755127,0.1880328208208084,-0.6474562883377075,-2.384657621383667,0.10586823523044586,0.09706966578960419,2.174907922744751,0.2628093659877777,-0.39121437072753906,0.8147315382957458,-0.21277876198291779,-0.3848346173763275,2.1808743476867676,-0.6166099309921265,1.595718502998352,0.0595792680978775,-0.6556687951087952,-1.1998558044433594,-1.393308401107788,0.17007943987846375,0.4996064305305481,0.14873987436294556,0.3305904269218445,0.3763549327850342,2.4247405529022217,-0.1099848523736,-0.4249989688396454,-1.2989078760147095,-0.6244494318962097,-0.6966514587402344,-3.378746509552002,-0.09526723623275757,0.9617002606391907,0.18756191432476044],"summaryQueries":[-1.3059139251708984,0.4513107240200043,-2.322615385055542,-0.4083015024662018,0.5291218757629395,-0.4556257128715515,-1.1942349672317505,0.32890892028808594,-0.21246710419654846,0.02615520730614662,0.20038092136383057,-0.6428561210632324,-0.34424054622650146,-0.26338937878608704,-0.0962071642279625,-0.018075427040457726,1.3589818477630615,-0.06518024206161499,-0.22449712455272675,0.1584227979183197,-0.4284190237522125,-0.6464412808418274,-0.17804966866970062,-0.6673154830932617],"supportedAOSamples":[4,8],"supportedDenoiseSamples":[2,8],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[0.8376936316490173,0.8167747855186462,2.484034538269043,10.07677173614502,0.11785588413476944],"tapFeatureMean":[0.46911320090293884,0.15568889677524567,0.8032788038253784,0.9206308126449585,1.809395432472229],"tapFeatureVersion":5,"tapInputBias":[0.5654292702674866,0.7262413501739502,-1.026995301246643,-0.14545153081417084,0.08620049804449081,-0.32537832856178284],"tapInputWeights":[0.017292853444814682,0.769314169883728,-0.2591651678085327,-0.15575125813484192,0.7818280458450317,-0.8210893869400024,0.4458440840244293,-0.06454126536846161,0.030049528926610947,-0.8847028017044067,-0.10588371008634567,-7.126821517944336,0.036367520689964294,0.034571573138237,-1.8666346073150635,-2.680792808532715,2.527808666229248,0.06735005229711533,-0.004615016747266054,1.3495070934295654,-0.0020523848943412304,-2.1540005207061768,-0.04858970269560814,-0.7296149730682373,-1.3557016849517822,-1.03042733669281,-0.8479847311973572,-0.07003267109394073,-0.9329867959022522,-2.451733350753784],"tokenWidth":6,"valueProjectionWeights":[0.8635621070861816,-0.3634067177772522,1.4282466173171997,-0.16784507036209106,0.8722880482673645,-0.7474117279052734,-1.572554349899292,0.011807848699390888,0.14296934008598328,0.8244637250900269,-0.1024855449795723,0.3010793924331665,0.21295760571956635,-0.36780381202697754,1.778749942779541,0.27103766798973083,-0.1235288754105568,0.37399497628211975,1.1257693767547607,-0.9169410467147827,3.380439043045044,0.12439541518688202,-0.1989397555589676,-0.15462400019168854,1.5927190780639648,0.41355714201927185,-0.569654643535614,0.8420050144195557,-0.8163355588912964,0.333870530128479,1.0588184595108032,-1.1987265348434448,0.4775378108024597,-0.05230499058961868,1.1195310354232788,-0.7227171063423157],"viewFeatures":true}');var fl={};fl=JSON.parse('{"aoCountFeature":false,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[0.3415367603302002,0.4082188010215759,-0.16684558987617493,-0.09623096138238907,0.40162110328674316,0.6870759725570679],"globalFeatureInverseStandardDeviation":[14.32778263092041,1.884121298789978,1.652080774307251,3.365184783935547,3.1075286865234375,4.699100494384766],"globalFeatureMean":[0.9555400013923645,-0.5114423036575317,0.04568067193031311,0.001569038606248796,0.5547776818275452,0.6745914220809937],"globalWeights":[-0.22830034792423248,-0.051094744354486465,-0.344512015581131,0.007089327555149794,-0.043348051607608795,-0.09276396036148071,-0.05486375093460083,0.18106424808502197,0.1694583147764206,-0.023197153583168983,0.09547806531190872,0.05922706425189972,-0.15566955506801605,0.0845736637711525,0.11941134184598923,-0.01296475250273943,-0.09078185260295868,-0.4673057794570923,-0.07078322023153305,0.03164277970790863,0.02300436422228813,0.007936311885714531,0.031124748289585114,0.6225715279579163,0.1750756949186325,0.10866374522447586,0.08524356782436371,0.00658439751714468,-0.0668456107378006,-0.13015305995941162,0.3342185914516449,0.1907544583082199,0.20439626276493073,-0.018428325653076172,0.18159537017345428,0.22900885343551636],"halfResolution":true,"headBias":[-0.11416810005903244,0.07964055985212326,-0.06806863099336624,0.0038501343224197626,0.040354009717702866,0.06674038618803024],"headWeights":[-0.4640994369983673,0.018926702439785004,-0.13533449172973633,-0.22938643395900726,0.009525771252810955,-0.3001689016819,0.02202548086643219,0.2453767955303192,0.2933403551578522,0.24952922761440277,-0.7516289949417114,-0.01392917800694704,0.9657450914382935,1.0238590240478516,-0.36432692408561707,-0.06545613706111908,-0.16991490125656128,-0.4894498586654663,-0.3495199680328369,-0.6644460558891296,0.053451452404260635,-0.14739912748336792,0.14740459620952606,1.1581701040267944,-0.9495205879211426,0.30856919288635254,-0.8731852769851685,-0.5671781897544861,0.13287201523780823,-0.2512269616127014,1.2776426076889038,-0.07583127170801163,0.8658038973808289,0.6850570440292358,-0.47873616218566895,0.5940101146697998,-0.3332737684249878,0.5447549819946289,-0.559345543384552,-0.4433456063270569,-0.08191245049238205,-0.4857386350631714,0.235487699508667,-0.7909494042396545,0.661185622215271,-0.09463835507631302,0.4860266149044037,0.06314943730831146,-0.9830819964408875,0.06097106263041496,-0.3883771300315857,-1.0524128675460815,-0.0041238171979784966,-0.5205481052398682,-0.12415190041065216,0.1452372521162033,0.023789944127202034,1.2265452146530151,-0.43104827404022217,-0.2516288161277771,0.15755632519721985,0.11786606907844543,0.20667603611946106,-1.383582353591919,-0.1548992246389389,-0.26000967621803284,0.9690282940864563,-0.5563746094703674,0.43293341994285583,0.9071518778800964,0.69586580991745,0.49070027470588684,0.7428987622261047,-0.08652815222740173,0.7734517455101013,0.4622238278388977,-0.40358197689056396,-0.156002014875412,-0.7825685739517212,-0.23884020745754242,-0.5168832540512085,-0.5263991355895996,0.47761040925979614,0.6888848543167114,1.8525972366333008,0.40238267183303833,-0.10582409799098969,-1.480552315711975,1.047361135482788,-0.19110719859600067,-1.2935211658477783,0.14398373663425446,-0.24178177118301392,0.9450215101242065,-1.0469677448272705,-0.36496612429618835,0.15291893482208252,-0.23055820167064667,0.32076141238212585,-0.0033461370039731264,0.08584912866353989,-0.028479479253292084,-0.7471737265586853,-0.05064994469285011,0.3379823863506317,-0.25828948616981506,-0.6537284851074219,-0.694736123085022,0.4832485318183899,0.840389609336853,-0.45775526762008667,0.10633621364831924,-0.06729532778263092,-0.48524561524391174,0.08653950691223145,-0.44572219252586365,-0.10908707976341248,-0.03414439037442207,0.4199244976043701,1.0342738628387451,0.7314791679382324,-0.13269861042499542,0.4169081747531891,0.5329394340515137,0.0542592778801918,0.1498338282108307,-1.1465983390808105,0.09329517930746078,-0.9296138286590576,-1.5018470287322998,0.35964053869247437,-0.13306088745594025,0.21683169901371002,0.001978742890059948,-0.003005517413839698,0.08595708012580872,0.10927268117666245,0.14567796885967255,0.4596860706806183,-0.017128631472587585,0.4522404074668884,0.40431687235832214,-0.2267376035451889,-0.15480786561965942],"headWidth":6,"keyProjectionWeights":[1.0743968486785889,-0.31522753834724426,-0.13789422810077667,-0.6588653326034546,-0.07561295479536057,-0.9335454702377319,-0.01487213745713234,-1.3802809715270996,0.8195410370826721,1.102952241897583,-0.8498378396034241,0.706190288066864,-1.966288447380066,1.1210136413574219,-0.5516120791435242,-1.0897433757781982,1.0223802328109741,-1.3140889406204224,0.20167534053325653,0.9976780414581299,0.4491519331932068,-0.40820834040641785,0.8151915669441223,-0.7031775116920471,-0.23721280694007874,0.008917578496038914,-1.076572060585022,0.03306635841727257,-0.2085762768983841,-0.43795111775398254,0.09096845239400864,0.8193746209144592,0.09645097702741623,-0.5284878015518188,-0.6070249676704407,0.952181339263916],"name":"halfres-r24-w6-10m","outputBias":-0.001141887973062694,"outputWeights":[-0.08033348619937897,-0.11312445253133774,0.05444560572504997,0.05276890844106674,-0.06606808304786682,0.07891061902046204],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[-0.8364990949630737,-3.0233566761016846,-0.3442854583263397,-1.083615779876709,1.6908210515975952,-0.9886903166770935,1.1950870752334595,0.6742460131645203,-0.6858260035514832,1.6143404245376587,3.0980851650238037,4.898868560791016,0.5032519102096558,-2.0328736305236816,0.0007768122013658285,-0.1973840743303299,2.993817090988159,-0.18793244659900665,-0.6154602766036987,-1.5944818258285522,0.3907843828201294,2.5655364990234375,-1.063948631286621,1.5036771297454834,-1.1844741106033325,-1.8838146924972534,0.6615119576454163,0.5850620269775391,-3.0083751678466797,0.9452061057090759,1.6498812437057495,-0.04793442785739899,-0.6147639155387878,-4.572556018829346,5.464226722717285,1.0062377452850342,0.6215742826461792,-0.7856212854385376,0.41761279106140137,0.1742991805076599,-1.1416757106781006,0.5232507586479187,1.8533458709716797,-0.46134254336357117,-0.436107337474823,0.508152186870575,2.248513698577881,1.1985458135604858,0.44868004322052,-0.4089008867740631,0.447164386510849,0.03767639771103859,0.8541422486305237,0.5278031826019287,0.561639130115509,-1.3058439493179321,0.24192160367965698,0.24033910036087036,0.5725159645080566,1.3959643840789795,-1.3122018575668335,0.684934675693512,0.3693007230758667,-0.02337006852030754,-0.002009764313697815,0.2245292216539383,1.8006508350372314,-0.9181729555130005,0.7256668210029602,-0.5521589517593384,-0.770067572593689,0.5162780284881592,-0.0628119558095932,-0.3567149341106415,0.4567009210586548,-0.09375373274087906,-1.1909592151641846,0.2829681932926178,0.3646962642669678,-0.35244184732437134,-0.7048134803771973,0.274361789226532,1.7396624088287354,0.9223706126213074,-0.07499420642852783,-0.06437613070011139,0.07612618058919907,-0.35587361454963684,-0.9122102856636047,0.38134026527404785,0.00507856672629714,-0.47192129492759705,-0.17764882743358612,-0.5668477416038513,1.3999978303909302,0.4975797235965729,-0.2864972651004791,0.28085026144981384,0.1488514244556427,-0.5350532531738281,-0.4610328674316406,0.3033447265625,1.2363266944885254,-0.5562520027160645,-0.666741132736206,-0.12524576485157013,0.530405580997467,0.3076270520687103,-0.25928106904029846,0.20386068522930145,0.11411076039075851,0.356564998626709,-1.474789023399353,-0.0022542462684214115,0.769967794418335,-0.21853111684322357,-0.16907602548599243,1.2655582427978516,2.348046064376831,0.9514631628990173,-0.002333088079467416,0.2552780508995056,0.07524729520082474,0.3060106039047241,-1.007356882095337,0.39073076844215393,-0.3431692123413086,-0.7208309769630432,-0.07652191072702408,0.8514524698257446,1.5842790603637695,0.7932853102684021,-0.49217814207077026,0.11068519949913025,0.4871797263622284,0.05158176273107529,1.0105245113372803,0.7907965779304504,-0.16744866967201233,0.20696884393692017,-1.7004191875457764,0.5724795460700989,-0.28956687450408936,-0.38299575448036194],"summaryQueries":[-0.6831215620040894,0.6311867833137512,-0.8240194320678711,-0.21020881831645966,0.37452322244644165,0.7811359763145447,-0.8128119111061096,-0.037001919001340866,0.6393308043479919,-0.30988550186157227,-0.293872594833374,-0.6090259552001953,-0.42756932973861694,0.12270799279212952,0.09413067996501923,0.13644303381443024,0.6673937439918518,-0.06420466303825378,-0.04550953954458237,0.7849200963973999,0.11615078151226044,-0.8335475325584412,-0.18970483541488647,-0.8479589223861694],"supportedAOSamples":[4,64],"supportedDenoiseSamples":[2,16],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[1.129726529121399,1.0906636714935303,3.25871205329895,13.365403175354004,0.169048473238945],"tapFeatureMean":[0.393989235162735,0.02706373855471611,0.8846182823181152,0.9539855718612671,0.9779379367828369],"tapFeatureVersion":5,"tapInputBias":[-0.05968135967850685,0.40128645300865173,0.3676106631755829,0.43632081151008606,0.2667112648487091,-0.28360697627067566],"tapInputWeights":[0.1367875188589096,-0.11661709100008011,-0.3707384467124939,-0.08733858168125153,1.951775312423706,-2.295248031616211,3.7642486095428467,-0.14622488617897034,0.2124585211277008,-1.09938383102417,0.27411553263664246,-0.9121370315551758,0.2122669517993927,0.15696923434734344,-4.478344917297363,-3.043544054031372,1.72374427318573,-0.17449459433555603,0.22755563259124756,-1.3451639413833618,0.16430269181728363,-0.37391841411590576,-0.014916449785232544,-0.625052809715271,-1.0245423316955566,-0.9597188234329224,1.5213099718093872,0.1632615476846695,-0.42775213718414307,-0.5722843408584595],"tokenWidth":6,"valueProjectionWeights":[-0.5791106224060059,-0.5383517742156982,-0.42644476890563965,0.8547752499580383,0.13658058643341064,-0.6452930569648743,-0.34030798077583313,0.16021066904067993,-1.0805267095565796,0.5308062434196472,0.2891160547733307,-0.295070081949234,-0.30386441946029663,0.5528252124786377,0.3455732464790344,-0.6142981648445129,-0.011208402924239635,-0.3313365876674652,1.2750017642974854,-0.15464529395103455,0.45798465609550476,0.015851326286792755,-1.2394341230392456,1.51675283908844,0.7760326862335205,-1.568787693977356,0.698053240776062,0.8221307992935181,-0.3420703709125519,0.5127549171447754,-0.6207800507545471,0.027017507702112198,0.4534338414669037,-0.22769692540168762,-0.43250134587287903,0.6465526223182678],"viewFeatures":true}');var hl={};hl=JSON.parse('{"aoCountFeature":true,"architecture":"attention-v3-pilot","attention":"softmax","dynamicQueries":true,"formatVersion":5,"globalBias":[-0.3198130428791046,0.4621964693069458,0.11979507654905319,-0.3362836241722107,-0.03246693313121796,0.36117494106292725],"globalFeatureInverseStandardDeviation":[13.75318431854248,1.9015464782714844,1.5972281694412231,3.3482253551483154,3.1128716468811035,4.714102745056152,2.82527494430542],"globalFeatureMean":[0.9555054903030396,-0.5014526844024658,0.02391631156206131,0.002844449831172824,0.5547052025794983,0.6744586825370789,2.4688093662261963],"globalWeights":[-0.011659174226224422,0.03575826436281204,0.0659068375825882,-0.005945529788732529,0.09485199302434921,0.7067717909812927,-0.013656503520905972,0.10924661159515381,-0.0021182671189308167,0.0011400303337723017,-0.0005970761412754655,-0.014494558796286583,-0.05558965355157852,-0.009519142098724842,0.13093283772468567,-0.0008799858624115586,-0.06892896443605423,0.006082552019506693,-0.021069327369332314,-0.008815400302410126,-0.031907256692647934,1.0449752807617188,-0.06077992171049118,0.018840966746211052,-0.0030590512324124575,-0.02545272558927536,-0.06604462116956711,-0.01738095097243786,-0.3082149922847748,-0.12470187246799469,-0.3938072621822357,-0.006867499090731144,-0.0894615650177002,-0.1576204150915146,-0.06304008513689041,-0.02727997489273548,-0.09531105309724808,0.16344937682151794,-0.0011814470635727048,-0.11285676062107086,-0.20248013734817505,0.007925343699753284],"halfResolution":true,"headBias":[-0.005491150077432394,0.09067370742559433,0.38472336530685425,0.3219999670982361,-0.3463800251483917,0.1648607850074768],"headWeights":[0.12697002291679382,1.486151933670044,-0.6321180462837219,1.0358647108078003,0.19681382179260254,1.0987634658813477,-2.400468349456787,2.185788869857788,0.3948235809803009,-0.07627931237220764,1.1911675930023193,2.200221300125122,0.6626771092414856,-0.37286797165870667,-1.6102510690689087,0.040450505912303925,-0.7545972466468811,-2.2289867401123047,1.1527806520462036,-0.26928940415382385,0.6136049032211304,-1.1754579544067383,-0.4376399517059326,-0.5459316372871399,0.0010903991060331464,0.6588382124900818,-0.34718120098114014,-0.37239518761634827,0.024124285206198692,0.6609070301055908,-0.710561990737915,0.21747325360774994,0.6900713443756104,0.4795707166194916,0.3859097361564636,0.06570284813642502,0.3022500276565552,0.011044642888009548,-0.07519306242465973,-0.217575803399086,-0.7890531420707703,-0.7999507188796997,0.5893385410308838,-0.840714693069458,-0.12399818748235703,0.07027088850736618,0.12362434715032578,0.1724563091993332,-0.16638433933258057,0.479497492313385,-0.1266680806875229,0.07807710021734238,0.19778770208358765,0.9826390147209167,0.0045632487162947655,-0.9945358037948608,0.4166831076145172,-0.6617562174797058,0.435362845659256,-0.4251214265823364,0.042026881128549576,1.0004266500473022,-0.42482319474220276,0.10521756112575531,-0.6241959929466248,-0.08027149736881256,-0.029701415449380875,-0.001538985874503851,-0.032443657517433167,0.20462368428707123,0.01400839164853096,-0.07756165415048599,-0.35733434557914734,-0.07182656973600388,-0.03510478883981705,-0.03367917984724045,-0.6418298482894897,-0.16706225275993347,0.009849101305007935,0.7374500632286072,-1.7371770143508911,-0.9573900103569031,-1.595025897026062,-0.32510197162628174,0.21796202659606934,-0.061913639307022095,-0.04327717050909996,0.4143458902835846,1.2904736995697021,0.38356146216392517,-0.568250834941864,0.1093679741024971,0.6875637173652649,-0.020610814914107323,0.5238576531410217,0.7289501428604126,-0.09038779139518738,0.7243658900260925,-0.5790347456932068,-0.05818081647157669,-0.21121671795845032,0.2240002304315567,-0.5271614193916321,-0.6503554582595825,0.13784991204738617,0.083452507853508,0.20016145706176758,0.17993955314159393,0.08826418966054916,0.4003436863422394,-0.104472815990448,-0.17553770542144775,-0.38760995864868164,0.03262068331241608,0.8973648548126221,-0.4956895112991333,0.23113630712032318,0.2059357762336731,0.16896586120128632,-0.4677483141422272,0.21322685480117798,-0.19283628463745117,0.4886004626750946,0.2877121567726135,0.229716956615448,-0.4374759793281555,0.43165263533592224,-0.14368227124214172,-0.8074246048927307,0.03832073509693146,0.8028852343559265,-0.4065983295440674,-0.9018722772598267,0.5889996290206909,1.1141420602798462,-0.8406279683113098,-0.581637442111969,1.268032431602478,0.21262231469154358,-0.0448884479701519,-0.5887182354927063,0.20177946984767914,-0.4357456862926483,-0.7045614123344421],"headWidth":6,"keyProjectionWeights":[0.3196025788784027,0.41115787625312805,0.5520728826522827,1.5160213708877563,-0.1650206744670868,-0.6802523136138916,-0.6249227523803711,-0.8044249415397644,0.8723970651626587,-0.1537444293498993,0.978257954120636,0.5356707572937012,0.38293805718421936,-0.7429642081260681,-0.14657729864120483,-0.8046625256538391,0.5713147521018982,-1.272758960723877,-0.8102282881736755,0.2579136788845062,1.8006619215011597,-3.361179828643799,-0.12005804479122162,-0.5009894967079163,-1.1810256242752075,-0.3583584427833557,-0.0739733874797821,0.15955999493598938,0.40309274196624756,-0.37445375323295593,0.3187107741832733,0.6644556522369385,-0.07355386018753052,-1.1062809228897095,0.08947483450174332,0.08639319241046906],"name":"halfres-lowend-ao4-8-taps2-8-r24-w6-10m","outputBias":-0.008064254187047482,"outputWeights":[0.05921441689133644,-0.11912118643522263,0.12144560366868973,0.07663485407829285,-0.15401549637317657,0.08530080318450928],"queryCount":4,"queryFromFirstPassAO":true,"queryProjectionWeights":[0.9439855813980103,0.2634672522544861,-2.798868179321289,1.28986394405365,0.015298767015337944,-1.0957112312316895,0.22253455221652985,-0.9855132102966309,-0.11677511036396027,-0.7050121426582336,-0.5463969111442566,0.36258527636528015,0.404987096786499,0.8095003366470337,-0.3161497712135315,1.5516482591629028,0.3189839720726013,-0.519627571105957,-0.43169212341308594,-2.062901020050049,2.0220491886138916,-2.6193349361419678,-0.5738628506660461,-0.007839156314730644,0.20730368793010712,0.3266517221927643,1.0123913288116455,1.2757887840270996,0.7285013794898987,-1.5216072797775269,-0.18242749571800232,-0.1601787954568863,-0.3352344334125519,1.1276977062225342,0.22801077365875244,-0.19539566338062286,-0.14803293347358704,-2.357962131500244,-2.9891157150268555,0.5116599202156067,-0.505539059638977,-0.28880056738853455,0.14494404196739197,-0.9457935690879822,-2.6363792419433594,-0.03499924764037132,-0.20277877151966095,-0.40832045674324036,0.7324828505516052,0.5909420251846313,0.05086839199066162,0.7301332354545593,0.4303695857524872,0.016722282394766808,-0.8610791563987732,-1.8339946269989014,1.310667634010315,-1.5207628011703491,-0.009985758922994137,0.4485096335411072,-0.04359700158238411,-0.6340705156326294,2.8351168632507324,-0.012090243399143219,0.48313698172569275,-0.5672005414962769,0.2623421251773834,-1.9412641525268555,-4.415369033813477,1.308350920677185,0.34898725152015686,-1.304937720298767,-0.7426295876502991,0.9071046113967896,1.6402188539505005,-0.8991245031356812,-0.5255399346351624,0.2967768609523773,0.17994362115859985,1.6290701627731323,-1.4749226570129395,-0.3682224154472351,0.053420890122652054,-0.5845384001731873,0.8563029170036316,-1.2358616590499878,-0.5046566724777222,0.7880385518074036,0.25138530135154724,0.05738065391778946,-0.46602511405944824,-0.43377381563186646,0.24630382657051086,-0.9830443859100342,0.1665915995836258,0.6318179965019226,-0.5698667168617249,-1.0392647981643677,1.8079851865768433,0.24400252103805542,0.3969854414463043,0.0694936141371727,-0.2979617416858673,-0.1347111314535141,0.014600541442632675,0.20383712649345398,0.4279293417930603,-0.056503064930438995,-0.12996114790439606,-1.782130241394043,-0.10443630814552307,1.2110345363616943,-0.0820847675204277,-0.36476296186447144,0.39254459738731384,0.09328363090753555,-2.6527786254882812,0.05625227466225624,0.027634616941213608,-1.1020320653915405,0.29280638694763184,0.6204910278320312,-1.8372011184692383,0.5345343947410583,0.11145419627428055,0.40972527861595154,0.26381367444992065,0.40174195170402527,0.5196073651313782,-1.3149847984313965,0.133244127035141,-0.14544466137886047,0.18221737444400787,-0.2907179594039917,2.59808611869812,1.2028559446334839,0.16173136234283447,-0.04112636297941208,-0.577499508857727,-0.349185585975647,0.9895521998405457,0.07286140322685242,0.13262540102005005,0.728203296661377],"summaryQueries":[-0.6004841923713684,0.4441118538379669,-0.5248870849609375,-0.4831331670284271,0.3529265820980072,0.4784294664859772,-0.26624274253845215,0.47364991903305054,0.20335544645786285,-0.34292635321617126,0.2609531283378601,-0.9677605628967285,-0.5737055540084839,0.28534114360809326,0.161922886967659,0.3595702052116394,0.8298744559288025,-0.25901392102241516,-0.26474785804748535,0.6882280111312866,0.2539561688899994,-0.7672181725502014,-0.335147887468338,-0.7452542185783386],"supportedAOSamples":[4,8],"supportedDenoiseSamples":[2,8],"tapCountFeature":false,"tapEncoder":"linear-relu","tapFeatureInverseStandardDeviation":[1.1515717506408691,1.0871944427490234,3.143930435180664,12.819302558898926,0.16889989376068115],"tapFeatureMean":[0.4169483482837677,0.027962181717157364,0.8749999403953552,0.9536586403846741,1.0255751609802246],"tapFeatureVersion":5,"tapInputBias":[0.19159507751464844,0.6269030570983887,0.6338620781898499,0.5564900636672974,0.35316258668899536,-0.2602163851261139],"tapInputWeights":[0.896274209022522,-6.723811626434326,-0.5586385726928711,0.18324045836925507,1.0927767753601074,0.07140769809484482,5.00568151473999,-0.27998945116996765,-0.13933396339416504,1.2269103527069092,0.6970008611679077,-5.501674175262451,0.18685966730117798,0.044365085661411285,-1.9498289823532104,0.12290377169847488,-0.9575690627098083,0.41391539573669434,0.32891175150871277,-1.7544350624084473,-3.2326886653900146,5.646435737609863,-0.16970933973789215,-0.040028393268585205,-1.3030297756195068,-5.924145221710205,-0.22688867151737213,-0.05720207467675209,0.27684393525123596,-2.4887847900390625],"tokenWidth":6,"valueProjectionWeights":[-0.17890113592147827,0.035887137055397034,-0.6631529331207275,0.7090420126914978,0.5978066325187683,-0.21369442343711853,-0.248879536986351,-0.4442882537841797,-0.3240104913711548,-0.08670275658369064,0.12696222960948944,0.08949488401412964,-0.6833963990211487,0.1935519278049469,1.2395929098129272,-0.8060399889945984,-0.37402594089508057,-0.0259151142090559,-0.17773492634296417,0.5507774949073792,-0.18875859677791595,0.38419610261917114,-0.5286281704902649,0.39932018518447876,0.47954198718070984,-0.21882106363773346,-0.3402658998966217,0.9642471075057983,-0.10009662806987762,-0.1036665216088295,-0.06740610301494598,0.10254493355751038,-0.5368606448173523,0.5164257884025574,-0.0014515522634610534,-0.30093300342559814],"viewFeatures":true}');var as=[me(ll),me(cl),me(hl),me(fl)],qo=5,Zh=6,Qh=c=>{let e=c.tokenWidth,t=c.queryCount*e,n=Zh+(c.aoCountFeature?1:0);return[["tapInputWeights",e*qo],["tapInputBias",e],["tapFeatureMean",qo],["tapFeatureInverseStandardDeviation",qo],["globalWeights",e*n],["globalBias",e],["globalFeatureMean",n],["globalFeatureInverseStandardDeviation",n],["summaryQueries",t],["queryProjectionWeights",t*e],["keyProjectionWeights",e*e],["valueProjectionWeights",e*e],["headWeights",c.headWidth*t],["headBias",c.headWidth],["outputWeights",c.headWidth]]},ol=c=>c?.length===2&&c.every(Number.isInteger)&&c[0]>=1&&c[0]<=c[1];for(let c of as)if(c.architecture!=="attention-v3-pilot"||c.formatVersion!==5||c.halfResolution!==void 0&&typeof c.halfResolution!="boolean"||!ol(c.supportedAOSamples)||!ol(c.supportedDenoiseSamples)||c.supportedDenoiseSamples[1]>16||!c.dynamicQueries||!c.queryFromFirstPassAO||!c.viewFeatures||c.tapCountFeature||c.tapFeatureVersion!==5||c.tapEncoder!=="linear-relu"||c.attention!=="softmax"||![c.tokenWidth,c.queryCount,c.headWidth].every(e=>Number.isInteger(e)&&e>0)||!Number.isFinite(c.outputBias)||Qh(c).some(([e,t])=>c[e]?.length!==t||c[e].some(n=>!Number.isFinite(n))))throw new Error(`The bundled N8AO neural denoise model ${c.name} has an unsupported layout.`);var Zd=[Math.min(...as.map(c=>c.supportedAOSamples[0])),Math.max(...as.map(c=>c.supportedAOSamples[1]))],Qd=[Math.min(...as.map(c=>c.supportedDenoiseSamples[0])),Math.max(...as.map(c=>c.supportedDenoiseSamples[1]))];var Te={};Te=JSON.parse('{"architecture":"upsample-attention","featureInverseStandardDeviation":[2.15287184715271,2.1782360076904297,1.764146089553833,2.1500561237335205,1.5223102569580078,1.5223102569580078],"featureMean":[0.2157563716173172,-0.009060523472726345,0.4620492160320282,0.2185668796300888,-0.00004641203850042075,-0.00017390046559739858],"features":["neighbour AO","signed log1p height / half-res pixel","log1p in-plane distance / half-res pixel","normal agreement (neighbour z rebuilt from x, y)","screen offset x (half-res pixels)","screen offset y (half-res pixels, image-down)"],"formatVersion":1,"headBias":[-0.49836212396621704,-0.43638864159584045,-0.3448403477668762,0.0033751260489225388],"headWeights":[-0.23859690129756927,-0.2528063654899597,0.22717684507369995,0.08138161152601242,-0.062013860791921616,-0.01890455186367035,0.2710539996623993,-0.27808088064193726,0.3076658844947815,-1.5691200494766235,0.026774078607559204,0.38608577847480774,-0.5885924100875854,-0.40551555156707764,-0.17834876477718353,-0.5946246981620789],"headWidth":4,"logitBias":0.08565108478069305,"logitWeights":[-3.3090972900390625,-1.2691282033920288,-1.1384304761886597,-1.8641293048858643],"name":"upsample-attn-4-4-rebuilt-z-9.6m","outputBias":0.0016174089396372437,"outputWeights":[0.04738158732652664,-0.06951392441987991,-0.3849789500236511,-0.11321425437927246],"tokenBias":[2.5444843769073486,1.410379409790039,0.4129602015018463,-0.38071635365486145],"tokenWeights":[0.3278087079524994,0.14286136627197266,0.2755000591278076,-1.5989429950714111,-0.02162809856235981,0.01151680201292038,-0.4501010775566101,-0.6712762117385864,0.30405083298683167,-0.4180987775325775,0.05493999272584915,-0.054325446486473083,0.28790152072906494,0.27217385172843933,-0.9258096814155579,-0.31214186549186707,0.06527978926897049,0.08434554189443588,0.8333116769790649,-0.9605820178985596,-0.5541027188301086,-0.638063371181488,-0.0674639567732811,0.020165318623185158],"tokenWidth":4,"trainedOn":"600 scenes at half resolution, 4-64 AO samples, 2-16 denoise samples, shipped neural denoisers"}');var qn=6,at=me(Te).tokenWidth,bi=me(Te).headWidth,Kh=[["featureMean",qn],["featureInverseStandardDeviation",qn],["tokenWeights",at*qn],["tokenBias",at],["logitWeights",at],["headWeights",bi*at],["headBias",bi],["outputWeights",bi]];if(me(Te).architecture!=="upsample-attention"||me(Te).formatVersion!==1||![at,bi].every(c=>Number.isInteger(c)&&c>0)||!Number.isFinite(me(Te).logitBias)||!Number.isFinite(me(Te).outputBias)||Kh.some(([c,e])=>me(Te)[c]?.length!==e||me(Te)[c].some(t=>!Number.isFinite(t))))throw new Error("The bundled N8AO neural upsample model has an unsupported layout.");var os=c=>{if(c===0)return"0.0";let e=Math.fround(c).toPrecision(9).replace(/\.?0+(e|$)/,"$1");return/[.eE]/.test(e)?e:`${e}.0`},mr=(c,e)=>c===0?null:`${os(c)} * ${e}`,gr=c=>c.filter(Boolean).join(" + ")||"0.0",Gn=c=>Array.from({length:c},(e,t)=>t),jh=Gn(at).map(c=>{let e=me(Te).tokenBias[c],t=Gn(qn).map(n=>{let i=me(Te).tokenWeights[c*qn+n]*me(Te).featureInverseStandardDeviation[n];return e-=i*me(Te).featureMean[n],i});return{offset:e,coefficients:t}}),Jh=c=>`float[${c}](${new Array(c).fill("0.0").join(", ")})`,Kd=`
    float neuralUpsample(vec3 worldPos, vec3 normal) {
        ivec2 halfSize = textureSize(tDiffuse, 0);
        vec2 pixelCenter = vUv * resolution * 0.5;
        ivec2 base = min(ivec2(pixelCenter), halfSize - 1);
        // View-space width of one half-res pixel at this depth.
        float footprint = max(2.0 * abs(worldPos.z) * projectionMatrixInv[1][1] / float(halfSize.y), 1e-6);
        float total = 0.0;
        float blendedAO = 0.0;
        float summary[${at}] = ${Jh(at)};
        for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
                ivec2 p = clamp(base + ivec2(x, y), ivec2(0), halfSize - 1);
                vec4 sampleInfo = texelFetch(tDiffuse, p, 0);
                vec3 delta = getWorldPos(texelFetch(downsampledDepth, p, 0).x, (vec2(p) + 0.5) / vec2(halfSize))
                    - worldPos;
                float height = dot(delta, normal) / footprint;
                float inPlane = sqrt(max(dot(delta, delta) / (footprint * footprint) - height * height, 0.0));
                vec2 screen = vec2(p) + 0.5 - pixelCenter;
                vec2 normalXY = sampleInfo.gb * 2.0 - 1.0;
                vec3 sampleNormal = vec3(normalXY, sqrt(max(1.0 - dot(normalXY, normalXY), 0.0)));
                float f[${qn}] = float[${qn}](
                    sampleInfo.r,
                    sign(height) * log(1.0 + abs(height)),
                    log(1.0 + inPlane),
                    dot(normal, sampleNormal),
                    screen.x,
                    -screen.y
                );
${jh.map(({offset:c,coefficients:e},t)=>`                float token${t} = max(${gr([os(c),...e.map((n,i)=>mr(n,`f[${i}]`))])}, 0.0);`).join(`
`)}
                // Logits stay small, so the softmax needs no running maximum; the clamp only
                // guards against overflow.
                float weight = exp(clamp(${gr([os(me(Te).logitBias),...Gn(at).map(c=>mr(me(Te).logitWeights[c],`token${c}`))])}, -60.0, 60.0));
                total += weight;
                blendedAO += weight * sampleInfo.r;
${Gn(at).map(c=>`                summary[${c}] += weight * token${c};`).join(`
`)}
            }
        }
        float inverseTotal = 1.0 / total;
${Gn(bi).map(c=>`        float head${c} = max(${gr([os(me(Te).headBias[c]),...Gn(at).map(e=>mr(me(Te).headWeights[c*at+e],`summary[${e}] * inverseTotal`))])}, 0.0);`).join(`
`)}
        return clamp(blendedAO * inverseTotal + ${gr([os(me(Te).outputBias),...Gn(bi).map(c=>mr(me(Te).outputWeights[c],`head${c}`))])}, 0.0, 1.0);
    }
`;var $h=parseInt("170".replace(/\D+/g,"")),jd=$h>=162?class extends zn{constructor(c=1,e=1,t=1,n={}){super(c,e,{...n,count:t}),this.isWebGLMultipleRenderTargets=!0}}:class extends zn{constructor(c=1,e=1,t=1,n={}){super(c,e,n),this.isWebGLMultipleRenderTargets=!0;let i=this.texture;this.texture=[];for(let s=0;s<t;s++)this.texture[s]=i.clone(),this.texture[s].isRenderTargetTexture=!0}setSize(c,e,t=1){if(this.width!==c||this.height!==e||this.depth!==t){this.width=c,this.height=e,this.depth=t;for(let n=0,i=this.texture.length;n<i;n++)this.texture[n].image.width=c,this.texture[n].image.height=e,this.texture[n].image.depth=t;this.dispose()}this.viewport.set(0,0,c,e),this.scissor.set(0,0,c,e)}copy(c){this.dispose(),this.width=c.width,this.height=c.height,this.depth=c.depth,this.scissor.copy(c.scissor),this.scissorTest=c.scissorTest,this.viewport.copy(c.viewport),this.depthBuffer=c.depthBuffer,this.stencilBuffer=c.stencilBuffer,c.depthTexture!==null&&(this.depthTexture=c.depthTexture.clone()),this.texture.length=0;for(let e=0,t=c.texture.length;e<t;e++)this.texture[e]=c.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}};var Ie={mir:{o:[-72197,49398],l:[[0,0,4,0,0,0,0,11879722,[145,288,134,341,235,363,247,310]],[1,0,4.3,0,2,0,13329993,0,[-37,31,-23,-23,67,0,69,-8]],[5,1,31,10,1,9,0,12599552,[32,109,72,94,89,39,67,0,5,-16,-29,2,-45,63,-28,94]],[6,1,30,10,1,8,15980987,12599552,[178,-255,161,-293,105,-306,74,-287,59,-225,71,-197,131,-183,166,-201]],[7,1,30,10,1,8,0,12599552,[-110,391,-123,364,-109,308,-76,288,-25,301,-13,313,-3,319,-16,382,-22,393,-50,406]],[8,1,22,0,2,7,15980987,12599552,[519,28,420,413,406,481,572,522,727,-112,140,-254,98,-74]],[9,1,12,0,3,1,0,12599552,[495,431,479,495,406,481,-56,372,-41,309]],[10,1,12,7,3,1,0,12599552,[87,-77,87,-63,73,-67,61,-18,71,-16,32,109,-26,336,10,345,81,65,116,-70]],[11,1,10,0,0,0,12876134,0,[-23,-23,-32,10,87,45,96,9]],[12,1,10,0,0,0,12876134,0,[-42,51,75,85,72,94,32,109,-51,88]],[13,1,7,0,0,0,12876134,0,[-26,336,10,345,17,311,75,85,43,76,32,109]],[14,1,7,0,0,0,12876134,0,[87,-77,116,-70,87,45,56,35,71,-16,61,-18,73,-67,87,-63]],[15,1,10,5,0,0,12876134,0,[-32,10,-42,51,75,85,87,45]],[16,1,10,0,0,0,12876134,0,[-102,282,-129,386,-27,412,-22,393,-16,383,-3,319,-13,313,-17,303]],[17,1,10,0,0,0,12876134,0,[80,-312,53,-202,131,-183,166,-201,186,-286]],[18,1,7,0,0,0,12876134,12876134,[177,-250,166,-201,714,-58,692,-77,685,-98,682,-127]],[19,1,7,0,0,0,12876134,0,[-16,383,575,525,644,229,714,-58,709,-59,567,511,-14,373]],[20,1,22,0,0,7,15980987,12599552,[324,-209,283,-30,87,-77,131,-256]],[21,1,30,10,1,8,16775930,12599552,[525,512,555,542,602,553,642,534,657,472,625,430,582,421,540,443]],[22,1,30,10,1,8,0,12599552,[682,-127,685,-98,692,-77,714,-58,763,-46,794,-67,810,-133,791,-168,727,-184,690,-156]],[23,1,9,0,0,0,16052714,11879722,[644,229,683,238,662,322,625,313]],[24,1,10,0,0,0,12876134,0,[698,-191,682,-127,685,-98,692,-77,714,-58,787,-40,817,-162]],[25,1,10,0,0,0,12876134,0,[664,440,582,421,540,443,520,534,635,561]]]},nes:{o:[-57837,75016],l:[[0,0,4,0,6,1,16774594,9184569,[-427,609,-472,595,-484,632,-505,626,-545,756,-524,762,-536,800,-490,814]],[1,0,7,0,3,3,16774594,14312782,[-1071,674,-645,892,-584,774,-1011,556]],[14,1,17,0,3,3,16774594,14312782,[-725,348,-768,425,-874,366,-831,289]],[15,1,14.5,0,3,5,16774594,14312782,[-681,269,-808,498,-1002,390,-875,161]],[16,1,5,0,0,0,16774594,16102051,[-959,178,-1041,319,-982,353,-903,211]],[17,1,7,0,0,0,16774594,16102051,[-681,269,-558,337,-686,566,-808,498]],[18,1,13,0,3,3,16774594,14312782,[-822,33,-915,76,-949,3,-855,-40]],[19,1,11,0,6,1,16774594,14312782,[-954,-9,-861,-51,-881,-72,-902,-93]],[20,1,17,0,3,3,16774594,14312782,[-874,366,-989,302,-946,226,-831,289]],[21,1,13,0,3,3,16774594,14312782,[-954,-9,-1134,-87,-1085,-220,-878,-133]],[22,1,13,0,3,3,16774594,14312782,[-962,485,-968,487,-995,388,-989,386]],[23,1,13,0,3,3,16774594,14312782,[-780,127,-776,134,-869,177,-873,169]],[24,1,13,0,3,3,16774594,14312782,[-1235,-131,-1184,-261,-1085,-220,-1134,-87]],[25,1,13,0,3,3,16774594,14312782,[-861,-51,-855,-40,-949,3,-954,-9]],[26,1,13,0,3,3,16774594,14312782,[-1094,415,-1082,411,-1055,510,-1067,513]],[27,1,13,0,3,3,16774594,14312782,[-1082,411,-995,388,-968,487,-1055,510]],[28,1,13,0,3,3,16774594,14312782,[-822,33,-815,49,-908,91,-915,76]],[29,1,13,0,3,3,16774594,14312782,[-873,169,-908,91,-815,49,-780,127]],[30,1,13,0,3,3,16774594,14312782,[-1147,535,-1175,436,-1094,415,-1067,513]],[31,1,10.5,0,6,.5,16774594,14312782,[-1223,422,-1237,446,-1175,480,-1186,439]],[32,1,13,0,3,3,16774594,14312782,[-1186,439,-1175,436,-1147,535,-1159,538]],[33,1,9,4,3,2,16774594,14312782,[-1872,-133,-1838,-117,-1804,-185,-1839,-201]],[34,1,9,4,3,2,16774594,14312782,[-1838,-117,-1803,-100,-1771,-169,-1804,-185]],[35,1,3,2,1,1,0,8732478,[-1976,349,-1996,393,-1952,413,-1932,370]],[36,1,27,0,4,7,16774594,4334876,[-1261,500,-1254,529,-1225,545,-1196,537,-1180,507,-1187,478,-1216,463,-1245,471]],[37,1,13,0,3,3,16774594,14312782,[-1344,-179,-1280,-302,-1183,-261,-1235,-131]],[38,1,13,0,3,3,16774594,14312782,[-1579,253,-1615,313,-1650,384,-1571,419,-1502,290]],[39,1,30,0,5,7,4334876,4334876,[-1217,477,-1237,482,-1248,500,-1242,522,-1224,531,-1203,525,-1193,508,-1199,487]],[40,1,33,0,1,2,4334876,4334876,[-1208,511,-1206,504,-1212,493,-1223,490,-1231,494,-1235,503,-1229,516,-1220,519]],[41,1,11,0,1,1,16774594,4334876,[-1204,563,-1281,521,-1237,446,-1163,486]],[42,1,23,20,1,3,0,4334876,[-1249,467,-1215,457,-1183,475,-1175,507,-1193,541,-1226,551,-1258,533,-1266,499]],[43,1,4,0,0,0,16774594,0,[-1637,-49,-1926,-182,-1935,-162,-1647,-27]],[44,1,4,0,0,0,16774594,0,[-1912,-210,-1624,-76,-1615,-96,-1903,-231]],[45,1,9,4,3,2,16774594,14312782,[-1932,-161,-1872,-133,-1839,-201,-1900,-230]],[46,1,9,4,1,1,16774594,4334876,[-1647,-27,-1714,-59,-1682,-127,-1615,-96]],[47,1,22,4,1,7,16774594,4334876,[-1705,-78,-1696,-50,-1665,-36,-1638,-45,-1624,-76,-1632,-104,-1661,-118,-1691,-108]],[48,1,18,15,1,3,0,4334876,[-1694,-112,-1661,-123,-1628,-108,-1618,-76,-1634,-41,-1667,-30,-1700,-46,-1710,-79]],[49,1,24,4,5,7,4334876,4334876,[-1662,-99,-1679,-93,-1686,-79,-1680,-61,-1665,-54,-1648,-60,-1641,-74,-1647,-92]],[50,1,26,4,1,1.5,4334876,4334876,[-1651,-70,-1649,-78,-1655,-88,-1663,-91,-1671,-89,-1675,-86,-1678,-77,-1675,-68,-1667,-62,-1657,-64]],[51,1,8,4,3,3,16774594,14312782,[-1950,-117,-1874,-266,-1866,-262,-1942,-113]],[52,1,4,0,0,0,16774594,0,[-1920,-155,-1942,-113,-1950,-117,-1928,-159]],[53,1,4,0,0,0,16774594,0,[-1874,-266,-1866,-262,-1886,-223,-1894,-227]],[54,1,9,0,3,2,16774594,14312782,[-1615,-96,-1503,-314,-1314,-237,-1280,-302,-1486,-380,-1511,-385,-1538,-378,-1556,-362,-1569,-342,-1682,-127]],[55,1,9,0,3,2,16774594,14312782,[-1782,254,-1647,-27,-1714,-59,-1852,229,-1861,259,-1860,290,-1842,314,-1650,384,-1615,313]],[56,1,11,0,1,1,16774594,14312782,[-1592,445,-1579,416,-1627,394,-1640,423]],[57,1,11,0,1,1,16774594,14312782,[-1337,560,-1324,531,-1372,508,-1385,537]],[58,1,4.2,4,0,0,16181950,16181950,[-1512,462,-1512,478,-1504,492,-1489,501,-1474,501,-1460,493,-1455,486,-1377,521,-1372,508,-1579,416,-1585,429]],[67,1,2,0,0,0,13155730,0,[-1972,359,-1974,362,-1970,364,-1969,361]],[68,1,2,0,0,0,13155730,0,[-1945,371,-1947,374,-1943,376,-1941,373]],[69,1,2,0,0,0,13155730,0,[-1985,387,-1987,390,-1983,392,-1981,389]],[70,1,2,0,0,0,13155730,0,[-1958,399,-1959,402,-1956,404,-1954,401]],[71,1,1,0,0,0,16512222,16512222,[-1970,364,-1981,389,-1958,399,-1947,374]],[72,1,.05,0,0,0,0,0,[-1969,367,-1979,388,-1959,396,-1950,375]],[73,1,9,4,3,2,16774594,14312782,[-1932,-161,-1935,-162,-1903,-231,-1900,-230]],[74,1,13,0,3,3,16774594,14312782,[-1304,541,-1372,508,-1309,381,-1234,416]],[76,1,13,0,3,3,16774594,14312782,[-1234,416,-1223,422,-1294,545,-1304,541]],[77,1,13,0,3,3,16774594,14312782,[-1502,290,-1404,335,-1471,464,-1571,419]],[78,1,13,0,3,3,16774594,14312782,[-1404,335,-1309,381,-1372,508,-1471,464]],[79,1,9,4,3,2,16774594,14312782,[-1716,-60,-1747,-74,-1714,-143,-1684,-128]],[80,1,9,4,3,2,16774594,14312782,[-1747,-74,-1803,-100,-1771,-169,-1714,-143]]]},nesr:{o:[-58669,75436],l:[[0,0,4.3,0,0,0,16775388,11416073,[97,-21,-32,244,-190,168,-61,-98,-16,-76,-13,-82,53,-50,50,-43]],[1,0,3,0,0,0,16775388,11416073,[175,-4,262,40,86,393,11,419,-361,233,-381,183,-200,-179,-118,-138,-270,165,18,309]],[5,1,18.5,0,1,2,16775388,8225156,[21,19,53,-50,-13,-82,-46,-13]],[6,1,28,0,4,4,16775388,8225156,[6,-69,32,-57,41,-28,29,-3,2,6,-23,-5,-34,-34,-21,-59]],[7,1,32,0,1,1,4597022,8225156,[-5,-33,-2,-38,4,-40,12,-36,12,-27,8,-23,0,-23,-3,-25]],[8,1,31.5,0,4,1,0,8225156,[-2,-27,-3,-34,3,-38,11,-34,10,-27,4,-23]],[9,1,6,0,6,3,16775388,11416073,[175,-4,262,40,86,393,18,309]],[10,1,6,0,6,3,16775388,11416073,[-118,-138,-200,-179,-381,183,-270,165]],[11,1,6,0,6,3,16775388,11416073,[11,419,18,309,-270,165,-361,233]],[12,1,6,0,6,3,16775388,11416073,[-381,183,-361,233,-270,165]],[13,1,6,0,6,3,16775388,11416073,[86,393,11,419,18,309]],[14,1,14,0,2,5,16775388,11416073,[-64,-92,94,-15,-32,244,-190,168]],[15,1,14,0,3,5,16775388,11416073,[-61,-98,97,-21,31,115,-127,38]]]},nesf:{o:[-58496,75273],l:[[0,0,4.3,0,0,0,16052714,2364692,[-164,-207,-81,-164,-63,-197,-42,-211,-19,-200,-19,-183,101,-119,80,-78,169,-31,146,10,156,19,167,38,169,63,160,86,143,102,118,110,95,108,73,150,-17,102,-34,133,-154,69,-167,78,-190,66,-190,41,-178,17,-260,-26]],[1,0,4,0,2,1,0,0,[37,226,114,282,71,340,-5,284]],[5,1,18,0,3,5,16052714,0,[-19,-183,101,-119,-29,124,-149,59]],[6,1,18,0,3,5,16710644,0,[-237,-68,95,108,118,110,143,102,160,86,169,63,167,38,156,19,146,10,-186,-165]],[7,1,11,0,3,2.5,16710644,0,[-260,-26,73,150,169,-31,-164,-207]],[8,1,25,15,4,6,16710644,0,[-60,-64,-24,-75,14,-54,25,-17,4,21,-33,31,-71,11,-81,-27]],[9,1,29,20,1,1,16710644,0,[-41,-38,-27,-42,-13,-35,-8,-20,-16,-6,-30,-1,-45,-9,-49,-24]],[10,1,32.5,22,5,4,0,0,[-35,-16,-37,-23,-34,-29,-28,-30,-22,-27,-20,-21,-23,-15,-30,-13]],[11,1,10,0,3,1.5,16710644,0,[-19,-174,-19,-200,-42,-211,-63,-197,-190,41,-190,66,-167,78,-146,64]],[12,1,18,0,3,5,0,2364692,[-29,124,-34,133,-154,69,-149,59]]]},nest:{o:[-58515,75231],l:[[0,0,4.3,0,1,0,0,0,[62,-11,-7,-50,-43,16,-21,30]],[2,1,11,0,0,0,0,0,[-5,-44,57,-10,24,50,-39,15]],[3,1,15,10.75,1,4,16704991,12172994,[-7,-50,-43,16,25,55,62,-11]]]},ruz:{o:[-179122,112290],l:[[0,0,4.3,0,0,0,0,0,[1075,-692,1199,-679,1188,-573,1064,-586]],[1,0,4.3,0,0,0,0,0,[-1196,-151,-1099,-125,-1149,67,-1247,41]],[2,0,4.3,0,0,0,0,0,[753,-748,891,-750,892,-660,754,-658]],[3,0,4.3,0,0,0,0,0,[-78,-974,12,-972,10,-853,-81,-855]],[4,0,4.3,0,0,0,0,0,[638,-1058,632,-830,712,-828,718,-1056]],[5,0,4.3,0,0,0,0,0,[-58,-167,105,-156,100,-85,306,-71,293,106,89,92,81,204,-101,191,-92,65,-299,51,-288,-104,-63,-88]],[6,0,4.3,0,0,0,0,0,[-641,245,-622,184,-584,124,-535,78,-478,46,-419,31,-355,27,-297,29,-299,51,-355,48,-419,50,-471,64,-525,92,-570,136,-603,191,-622,248]],[7,0,4.3,0,0,0,0,0,[297,54,379,63,436,79,481,98,538,144,585,214,613,280,615,406,561,406,561,282,528,213,489,169,451,144,408,125,293,106]],[8,0,7.6,0,3,0,0,0,[746,1190,564,1191,561,406,742,405]]]},lida:{o:[-148147,-932],l:[[4,0,12,0,0,0,0,0,[-560,380,100,350,150,-150,160,-270,160,-330,170,-460,40,-470,-750,-480,-710,190,-710,260,-700,390]]]},kam:{o:[-254091,159871],l:[[0,0,29.4,0,0,0,0,16768685,[36,67,60,44,71,14,69,-14,57,-38,33,-57,-1,-65,-29,-58,-49,-44,-67,-14,-70,7,-60,42,-33,68,5,76]],[3,1,31,29,1,1.26,0,15790320,[-22,39,-31,30,-37,18,-39,5,-36,-8,-30,-19,-20,-28,-7,-33,6,-34,18,-30,29,-22,37,-11,41,1,40,14,35,27,27,37,16,43,3,46,-10,45]],[4,1,30.8,29.4,0,0,0,16768685,[-68,-8,-58,-7,-52,-22,-61,-28]],[5,1,30.8,29.4,0,0,0,16768685,[-68,23,-57,20,-59,3,-70,2]],[6,1,30.8,29.4,0,0,0,16768685,[-54,50,-46,43,-55,29,-64,32]],[7,1,30.8,29.4,0,0,0,16768685,[-28,70,-24,61,-38,51,-45,59]],[8,1,30.8,29.4,0,0,0,16768685,[5,76,4,66,-13,64,-16,74]],[9,1,30.8,29.4,0,0,0,16768685,[36,67,31,58,15,64,17,74]],[10,1,30.8,29.4,0,0,0,16768685,[60,44,51,38,47,45,40,51,47,59]],[11,1,30.8,29.4,0,0,0,16768685,[71,14,61,13,56,29,66,33]],[12,1,30.8,29.4,0,0,0,16768685,[67,-19,58,-15,61,1,71,1]],[13,1,30.8,29.4,0,0,0,16768685,[50,-45,43,-37,54,-24,62,-29,57,-38]],[14,1,30.8,29.4,0,0,0,16768685,[24,-61,21,-51,36,-44,42,-52]],[15,1,30.8,29.4,0,0,0,16768685,[-6,-64,-5,-54,12,-54,14,-63,-1,-65]],[16,1,30.8,29.4,0,0,0,16768685,[-34,-55,-29,-47,-13,-53,-15,-63]],[17,1,30.8,29.4,0,0,0,16768685,[-56,-36,-47,-31,-36,-42,-41,-51]],[18,1,29.4,0,0,0,0,16768685,[36,67,60,44,71,14,69,-14,57,-38,33,-57,-1,-65,-29,-58,-49,-44,-67,-14,-70,7,-60,42,-33,68,5,76]]]},kurg:{o:[22002,-13291],l:[]},red:{o:[-916,387],l:[[0,0,4.3,0,3,0,0,12599552,[-114,331,-130,301,24,218,-50,85,-57,89,-113,-14,-101,-21,-146,-101,-153,-136,-150,-161,-144,-178,-135,-193,-123,-207,-106,-219,-89,-227,-72,-231,-50,-232,-29,-228,-4,-215,20,-192,64,-112,73,-117,129,-14,119,-8,144,38,176,20,241,139,181,171,191,190,83,250,72,230]],[2,1,25,0,3,3,0,12599552,[-57,89,129,-14,73,-117,-113,-14]],[3,1,36,0,1,8,0,8933951,[-119,-116,-94,-129,-79,-102,-104,-88]],[4,1,50,0,3,0,0,12599552,[147,111,208,77,176,20,116,53]],[5,1,36,0,1,8,0,8933951,[-36,-161,-11,-175,4,-147,-21,-134]],[6,1,25,0,3,3,0,12599552,[164,140,62,-44,-46,16,56,200]],[7,1,21.13,0,3,9.7,8933951,8933951,[-107,-123,-24,-168,-16,-154,-99,-108]],[8,1,21.13,0,6,10.67,8933951,8933951,[-32,-182,-65,-145,-22,-170]],[9,1,21.13,0,6,10.67,8933951,8933951,[-116,-130,-65,-145,-112,-120]],[10,1,21.13,0,6,10.67,8933951,8933951,[-118,-143,-65,-145,-116,-130]],[11,1,21.13,0,6,10.67,8933951,8933951,[-116,-157,-65,-145,-118,-143]],[12,1,21.13,0,6,10.67,8933951,8933951,[-111,-169,-65,-145,-116,-157]],[13,1,21.13,0,6,10.67,8933951,8933951,[-103,-180,-65,-145,-111,-169]],[14,1,21.13,0,6,10.67,8933951,8933951,[-93,-188,-65,-145,-103,-180]],[15,1,21.13,0,6,10.67,8933951,8933951,[-81,-194,-65,-145,-93,-188]],[16,1,21.13,0,6,10.67,8933951,8933951,[-68,-196,-65,-145,-81,-194]],[17,1,21.13,0,6,10.67,8933951,8933951,[-54,-194,-65,-145,-68,-196]],[18,1,21.13,0,6,10.67,8933951,8933951,[-42,-190,-65,-145,-54,-194]],[19,1,21.13,0,6,10.67,8933951,8933951,[-32,-182,-65,-145,-42,-190]],[20,1,8,0,6,3,0,12599552,[170,151,191,190,83,250,62,211]],[21,1,8,0,3,3,0,12599552,[-130,301,-114,331,72,230,56,200]],[22,1,14.07,0,0,1.5,0,8933951,[20,-192,-4,-215,-29,-228,-50,-232,-72,-231,-89,-227,-106,-219,-123,-207,-135,-193,-144,-178,-150,-161,-153,-136,-146,-101]],[23,1,25,0,3,3,0,12599552,[-3,-161,4,-147,-104,-88,-112,-102]],[24,1,25,0,3,3,0,12599552,[164,140,170,151,62,211,56,200]],[25,1,25,0,3,3,0,12599552,[4,-147,62,-44,-46,16,-104,-88]]]},rat:{o:[-353,-397],l:[[0,0,4.3,0,2,0,0,0,[129,77,-39,160,-106,120,-153,143,-202,48,-122,9,-155,-59,28,-148,62,-80,147,-122,195,-29,143,-3]],[1,1,32,0,1,4.5,0,3481112,[-36,-40,-30,-28,-19,-34,-24,-45]],[2,1,15,0,3,4,0,7512668,[-122,9,-155,-59,28,-148,62,-80]],[3,1,15,0,2,4,0,7512668,[-202,48,147,-122,195,-29,-153,143]],[4,1,28,0,4,2,0,3481112,[-83,-56,-46,18,27,-19,-9,-93]],[5,1,5,0,0,0,0,7512668,[-39,160,-106,120,143,-3,129,77]]]},pp:{o:[-640,-524],l:[[0,0,4.3,0,0,0,0,0,[-136,268,-100,254,-116,214,-151,228]],[1,0,4.3,0,0,0,0,0,[-193,-54,-183,-13,-207,-7,-175,118,-151,112,-141,153,-100,143,-104,129,138,68,129,35,150,28,166,14,176,-4,179,-25,177,-39,173,-50,159,-67,142,-78,122,-82,101,-79,92,-113,-149,-52,-153,-64]],[2,0,4.3,0,0,0,0,0,[-281,-68,-141,-247,-213,-303,-354,-125,-362,9,-288,18]]]},duh:{o:[-348,-558],l:[[0,0,4.3,0,0,0,16052714,0,[-117,-156,-53,-136,-58,-118,161,-50,148,-8,169,24,158,61,121,77,108,118,-21,80,-111,50,-116,68,-181,48]],[1,0,10,0,2,2,16052714,8765829,[-71,-506,363,-381,334,-278,290,-290,243,-123,290,-109,263,-17,89,-72,160,-320,30,-357,-5,-240,-27,-246,-39,-204,29,-185,4,-99,-58,-118,-53,-136,-167,-173]],[2,0,2,0,0,0,0,0,[-235,-206,-229,-231,-204,-224,-210,-199]],[3,0,5,0,6,2,0,8225156,[-21,80,-30,115,24,132,44,129,61,117,69,107]],[17,1,16,0,6,3,0,8765829,[169,24,148,-8,134,34]],[18,1,16,0,6,3,0,8765829,[158,61,134,34,121,77]],[19,1,16,0,6,3,0,8765829,[169,24,134,34,158,61]],[20,1,10,0,6,2,0,8765829,[99,70,108,118,121,77]],[21,1,10,0,6,2,0,8765829,[-98,9,99,70,108,118,-21,80,-111,50]],[22,1,10,0,6,2,0,8765829,[125,-15,161,-50,148,-8]],[23,1,13.5,12.8,0,0,0,3481112,[-59,-133,-114,-150,-174,44,-120,61,-103,7,-147,-7,-121,-92,-76,-78]],[24,1,16,0,3,0,0,8765829,[148,-8,-121,-92,-147,-7,121,77]],[25,1,26.5,23.5,4,1,0,3481112,[-109,-106,-110,-111,-106,-125,-102,-128,-96,-129,-83,-125,-79,-116,-83,-103,-92,-98,-105,-102]],[26,1,26.5,23.5,4,1,0,3481112,[-154,28,-150,14,-141,11,-128,15,-123,23,-131,40,-141,40,-150,37]],[27,1,19.3,13.5,0,0,0,3481112,[-107,9,-156,-6,-171,43,-122,58]],[28,1,23.5,19.3,0,0,0,3481112,[-70,-127,-108,-138,-119,-101,-81,-89]],[29,1,19.3,13.5,0,0,0,3481112,[-62,-131,-112,-147,-128,-96,-77,-81]],[30,1,30.7,23.5,1,3,0,3481112,[-131,22,-143,18,-147,30,-135,34]],[31,1,23.5,19.3,0,0,0,3481112,[-114,13,-152,1,-164,39,-126,50]],[32,1,30.7,23.5,1,3,0,3481112,[-87,-118,-99,-122,-103,-109,-90,-106]],[33,1,19.3,13.5,3,0,0,3481112,[-125,-79,-132,-81,-150,-24,-143,-22]],[34,1,12.8,8.5,0,0,0,3481112,[-56,-134,-116,-153,-178,46,-118,65]],[35,1,8.5,0,0,0,0,3481112,[-53,-136,-117,-156,-181,48,-116,68]],[36,1,10,0,6,2,0,8765829,[-58,-118,161,-50,125,-15,-71,-77]]]},opera:{o:[5,-1158],l:[[0,0,4.3,0,0,0,16776168,8225156,[492,-301,613,-226,694,-356,492,-482,461,-432,190,-601,219,-648,11,-777,-73,-643,54,-564,-67,-370,-189,-446,-260,-333,-390,-414,-452,-314,-345,-247,-371,-199,-391,-143,-401,-93,-406,-46,-449,-49,-449,-2,-405,-4,-401,34,-390,89,-372,140,-349,184,-325,221,-362,247,-333,284,-299,254,-267,287,-347,414,-207,501,-127,372,-88,385,-100,427,-57,436,-50,393,-11,398,44,399,108,391,159,377,201,360,218,396,258,374,238,341,273,318,314,284,351,246,382,206,480,267,542,167,417,89,489,-26,368,-101]],[1,1,38,0,0,0,0,0,[-180,-144,-117,-244,-50,-203,88,-425,161,-380,134,-337,269,-253,296,-296,367,-252,228,-29,293,12,231,111]],[2,1,9,0,0,0,0,0,[-452,-314,-390,-414,542,167,480,267]],[3,1,20,0,0,0,0,0,[-345,-247,-282,-347,-260,-333,-189,-446,-67,-370,54,-564,-73,-643,11,-777,219,-648,190,-601,461,-432,492,-482,694,-356,613,-226,492,-301,368,-101,489,-26,417,89,445,106,382,206]],[4,1,38,0,0,0,0,0,[-180,-144,231,111,215,135,193,159,169,179,127,204,102,214,71,222,34,226,2,225,-44,216,-63,209,-92,195,-123,175,-163,136,-190,95,-212,41,-216,-12,-216,-35,-206,-88,-194,-118]],[5,1,25,0,0,0,0,0,[294,151,272,181,244,212,213,238,187,256,159,272,127,285,87,296,38,302,-4,302,-34,298,-64,291,-128,265,-169,239,-200,212,-222,188,-241,162,-258,133,-274,99,-286,60,-293,20,-295,-9,-294,-39,-289,-74,-280,-110,-264,-150,-245,-185]],[6,1,42,0,0,0,0,0,[257,-160,231,-116,31,-237,58,-280]],[7,1,20,0,0,0,0,0,[-323,-234,353,188,326,225,292,261,254,293,273,318,238,341,201,360,159,377,149,347,101,360,42,368,-9,368,-11,398,-50,393,-88,385,-127,372,-112,347,-159,327,-210,296,-250,264,-267,287,-299,254,-325,221,-349,184,-325,170,-346,129,-364,81,-375,30,-401,34,-405,-4,-406,-46,-401,-93,-375,-88,-365,-135,-347,-188]],[8,1,9,0,0,0,0,0,[-345,-247,382,206,351,246,314,284,273,318,238,341,258,374,218,396,201,360,159,377,108,391,44,399,-11,398,-50,393,-57,436,-100,427,-88,385,-127,372,-207,501,-347,414,-267,287,-299,254,-333,284,-362,247,-325,221,-349,184,-372,140,-390,89,-401,34,-405,-4,-449,-2,-449,-49,-406,-46,-401,-93,-391,-143,-371,-199]],[9,1,42,0,0,0,0,0,[-93,-189,-120,-146,-183,-185,-156,-229]],[10,1,42,0,0,0,0,0,[234,13,209,52,271,91,296,51]],[11,1,25,0,0,0,0,0,[492,-412,358,-197,33,-400,167,-615]],[12,1,31,0,0,0,0,0,[88,-425,103,-449,382,-276,367,-252,296,-296,269,-253,134,-337,161,-380]]]},gfar:{o:[-245888,18228],l:[[0,0,3.5,0,3,.5,16052714,6151126,[-272,-114,-325,-126,-324,-134,-271,-121]],[1,0,2,0,0,0,16052714,12557960,[-304,13,-326,8,-339,58,-316,63]],[2,0,2,0,6,2,12172994,12557960,[-304,13,-304,-2,-307,-16,-322,-41,-342,-28,-330,-10,-326,8]],[3,0,8.5,0,0,0,16052714,6151126,[-20,-326,-31,-285,89,-255,188,-227,317,-118,311,-87,153,-129,140,-76,312,-31,271,135,277,150,278,171,274,188,268,202,256,215,244,223,209,235,254,245,232,337,-350,198,-271,-121,73,-38,100,-141,-58,-180,-81,-89,-320,-148,-261,-387]],[8,1,26.5,0,4,2,0,0,[135,260,124,258,119,248,121,238,130,233,141,235,146,245,144,255]],[9,1,28,0,5,10,0,0,[127,253,124,248,126,241,131,238,137,240,141,245,139,252,133,255]],[10,1,26.5,0,4,2,0,0,[182,69,171,67,166,57,168,47,178,41,188,44,194,54,191,64]],[11,1,18,0,6,3,16710644,0,[-266,218,-40,272,-18,180,-244,126]],[12,1,31,0,3,5,16710644,0,[209,235,244,223,256,215,268,202,274,188,278,171,277,150,271,135,263,123,241,101,-286,-28,-319,108]],[13,1,31,0,3,5,0,0,[167,-15,89,303,-40,272,37,-46]],[14,1,47,20,1,2,16710644,0,[46,116,59,109,74,112,82,125,79,141,66,149,50,145,42,132]],[15,1,52,22,5,11,0,0,[57,135,54,130,55,123,61,120,67,122,71,127,69,134,63,137]],[16,1,33,0,1,3,16052714,0,[-265,-112,-284,-35,-203,-15,-185,-92]],[17,1,33,0,1,3,16052714,0,[-190,-88,-262,-106,-278,-38,-207,-21]],[18,1,39,0,1,2,16052714,0,[-197,-85,-211,-27,-272,-42,-258,-100]],[19,1,55,0,5,12,0,0,[-245,-62,-243,-70,-236,-74,-228,-72,-224,-65,-225,-57,-233,-53,-241,-55]],[20,1,50,44.7,1,4,16052714,0,[-254,-94,-203,-82,-215,-33,-266,-45]],[21,1,22,0,1,3,0,0,[-328,106,-231,129,-253,221,-350,198]],[22,1,33,0,1,3,16052714,0,[-321,115,-340,192,-260,212,-241,134]],[23,1,33,0,1,3,16052714,0,[-247,138,-318,121,-334,189,-263,206]],[24,1,39,0,1,2,16052714,0,[-253,141,-267,200,-328,185,-314,127]],[25,1,50,44.7,1,4,16052714,0,[-310,133,-259,145,-271,194,-322,181]],[26,1,55,0,5,12,0,0,[-301,165,-299,157,-292,153,-284,155,-280,162,-282,170,-289,174,-297,172]],[27,1,49,0,5,3.5,16052714,0,[-250,-88,-209,-78,-219,-39,-259,-49]],[28,1,49,0,5,3.5,16052714,0,[-306,139,-266,149,-275,188,-316,178]],[29,1,38,0,3,2,0,0,[-298,-12,-290,-10,-315,89,-323,88]],[30,1,30,0,1,.5,16052714,0,[-284,-35,-321,115,-316,116,-280,-34]],[31,1,42,15,4,10,16710644,0,[8,85,52,60,105,73,132,117,117,173,74,198,20,185,-6,141]],[32,1,19,0,1,5,0,0,[85,165,219,197,187,327,53,294]],[33,1,19,0,1,5,0,0,[264,9,233,137,100,105,132,-23]],[34,1,26,0,1,1.5,16710644,0,[116,234,129,226,145,230,153,243,149,259,136,267,120,263,112,249]],[35,1,22,0,4,7,16710644,0,[92,213,124,195,165,205,185,238,174,279,141,299,100,288,81,255]],[36,1,26,0,1,1.5,16710644,0,[163,43,176,35,192,39,200,52,196,68,183,76,167,72,160,58]],[37,1,28,0,5,10,0,0,[175,62,171,56,173,50,178,47,185,48,188,54,186,60,181,64]],[38,1,22,0,4,7,16710644,0,[139,22,171,4,212,14,232,47,221,88,188,107,147,97,128,64]],[39,1,18,0,6,3,16710644,0,[-187,-101,37,-46,15,45,-210,-9]],[40,1,22,0,1,3,0,0,[-271,-121,-175,-98,-197,-6,-293,-30]],[41,1,13,0,1,4,0,0,[-261,-387,-20,-326,-81,-89,-320,-148]]]},gkol:{o:[-246732,18169],l:[[0,0,10.899999999999999,0,3,0,0,8225156,[15,-72,-189,-88,-200,51,4,67,6,62,15,57,21,44,21,36,18,28,25,25,32,16,37,5,37,-7,33,-18,26,-28,23,-29,30,-42,26,-56,22,-62,15,-65]]]},gold:{o:[-246455,18323],l:[[0,0,4.3,0,0,0,0,0,[283,182,323,116,391,156,351,223]],[1,0,9,0,0,0,0,0,[-196,157,-385,35,-367,14,-245,95,-184,130]],[2,0,16,0,3,4.5,16704991,12997694,[-74,179,-35,88,80,136,43,226]],[3,0,6,0,0,0,0,0,[43,226,57,190,155,213,238,206,188,245,178,248,156,250]],[4,0,.01,0,0,0,0,0,[184,249,180,259,181,266,189,276,204,279,214,273,305,195,283,182,323,116,345,129,318,27,292,40,301,115,283,158,273,176]],[5,0,9,0,0,0,0,0,[152,288,84,273,79,292,61,287,66,268,27,258,20,276,2,269,9,251,-27,238,-35,256,-52,249,-44,231,-89,213,-74,179,43,226,156,250,178,248,188,245,273,176,351,223,284,287,247,262,230,273,235,292,217,296,212,277,171,285,173,305,155,307]],[6,0,5,0,2,2,0,12172994,[-103,-528,-188,-491,-148,-402,-63,-442]],[7,0,5,0,2,2,0,12172994,[-45,-236,-169,-163,-129,-94,-5,-168]],[8,0,4.3,0,0,0,0,0,[292,40,449,-33,147,-688,-119,-564,-63,-442,46,-492]],[9,0,3,0,0,0,10126193,12566463,[-98,-286,-200,-347,-210,-331,-364,-424,-496,-206,-239,-51]],[21,1,10,0,0,0,0,0,[292,40,301,115,296,128,310,137,323,116,345,129,318,27]],[22,1,10,0,0,0,0,0,[294,165,283,158,273,176,283,182]],[23,1,9,0,6,.5,0,12997694,[-74,179,-89,213,27,258,84,273,152,288,230,273,247,262,205,232,188,245,178,248,156,250,43,226]],[24,1,10,0,6,1,0,12172994,[305,195,351,223,284,287,253,240]],[25,1,10,0,6,1,0,12172994,[253,240,284,287,236,254]],[26,1,10,4,0,0,0,0,[296,128,310,137,294,165,283,158]],[27,1,10,0,0,0,0,0,[273,176,305,195,209,277,199,279,189,276,181,266,180,259,184,249]],[28,1,.01,0,0,0,0,0,[-54,131,-164,84,-228,231,-211,238,-195,202,-119,235,-134,270,-117,278]],[29,1,15,9,3,3,13746356,8085080,[70,-439,228,-513,300,-357,142,-284]],[30,1,12,0,2,3,13746356,8085080,[449,-33,292,40,46,-492,-63,-442,-119,-564,147,-688]],[31,1,4,0,0,0,16776427,0,[283,182,294,165,362,205,351,223]],[32,1,4,0,0,0,16776427,0,[323,116,310,137,378,178,391,156]],[33,1,10,4,0,0,16776427,0,[283,182,351,223,391,156,323,116]],[34,1,23,4,5,10,0,14803425,[340,147,355,157,359,173,349,188,333,191,318,182,315,166,325,151]],[35,1,16,10,1,2.5,15655137,14803425,[283,182,323,116,391,156,351,223]],[36,1,23,4,5,9,0,14803425,[319,144,307,165,313,188,332,199,354,195,367,175,362,152,342,139]],[37,1,21,0,1,4,16704991,12997694,[-164,84,-213,195,-102,242,-54,131]],[38,1,10,0,6,1,0,0,[-195,202,-203,220,-220,213,-213,195]],[39,1,10,0,6,1,0,0,[-102,242,-109,260,-127,253,-119,235]],[40,1,6,0,6,1,0,0,[-109,260,-117,278,-134,270,-127,253]],[41,1,6,0,6,1,0,0,[-203,220,-211,238,-228,231,-220,213]],[42,1,24,0,1,8,0,12997694,[-162,90,-60,134,-104,235,-206,193]],[43,1,7,0,6,1,0,0,[-27,238,-35,256,-52,249,-44,231]],[44,1,7,0,6,1,0,0,[27,258,20,276,2,269,9,251]],[45,1,7,0,6,1,0,0,[84,273,79,292,61,287,66,268]],[46,1,7,0,6,1,0,0,[171,285,173,305,155,307,152,288]],[47,1,7,0,6,1,0,0,[230,273,235,292,217,296,212,277]],[48,1,6,0,3,1,10584167,12566463,[-343,-306,-348,-216,-241,-209,-235,-299]]]},gpok:{o:[-245202,17577],l:[[0,0,14.2,0,0,0,16052714,4160090,[-206,-216,-6,-304,15,-251,27,-260,162,58,152,66,172,114,113,141,117,153,114,170,106,183,91,194,76,198,59,193,45,184,35,170,-26,197,-48,149,-60,158,-195,-161,-183,-168]],[1,0,4.3,0,0,0,0,0,[-247,145,-258,121,-236,111,-225,135]]]},vrat:{o:[168004,-147396],l:[[0,0,10.899999999999999,0,0,0,0,0,[-131,-59,151,-112,179,42,-103,95]],[1,0,4.3,0,0,0,0,0,[-186,-50,-277,-256,-258,-280,170,-357,191,-332,195,-223,191,-117,151,-112]],[2,0,10.899999999999999,0,0,0,0,0,[-457,79,-320,10,-265,120,-240,107,-105,376,-184,415,-217,349,-289,384,-371,221,-383,227]],[3,0,10.899999999999999,0,0,0,0,0,[-457,79,-518,-64,-397,-116,-339,20]],[5,1,24.099999999999998,0,0,0,0,0,[1,20,56,9,65,62,11,72]]]},vusp:{o:[167811,-147451],l:[[0,0,30.7,0,0,0,0,0,[-452,-2,-342,307,164,139,146,83,173,41,182,2,181,-41,160,-75,128,-103,84,-119,67,-172]]]},vamf:{o:[168285,-146976],l:[[0,0,4.3,0,0,0,0,0,[-277,-481,-330,-539,-237,-622,-184,-563]],[1,0,10.899999999999999,0,0,0,0,0,[-267,-340,-170,-235,-96,-295,-69,-293,-8,-341,39,-284,-13,-242,61,-161,281,-236,390,-266,484,-283,553,-345,705,-176,634,-115,622,-17,552,232,473,389,352,512,187,617,-77,672,-246,643,-306,672,-452,518,-409,496,-331,280,-254,146,-209,83,-280,6,-316,40,-332,22,-312,2,-327,-16,-311,-29,-350,-74,-276,-139,-311,-175,-365,-242]]]},gopal:{o:[234536,158902],l:[[0,0,2.65,0,0,0,0,0,[138,152,165,166,194,172,224,169,251,158,274,138,290,113,297,87,298,60,291,34,277,11,257,-8,233,-20]],[2,1,14.2,0,0,0,0,0,[-408,398,-291,462,-358,585,-475,521]],[3,1,7.6,0,0,0,0,0,[-18,-298,262,-148,202,-38,233,-20,138,152,115,139,56,246,-225,83,-203,43,-195,48,-138,-56,-157,-67,-107,-158,-89,-148,-36,-246,-44,-250]],[4,1,10.899999999999999,0,0,0,0,0,[-21,-160,173,-50,154,-13,136,-21,93,69,108,78,84,121,-106,16,-87,-18,-76,-12,-26,-109,-43,-121]],[5,1,7.6,0,0,0,0,0,[222,-745,334,-684,220,-480,110,-540]]]},gopp:{o:[234569,158690],l:[[0,0,7.6,0,3,0,15918e3,5593436,[174,131,52,84,14,182,-106,136,-70,42,-252,-28,-201,-159,-22,-89,19,-195,144,-146,103,-40,223,6]],[3,1,14.2,0,4,0,15918e3,5593436,[-54,4,-50,-19,-38,-38,-20,-53,0,-60,21,-61,41,-56,58,-44,71,-27,79,-8,79,13,74,33,62,51,45,64,23,71,0,71,-21,62,-39,47,-50,27]],[4,1,25,0,4,0,15918e3,5593436,[-123,-83,-83,-67,-106,-9,-145,-25]]]},mrat:{o:[181710,-2942],l:[[0,0,46,0,0,0,16052714,0,[197,60,97,122,29,11,25,24,15,38,1,47,-15,51,-32,50,-47,43,-60,32,-67,17,-70,0,-66,-16,-58,-31,-45,-42,-30,-47,-17,-48,-5,-46,-62,-142,35,-204]],[3,1,7.6,0,2,0,16052714,11879722,[26,-19,17,-32,-5,-46,-62,-142,35,-204,197,60,97,122,29,11,30,-6]],[4,1,46,0,4,0,16052714,2500651,[17,-32,26,-19,30,-6,29,11,25,24,15,38,1,47,-15,51,-32,50,-47,43,-60,32,-67,17,-70,0,-66,-16,-58,-31,-45,-42,-30,-47,-17,-48,-5,-46]]]},mdr:{o:[181779,-3285],l:[[0,0,10.899999999999999,0,0,0,0,0,[-171,67,-13,-189,367,46,209,301]],[1,0,4.3,0,0,0,0,0,[-140,-48,-103,-109,-74,-91,-111,-31]]]},kos:{o:[-164332,123493],l:[[8,1,8,0,3,2,0,11879722,[157,217,121,252,165,297,122,339,171,389,195,365,236,407,215,428,264,478,340,404]],[9,1,8,0,3,2,0,11879722,[-187,-152,-221,-118,-270,-168,-309,-131,-364,-187,-338,-212,-383,-259,-405,-238,-450,-284,-381,-351]],[10,1,10,0,3,0,0,11879722,[10,106,-104,-10,70,-181,91,-160,106,-174,178,-101,164,-87,185,-65]],[11,1,12,0,1,1,0,11879722,[91,-160,70,-181,93,-203,113,-182]],[12,1,12,0,1,1,0,11879722,[164,-87,185,-65,205,-85,184,-107]],[13,1,10,0,1,1,0,11879722,[-79,-270,-46,-236,-15,-267,-48,-301]],[14,1,10,0,1,1,0,11879722,[195,365,236,407,191,451,151,409]],[15,1,10,0,1,1,0,11879722,[273,37,304,70,271,102,239,70]],[16,1,10,0,1,1,0,11879722,[-383,-259,-338,-212,-383,-167,-429,-214]],[17,1,12,0,1,1,0,11879722,[-87,-27,-64,-3,-90,23,-114,-1]],[18,1,10,0,1,1,0,11879722,[-202,-137,-173,-107,-203,-78,-232,-108]],[19,1,10,0,1,1,0,11879722,[86,226,116,257,145,229,115,198]],[20,1,12,0,1,1,0,11879722,[4,64,28,88,-2,118,-26,93]],[21,1,8,0,3,2,0,11879722,[156,-37,271,80,124,223,10,106]],[22,1,8,0,3,2,0,11879722,[-104,-10,-207,-115,-60,-259,42,-154]],[23,1,6,0,0,0,0,11879722,[122,339,165,297,121,252,116,257,86,226,107,206,10,106,-2,118,-26,93,-15,82,-81,14,-90,23,-114,-1,-104,-10,-187,-94,-203,-78,-232,-108,-221,-118,-270,-168,-309,-131,-364,-187,-383,-167,-429,-214,-405,-238,-450,-284,-381,-351,-204,-169,-186,-187,-161,-160,-65,-255,-79,-270,-48,-301,-15,-267,-42,-240,42,-154,93,-203,113,-182,106,-174,178,-101,184,-107,205,-85,156,-37,250,59,273,37,304,70,271,102,260,91,157,191,167,201,154,214,340,404,264,478,215,428,191,451,151,409,171,389]]]},polo:{o:[75503,-177231],l:[[3,0,4.3,0,0,0,16052714,4160090,[-150,22,-170,9,-180,-16,-174,-41,-157,-58,-160,-96,-142,-97,-151,-193,-125,-195,-129,-240,-49,-247,-49,-265,-40,-286,-10,-296,14,-293,30,-272,32,-254,108,-261,112,-215,131,-216,140,-121,159,-122,162,-88,181,-71,190,-48,184,-24,168,-6,171,30,154,31,158,85,171,95,163,103,168,164,179,174,168,187,157,179,98,184,90,195,76,183,-25,192,-37,208,-49,197,-103,202,-112,216,-128,202,-120,189,-125,138,-136,129,-123,113,-129,55,-147,56]]]},hat:{o:[24750,-48350],l:[[2,0,4.3,0,0,0,0,0,[335,-3350,310,-3288,329,-3281,322,-3264,351,-3252,358,-3269,373,-3262,399,-3325,388,-3354,363,-3363]],[3,0,4.3,0,0,0,0,0,[-2794,293,-2681,186,-2672,195,-2588,118,-2570,138,-2502,75,-2463,117,-2484,137,-2469,153,-2506,187,-2523,169,-2575,216,-2569,223,-2593,246,-2605,233,-2630,256,-2638,248,-2675,282,-2644,316,-2713,379,-2725,362]],[4,0,4.3,0,0,0,0,0,[-2134,323,-2179,277,-2193,290,-2244,237,-2214,208,-2224,197,-2198,172,-2191,180,-2147,137,-2140,145,-2113,119,-2120,111,-2078,69,-2054,93,-2062,101,-2036,127,-2054,144,-2023,176,-2077,229,-2114,191,-2148,225,-2093,282]],[5,0,4.3,0,0,0,0,0,[-2314,8,-2400,-79,-2344,-135,-2386,-178,-2344,-219,-2302,-177,-2249,-229,-2163,-141]],[6,0,4.3,0,0,0,0,0,[-2358,-1314,-2293,-1312,-2296,-1218,-2361,-1220]],[7,0,4.3,0,0,0,0,0,[-1793,270,-2003,476,-1777,705,-1568,498]],[8,0,4.3,0,0,0,0,0,[-2794,293,-3021,521,-2951,589,-2725,362]],[9,0,4.3,0,0,0,0,0,[632,-855,683,-809,777,-914,726,-960]]]}},ul=[[-72177.9,49430.6,11.3],[-72195.4,49398.4,10.6],[-72194.8,49402.7,13.4],[-72185.1,49373.6,12.3],[-72203.3,49432.7,12],[-72155.7,49411.4,77.6],[-72175,49438.2,55.1],[-72192.5,49411.4,42.2],[-72193.8,49399.1,12.8],[-72195.8,49406,12.6],[-72194.5,49419.1,26.9],[-72188.4,49396.4,12.2],[-72194.7,49402.8,12.9],[-72203.6,49432.7,13],[-72185,49373.3,13.3],[-72153,49382.6,54.8],[-72162.1,49421.3,73],[-72176.4,49383.7,23.7],[-72137.9,49446.7,13.2],[-72122.4,49386.5,13.8],[-72131.6,49425.6,9.3],[-72122,49386.5,15.1],[-72137.8,49447.1,14.4],[-57885.6,75086.5,21.9],[-57919.7,75088.4,48.7],[-57916.9,75051.7,14.9],[-57921.1,75049,33.7],[-57934.2,75042.6,17.5],[-57905.3,75057.8,29.7],[-57925.5,75017.8,12.7],[-57927.7,75010.9,9.3],[-57928,75045.6,15.8],[-57937.6,75004.6,25.6],[-57934.8,75059.7,10.1],[-57919.4,75031.2,9.7],[-57953,74998.6,17.4],[-57927.4,75013.6,9.9],[-57944.4,75062.2,10.2],[-57939.5,75060.9,12.2],[-57923.5,75022.2,10],[-57921.4,75026.9,12.8],[-57949.1,75063.5,12],[-57957.6,75061.1,6.2],[-57953.6,75064.7,10.2],[-58020.8,75000.1,8.4],[-58017.4,75001.8,8.5],[-58033.4,75054.1,6.4],[-57959,75066.4,8.2],[-57963.3,74994.4,17.1],[-57994.6,75049.6,16.6],[-57959,75066.4,5.5],[-57959,75066.5,2.9],[-57959.2,75066.5,11.8],[-57959,75066.4,9.4],[-58015.6,75005.6,29.8],[-58013.3,75000.7,29.7],[-58025.5,74997.9,9.7],[-58003.4,75008.3,10],[-58003.4,75008.3,8.2],[-58003.4,75008.4,9.3],[-58003.3,75008.4,4.5],[-58003.3,75008.4,2.9],[-58027.8,74997.1,15.3],[-58030.5,75002.4,4.6],[-58025,74991.6,4.3],[-57985.1,74992,40.2],[-58010.8,75032.3,44.3],[-57997.9,75058,6.1],[-57972.4,75069.4,6.1],[-57984.8,75062.9,21.3],[-58034.1,75052.2,.5],[-58031.4,75053.4,.6],[-58035.4,75055,.6],[-58032.6,75056.2,.5],[-58033.4,75054.2,3.5],[-58033.4,75054.2,2.9],[-58028.7,74996.4,7],[-57967.3,75062.1,16],[-57963.3,75064.1,12.9],[-57985.7,75053.7,17.4],[-57976,75058.2,17.3],[-58008.5,75005.9,8.3],[-58012.8,75003.9,9.5],[-58673.6,75443.3,34.2],[-58674.9,75448,64.3],[-58668.6,75432.9,10.1],[-58668.6,75432.9,7.5],[-58668.6,75432.9,1.8],[-58668.6,75433,1.5],[-58655,75455.5,39.7],[-58693.9,75436.2,36.2],[-58686.1,75465.2,37.9],[-58701.5,75455.9,11.1],[-58664.1,75472.4,11],[-58673.8,75443.6,33.6],[-58670.5,75436.9,22.4],[-58500.5,75270,42.9],[-58498.4,75270.1,30.7],[-58499.4,75270.3,40.6],[-58500.5,75270.2,42.9],[-58498.8,75270.8,10.6],[-58498.8,75270.9,4.1],[-58498.8,75270.9,1.7],[-58506.4,75266.4,28.9],[-58505.1,75282.6,12.5],[-58514,75230,10.5],[-58514.1,75231.3,9.6],[-58514,75231.3,10.5],[-179121.6,112291.9,60.5],[-179168.9,112303.8,34.4],[-179076.6,112313,35.2],[-179056.6,112369.8,78.6],[-148167.2,-929.4,72.6],[-254090.9,159871.6,14.1],[-254090.9,159871.6,8],[-254097,159869.3,2.1],[-254097.3,159872.3,2.1],[-254096.5,159875,2.1],[-254094.4,159877.1,2.1],[-254091.5,159878,2.1],[-254088.4,159877.6,2.1],[-254086,159875.9,2.1],[-254084.6,159873.3,2],[-254084.5,159870.1,2],[-254085.7,159867.6,2.1],[-254087.8,159865.8,2.1],[-254090.6,159865.1,2],[-254093.3,159865.5,2.1],[-254095.6,159866.9,2],[-254090.9,159871.6,14.1],[-911.6,392,56.3],[-915.2,385.6,24.2],[-925.9,376.2,4.1],[-899.8,393.6,9.2],[-917.6,371.6,4.1],[-910.1,394.8,24.4],[-922.1,373.2,9.1],[-920.3,370.7,4.3],[-925,373.8,5.1],[-925.1,373.3,5.3],[-925.1,372,5.3],[-925,371.3,5.1],[-924.8,370.8,4.6],[-924.4,370.4,4.3],[-923.9,370.1,4.9],[-923.3,370,5.1],[-922.1,370,5.1],[-921.3,370.1,4.9],[-920.8,370.3,4.5],[-903.3,407.1,12.9],[-918.9,413.6,20.2],[-922.6,370.4,17.3],[-921.4,374.6,11.6],[-904.7,404.6,11.4],[-918.1,380.5,16.6],[-353.3,-396.4,39.7],[-355.7,-400.6,1.7],[-357.6,-403.9,21.7],[-353.3,-395.9,39.7],[-355.8,-400.7,11.1],[-351.1,-389.1,24.9],[-641.4,-522,38.6],[-348.6,-559.9,35],[-332.8,-556.7,4.2],[-334,-552.4,4.3],[-332.8,-553.7,3.7],[-337,-548.6,4.8],[-348.1,-551.6,21.9],[-333.7,-560.9,4.2],[-359.6,-562.4,21.1],[-347.9,-558.7,29.5],[-357.4,-569.3,3.1],[-361.8,-555.4,3.1],[-361.9,-555.4,6.4],[-357.4,-569.3,4.9],[-357.5,-569.4,6.6],[-361.9,-555.4,1.6],[-361.9,-555.4,5],[-357.5,-569.4,1.6],[-361.7,-563.1,5.9],[-359.7,-562.4,21.8],[-359.7,-562.4,22.4],[-343.5,-564.6,23.2],[17.1,-1171.8,127.8],[14.4,-1173.7,54.7],[9.5,-1165.3,99.4],[22.5,-1186.5,103.9],[5.8,-1153.9,44.7],[4.9,-1152.1,58.9],[19.4,-1177.8,22.6],[2.3,-1149.8,75.9],[1.7,-1145.3,83.1],[-8.8,-1176.7,9],[30.3,-1152.8,8.7],[31.3,-1198.6,45.9],[28.5,-1193,29.4],[-245889.6,18225.5,72.4],[-245874.7,18252.7,2.7],[-245874.7,18252.7,1.7],[-245870,18233.5,2.8],[-245902.2,18247.9,24.8],[-245890,18238.4,59.7],[-245881.6,18240.9,34.9],[-245881.8,18240.9,4],[-245881.7,18240.9,1.7],[-245911.4,18221.7,9.9],[-245911.4,18221.7,8.8],[-245911.4,18221.7,7.5],[-245911.4,18221.7,2.1],[-245911.4,18221.7,6.3],[-245917,18244.4,11.9],[-245917,18244.4,9.9],[-245917,18244.4,8.7],[-245917,18244.4,7.5],[-245917,18244.4,6.3],[-245917,18244.4,2.1],[-245911.4,18221.7,5],[-245917.1,18244.4,5],[-245918.6,18231.9,10.1],[-245918,18232.1,15.1],[-245881.7,18240.9,13.8],[-245874.4,18252.6,16.6],[-245869.8,18233.7,16.4],[-245874.7,18252.7,4.1],[-245874.7,18252.7,10.4],[-245870,18233.6,4.1],[-245870,18233.6,1.7],[-245870,18233.6,10.4],[-245896.6,18225.2,24.7],[-245911.4,18221.7,11.8],[-245905,18204.2,30],[-246740.1,18168,23.7],[-246421.3,18340,10.8],[-246483.4,18331.6,20.1],[-246454.7,18338.7,15.4],[-246440.9,18345,19.5],[-246428.7,18338.3,25.2],[-246441.9,18347.2,44],[-246467.5,18276.5,12.6],[-246463.7,18306.5,16.4],[-246438.5,18290.6,72.8],[-246484.7,18299.3,39.8],[-246423.1,18331.2,11],[-246426.6,18340,2.4],[-246447.1,18346.4,33.6],[-246424.8,18347.1,9.8],[-246429,18349.4,4.8],[-246425.3,18337.7,3.7],[-246430.7,18345.8,12.5],[-246469.1,18341.1,19.4],[-246436.5,18283.2,23],[-246438.5,18290.6,72.8],[-246422.7,18342.4,7.9],[-246419.9,18337.7,8.1],[-246421.3,18340,10.8],[-246421.3,18339.9,4.4],[-246421.3,18340,10.8],[-246421.3,18339.9,6],[-246468.3,18339.3,15.9],[-246475.7,18343.8,2.5],[-246466.4,18347.8,2.5],[-246467.1,18349.6,2.5],[-246476.5,18345.6,2.5],[-246468.3,18339.3,14.6],[-246458.9,18347.4,2.5],[-246453.5,18349.4,2.5],[-246447.7,18351,2.4],[-246438.7,18352.6,2.2],[-246432.6,18351.5,2.3],[-246484.1,18297.3,11.3],[-245203.7,17571.7,50.2],[168006.4,-147396.8,31],[168007.3,-147391.9,6.4],[167797.5,-147444.2,63.4],[168259.3,-147031.1,14.6],[168297.7,-146959.6,115.7],[234557.8,158909.6,19.2],[234497.7,158951.2,18.7],[234537.9,158899.4,54.4],[234539.4,158900.1,28.1],[234558.2,158840.8,26.5],[234567.6,158689.4,47.5],[234570.3,158690.5,13.3],[234557.6,158685.4,7.4],[181716.4,-2946.1,32.6],[181716.8,-2946.1,32.6],[181708,-2941.8,10],[181788.8,-3279.4,53.8],[181768.3,-3292,7.8],[-164308.9,123527.8,26.1],[-164363.8,123469.6,26.3],[-164327.9,123489.3,28.9],[-164322.8,123474.9,4.3],[-164313.5,123484.4,4.2],[-164336.7,123466.2,6.5],[-164312.6,123533.8,8.6],[-164304.8,123500,6.5],[-164370.3,123471.7,9.2],[-164340.9,123492.8,5],[-164352.2,123482.3,5.9],[-164320.4,123515.8,5.9],[-164331.9,123502.1,5.4],[-164317.9,123502.3,26.1],[-164340.2,123479.6,24.9],[-164337.5,123499.4,82.9],[75503.5,-177235,51.2],[-148176,-936.5,92],[-148137,-972,14],[-148210.5,-899.5,15],[-148182.5,-943,79],[-148167.5,-929.5,73]];var u2=[0,1,2,3].map(c=>{let e=c/4;return[(1-e)**3/6,(3*e**3-6*e*e+4)/6,(-3*e**3+3*e*e+3*e+1)/6,e**3/6]});var dl=new Map;for(let[c,e,t]of ul){let n=Math.round(c/40)+","+Math.round(e/40);(dl.get(n)||dl.set(n,[]).get(n)).push([c,e,t])}var p2=20037600/Math.PI,m2=Math.PI/180;var tu=4e3,nu=10,g2=tu*nu;var T2=new Wi,S2=new U,E2=new De;var cs=384,ru=.125,N2=new Float32Array(cs*cs),F2=new Uint8Array(cs*cs*2);var ou=cs*ru/2-1;var pl={uGrH:{value:.3},uCarA:{value:new j(1,0,0,0)},uCarP:{value:new M},uGrC:{value:new C}};var cu=(c,e,t)=>new M(c,e,t),H2=cu(0,1,0),ml=c=>c===7?6:c===8?7:c===1?1:c===3?2:c===4?3:c===5?4:c===6?5:0;var uu=new qt(58,1,.12,16e3),Zo=new Bn,qp=new Bn;var Xp=new qt,vl={scale:1,refl:.5,far:4200,traffic:70,ao:!0,mb:!0,peds:90,name:"high"};var Yp=new Ue(new Hn(100,40,24),null);var Zp=new C;var Qp=new M;var Kp=new mi;var gl=new gi(2,2);var jp=new M(1e9,1e9,380),Jp=new Bn;function du(c){let e=new ns;e.index=gl.index,e.setAttribute("position",gl.attributes.position);for(let t of["iA","iB","iC"]){let n=new bt(new Float32Array(c*4),4);n.setUsage(jc),e.setAttribute(t,n)}return e.instanceCount=0,e}var pu=[[27,1.15,.82,.52,1.6],[27,1.25,.92,.62,1.8],[19,1.1,.74,.42,1.25],[1,0,0,0,0],[9,1.2,.72,.34,.55],[8,1.15,.85,.6,.42]];function mu(c){let e=c.length/5,t=du(e),n=t.attributes.iA.array,i=t.attributes.iB.array,s=t.attributes.iC.array;for(let r=0;r<e;r++){let o=r*4,a=r*5,l=c[a+3],f=pu[l],h=l<2?2.6:l===2?.9:0;n[o]=c[a]+Math.cos(c[a+2])*h,n[o+1]=c[a+1]+Math.sin(c[a+2])*h,i[o]=i[o+1]=f[0],s[o]=f[1]*f[4],s[o+1]=f[2]*f[4],s[o+2]=f[3]*f[4]}return t.instanceCount=e,t}var gu=!0;var xu={};var vu=new U,yu=new ge,Mu=new M,bu=new M,wu=new M(0,1,0),Qo=(c,e,t,n,i=1,s=i,r=i)=>vu.compose(Mu.set(c,e,t),yu.setFromAxisAngle(wu,-n),bu.set(i,s,r)),$p=new ge,em=new M(0,0,1),tm=new M(1,0,0);var nm=new M,im=new M,sm=new M;var rm=new U,om=new U().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),am=new U,cm=new M,lm=new M,fm=new M;var ls={ld:()=>vl.ld||1,grass:pl,parked:[],solids:[],vel:{value:new M},done:0,total:1,trees:[],mood:"evening",mats:xu,beforeMirror:null,afterMirror:null,blurK:1};ls.dropLamp=(c,e)=>{let t=c.lamps,n=t[e+3],i=n===2?"poles2":"poles",s=n===2?a=>a===2:a=>a<2,r=0,o=0;for(let a=3;a<e+3;a+=5)s(t[a])&&r++,t[a]<=3&&o++;if(c[i]&&(c[i].setMatrixAt(r,Qo(0,0,0,0,0)),c[i].instanceMatrix.needsUpdate=!0),c.gl){let a=c.gl.geometry.attributes.position;a.array&&(a.array[o*3+1]=-9999,a.needsUpdate=!0)}t[e]=t[e+1]=9e6,c.lg.dispose(),c.lg=mu(t),c.lm0.geometry=c.lm1.geometry=c.lg,gu=!0,ls.garDirty=1};ls.dropTree=(c,e)=>{let t=c.trees,n=ml,i=n(t[e+3]),s=0;for(let o=3;o<e+3;o+=4)n(t[o])===i&&s++;let r=c["bb"+i];r&&(r.setMatrixAt(s,Qo(0,0,0,0,0)),r.instanceMatrix.needsUpdate=!0),t[e+2]=0,ls.setDirty=!0};var pm=new U,mm=new U,gm=new it,xm=new ge,vm=new M,ym=new M(1,1,1);var fs=new M;function ct(c,e,t,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),a=Math.PI/4;fs.copy(e),fs[n]=0,fs.normalize();let l=.5*r/(r+o),f=1-fs.angleTo(c)/a;return Math.sign(fs[t])===1?f*l:o/(r+o)+l+l*(1-f)}var xr=class extends Rt{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new M,a=new M,l=new M(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,p=new M,m=.5/i;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(o.fromArray(f,g),a.copy(o),a.x-=Math.sign(a.x)*m,a.y-=Math.sign(a.y)*m,a.z-=Math.sign(a.z)*m,a.normalize(),f[g+0]=l.x*Math.sign(o.x)+a.x*s,f[g+1]=l.y*Math.sign(o.y)+a.y*s,f[g+2]=l.z*Math.sign(o.z)+a.z*s,h[g+0]=a.x,h[g+1]=a.y,h[g+2]=a.z,Math.floor(g/d)){case 0:p.set(1,0,0),u[x+0]=ct(p,a,"z","y",s,n),u[x+1]=1-ct(p,a,"y","z",s,t);break;case 1:p.set(-1,0,0),u[x+0]=1-ct(p,a,"z","y",s,n),u[x+1]=1-ct(p,a,"y","z",s,t);break;case 2:p.set(0,1,0),u[x+0]=1-ct(p,a,"x","z",s,e),u[x+1]=ct(p,a,"z","x",s,n);break;case 3:p.set(0,-1,0),u[x+0]=1-ct(p,a,"x","z",s,e),u[x+1]=1-ct(p,a,"z","x",s,n);break;case 4:p.set(0,0,1),u[x+0]=1-ct(p,a,"x","y",s,e),u[x+1]=1-ct(p,a,"y","x",s,t);break;case 5:p.set(0,0,-1),u[x+0]=ct(p,a,"x","y",s,e),u[x+1]=1-ct(p,a,"y","x",s,t);break}}};function Ko(c,e){if(e===Qc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),c;if(e===ss||e===dr){let t=c.getIndex();if(t===null){let r=[],o=c.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);c.setIndex(r),t=c.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),c}let n=t.count-2,i=[];if(e===ss)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=c.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),c}var vr=class extends Kt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ia(t)}),this.register(function(t){return new sa(t)}),this.register(function(t){return new da(t)}),this.register(function(t){return new pa(t)}),this.register(function(t){return new ma(t)}),this.register(function(t){return new oa(t)}),this.register(function(t){return new aa(t)}),this.register(function(t){return new ca(t)}),this.register(function(t){return new la(t)}),this.register(function(t){return new na(t)}),this.register(function(t){return new fa(t)}),this.register(function(t){return new ra(t)}),this.register(function(t){return new ua(t)}),this.register(function(t){return new ha(t)}),this.register(function(t){return new ea(t)}),this.register(function(t){return new ga(t)}),this.register(function(t){return new xa(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Mn.extractUrlBase(e);r=Mn.resolveURL(l,this.path)}else r=Mn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},a=new $i(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{s.parse(l,r,function(f){t(f),s.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,r={},o={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Tl){try{r[Y.KHR_BINARY_GLTF]=new va(e)}catch(h){i&&i(h);return}s=JSON.parse(r[Y.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ea(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let h=this.pluginCallbacks[f](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let h=s.extensionsUsed[f],u=s.extensionsRequired||[];switch(h){case Y.KHR_MATERIALS_UNLIT:r[h]=new ta;break;case Y.KHR_DRACO_MESH_COMPRESSION:r[h]=new ya(s,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:r[h]=new Ma;break;case Y.KHR_MESH_QUANTIZATION:r[h]=new ba;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Tu(){let c={};return{get:function(e){return c[e]},add:function(e,t){c[e]=t},remove:function(e){delete c[e]},removeAll:function(){c={}}}}var Y={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ea=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,f=new B(16777215);a.color!==void 0&&f.setRGB(a.color[0],a.color[1],a.color[2],ot);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new fr(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new lr(f),l.distance=h;break;case"spot":l=new cr(f),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),l.decay=2,Jt(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(a){return n._getNodeRef(t.cache,o,a)})}},ta=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let i=[];e.color=new B(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],ot),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Me))}return Promise.all(i)}},na=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ia=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new C(o,o)}return Promise.all(s)}},sa=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ra=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}},oa=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new B(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ot)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Me)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}},aa=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}},ca=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let o=r.attenuationColor||[1,1,1];return t.attenuationColor=new B().setRGB(o[0],o[1],o[2],ot),Promise.all(s)}},la=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},fa=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let o=r.specularColorFactor||[1,1,1];return t.specularColor=new B().setRGB(o[0],o[1],o[2],ot),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Me)),Promise.all(s)}},ha=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}},ua=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}},da=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},pa=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],a=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ma=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],a=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(a=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,a);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ga=class{constructor(e){this.name=Y.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let a=i.byteOffset||0,l=i.byteLength||0,f=i.count,h=i.byteStride,u=new Uint8Array(o,a,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(f,h,u,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){let d=new ArrayBuffer(f*h);return r.decodeGltfBuffer(new Uint8Array(d),f,h,u,i.mode,i.filter),d})})}else return null}},xa=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==lt.TRIANGLES&&l.mode!==lt.TRIANGLE_STRIP&&l.mode!==lt.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],a={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then(f=>(a[l]=f,a[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let f=l.pop(),h=f.isGroup?f.children:[f],u=l[0].count,d=[];for(let p of h){let m=new U,g=new M,x=new ge,v=new M(1,1,1),b=new mn(p.geometry,p.material,u);for(let y=0;y<u;y++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,y),a.ROTATION&&x.fromBufferAttribute(a.ROTATION,y),a.SCALE&&v.fromBufferAttribute(a.SCALE,y),b.setMatrixAt(y,m.compose(g,x,v));for(let y in a)if(y==="_COLOR_0"){let w=a[y];b.instanceColor=new bt(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,a[y]);xe.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Tl="glTF",hs=12,yl={JSON:1313821514,BIN:5130562},va=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-hs,s=new DataView(e,hs),r=0;for(;r<i;){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===yl.JSON){let l=new Uint8Array(e,hs+r,o);this.content=n.decode(l)}else if(a===yl.BIN){let l=hs+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ya=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},l={};for(let f in r){let h=Ta[f]||f.toLowerCase();o[h]=r[f]}for(let f in e.attributes){let h=Ta[f]||f.toLowerCase();if(r[f]!==void 0){let u=n.accessors[e.attributes[f]],d=wi[u.componentType];l[h]=d.name,a[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(h,u){i.decodeDracoFile(f,function(d){for(let p in d.attributes){let m=d.attributes[p],g=a[p];g!==void 0&&(m.normalized=g)}h(d)},o,l,ot,u)})})}},Ma=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ba=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},yr=class extends xn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,l=o*3,f=i-t,h=(n-t)/f,u=h*h,d=u*h,p=e*l,m=p-l,g=-2*d+3*u,x=d-u,v=1-g,b=x-u+h;for(let y=0;y!==o;y++){let w=r[m+y+o],_=r[m+y+a]*f,T=r[p+y+o],S=r[p+y]*f;s[y]=v*w+b*_+g*T+x*S}return s}},Su=new ge,wa=class extends yr{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Su.fromArray(s).normalize().toArray(s),s}},lt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ml={9728:Fn,9729:jt,9984:qc,9985:Yc,9986:Xc,9987:Wn},bl={33071:ci,33648:Ys,10497:Gt},jo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ta={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Eu={CUBICSPLINE:void 0,LINEAR:di,STEP:ui},Jo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _u(c){return c.DefaultMaterial===void 0&&(c.DefaultMaterial=new Vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),c.DefaultMaterial}function Xn(c,e,t){for(let n in t.extensions)c[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jt(c,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(c.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Au(c,e,t){let n=!1,i=!1,s=!1;for(let l=0,f=e.length;l<f;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(c);let r=[],o=[],a=[];for(let l=0,f=e.length;l<f;l++){let h=e[l];if(n){let u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):c.attributes.position;r.push(u)}if(i){let u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):c.attributes.normal;o.push(u)}if(s){let u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):c.attributes.color;a.push(u)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a)]).then(function(l){let f=l[0],h=l[1],u=l[2];return n&&(c.morphAttributes.position=f),i&&(c.morphAttributes.normal=h),s&&(c.morphAttributes.color=u),c.morphTargetsRelative=!0,c})}function Ru(c,e){if(c.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)c.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(c.morphTargetInfluences.length===t.length){c.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)c.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cu(c){let e,t=c.extensions&&c.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$o(t.attributes):e=c.indices+":"+$o(c.attributes)+":"+c.mode,c.targets!==void 0)for(let n=0,i=c.targets.length;n<i;n++)e+=":"+$o(c.targets[n]);return e}function $o(c){let e="",t=Object.keys(c).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+c[t[n]]+";";return e}function Sa(c){switch(c){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pu(c){return c.search(/\.jpe?g($|\?)/i)>0||c.search(/^data\:image\/jpeg/)===0?"image/jpeg":c.search(/\.webp($|\?)/i)>0||c.search(/^data\:image\/webp/)===0?"image/webp":c.search(/\.ktx2($|\?)/i)>0||c.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Du=new U,Ea=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new ar(this.options.manager):this.textureLoader=new hr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $i(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Xn(s,o,i),Jt(o,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,o)=>{let a=this.associations.get(r);a!=null&&this.associations.set(o,a);for(let[l,f]of r.children.entries())s(f,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Mn.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=jo[i.type],o=wi[i.componentType],a=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new pe(l,r,a))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],a=jo[i.type],l=wi[i.componentType],f=l.BYTES_PER_ELEMENT,h=f*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(d&&d!==h){let x=Math.floor(u/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,b=t.cache.get(v);b||(m=new l(o,x*d,i.count*d/f),b=new Gi(m,d/f),t.cache.add(v,b)),g=new qi(b,a,u%d/f,p)}else o===null?m=new l(i.count*a):m=new l(o,u,i.count*a),g=new pe(m,a,p);if(i.sparse!==void 0){let x=jo.SCALAR,v=wi[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new v(r[1],b,i.sparse.count*x),_=new l(r[2],y,i.sparse.count*a);o!==null&&(g=new pe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,S=w.length;T<S;T++){let R=w[T];if(g.setX(R,_[T*a]),a>=2&&g.setY(R,_[T*a+1]),a>=3&&g.setZ(R,_[T*a+2]),a>=4&&g.setW(R,_[T*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let a=n.manager.getHandler(r.uri);a!==null&&(o=a)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],o=s.images[t],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=r.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let u=(s.samplers||{})[r.sampler]||{};return f.magFilter=Ml[u.magFilter]||jt,f.minFilter=Ml[u.minFilter]||Wn,f.wrapS=bl[u.wrapS]||Gt,f.wrapT=bl[u.wrapT]||Gt,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Fn&&f.minFilter!==jt,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",l=!1;if(r.bufferView!==void 0)a=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:r.mimeType});return a=o.createObjectURL(u),a});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(a).then(function(h){return new Promise(function(u,d){let p=u;t.isImageBitmapLoader===!0&&(p=function(m){let g=new yt(m);g.needsUpdate=!0,u(g)}),t.load(Mn.resolveURL(h,s.path),p,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(a),Jt(h,r),h.userData.mimeType=r.mimeType||Pu(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Y.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Y.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,a=this.cache.get(o);a||(a=new Zi,At.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(o,a)),n=a}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,a=this.cache.get(o);a||(a=new Yi,At.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(o,a)),n=a}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let a=this.cache.get(o);a||(a=n.clone(),s&&(a.vertexColors=!0),r&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(o,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Vn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,o={},a=s.extensions||{},l=[];if(a[Y.KHR_MATERIALS_UNLIT]){let h=i[Y.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new B(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],ot),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Me)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=bn);let f=s.alphaMode||Jo.OPAQUE;if(f===Jo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===Jo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Mt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new C(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Mt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Mt){let h=s.emissiveFactor;o.emissive=new B().setRGB(h[0],h[1],h[2],ot)}return s.emissiveTexture!==void 0&&r!==Mt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Me)),Promise.all(l).then(function(){let h=new r(o);return s.name&&(h.name=s.name),Jt(h,s),t.associations.set(h,{materials:e}),s.extensions&&Xn(i,h,s),h})}createUniqueName(e){let t=ie.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(a){return wl(a,o,t)})}let r=[];for(let o=0,a=e.length;o<a;o++){let l=e[o],f=Cu(l),h=i[f];if(h)r.push(h.promise);else{let u;l.extensions&&l.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=wl(new re,l,t),i[f]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let a=0,l=r.length;a<l;a++){let f=r[a].material===void 0?_u(this.cache):this.getDependency("material",r[a].material);o.push(f)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(a){let l=a.slice(0,a.length-1),f=a[a.length-1],h=[];for(let d=0,p=f.length;d<p;d++){let m=f[d],g=r[d],x,v=l[d];if(g.mode===lt.TRIANGLES||g.mode===lt.TRIANGLE_STRIP||g.mode===lt.TRIANGLE_FAN||g.mode===void 0)x=s.isSkinnedMesh===!0?new Qs(m,v):new Ue(m,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),g.mode===lt.TRIANGLE_STRIP?x.geometry=Ko(x.geometry,dr):g.mode===lt.TRIANGLE_FAN&&(x.geometry=Ko(x.geometry,ss));else if(g.mode===lt.LINES)x=new $s(m,v);else if(g.mode===lt.LINE_STRIP)x=new xi(m,v);else if(g.mode===lt.LINE_LOOP)x=new er(m,v);else if(g.mode===lt.POINTS)x=new vi(m,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Ru(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Jt(x,s),g.extensions&&Xn(i,x,g),t.assignFinalMaterial(x),h.push(x)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Xn(i,h[0],s),h[0];let u=new Ct;s.extensions&&Xn(i,u,s),t.associations.set(u,{meshes:e});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Jc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let l=0,f=r.length;l<f;l++){let h=r[l];if(h){o.push(h);let u=new U;s!==null&&u.fromArray(s.array,l*16),a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ks(o,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],l=[],f=[];for(let h=0,u=i.channels.length;h<u;h++){let d=i.channels[h],p=i.samplers[d.sampler],m=d.target,g=m.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",x)),a.push(this.getDependency("accessor",v)),l.push(p),f.push(m))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(f)]).then(function(h){let u=h[0],d=h[1],p=h[2],m=h[3],g=h[4],x=[];for(let v=0,b=u.length;v<b;v++){let y=u[v],w=d[v],_=p[v],T=m[v],S=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,w,_,T,S);if(R)for(let A=0;A<R.length;A++)x.push(R[A])}return new or(s,void 0,x)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let a=0,l=i.weights.length;a<l;a++)o.morphTargetInfluences[a]=i.weights[a]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,f=o.length;l<f;l++)r.push(n.getDependency("node",o[l]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(l){let f=l[0],h=l[1],u=l[2];u!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Du)});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&o.push(a),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let f;if(s.isBone===!0?f=new Xi:l.length>1?f=new Ct:l.length===1?f=l[0]:f=new xe,f!==l[0])for(let h=0,u=l.length;h<u;h++)f.add(l[h]);if(s.name&&(f.userData.name=s.name,f.name=r),Jt(f,s),s.extensions&&Xn(n,f,s),s.matrix!==void 0){let h=new U;h.fromArray(s.matrix),f.applyMatrix4(h)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);return i.associations.has(f)||i.associations.set(f,{}),i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ct;n.name&&(s.name=i.createUniqueName(n.name)),Jt(s,n),n.extensions&&Xn(t,s,n);let r=n.nodes||[],o=[];for(let a=0,l=r.length;a<l;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let f=0,h=a.length;f<h;f++)s.add(a[f]);let l=f=>{let h=new Map;for(let[u,d]of i.associations)(u instanceof At||u instanceof yt)&&h.set(u,d);return f.traverse(u=>{let d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];Tn[s.path]===Tn.weights?e.traverse(function(u){u.morphTargetInfluences&&a.push(u.name?u.name:u.uuid)}):a.push(o);let l;switch(Tn[s.path]){case Tn.weights:l=Yt;break;case Tn.rotation:l=Zt;break;case Tn.position:case Tn.scale:l=Qt;break;default:n.itemSize===1?l=Yt:l=Qt;break}let f=i.interpolation!==void 0?Eu[i.interpolation]:di,h=this._getArrayFromAccessor(n);for(let u=0,d=a.length;u<d;u++){let p=new l(a[u]+"."+Tn[s.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sa(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Zt?wa:yr;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Iu(c,e,t){let n=e.attributes,i=new Qe;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],a=o.min,l=o.max;if(a!==void 0&&l!==void 0){if(i.set(new M(a[0],a[1],a[2]),new M(l[0],l[1],l[2])),o.normalized){let f=Sa(wi[o.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new M,a=new M;for(let l=0,f=s.length;l<f;l++){let h=s[l];if(h.POSITION!==void 0){let u=t.json.accessors[h.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let m=Sa(wi[u.componentType]);a.multiplyScalar(m)}o.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}c.boundingBox=i;let r=new De;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,c.boundingSphere=r}function wl(c,e,t){let n=e.attributes,i=[];function s(r,o){return t.getDependency("accessor",r).then(function(a){c.setAttribute(o,a)})}for(let r in n){let o=Ta[r]||r.toLowerCase();o in c.attributes||i.push(s(n[r],o))}if(e.indices!==void 0&&!c.index){let r=t.getDependency("accessor",e.indices).then(function(o){c.setIndex(o)});i.push(r)}return Ve.workingColorSpace!==ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),Jt(c,e),Iu(c,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Au(c,e.targets,t):c})}var Vm=new U,Wm=new M,Gm=new M,qm=new M;var Mr=12e3,Zm=new Float32Array(Mr*4),Qm=new Float32Array(Mr*4),Km=new Float32Array(Mr*4),jm=new Float32Array(Mr*2);var U3=[14672356,15922164,789776,6120040,10396585,1191014,8130579,3490378,3942944].map(c=>new B(c)),z3=[1415842,2793424,1415842,1871742].map(c=>new B(c)),B3=[15908864,15908864,15250432].map(c=>new B(c));var k3=new U;var O3=new B(8832064);var H3=[new B(.2,5,1.6),new B(5,2.6,.2),new B(6,.25,.12)];var V3=[1778740,2894896,5906212,2377786,8022610,9256796,3231870,12101772,12610078,1316895].map(c=>new B(c));var W3=new M;var Z3=new M;var y5=new vr;var M5={iCol:{value:new B(1,1,1)},iSt:{value:new j(1,0,0,0)}};var Wu=c=>[c>>16&255,c>>8&255,c&255];var Be=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}add(e,t,n=0,i=0,s=0,r=0,o=0,a=0,l=1){let f=new U().compose(new M(n,i,s),new ge().setFromEuler(new it(r,o,a,"YZX")),Array.isArray(l)?new M(...l):new M(l,l,l));e=e.clone(),e.applyMatrix4(f);let h=e.attributes.position,u=e.attributes.normal,d=this.p.length/3,p=Wu(t.c??16777215);for(let m=0;m<h.count;m++)this.p.push(h.getX(m),h.getY(m),h.getZ(m)),this.n.push(u.getX(m),u.getY(m),u.getZ(m)),this.c.push(...p,255),this.m.push((t.p||0)*255,(t.r??.5)*255,(t.m||0)*255,t.e||0);if(e.index)for(let m of e.index.array)this.i.push(m+d);else for(let m=0;m<h.count;m++)this.i.push(m+d);return this}box(e,t,n,i,s,r,o,a,l,f){return this.add(new Rt(s,r,o),e,t,n,i,a,l,f)}rb(e,t,n,i,s,r,o,a=.04,l,f,h,u=3){return this.add(new xr(s,r,o,u,Math.min(a,s/2.01,r/2.01,o/2.01)),e,t,n,i,l,f,h)}cyl(e,t,n,i,s,r,o,a="y",l=20,f=!1){return this.add(new gn(r,s,o,l,1,f),e,t,n,i,a==="z"?Math.PI/2:0,0,a==="x"?-Math.PI/2:0)}sph(e,t,n,i,s,r=[1,1,1],o=16){return this.add(new Hn(s,o,o*.7|0),e,t,n,i,0,0,0,r)}tor(e,t,n,i,s,r,o=0,a=0,l=0,f=6.2832,h=32){return this.add(new Mi(s,r,8,h,f),e,t,n,i,o,a,l)}bar(e,t,n,i=.02,s=8){let r=new M(...t),o=new M(...n).sub(r),a=o.length(),l=new gn(i,i,a,s);return l.applyQuaternion(new ge().setFromUnitVectors(new M(0,1,0),o.normalize())),this.add(l,e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2)}ext(e,t,n,i=0,s=0,r=0,o=.03){let a=new ze(t.map(f=>new C(...f))),l=new Ke(a,{depth:n-2*o,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:3,curveSegments:10});return l.translate(0,0,-n/2+o),this.add(l,e,i,s,r)}raw(e,t,n,i){let s=new re;return s.setAttribute("position",new X(t,3)),s.setIndex(i),n?s.setAttribute("normal",new X(n,3)):s.computeVertexNormals(),this.add(s,e)}geo(){let e=new re;return e.setAttribute("position",new X(this.p,3)),e.setAttribute("normal",new X(this.n,3)),e.setAttribute("aC",new pe(new Uint8Array(this.c),4,!0)),e.setAttribute("aM",new pe(new Uint8Array(this.m),4,!0)),e.setIndex(this.i),e.computeBoundingSphere(),e}};var _l={suv:{seams:[.93,-.28,-1.12],L:4.33,W:1.8,rh:1.61,R:.345,ax:[1.3,-1.3],cl:.21,belt:.93,wedge:.022,tum:.7,nr:.62,rr:.5,nt:.22,rt:.13,clad:1,blackRoof:1,crown:.04,hood:[[-2.165,1.02],[-1.9,1.06],[-1,1.04],[.6,1.03],[1,1.02],[1.6,.97],[1.95,.93],[2.165,.84]],roof:[[-2,1.05],[-1.62,1.53],[-.05,1.6],[1,1.02]],pil:[[-.32,-.22],[-1.45,-1.28],[.62,1.02],[-2.1,-1.72]]},sedan:{seams:[1.02,-.32,-1.08],L:4.95,W:1.87,rh:1.46,R:.345,ax:[1.5,-1.45],cl:.15,belt:.86,wedge:.02,tum:.66,nr:.7,rr:.5,nt:.24,rt:.15,crown:.04,chromeBelt:1,hood:[[-2.475,.92],[-2.3,1.02],[-1.7,1.03],[-1,.98],[.8,.96],[1.5,.92],[2.1,.85],[2.475,.72]],roof:[[-1.95,1.03],[-1.02,1.39],[.05,1.45],[1.12,.95]],pil:[[-.36,-.27],[-1.36,-1.18],[.72,1.1]]},x6:{seams:[1.02,-.32,-1.12],L:4.94,W:2,rh:1.69,R:.385,ax:[1.52,-1.455],cl:.215,belt:1.02,wedge:.035,tum:.66,nr:.62,rr:.5,nt:.2,rt:.13,crown:.05,clad:1,hood:[[-2.47,1.1],[-2.3,1.17],[-1.8,1.18],[-1,1.14],[.7,1.12],[1.4,1.09],[2.05,1.02],[2.47,.88]],roof:[[-2.12,1.17],[-1.05,1.58],[.02,1.68],[1.1,1.11]],pil:[[-.36,-.27],[-1.42,-1.2],[.72,1.08]]},hatch:{seams:[.9,-.3,-1],L:4.2,W:1.74,rh:1.47,R:.315,ax:[1.28,-1.25],cl:.16,belt:.88,wedge:.02,tum:.72,nr:.6,rr:.45,nt:.2,rt:.12,crown:.04,hood:[[-2.1,.88],[-1.95,.98],[-1.2,.98],[.7,.96],[1.3,.92],[1.8,.85],[2.1,.73]],roof:[[-2.02,.98],[-1.6,1.4],[-.05,1.46],[.98,.95]],pil:[[-.36,-.24],[-1.36,-1.05],[.66,1],[-2.1,-1.66]]},lada:{seams:[.72,-.24,-.98],L:4.13,W:1.62,rh:1.44,R:.295,ax:[1.22,-1.2],cl:.17,belt:.86,wedge:0,tum:.76,nr:.12,rr:.1,nt:.05,rt:.05,crown:.02,chromeBelt:1,hood:[[-2.065,.9,1],[-1.95,.93,1],[-1.2,.94,1],[.85,.94,1],[1.9,.9,1],[2.065,.87,1]],roof:[[-1.38,.94],[-1,1.38],[.12,1.42],[.72,.94]],pil:[[-.28,-.19],[-1.3,-.95],[.44,.72]]},niva:{seams:[.72,-.24,-.98],L:3.72,W:1.62,rh:2.08,R:.607,ax:[1.23,-1.22],cl:.8,belt:1.5,wedge:0,tum:.76,nr:.12,rr:.1,nt:.05,rt:.05,crown:.02,chromeBelt:1,hood:[[-2.065,1.54,1],[-1.95,1.57,1],[-1.2,1.58,1],[.85,1.58,1],[1.9,1.54,1],[2.065,1.51,1]],roof:[[-1.38,1.58],[-1,2.02],[.12,2.06],[.72,1.58]],pil:[[-.28,-.19],[-1.3,-.95],[.44,.72]]},van:{seams:[1.35,.3,-.9],L:5.4,W:1.98,rh:2.2,R:.34,ax:[1.75,-1.45],cl:.2,belt:1.12,wedge:0,tum:.86,nr:.5,rr:.12,nt:.16,rt:.04,crown:.02,van:1,hood:[[-2.7,1.14],[-1,1.14],[1.3,1.14],[1.9,1.06],[2.4,.92],[2.7,.74]],roof:[[-2.69,1.15],[-2.62,2.12],[.75,2.18],[1.85,1.12]],pil:[[-2.7,.35],[1.25,1.9]]}};_l.tucson=_l.suv;var Gu=["red","rat","pp","duh","opera","mir","nes","nest","nesr","nesf","kos","lida","kam","ruz","gfar","gkol","gold","gpok","vusp","vrat","vamf","polo","gopp","gopal","mrat","mdr","kurg","hat"].map(c=>[c,...Ie[c].o]).concat([["bfort",-267060,195060]]);var br=(c,e=0,t=0)=>{let n=Math.sin(c*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)},Al=(c,e)=>{let t=Math.floor(c),n=Math.floor(e),i=c-t,s=e-n,r=i*i*(3-2*i),o=s*s*(3-2*s);return(br(t,n)*(1-r)+br(t+1,n)*r)*(1-o)+(br(t,n+1)*(1-r)+br(t+1,n+1)*r)*o};var qu=new Map([[9723980,52],[8147008,52],[5070643,31]]),Ti=(c,e=56)=>{for(let t=0;t<c.c.length;t+=4)c.c[t+3]===255&&(c.c[t+3]=qu.get(c.c[t]<<16|c.c[t+1]<<8|c.c[t+2])??e);return c},_a=(c,e,t,n)=>{let i=t.map((u,d)=>Math.ceil((u-e[d])/n)+1),s=new Float32Array(i[0]*i[1]*i[2]),r=(u,d,p)=>(p*i[1]+d)*i[0]+u;for(let u=0;u<i[2];u++)for(let d=0;d<i[1];d++)for(let p=0;p<i[0];p++)s[r(p,d,u)]=c(e[0]+p*n,e[1]+d*n,e[2]+u*n);let o=new Int32Array(s.length).fill(-1),a=[],l=[];for(let u=0;u<i[2]-1;u++)for(let d=0;d<i[1]-1;d++)for(let p=0;p<i[0]-1;p++){let m=0,g=0,x=0,v=0;for(let b=0;b<3;b++)for(let y=0;y<2;y++)for(let w=0;w<2;w++){let _=[p,d,u],T=[p,d,u];_[(b+1)%3]+=y,T[(b+1)%3]+=y,_[(b+2)%3]+=w,T[(b+2)%3]+=w,T[b]++;let S=s[r(..._)],R=s[r(...T)];if(S<0==R<0)continue;let A=S/(S-R);_[b]+=A,g+=_[0],x+=_[1],v+=_[2],m++}m&&(o[r(p,d,u)]=a.length/3,a.push(e[0]+g/m*n,e[1]+x/m*n,e[2]+v/m*n))}let f=[1,i[0],i[0]*i[1]];for(let u=1;u<i[2]-1;u++)for(let d=1;d<i[1]-1;d++)for(let p=1;p<i[0]-1;p++){let m=r(p,d,u);for(let g=0;g<3;g++){let x=s[m],v=s[m+f[g]];if(x<0==v<0)continue;let b=f[(g+1)%3],y=f[(g+2)%3],w=o[m],_=o[m-b],T=o[m-b-y],S=o[m-y];w<0||_<0||T<0||S<0||(x<0?l.push(w,_,T,w,T,S):l.push(w,T,_,w,S,T))}}let h=new re;return h.setAttribute("position",new X(a,3)),h.setIndex(l),h.computeVertexNormals(),h},wr=(c,e,t,n)=>{let i=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9];for(let o of c)for(let a=0;a<3;a++)for(let l of[0,3]){let f=Math.max(o[6],o[7])+e+t;i[a]=Math.min(i[a],o[a+l]-f),s[a]=Math.max(s[a],o[a+l]+f)}return _a((o,a,l)=>{let f=1e9;for(let h of c){let u=h[3]-h[0],d=h[4]-h[1],p=h[5]-h[2],m=o-h[0],g=a-h[1],x=l-h[2],v=Math.max(0,Math.min(1,(m*u+g*d+x*p)/(u*u+d*d+p*p||1))),b=Math.hypot(m-u*v,g-d*v,x-p*v)-(h[6]+(h[7]-h[6])*v),y=Math.max(e-Math.abs(f-b),0)/e;f=Math.min(f,b)-y*y*e*.25}return f+n*(Al(o*1.7+l,a*2.1+l*.7+5)+.6*Al(o*4+9,l*4+a*3)-.8)},i,s,t)};var ft=-267060,ht=195060,en={c:9723980},En={c:8147008},Aa={c:1053204};var Re=(c,e=0,t=0)=>{let n=Math.sin(c*12.9898+e*78.233+t*37.719)*43758.5453;return n-Math.floor(n)},$t=(c,e)=>{let t=Math.floor(c),n=Math.floor(e),i=c-t,s=e-n,r=i*i*(3-2*i),o=s*s*(3-2*s);return(Re(t,n)*(1-r)+Re(t+1,n)*r)*(1-o)+(Re(t,n+1)*(1-r)+Re(t+1,n+1)*r)*o},Ae=(c,e,t)=>{let n=Math.max(t-Math.abs(c-e),0)/t;return Math.min(c,e)-n*n*t*.25},us=(c,e,t)=>-Ae(-c,-e,t),Sn=(c,e,t,n,i,s)=>{let r=Math.sqrt((c/n)**2+(e/i)**2+(t/s)**2);return(r-1)*Math.min(n,i,s)*(r<.2?1:.5+.5*Math.min(1,r))},Et=(c,e,t,n,i,s,r)=>{let o=i[0]-n[0],a=i[1]-n[1],l=i[2]-n[2],f=c-n[0],h=e-n[1],u=t-n[2],d=Math.max(0,Math.min(1,(f*o+h*a+u*l)/(o*o+a*a+l*l||1)));return Math.hypot(f-o*d,h-a*d,u-l*d)-(s+(r-s)*d)},Rl=c=>{let e=c.map((t,n)=>{let i=c[(n+1)%c.length],s=i[0]-t[0],r=i[1]-t[1],o=Math.hypot(s,r);return[r/o,-s/o,(r*t[0]-s*t[1])/o]});return(t,n)=>{let i=-1e9;for(let s of e)i=Math.max(i,t*s[0]+n*s[1]-s[2]);return i}};function Xu(c){let e=Rl([[-5,-2],[14,-2],[23.5,7],[26.5,15],[26.8,31],[6,28],[-6,25]]),t=Rl([[-27,-2],[9,-2],[7,14],[-3,18.5],[-11,17.5],[-18,13],[-25.5,6]]),n=-.2,i=-.24,s=1.38,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),f=[6.6,23.4,-9.6],h=(p,m,g)=>{let x=p-f[0],v=m-f[1],b=g-f[2];if(x*x+v*v+b*b>380)return 9;let y=(x*r+b*o)/s,w=(-x*o+b*r)/s,_=v/s,T=y*a+_*l,S=-y*l+_*a,R=Math.abs(w),A=Sn(T+1,S-2.4,w,6.5,6.2,5.5);A=Ae(A,Sn(T-.6,S+3.2,w,4.9,5.4,4.25),2.2),A=Ae(A,Et(T,S,w,[4,-7.3,-.9],[4,-7.3,.9],1.7,1.7),1.6),A=Ae(A,Et(T,S,R,[5,1.55,.6],[3.7,1.75,4.1],1.05,.85),.9),A=Ae(A,Sn(T-3.4,S+1.5,R-3,1.5,1.2,1.3),1.2),A=us(A,-Sn(T-6,S+.25,R-2.25,1.5,1,1.55),.7),A=Ae(A,Sn(T-4.35,S+.35,R-2.2,.9,.75,1.05),.35),A=Ae(A,Et(T,S,w,[5.3,1.1,0],[6.9,-2.55,0],.62,.92),.7),A=Ae(A,Sn(T-5.7,S+2.75,R-.85,.75,.6,.6),.4),A=Ae(A,Et(T,S,R,[5.45,-4.35,0],[4.6,-4.55,1.7],.62,.35),.45),A=Ae(A,Et(T,S,R,[5.35,-5.45,0],[4.6,-5.25,1.5],.66,.35),.45),A=us(A,-Et(T,S,R,[6.15,-4.88,0],[5,-4.95,2],.3,.22),.3),A=us(A,-Et(T,S,R,[4.9,-2.6,2],[4.3,-5.4,2.9],.45,.35),.8),A=Ae(A,Sn(T+1.2,S+.3,R-5,.9,1.5,.6),.4);let D=Sn(T+1.4,S-3.6,w,6.9,5.9,6)+(S<3.2-.25*T?(3.2-.25*T-S)*.9:0)+.9*($t(w*.9+T*.35,S*.6+T*.8)-.5)+.35*($t(w*2.2,T*2.2+S)-.5);return Ae(A,D,.6)*s},u=(p,m,g)=>{let x=-g,v=1.9*($t(x*.17+3,m*.15+p*.05)-.5)+.95*($t(x*.42,m*.4+p*.3)-.5)+.16*($t(x*1.1+p,m*1)-.5),b=.9*Math.sin(x*.42-m*.3+1.2*$t(x*.1,m*.2))+.5*Math.sin(x*.9+m*.55),y=us(e(x,m)+v*.55,Math.abs(p+.3+.05*(m-15))-5.6+v*.7+b*.75,1.2),w=us(t(x,m)+v*.5,Math.abs(p-1.2)-6.2-.06*(16-m)*(16-m)*.12+v,1.8);return w=Ae(w,Et(p,m,x,[4,13,-14],[6.2,4.2,-24],4.2,3.1)+v*.6,2.4),w=Ae(w,Et(p,m,x,[6.4,3.8,-24],[8.2,3,-7],3.2,2.7)+v*.5,2),w=Ae(w,Et(p,m,x,[1.4,13,3],[3,9,-1],4.4,3.4)+v*.6,2.5),y=Ae(y,w,2.6),y=Ae(y,Et(p,m,x,[-.6,13,-5],[.6,21,-8],7,5.8)+v*.3,1.8),Ae(y,h(p,m,x)+.1*($t(x*2+p,m*2)-.5),.9)},d=new Be;d.add(_a(u,[-9,-1,-29],[21,37.5,29],.44),{c:10132635}),d.box({c:7829882},1,-.25,0,20,.7,57),c.add(Ti(d,57),ft-58,ht+111,-.12);for(let p=-2;p<3;p++)c.eng.solids.push([ft-58,ht+111+p*10.5,7.5]);c.lights.push([ft-42,ht+104,30,.8,.76,.66],[ft-44,ht+122,24,.6,.56,.5])}function Yu(c){let e=new Be,t=19.6,n=16.4,i=1.052,s=(a,l)=>{let f=new Xt;return f.moveTo(-a,-1.4),f.lineTo(-a,l-a),f.absarc(0,l-a,a,Math.PI,0,!0),f.lineTo(a,-1.4),f.lineTo(-a,-1.4),f};for(let a of[-1,1]){let l=[[t/2,-1.5],[t/2,8.6]],f=[];for(let p=0;p<=26;p++){let m=t/2-p*t/26,g=Math.abs(m)/(t/2),x=(g>.8?9.2:g>.62?11.8:13.2)+(Re(p,a,3)-.5)*1.7-(a>0&&m>2&&m<5?1.6:0);p&&f.length&&f.push([m+.02,f[f.length-1][1]]),f.push([m,x])}let h=new ze([[-t/2,-1.5],...l.slice(0,1),...f,[-t/2,-1.5]].map(p=>new C(p[0],p[1])));h.holes.push(s(2.75,6.9));let u=new Ke(h,{depth:3.4,bevelEnabled:!1,curveSegments:16});u.translate(0,0,a>0?n/2-3.4:-n/2),e.add(u,en);let d=a*n/2;for(let p=0;p<3;p++){let m=2.8+p*.62,g=6.95+p*.62,x=new ze;x.moveTo(-m-.42,-.4),x.lineTo(-m-.42,g-m),x.absarc(0,g-m,m+.42,Math.PI,0,!0),x.lineTo(m+.42,-.4),x.lineTo(m,-.4),x.lineTo(m,g-m),x.absarc(0,g-m,m,0,Math.PI,!1),x.lineTo(-m,-.4);let v=new Ke(x,{depth:.42-p*.12,bevelEnabled:!1,curveSegments:14});v.translate(0,0,a>0?d:d-.42+p*.12),e.add(v,p%2?en:En)}for(let[p,m,g]of[[8.9,.32,.42],[9.35,.22,.26],[11.4,.26,.34]])for(let x=0;x<13;x++){if(Re(x,p,a)<.16)continue;let v=-t/2+(x+.5)*t/13;p>11&&Math.abs(v)>t*.33||e.box(En,v,p,d+a*g/2,t/13,m,g)}for(let p of[-5.2,0,5.2])e.box(Aa,p,10.3,d+a*.02,1.5,1.7,.1),e.cyl(Aa,p,11.1,d+a*.02,.75,.75,.1,"z",14),e.box(En,p-.95,10.4,d+a*.12,.3,2,.24),e.box(En,p+.95,10.4,d+a*.12,.3,2,.24);for(let p of[-7.6,7.6])for(let m of[2.6,6.4])e.box(Aa,p,m,d+a*.02,1.2,1.9,.1),e.box(En,p,m+1.15,d+a*.14,1.8,.35,.28),e.box({c:10722448},p,m-1.05,d+a*.14,1.6,.18,.3);for(let p=0;p<260;p++){let m=(Re(p,a,1)-.5)*t*.98,g=.5+Re(p,a,2)*11.3;if(Math.abs(m)<4.7&&g<9||Math.abs(m)>t*.4&&g>8.4||Math.abs(m)>t*.31&&g>10.8)continue;let x=.04+Re(p,a,3)**3*.27;e.cyl({c:Re(p,a,4)<.6?6044206:10252380},m,g,d+a*.03,x,x*.75,.06,"z",7)}}for(let a of[-1,1])e.box(en,a*(t/2-1.4),4,0,2.8,10.6,n-6.6),e.box(en,a*3.7,4,0,1.7,10,n-6.6);e.box({c:7169632},0,9,0,t-1,.5,n-6),e.box(En,0,7.6,0,6,1.4,n-6.6),c.add(Ti(e),ft-381,ht+65.5,i);let r=Math.cos(i),o=Math.sin(i);for(let a of[-1,1])for(let l=0;l<3;l++)for(let f of[5.4,t/2-2.4]){let h=a*f,u=(l-1)*(n/2-2.6);c.eng.solids.push([ft-381+r*h-o*u,ht+65.5+o*h+r*u,2.5])}c.lights.push([ft-381-o*13,ht+65.5+r*13,15,.95,.72,.45],[ft-381+o*13,ht+65.5-r*13,15,.95,.72,.45])}function ds(c,e,t,n,i,s,r=.95,o=0){let a=t[0]-e[0],l=t[1]-e[1],f=Math.hypot(a,l),h=Math.max(1,Math.round(f/1.15)),u=-Math.atan2(l,a);for(let d=0;d<h;d++){let p=(d+.5)/h,m=e[0]+a*p,g=e[1]+l*p,x=n*(.22+1*$t(d*.21+i,i*1.7)+.32*(Re(d,i)-.5));if($t(d*.13+i*3,4)<.22&&(x*=.25),o&&x>2.6&&d%5===2?(c.box(en,m,.45,g,f/h+.04,1.3,r,0,u),x>3.6&&c.box(en,m,(x+3)/2,g,f/h+.04,x-3,r,0,u)):(c.box(Re(d,i,7)<.3?En:en,m,x/2-.35,g,f/h+.04,x+.7,r*(.94+.1*Re(d,2)),0,u),Re(d,i,9)<.6&&c.box(en,m+(Re(d,3)-.5)*.3,x+.14,g,f/h*.55,.3,r*.7,0,u)),Re(d,i,5)<.5){let b=Re(d,i,6),y=.18+b*.34,w=(Re(d,i,8)-.5)*3.4;c.box(b<.5?En:en,m-l/f*w,y*.3,g+a/f*w,y*1.7,y,y,b*3,b*6,b*2)}d%3===1&&x>.9&&s.eng.solids.push([ft+m,ht+g,1.2])}}function Cl(c){Xu(c),Yu(c);{let e=new Be;for(let[t,n,i,s]of[[[-41,137],[-39,112],2.3,1],[[-39,108],[-38,92],1.7,2],[[-41,137],[-49,140],2,3],[[-37,130],[-33,130],1.1,4],[[-36,121],[-40,121],1.2,5],[[-50,143],[-62,146],2.7,6],[[-39,86],[-48,82],1.5,7],[[-48,82],[-60,80],1,8]])ds(e,t,n,i,s,c);c.add(Ti(e),ft,ht,0)}{let e=new Be,t=[[93.2,478.2],[95.1,491.7],[68.5,495.5],[69,499.1],[59.1,500.5],[52.6,455],[83.8,450.6],[87.9,479]];t.forEach((n,i)=>ds(e,n,t[(i+1)%t.length],6.2,20+i,c,1.3,1)),ds(e,[56,477],[86,473],4.6,31,c,1.1,1),c.add(Ti(e),ft,ht,0)}{let e=new Be,t=40;for(let[n,i]of[[[224,66],[200,22]],[[98,-48],[12,-78]],[[-66,-104],[-158,-134]]]){let s=i[0]-n[0],r=i[1]-n[1],o=Math.hypot(s,r),a=-r/o*6.5,l=s/o*6.5;for(let h of[-1,1])ds(e,[n[0]+a*h,n[1]+l*h],[i[0]+a*h,i[1]+l*h],1.15,t++,c,1.1);let f=Math.round(o/9);for(let h=0;h<=f;h++){let u=n[0]+s*h/f,d=n[1]+r*h/f;ds(e,[u+a,d+l],[u-a,d-l],.8,t++,c,.8)}}c.add(Ti(e),ft,ht,0)}}var Yn=C,W=Math.PI,P=(c,e=56,t=.85,n=0)=>({c,t:e,r:t,m:n}),Pt=P(9323824,52),tn=P(10835772,52),E=P(15328730),Ca=P(15326132),c4=P(15126415),l4=P(14268322),_n=P(10196620),Da=P(7301730),ne=P(10240808,24),Ei=P(8140068,24),$e=P(3816768,56,.5),he=P(4947304,56,.45),Pa=P(9147545,56,.4),Je={c:1712422,t:160,r:.1,m:0},Q=P(1381135),sn=P(14067002,255,.28,.9),f4=P(13218956),dt=P(4862498),Zu=(c,e,t)=>{for(let n=e+3;n<c.c.length;n+=4)c.c[n]=t},oe=class extends Be{add(e,t,...n){let i=this.c.length;return super.add(e,t,...n),Zu(this,i,t.t??56),this}q(e,t,n,i,s,r){let o=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],a=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];if(Math.hypot(...l)<1e-6){let g=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];l=[a[1]*g[2]-a[2]*g[1],a[2]*g[0]-a[0]*g[2],a[0]*g[1]-a[1]*g[0]]}let f=l[0]*r[0]+l[1]*r[1]+l[2]*r[2]<0,h=Math.hypot(...l)||1,u=f?-1:1,d=[l[0]/h*u,l[1]/h*u,l[2]/h*u],p=this.p.length/3,m=[e.c>>16&255,e.c>>8&255,e.c&255,e.t??56];for(let g of[t,n,i,s])this.p.push(...g),this.n.push(...d),this.c.push(...m),this.m.push(0,(e.r??.85)*255,(e.m||0)*255,e.e||0);this.i.push(...f?[p,p+2,p+1,p,p+3,p+2]:[p,p+1,p+2,p,p+2,p+3])}put(e,t=0,n=0,i=0,s=0){let r=Math.cos(s),o=Math.sin(s),a=this.p.length/3;for(let l=0;l<e.p.length;l+=3){let f=e.p[l],h=e.p[l+2],u=e.n[l],d=e.n[l+2];this.p.push(t+f*r+h*o,n+e.p[l+1],i-f*o+h*r),this.n.push(u*r+d*o,e.n[l+1],-u*o+d*r)}for(let l of e.c)this.c.push(l);for(let l of e.m)this.m.push(l);for(let l of e.i)this.i.push(l+a)}},ut=c=>{let e=0;for(let t=0;t<c.length;t++){let n=c[t],i=c[(t+1)%c.length];e+=n[0]*i[1]-i[0]*n[1]}return e/2},It=c=>ut(c)<0?c.slice().reverse():c,ae=c=>{let e=0,t=0;for(let n of c)e+=n[0],t+=n[1];return[e/c.length,t/c.length]},_i=c=>{let e=[];for(let t=0;t<c.length;t+=2)e.push([c[t]/10,c[t+1]/10]);return It(e)},ue=(c,e)=>{for(let t=0;t<c.length;t++){let n=c[t],i=c[(t+1)%c.length],s=i[0]-n[0],r=i[1]-n[1],o=Math.hypot(s,r);o>.05&&e(n,i,s/o,r/o,o,t)}};function et(c,e){let t=c.length,n=[];for(let i=0;i<t;i++){let s=c[(i+t-1)%t],r=c[i],o=c[(i+1)%t],a=r[0]-s[0],l=r[1]-s[1],f=Math.hypot(a,l)||1;a/=f,l/=f;let h=o[0]-r[0],u=o[1]-r[1];f=Math.hypot(h,u)||1,h/=f,u/=f;let d=l+u,p=-a-h,m=1+a*h+l*u,g=Math.max(.35,m);n.push([r[0]+d*e/g,r[1]+p*e/g])}return n}var Qu=(c,e)=>{for(let t=0;t<c.length;t++){let n=(t+1)%c.length;if((c[n][0]-c[t][0])*(e[n][0]-e[t][0])+(c[n][1]-c[t][1])*(e[n][1]-e[t][1])<-1e-4)return!1}return ut(e)>-.01},gs=c=>{let e=0,t=60;for(let n=0;n<22;n++){let i=(e+t)/2;Qu(c,et(c,-i))?e=i:t=i}return e},pt=(c,e,t,n,i=1)=>{let s=new yi(new ze(t.map(r=>new Yn(r[0],-r[1]))));if(s.rotateX(-W/2),i<0){let r=s.index.array;for(let o=0;o<r.length;o+=3){let a=r[o];r[o]=r[o+1],r[o+1]=a}s.attributes.normal.array.forEach((o,a,l)=>l[a]=-o)}c.add(s,e,0,n,0)},Ce=(c,e,t,n,i,s=t)=>ue(t,(r,o,a,l,f,h)=>{let u=s[h],d=s[(h+1)%t.length];c.q(e,[r[0],n,r[1]],[o[0],n,o[1]],[d[0],i,d[1]],[u[0],i,u[1]],[l,0,-a])}),be=(c,e,t,n,i,s)=>{let r=et(t,s);Ce(c,e,r,n,n+i),ue(t,(o,a,l,f,h,u)=>{let d=r[u],p=r[(u+1)%t.length];c.q(e,[o[0],n,o[1]],[a[0],n,a[1]],[p[0],n,p[1]],[d[0],n,d[1]],[0,-1,0]),c.q(e,[o[0],n+i,o[1]],[a[0],n+i,a[1]],[p[0],n+i,p[1]],[d[0],n+i,d[1]],[0,1,0])})};function ve(c,e,t,n,i,s,r,o,a={}){let l=s,f=-i,h=[l,0,f],u=(y,w,_)=>[e+i*y+l*_,t+w,n+s*y+f*_],d=(y,w,_,T,S,R)=>c.q(y,u(w,_,R),u(T,_,R),u(T,S,R),u(w,S,R),h),p=(y,w,_,T)=>{for(let R=0;R<6;R+=2){let A=W*R/6,D=W*(R+1)/6,k=W*(R+2)/6;c.q(y,u(0,_,T),u(Math.cos(A)*w,_+Math.sin(A)*w,T),u(Math.cos(D)*w,_+Math.sin(D)*w,T),u(Math.cos(k)*w,_+Math.sin(k)*w,T),h)}},m=a.gl||Je,g=a.fr,x=r/2,v=a.fw??.22,b=a.arch?o-x:o;if(g&&(d(g,-x-v,-v*.6,x+v,b+(a.arch?0:v),.06),a.arch&&p(g,x+v,b,.06)),d(m,-x,0,x,b,.15),a.arch&&p(m,x,b,.15),a.bar&&m===Je){let y=a.bc||E;d(y,-.05,0,.05,b+(a.arch?x*.95:0),.25),d(y,-x,b*.62,x,b*.62+.1,.25)}if(a.sill&&g){let y=u(0,-v*.8,.12);c.box(g,y[0],y[1],y[2],r+v*3,.14,.34,0,-Math.atan2(s,i))}if(a.ped&&g){let y=b+(a.arch?x:0)+v+.1;c.q(g,u(-x-v*1.7,y,.18),u(x+v*1.7,y,.18),u(0,y+r*.34,.18),u(0,y+r*.34,.18),h);let w=u(0,y,.13);c.box(g,w[0],w[1],w[2],r+v*3.6,.16,.3,0,-Math.atan2(s,i))}}function We(c,e,t){ue(e,(n,i,s,r,o)=>{if(o<(t.min??2.6))return;let a=Math.max(1,Math.floor((o-(t.pad??1))/(t.step??3)));for(let l=0;l<a;l++){let f=o*(l+.5)/a,h=n[0]+s*f,u=n[1]+r*f;for(let[d,p,m]of t.rows){let g=m?{...t,...m}:t;g.odd&&l%2||ve(c,h,d,u,s,r,Math.min(g.w??1.2,o/a*.72),p,g)}}if(t.pil)for(let l=0;l<=a;l++){let f=Math.min(o-.4,Math.max(.4,o*l/a)),h=n[0]+s*f+r*.1,u=n[1]+r*f-s*.1,[d,p]=t.pilY;c.box(t.pil,h,(d+p)/2,u,.62,p-d,.3,0,-Math.atan2(r,s)),c.box(t.pil,h,p-.2,u,.86,.4,.46,0,-Math.atan2(r,s)),c.box(t.pil,h,d+.2,u,.8,.4,.42,0,-Math.atan2(r,s))}})}var Tr=(c,e,t,n,i=1.3,s=1.1,r=.9,o=.55)=>ue(t,(a,l,f,h,u)=>{let d=Math.max(1,Math.round(u/(s+r)));for(let p=0;p<d;p++){let m=u*(p+.5)/d;c.box(e,a[0]+f*m-h*o/2,n+i/2,a[1]+h*m+f*o/2,Math.min(s,u/d*.6),i,o,0,-Math.atan2(h,f))}}),Ku=(c,e,t,n,i=.5)=>ue(t,(s,r,o,a,l)=>{let f=Math.round(l/.9);for(let h=0;h<f;h++){let u=l*(h+.5)/f;c.box(e,s[0]+o*u+a*.14,n,s[1]+a*u-o*.14,.42,i,.3,0,-Math.atan2(a,o))}}),Ra={onion:[[.92,0],[1.1,.1],[1.14,.22],[1,.4],[.66,.58],[.3,.74],[.1,.88],[.03,1]],dome:[[1.04,0],[1,.12],[.94,.34],[.8,.58],[.56,.8],[.28,.95],[.02,1]],bar:[[1.14,0],[1.12,.03],[1.02,.05],[1,.14],[.88,.27],[.62,.38],[.44,.43],[.4,.46],[.4,.6],[.5,.61],[.5,.63],[.42,.68],[.28,.78],[.1,.88],[.04,.93],[.02,1]],bell:[[1.12,0],[1.05,.04],[.92,.14],[.66,.32],[.4,.52],[.22,.72],[.1,.88],[.02,1]],cone:[[1.1,0],[.02,1]]},Se=(c,e,t,n,i,s,r,o="bar",a=20,l=0)=>{c.cyl(e,t,n+.05,i,s*Ra[o][0][0],s*Ra[o][0][0]*.98,.14,"y",a);let f=new wt(Ra[o].map(h=>new Yn(h[0]*s,h[1]*r)),a);if(a<=8){let h=f.toNonIndexed();h.computeVertexNormals(),h.rotateY(l),c.add(h,e,t,n,i)}else c.add(f,e,t,n,i)},_t=(c,e,t,n,i=2.2,s=0,r=sn)=>{c.box(r,e,t+i/2,n,.12,i,.12),c.box(r,e,t+i*.66,n,i*.5,.12,.12,0,s),c.sph(r,e,t,n,.2,[1,1,1],8)},Zn=(c,e,t,n,i,s=0)=>{_t(c,e,t,n,i,s),c.box(sn,e,t+i*.84,n,i*.26,.1,.1,0,s),c.box(sn,e,t+i*.34,n,i*.32,.1,.1,0,s,.35)},Dt=(c,e,t,n,i=3)=>{c.cyl(Q,e,t+i/2,n,.05,.05,i,"y",6),c.sph(sn,e,t+.25,n,.22,[1,1,1],10),c.box(sn,e+.45,t+i-.3,n,.9,.4,.04)},ju=c=>{let e=c.length,t=(n,i,s)=>(i[0]-n[0])*(s[1]-n[1])-(i[1]-n[1])*(s[0]-n[0]);for(let n=0;n<e;n++)for(let i=n+2;i<e;i++){if(!n&&i===e-1)continue;let s=c[n],r=c[n+1],o=c[i],a=c[(i+1)%e];if(t(s,r,o)*t(s,r,a)<0&&t(o,a,s)*t(o,a,r)<0)return!1}return!0},Ju=c=>c.filter((e,t)=>{let n=c[(t+1)%c.length];return Math.hypot(e[0]-n[0],e[1]-n[1])>.07});function Er(c,e,t,n,i,s=.45){let r=et(t,s),o=[],a=r,l=0;for(let h=0;h<14&&a.length>2;h++){let u=gs(a)*.985;if(u<.02)break;let d=et(a,-u);if(h&&!ju(d)||(l+=u,o.push([a,d,l]),a=Ju(d),ut(a)<.6))break}let f=n;for(let[h,u,d]of o){let p=n+i*d/l;Pl(c,e,h,f,u,p),f=p}if(a.length>2&&Math.abs(ut(a))>.3){pt(c,e,a,f);let h,u,d,p,m,g=1e9;ue(a,(T,S,R,A)=>{let D=1e9,k=-1e9,V=1e9,H=-1e9;for(let J of a){let Le=J[0]*R+J[1]*A,ke=J[1]*R-J[0]*A;D=Math.min(D,Le),k=Math.max(k,Le),V=Math.min(V,ke),H=Math.max(H,ke)}let K=(k-D)*(H-V);K<g&&(g=K,h=[R,A],u=D,d=k,p=V,m=H)});let x=d-u,v=m-p,b=(u+d)/2,y=(p+m)/2,w=null,_=(T,S)=>{let R=!1;for(let A=0,D=a.length-1;A<a.length;D=A++){let k=a[A],V=a[D];k[1]>S!=V[1]>S&&T<(V[0]-k[0])*(S-k[1])/(V[1]-k[1])+k[0]&&(R=!R)}return R};for(let T=.995;T>.6&&ut(a)>14;T-=.035){let S=It([[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,A])=>{let D=b+R*x/2*T,k=y+A*v/2*T;return[D*h[0]-k*h[1],D*h[1]+k*h[0]]}));if(S.filter(R=>_(...R)).length>3){w=S;break}}if(w){let T=gs(w)*.985,S=et(w,-T);Pl(c,e,w,f,S,f+Math.min(i*1.1,i/l*T*.8)),ut(S)>.4&&pt(c,e,S,f+Math.min(i*1.1,i/l*T*.8))}}return pt(c,dt,r,n-.02,-1),a}var Pl=(c,e,t,n,i,s)=>ue(t,(r,o,a,l,f,h)=>{let u=i[h],d=i[(h+1)%t.length];c.q(e,[r[0],n,r[1]],[o[0],n,o[1]],[d[0],s,d[1]],[u[0],s,u[1]],[l*.7,.7,-a*.7])}),Ia=(c,e,t,n,i,s=.5)=>{let r=et(t,s),o=ae(t);return ue(r,(a,l,f,h)=>c.q(e,[a[0],n,a[1]],[l[0],n,l[1]],[o[0],n+i,o[1]],[o[0],n+i,o[1]],[h*.7,.7,-f*.7])),pt(c,dt,r,n-.02,-1),o};function Sr(c,e,t,n,i,s,r=.4){if(n.length!==4)return Er(c,e,n,i,s,r);let o=(T,S)=>Math.hypot(n[T][0]-n[S][0],n[T][1]-n[S][1]),a=o(0,1)+o(2,3)>=o(1,2)+o(3,0)?0:1,l=[0,1,2,3].map(T=>n[(T+a)%4]),f=[(l[3][0]+l[0][0])/2,(l[3][1]+l[0][1])/2],h=[(l[1][0]+l[2][0])/2,(l[1][1]+l[2][1])/2],u=h[0]-f[0],d=h[1]-f[1],p=Math.hypot(u,d)||1,m=u/p,g=d/p,x=o((a+1)%4,(a+2)%4)/2||1,v=s/x,b=i-r*v,y=(T,S,R)=>[T[0]+m*r*S+g*r*R,b,T[1]+g*r*S-m*r*R],w=[f[0]-m*r,i+s,f[1]-g*r],_=[h[0]+m*r,i+s,h[1]+g*r];for(let T of[.12,0]){let S=T?e:dt,R=T?1:-1,A=D=>[D[0],D[1]+T,D[2]];c.q(S,A(y(l[0],-1,1)),A(y(l[1],1,1)),A(_),A(w),[g*R,R,-m*R]),c.q(S,A(y(l[3],-1,-1)),A(y(l[2],1,-1)),A(_),A(w),[-g*R,R,m*R])}for(let[T,S,R,A]of[[l[3],l[0],f,-1],[l[1],l[2],h,1]])c.q(t,[T[0],i,T[1]],[S[0],i,S[1]],[R[0],i+s,R[1]],[R[0],i+s,R[1]],[m*A,0,g*A]);return[f,h]}var La=(c,e,t,n)=>Math.max(...c.map(i=>(i[0]-e[0])*t+(i[1]-e[1])*n));function Ai(c){let e=new oe,{W:t,H:n,n:i=6,D:s=3,r=.55,mt:o=E,wl:a=o,st:l=5}=c;for(let d=0;d<l;d++)e.box(_n,0,.09+d*.17,s/2+(l-d)*.18,t+1.4+(l-d)*.5,.18,s+.6+(l-d)*.5);let f=l*.17;for(let d=0;d<i;d++){let p=-t/2+r+(t-2*r)*d/(i-1);e.cyl(o,p,f+n/2,s,r,r*.84,n,"y",18),e.box(o,p,f+.15,s,r*2.5,.3,r*2.5),e.cyl(o,p,f+.42,s,r*1.2,r*1.1,.25,"y",18),e.cyl(o,p,f+n-.32,s,r*.9,r*1.25,.35,"y",18),e.box(o,p,f+n-.06,s,r*2.7,.26,r*2.7)}let h=f+n;e.box(o,0,h+.55,s/2,t+.5,1.1,s+1.3),e.box(o,0,h+1.22,s/2+.1,t+1.1,.26,s+1.9);let u=c.ph??t*.16;if(u){e.ext(a,[[-t/2-.3,0],[t/2+.3,0],[0,u]],s+1,0,h+1.34,s/2,0);for(let d of[1,-1]){let p=Math.hypot(t/2+.6,u),m=Math.atan2(u,t/2+.6);e.box(o,d*(t/4+.15),h+1.45+u/2,s/2+.1,p,.3,s+1.9,0,0,-d*m)}}return e}var _r=(c,e,t,n,i,s)=>{let r=new oe;r.cyl(Q,0,0,0,s*1.12,s*1.12,.1,"z",28),r.cyl(E,0,0,.06,s,s,.08,"z",28);for(let o=0;o<12;o++){let a=o*W/6;r.box(Q,Math.cos(a)*s*.82,Math.sin(a)*s*.82,.12,s*.16,s*.05,.03,0,0,a)}r.box(Q,s*.2,s*.12,.13,s*.5,s*.07,.03,0,0,.55),r.box(Q,0,s*.36,.14,s*.05,s*.75,.03),c.put(r,e,t,n,i)};function Ee(c,e,t,n,i={}){let s=Ie[e],r=new oe,o=[],a={};for(let h of s.l){let[u,d,p,m,g,x,v,b]=h,y=_i(h[8]),w=t({i:u,part:d,h:p,mn:m,rk:g,rh:x,wc:v,rc:b,P:y,a:ut(y)});if(!w)continue;a[u]=y;let _=w.h??p,T=w.y0??(m||-(i.base??4)),S=w.rk??g,R=w.rh??(S?x||Math.min(6,2+gs(y)*.7):0),A=S?_-R:_,D=w.wall,k=w.roof||ne;if(Ce(r,D,y,T,A),(m>0||w.y0>0)&&pt(r,D,y,T,-1),!m&&w.pl!==0&&be(r,w.pl||_n,y,-4,4+(w.ph??.9),.12),w.cor!==0){let H=w.cor||D,K=w.cw??.35;be(r,H,y,A-.55,.3,K*.55),be(r,H,y,A-.25,.3,K)}for(let H of w.belts||[])be(r,w.bc||w.cor||D,y,H,.28,.18);for(let H of[w.win].flat())H&&We(r,y,H);w.teeth&&Ku(r,w.teeth,y,A-.8);let V=ae(y);if(S===1)Ia(r,k,y,A,R,w.ov??.5);else if(S===2)Er(r,k,y,A,R,w.ov??.5);else if(S===3)Sr(r,k,D,y,A,R,w.ov??.35);else if(S===4||S===5||w.helm){let H=Math.sqrt(ut(y)/W);pt(r,k,y,A),Se(r,k,V[0],A,V[1],H*(w.hr??1),R,w.helm||(S===4?"dome":"onion"),w.seg||20)}else if(pt(r,w.roof||$e,y,A),w.par){Ce(r,D,et(y,-.35),A+w.par,A),Ce(r,D,y,A,A+w.par);let H=et(y,-.35);ue(y,(K,J,Le,ke,ce,le)=>{let se=H[le],Ge=H[(le+1)%y.length];r.q(D,[K[0],A+w.par,K[1]],[J[0],A+w.par,J[1]],[Ge[0],A+w.par,Ge[1]],[se[0],A+w.par,se[1]],[0,1,0])})}w.top&&w.top(r,V,_,y),!m&&!w.air&&p>2&&Ar(o,y)}n?.(r,a,o);let[l,f]=s.o;c.add(r,l,f,0);for(let[h,u,d]of o)c.eng.solids.push([l+h,f+u,d]);for(let h of i.lights||[])c.lights.push([l+h[0],f+h[1],h[2]||18,...h[3]||[.95,.74,.46]]);return r}function Ar(c,e){let t=Math.max(.6,Math.min(2.2,gs(e))),n=et(e,-Math.min(t,gs(e)));ue(n,(i,s,r,o,a)=>{let l=Math.ceil(a/(t*1.4));for(let f=0;f<l;f++)c.push([i[0]+r*a*f/l,i[1]+o*a*f/l,t])})}var N=(c={})=>({w:1.25,step:3.1,fr:E,arch:0,bar:1,sill:1,...c});var nn=P(14538440),Si=(c,e=1,t=1.7,n={})=>({rows:c,w:e,step:t,arch:1,gl:nn,fr:null,min:1.6,pad:.4,...n}),ps=(c,e={})=>({rows:c,w:.34,step:3.4,gl:Q,fr:Da,fw:.16,min:2,...e});function $u(c){Ee(c,"mir",e=>e.i<3?null:e.mn===10&&e.h>=30?{wall:tn,roof:ne,h:e.h+(e.i===5?2:0),rh:e.rh+(e.i===5?2:0),cor:E,teeth:Pt,y0:9,belts:[13.2,17],bc:Pt,win:[Si([[10.2,2.4]],.95,1.45),Si([[14.1,2.3]],.95,1.45),Si([[17.7,2.4]],.95,1.45),ps([[14.7,1.1],[18.3,1.1]],{step:4.5})],top:(t,n,i)=>Dt(t,n[0],i-.2,n[1],2.6)}:e.i===8||e.i===20?{wall:tn,roof:ne,rk:2,rh:7,cor:E,belts:[5.6,10.2],bc:E,win:[N({rows:[[1.8,1.9]],w:1,step:4.6,arch:1}),N({rows:[[6.6,2.3],[11.2,2.2]],w:1.35,step:4.1,ped:1})],top:(t,n,i,s)=>{if(e.i===8)for(let[r,o]of[[62,24],[66,8],[48,-14],[28,-20]])t.box(Pt,r,i-1.5,o,1.3,5,1),t.box(E,r,i+1.1,o,1.6,.3,1.3)}}:e.i===9||e.i===10?{wall:Pt,roof:Ei,cor:0,h:e.i===9?11:10.6,win:[ps([[e.i===9?6.6:8,1]],{fr:nn,step:3}),...e.i===9?[Si([[3,1.7]],.8,2.6)]:[]]}:{wall:Pt,roof:Ei,rk:0,cor:e.h>8?E:0,cw:.22,belts:e.h>8?[5.2]:[],bc:tn,win:e.h>8?[Si([[6.1,2.2]],.9,1.6),ps([[2.4,1.3]],{fr:nn})]:e.a>250?[ps([[4.2,1]])]:[],par:0,ph:1.3},e=>{let t=new oe;t.box(Pt,0,3.6,.2,6.2,7.4,1.2),ve(t,0,-.2,.82,-1,0,3.4,5,{arch:1,gl:Q,fr:E,fw:.35}),t.rb(E,0,6.2,.85,1.5,1.5,.12,.2),t.rb(P(10690584),0,6.2,.92,1,1.1,.1,.2),e.put(t,-4.6,0,4.6,-W/2),e.box(dt,-11,.12,4.6,12,.25,4.2);for(let n of[1,-1]){e.box(dt,-11,1.05,4.6+n*2,12,.12,.12);for(let i=0;i<7;i++)e.box(dt,-16.6+i*1.9,.55,4.6+n*2,.14,1.1,.14)}},{base:6,lights:[[-9,-3,14],[-9,12,14],[20,-33,16],[-16,36,14]]})}function ed(c){let e=P(15522990),t=E;Ee(c,"nes",n=>{if(n.i<2)return{wall:e,roof:ne,rk:2,rh:n.i?3:1.4,h:n.i?8:4.4,win:N({rows:[[1.4,1.8],...n.i?[]:[]]}),cor:E};let i=ae(n.P);if(Math.hypot(i[0]+122,i[1]-50)<4.5||Math.hypot(i[0]+166,i[1]+7)<4)return null;if(i[0]<-190&&i[1]>30)return n.h>2.5?{wall:$e,y0:2,h:3.2,rk:1,rh:1,roof:$e,cor:0,air:1}:{wall:dt,h:n.h,cor:0,pl:0,rk:0,roof:dt};if(n.a<20||n.h<=4.3)return{wall:e,roof:ne,rk:0,h:n.h>5?n.h-3:n.h,cor:0,pl:n.h<5?0:void 0,win:n.a>60&&n.h>=4&&!n.mn?N({rows:[[1.1,2]],w:1.3,step:3.6,arch:1}):null};if(n.mn>3)return{wall:e,roof:ne,rk:2,rh:2.6,h:10.5,cor:E,cw:.35,win:N({rows:[[5.2,2]],w:1.1,step:3})};if(n.h<=11&&i[0]<-125)return{wall:e,roof:ne,rk:2,rh:2.6,h:11,cor:E,cw:.45,belts:[4.4],bc:E,win:[N({rows:[[1.4,2]],w:1.15,step:3.3,arch:1}),N({rows:[[5.2,2]],w:1.1,step:3.3})]};let s=n.h>=17,r=n.i===15;return{wall:e,roof:ne,rk:n.rk===6?0:n.rk?2:0,h:s?18.5:r?16:n.h>12?15.5:n.h,rh:s?4.2:r?5:n.rk?4.2:0,cor:E,cw:.5,belts:n.h>10?[4.6,8.6]:[],bc:E,par:n.rk?0:.9,win:n.h>10?[N({rows:[[1.5,2]],w:1.15,step:3.2,arch:1}),N({rows:[[5.4,2.3]],w:1.2,step:3.2,ped:1}),N({rows:[[9.2,s?2.2:1.35]],w:1.1,step:3.2})]:N({rows:[[1.4,2]],step:3.4,arch:1}),top:(o,a,l)=>{for(let f of[-1,1])o.box(E,a[0]+f*2.2,l-.8,a[1]+f,.9,3,.9)}}},(n,i)=>{let s=(a,l,f,h,u)=>{let d=[];for(let m=0;m<8;m++)d.push([a+Math.cos((m+.5)*W/4)*f,l+Math.sin((m+.5)*W/4)*f]);let p=It(d);Ce(n,e,p,-4,h);for(let m of[4.6,8.6,14,h-.5])be(n,E,p,m,.4,.3);We(n,p,N({rows:[[5.4,2],[9.4,1.8],[15,2.4]],w:.95,step:2,arch:1,min:1.2,pad:0})),Se(n,$e,a,h,l,f,u,"bar",8,W/8),Dt(n,a,h+u-.4,l,3)};s(-122,50,5.2,21,12.5),s(-166,-7,3.9,16.5,10);{let a=new oe;a.box(e,0,3.2,0,6,6.4,1),ve(a,0,0,.51,-1,0,3.4,4.8,{arch:1,gl:Q,fr:E,fw:.35}),n.put(a,-170.6,0,-9.2,-W/2+.42)}let r=ae(i[21]),o=Ai({W:13,H:8.5,n:6,D:.5,r:.45,mt:E,wl:e,st:3,ph:3.2});n.put(o,r[0]+4,3.8,r[1]+9,0)},{base:7,lights:[[-150,15,24],[-178,-14,16],[-130,30,20],[-90,45,20],[-75,8,20],[-100,5,18],[-60,40,18]]})}function td(c){Ee(c,"nest",e=>e.i===3?{wall:Ca,roof:ne,cor:E,y0:9,win:N({rows:[[11,1.6]],w:1,step:2.4,arch:1,min:2}),top:(t,n,i)=>Dt(t,n[0],i,n[1])}:e.i===2?{wall:Ca,roof:ne,cor:E,belts:[5.5],win:N({rows:[[1.6,2.4],[6.8,1.7]],w:1.1,step:3,arch:1})}:null,null,{lights:[[5,8,14]]})}function nd(c){let e=P(15654320);Ee(c,"nesr",t=>t.i===0||t.i===1||t.i===12&&!1?null:t.i===5?{wall:e,h:19,rk:0,cor:E,cw:.6,belts:[13.6],win:N({rows:[[1.6,2.4],[7.2,2.6],[14.8,2.3]],w:1.3,step:3.2,arch:1}),top:(n,i,s,r)=>{ue(r,(o,a,l,f,h)=>{h>4&&_r(n,o[0]+l*h/2+f*.1,17.9,o[1]+f*h/2-l*.1,Math.atan2(f,-l),.75)})}}:t.i===6?{wall:e,y0:18.8,h:30,rk:4,rh:6,helm:"bar",seg:8,hr:1.05,roof:$e,cor:E,win:N({rows:[[20.2,2.6]],w:1,step:2,arch:1,min:1.8}),top:(n,i,s)=>Dt(n,i[0],s-.3,i[1])}:t.i===7||t.i===8?null:t.i>=9&&t.i<=13?{wall:e,rk:2,rh:2.6,h:7,roof:ne,cor:E,win:N({rows:[[.4,2.8]],w:1.7,step:3.3,arch:1})}:t.i===15?{wall:e,rk:0,h:9.3,cor:0,roof:ne}:{wall:e,roof:ne,rk:2,rh:5.5,h:15,cor:E,cw:.6,belts:[4.9],bc:E,win:N({rows:[[1.5,2.3],[6,2.2]],w:1.3,step:3.4,arch:1})},null,{lights:[[0,-14,16],[14,14,16],[-24,2,16]]})}function id(c){let e=P(15262418);Ee(c,"nesf",t=>{if(t.i<2)return null;if(t.i===8)return{wall:e,y0:11,h:27,rk:4,rh:7,helm:"dome",roof:he,cor:E,win:N({rows:[[14.6,3]],w:1.2,step:3,arch:1,min:2})};if(t.i===9)return{wall:e,y0:26,h:31,rk:0,cor:E,win:N({rows:[[27.3,2.2]],w:.7,step:1.6,arch:1,min:.8,pad:0})};if(t.i===10)return{wall:e,y0:30.5,h:34,rk:5,rh:3,roof:he,hr:2,cor:0,top:(i,s,r)=>_t(i,s[0],r,s[1],2.4)};let n=t.i===5||t.i===6;return{wall:e,roof:ne,rk:t.a<14?0:n?3:2,h:t.a<14?13:t.h,cor:E,cw:.5,belts:n?[8]:[],win:N(n?{rows:[[4,4.2],[9.4,2.4]],w:1.4,step:4.6,arch:1}:{rows:[[3,2.6]],w:1.1,step:4,arch:1})}},(t,n)=>{let[i,s]=[-20,-14]},{lights:[[14,20,16],[-22,-14,16]]})}function sd(c){let e=P(15191982),t=P(15985369);Ee(c,"kos",n=>{if(n.i<8||n.i===23)return null;if(n.rk===1){let s=n.h>11;return{wall:e,rk:0,h:s?17.5:14,cor:0,roof:$e,belts:[4.6,8.6,s?16.2:12.8],bc:t,win:N({rows:[[5.4,2.6],[9.6,2]],w:.9,step:3,fr:t,arch:1,min:2}),top:(r,o,a,l)=>{let f=et(l,.35);be(r,t,l,a-.9,.9,.35),pt(r,$e,f,a),Tr(r,t,f,a,1.5,.8,.7,.45)}}}return{wall:e,rk:0,h:n.i===10?12.2:9.6,cor:0,roof:$e,belts:[4.6],bc:t,win:N({rows:n.i===10?[[1.4,2.6],[5.6,4.2]]:[[1.4,2.5],[5.5,2.7]],w:1.5,step:3.7,fr:t,arch:1}),top:(s,r,o,a)=>{be(s,t,a,o-.6,.6,.25),Tr(s,t,a,o,1.1,.8,.8,.45)}}},null,{base:5,lights:[[0,-32,18],[36,-6,18],[-30,8,18],[0,22,18]]})}function rd(c){let e=P(9406588),t=_i(Ie.lida.l.find(v=>v[0]===4)[8]),n=new oe,i=[],s=et(t,-2.4),r=12,o=2;Ce(n,e,t,-5,6),Ce(n,tn,t,6,r),ue(s,(v,b,y,w)=>{n.q(e,[v[0],-5,v[1]],[b[0],-5,b[1]],[b[0],6,b[1]],[v[0],6,v[1]],[-w,0,y]),n.q(tn,[v[0],6,v[1]],[b[0],6,b[1]],[b[0],r,b[1]],[v[0],r,v[1]],[-w,0,y])}),ue(t,(v,b,y,w,_,T)=>{let S=s[T],R=s[(T+1)%t.length];n.q(Ei,[v[0],r,v[1]],[b[0],r,b[1]],[R[0],r,R[1]],[S[0],r,S[1]],[0,1,0])}),We(n,t,ps([[9,1.2]],{fr:Pt,step:4.2})),Tr(n,tn,t,r,1.3,1.5,.9,.6);let a=v=>Math.abs(Math.sin(v*127.1)*43758.5)%1;ue(t,(v,b,y,w,_,T)=>{for(let S=0;S<_*4.5;S++){let R=S+T*977+1,A=a(R),D=.2+a(R+.37)*5.6,k=.18+a(R+.71)*.34;Math.abs(_*A-_/2)<3||n.sph(P([10525328,12893098,11575438,9407880][R%4]),v[0]+y*_*A+w*.02,D,v[1]+w*_*A-y*.02,k,[1.2,.8,.45],4)}});let l=ae(t),f=(v,b)=>[[v,b]],h=t.map(v=>[v[0]-l[0],v[1]-l[1],v]),u=h.reduce((v,b)=>b[0]-b[1]>v[0]-v[1]?b:v)[2],d=h.reduce((v,b)=>-b[0]+b[1]>-v[0]+v[1]?b:v)[2];for(let[v,b]of[[u,24],[d,24]]){let y=v[0]+(l[0]-v[0])*.09,w=v[1]+(l[1]-v[1])*.09,_=[[y-6,w-6],[y+6,w-6],[y+6,w+6],[y-6,w+6]],T=It(_);Ce(n,e,T,-5,7),Ce(n,tn,T,7,b),We(n,T,N({rows:[[9,1.7],[13.5,1.7]],w:.9,step:5,arch:1,fr:nn})),We(n,T,Si([[18.4,2.2]],.9,1.9)),be(n,Pt,T,b-.6,.6,.4),Er(n,ne,T,b,8.5,.8),Dt(n,y,b+8,w),Ar(i,T)}let p=null;if(ue(t,(v,b,y,w,_)=>{(!p||w*1+0>p.k)&&(p={k:Math.abs(w)*(v[0]>l[0]?1:0)*Math.min(1,_/30),p:v,dx:y,dz:w,l:_})}),p){let v=p.p[0]+p.dx*p.l*.5,b=p.p[1]+p.dz*p.l*.5;ve(n,v,0,b,p.dx,p.dz,4.2,5.2,{arch:1,gl:Q,fr:Pt,fw:.6})}let m=s;ue(t,(v,b,y,w,_)=>{for(let T=1;T<_;T+=2.4)i.push([v[0]+y*T-w*1.2,v[1]+w*T+y*1.2,1.5])});let[g,x]=Ie.lida.o;c.add(n,g,x,0);for(let v of i)c.eng.solids.push([g+v[0],x+v[1],v[2]]);for(let v of[[24,0],[-20,-42],[-20,44]])c.lights.push([g+v[0],x+v[1],18,.95,.72,.44])}function od(c){let e=new oe,t=6.9,n=29.4,i=P(9851194,52),s=P(8865071,52);e.cyl(i,0,n/2-2,0,t+.12,t-.1,n+4,"y",56),e.cyl(_n,0,.2,0,t+.7,t+.5,1.2,"y",40);let r=(f,h,u,d)=>e.cyl(d,0,f,0,u,u,h,"y",56);for(let f of[22.2,23.9])r(f,.35,t+.16,s);for(let f=0;f<72;f++){let h=f/72*W*2;e.box(f%2?nn:s,Math.cos(h)*(t+.04),23.05,Math.sin(h)*(t+.04),.16,1.25,.44,0,-h)}r(n-.5,1.1,t+.22,s);let o=(f,h,u,d,p)=>{let m=Math.cos(f),g=Math.sin(f);ve(e,m*(t+.1),h,g*(t+.1),-g,m,u,d,p)};for(let f=0;f<16;f++){let h=f/16*W*2+.1;o(h,25,.85,2.4,{arch:1,gl:f%2?nn:Q,fr:s})}for(let f=0;f<10;f++)o(f*2.4,4.6+f*1.75,.42,1.5,{arch:1,gl:Q,fr:nn,fw:.2});o(W/2,0,1.7,3,{arch:1,gl:dt,fr:nn,fw:.4});for(let f=0;f<14;f++){let h=(f+.5)/14*W*2;e.box(i,Math.cos(h)*(t-.25),n+.85,Math.sin(h)*(t-.25),.75,1.7,1.75,0,-h),e.box(s,Math.cos(h)*(t-.25),n+1.75,Math.sin(h)*(t-.25),.95,.2,1.95,0,-h)}e.cyl(Pa,0,n+.7,0,4.2,.05,1.6,"y",24);let[a,l]=Ie.kam.o;c.add(e,a,l,0),c.eng.solids.push([a,l,7.3]);for(let f=0;f<4;f++)c.lights.push([a+Math.cos(f*1.57+.7)*11,l+Math.sin(f*1.57+.7)*11,14,.95,.7,.42])}function ad(c){let e=P(14997695),t=P(12101256);Ee(c,"ruz",n=>n.i===5?{wall:t,rk:0,h:11,cor:0,roof:P(7168848),belts:[5.6],bc:e,win:[{rows:[[1.4,3],[6.6,3]],w:1.6,step:3.8,gl:Q,fr:e,arch:1,sill:1}],top:(i,s,r,o)=>ue(o,(a,l,f,h,u)=>{for(let d=.8,p=0;d<u-1;d+=1.7,p++){let m=(p*7+Math.floor(u))%5*.7;i.box(p%3?t:Pt,a[0]+f*d-h*.4,r+m/2,a[1]+h*d+f*.4,1.7,m,.8,0,-Math.atan2(h,f))}})}:n.i===6||n.i===7?{wall:e,rk:0,h:7.6,cor:e,cw:.5,roof:P(7168848),win:[{rows:[[.6,4.6]],w:1.9,step:3.3,gl:Q,fr:t,arch:1}],top:(i,s,r,o)=>Tr(i,e,o,r,.7,.4,.5,.3)}:n.i===8?{wall:e,roof:ne,rk:2,rh:4.5,h:12,cor:E,belts:[4.4],win:N({rows:[[1.4,2.2],[5,1.9]],step:3.4,ped:0})}:null,(n,i,s)=>{let r=new oe;for(let f of[1,-1]){r.box(e,f*5.6,5,0,5.2,10,5);for(let h of[2.7,-2.7])for(let u of[3.8,7.4])r.cyl(E,f*u,4.6,h,.46,.4,8,"y",16),r.box(E,f*u,.4,h,1.2,.8,1.2),r.box(E,f*u,8.8,h,1.15,.4,1.15)}let o=new ze([[-3.05,4.6],[3.05,4.6],[3.05,10],[-3.05,10]].map(f=>new Yn(...f))),a=new Xt;a.moveTo(-2.9,4.6),a.absarc(0,4.7,2.9,W,0,!0),a.lineTo(-2.9,4.6),o.holes.push(a);let l=new Ke(o,{depth:5,bevelEnabled:!1});l.translate(0,0,-2.5),r.add(l,e),r.box(E,0,9.6,0,17.4,1.1,6.4),r.box(E,0,10.3,0,18,.35,7),r.box(e,0,11.6,0,16,2.3,5),r.box(E,0,12.9,0,17,.35,6);for(let f of[-1,1])r.sph(E,f*7,13.8,0,.8),r.box(E,f*7,13.2,0,1,.5,1);n.put(r,0,0,62,0);for(let f of[-1,1])s.push([f*5.6,62,3])},{base:4,lights:[[0,70,16],[0,54,16],[-40,20,16],[45,24,16]]})}function cd(c){let e=P(15787987),t=P(14205852),n=P(13217930);Ee(c,"gfar",i=>{if(i.i<8&&i.i!==1&&i.i!==0||i.i<2)return null;let s=[16,17,18,22,23,24,40,21].includes(i.i);return i.i===12?{wall:e,roof:ne,rk:3,rh:7,h:26,cor:E,cw:.7,belts:[14],win:N({rows:[[4.5,6.2],[16,3.4]],w:1.9,step:6,arch:1})}:i.i===13?{wall:e,roof:ne,rk:3,rh:7,h:26,cor:E,cw:.7,belts:[14],win:N({rows:[[4.5,6.2],[16,3.4]],w:1.9,step:7,arch:1})}:i.i===31?{wall:e,y0:17,h:43,rk:4,rh:12,helm:"dome",roof:he,seg:28,cor:E,cw:.8,belts:[24],win:N({rows:[[25.4,4]],w:1.5,step:4,arch:1,min:2.5})}:i.i===14?{wall:e,y0:42,h:48,rk:0,cor:E,win:N({rows:[[43.6,3]],w:.8,step:2,arch:1,min:1,pad:0})}:i.i===15?{wall:e,y0:47.5,h:56,rk:5,rh:7,helm:"bell",hr:2.2,roof:he,cor:0,top:(r,o,a)=>_t(r,o[0],a,o[1],3)}:[17,23].includes(i.i)?{wall:e,rk:0,h:33,cor:E,cw:.8,belts:[13.5,24],bc:E,win:N({rows:[[4,5],[15.5,4.4],[26,4]],w:1.6,step:4,arch:1})}:[18,24].includes(i.i)?{wall:e,y0:32.5,h:43,rk:0,cor:E,cw:.7,win:{rows:[[34.6,5.6]],w:2.1,step:4,arch:1,gl:Q,fr:E,fw:.35}}:i.i===20||i.i===25?{wall:e,y0:42.5,h:56,rk:4,rh:12.5,helm:"bar",seg:8,hr:1.05,roof:he,cor:E,top:(r,o,a)=>_t(r,o[0],a-.3,o[1],3)}:[16,22,19,26,27,28,8,9,10,37].includes(i.i)||i.i===29?null:i.i===30?{wall:e,rk:0,h:29,cor:E,cw:.8,belts:[13.5],win:N({rows:[[16,5.4]],w:3,step:12,arch:1}),top:(r,o,a,l)=>{for(let f=0;f<3;f++)ve(r,l[0][0],0,l[0][1],1,0,.1,.1,{})}}:i.i===35||i.i===38?{wall:e,h:24,rk:4,rh:6,helm:"dome",roof:he,cor:E,win:N({rows:[[4,4],[11,3]],w:1.2,step:3.6,arch:1})}:i.i===34||i.i===36?{wall:e,y0:22,h:29,rk:4,rh:4,helm:"bar",seg:8,roof:he,cor:E,win:N({rows:[[23,1.8]],w:.6,step:1.8,arch:1,min:.9,pad:0}),top:(r,o,a)=>_t(r,o[0],a-.2,o[1],2)}:{wall:e,roof:ne,rk:i.rk===1||i.rk===6?2:i.rk,rh:Math.max(3,i.rh||3),cor:E,belts:[],win:N({rows:[[3.2,3.4],...i.h>17?[[9.4,2.6]]:[]],w:1.4,step:4.6,arch:1})}},(i,s)=>{let r=ae(s[17]),o=ae(s[23]),a=(r[0]+o[0])/2,l=(r[1]+o[1])/2,f=Math.atan2(o[1]-r[1],o[0]-r[0]),h=-Math.abs(Math.sin(f)),u=Math.cos(f)*(Math.sin(f)>0?1:-1),d=new oe;d.box(E,0,3.6,0,5.4,7.2,.7),ve(d,0,0,.36,-1,0,2.6,5.2,{arch:1,gl:dt,fr:t,fw:.3}),d.ext(E,[[-3.2,0],[3.2,0],[0,1.7]],1.1,0,7.2,.1,0);for(let p of[-1,1])d.cyl(E,p*2.3,3.4,.65,.32,.27,6.4,"y",14);i.put(d,a+h*4.4,0,l+u*4.4,Math.atan2(h,u));{let p=new oe,m=new ze,g=Math.max(3,Math.hypot(r[0]-o[0],r[1]-o[1])/2-3.6);m.moveTo(-g,0),m.lineTo(g,0),m.lineTo(g,2),m.bezierCurveTo(g*.75,2.4,g*.8,5,g*.5,5.4),m.bezierCurveTo(g*.45,7.6,g*.2,8.4,0,8.6),m.bezierCurveTo(-g*.2,8.4,-g*.45,7.6,-g*.5,5.4),m.bezierCurveTo(-g*.8,5,-g*.75,2.4,-g,2),p.add(new Ke(m,{depth:1.1,bevelEnabled:!1}),e,0,0,-.55),ve(p,0,1.6,.56,-1,0,1.5,3.4,{arch:1,gl:nn,fr:E});for(let v of[-1,1])p.cyl(E,v*(g*.62),1.6,.7,.24,.2,3.2,"y",12),p.sph(E,v*g*.9,2.6,0,.5,[1,1.4,1],10);_t(p,0,8.5,0,2.4);let x=ae(s[30]);i.put(p,x[0]+h*.6,28.9,x[1]+u*.6,Math.atan2(h,u))}},{lights:[[-38,2,22],[-36,16,18],[20,-20,18],[10,38,18]]})}function ld(c){let e=P(9390645,52),t=[4160090,13211950,8014374,3103354],n=new oe,i=_i(Ie.gkol.l[0][8]),s=[];Ce(n,e,i,-6,9),be(n,tn,i,8.4,.6,.3);for(let l of[2.6,5])be(n,P(11035208,52),i,l,.22,.08);Er(n,Pa,i,9,2.2,.6),We(n,i,{rows:[[4.6,2.7]],w:.85,step:4.4,arch:1,gl:Je,fr:tn,fw:.3,min:3}),ue(i,(l,f,h,u,d)=>{for(let p=0;p<d*2.4;p++){let m=Math.abs(Math.sin(p*127.1+d)*43758.5)%1*d,g=.4+Math.abs(Math.sin(p*311.7+d)*24634.6)%1*3.6,x=.2+p*.57%1*.42;n.sph(P([9076600,6975348,10521212,5853774][p%4],56,.35),l[0]+h*m+u*.03,g,l[1]+u*m-h*.03,x,[1.25,.85,1],7)}for(let p=2.2;p<d-1.5;p+=3.6){let m=P(t[Math.floor(p)%4],255,.25),g=l[0]+h*p+u*.09,x=l[1]+u*p-h*.09,v=-Math.atan2(u,h);n.box(m,g,7.4,x,.26,1.3,.1,0,v),n.box(m,g,7.55,x,.95,.26,.1,0,v);for(let b of[-1,1])n.box(m,g+h*b*1.1,6.5,x+u*b*1.1,.3,.3,.1,0,v,.785)}});let r=ae(i);n.cyl(e,r[0],13,r[1],2.1,2.1,8,"y",18);for(let l=0;l<8;l++){let f=l*W/4;ve(n,r[0]+Math.cos(f)*2.05,14.4,r[1]+Math.sin(f)*2.05,-Math.sin(f),Math.cos(f),.5,1.8,{arch:1,fr:E,fw:.12})}Se(n,Pa,r[0],16.9,r[1],2.4,4.2,"onion"),Zn(n,r[0],21,r[1],2.4),Ar(s,i);let[o,a]=Ie.gkol.o;c.add(n,o,a,0);for(let l of s)c.eng.solids.push([o+l[0],a+l[1],l[2]]);c.lights.push([o+8,a+10,16,.95,.72,.44],[o-24,a,14,.95,.72,.44])}function fd(c){let e=P(15325632),t=P(14137760),n=P(10326916);Ee(c,"gold",i=>i.h<.5||i.i===0||i.i===8||i.i===4||i.i===28?null:i.i===9?{wall:P(9074022),rk:0,h:2.4,cor:0,roof:Da,par:.5}:[1,3,5].includes(i.i)?null:i.i===30?{wall:e,roof:ne,rk:2,rh:4.6,h:14,cor:E,cw:.5,belts:[4.9],bc:E,win:[N({rows:[[1.4,2.2],[5.8,2.4]],w:1.2,step:3.3,ped:1})]}:i.i===29?{wall:e,roof:ne,rk:2,rh:5,h:18,y0:8,cor:E,cw:.5,win:N({rows:[[9.8,2.3]],w:1.2,step:3.3})}:i.i===2||i.i===37||i.i===42?{wall:t,y0:i.i===42?14:void 0,roof:ne,rk:i.i===42?1:2,h:i.i===42?27:17,rh:i.i===42?9:4.5,cor:E,belts:i.i===42?[]:[5.2,9.6],win:i.i===42?N({rows:[[15.2,1.8]],w:1,step:3.6}):[N({rows:[[1.5,2.3]],w:1.2,step:3.6,arch:1}),N({rows:[[6.2,2.2],[10.2,1.7]],w:1.2,step:3.6})],top:(s,r,o)=>i.i===42&&Dt(s,r[0],o,r[1])}:i.i===34||i.i===36?i.i===34?{wall:E,y0:14,h:25,rk:4,rh:8.5,helm:"bar",seg:8,hr:1.1,roof:he,cor:E,win:N({rows:[[14.6,1.4]],w:.6,step:2,arch:1,min:1,pad:0}),top:(s,r,o)=>Dt(s,r[0],o,r[1])}:null:i.i===35?{wall:e,y0:9,h:16,rk:1,rh:2.6,roof:he,cor:E,win:N({rows:[[10.6,1.9]],w:1,step:3})}:i.a<8?{wall:e,rk:0,h:i.h,cor:0}:{wall:e,roof:ne,rk:i.h>8&&i.a>40?2:0,h:i.h,cor:E,win:i.h>5?N({rows:[[1.5,2],...i.h>8?[[5.4,1.9]]:[]],w:1.1,step:3.2}):null},null,{base:6,lights:[[0,0,20],[22,-20,20],[-30,14,18]]})}function Rr(c,e,t,n){let i=_i(Ie[e].l.find(s=>s[0]===t)[8]);return Ee(c,e,s=>s.i!==t?n.part?n.part(s):null:{wall:n.wall,roof:n.roof,rk:n.rk??2,rh:n.rh??3,h:n.h,cor:n.tr||E,cw:.6,belts:n.belts||[],win:n.win,base:5,pl:n.pl},(s,r,o)=>n.ex(s,i,o),{base:6,lights:n.lights})}var ms=(c,e,t,n,i,s,r,o,a,l="onion",f=8)=>{c.cyl(r,e,t+s/2,n,i,i,s,"y",24),c.cyl(E,e,t+.2,n,i*1.12,i*1.12,.4,"y",24),c.cyl(E,e,t+s-.2,n,i*1.14,i*1.14,.45,"y",24);for(let h=0;h<f;h++){let u=h/f*W*2,d=Math.cos(u),p=Math.sin(u);ve(c,e+d*i*.99,t+s*.22,n+p*i*.99,-p,d,Math.min(.9,i*.38),s*.55,{arch:1,fr:E,fw:.14})}Se(c,o,e,t+s,n,i*1.08,a,l,24),Zn(c,e,t+s+a-.15,n,Math.max(1.4,i*.95))},Ri=c=>{let e=0,t=0;return ue(c,(n,i,s,r,o)=>{o>e&&(e=o,t=Math.atan2(r,s))}),t};function hd(c){let e=P(11031612,52),t=[-1,-4];Rr(c,"gpok",0,{wall:e,roof:$e,h:14.5,rh:2.5,tr:E,belts:[4.6,9.4],win:[N({rows:[[2,2.4],[5.8,3.2]],w:1.1,step:3.2,arch:1,ped:0})],ex:(n,i)=>{let s=ae(i),r=Ri(i),o=Math.cos(r),a=Math.sin(r);ms(n,s[0],14,s[1],3.1,7,E,P(3108784,255,.3,.5),6.6);for(let[p,m]of[[1,1],[1,-1],[-1,1],[-1,-1]])ms(n,s[0]+o*p*6.4-a*m*6.4,13,s[1]+a*p*6.4+o*m*6.4,1.5,4.6,E,P(3108784,255,.3,.5),3.6,"onion",6);let l=i.reduce((p,m)=>{let g=Math.abs((m[0]-s[0])*o+(m[1]-s[1])*a);return g>p[0]?[g,m]:p},[0,null]),f=Math.sign((l[1][0]-s[0])*o+(l[1][1]-s[1])*a),h=s[0]+o*f*(l[0]-4),u=s[1]+a*f*(l[0]-4),d=It([[1,1],[-1,1],[-1,-1],[1,-1]].map(([p,m])=>[h+(o*p-a*m)*3.4,u+(a*p+o*m)*3.4]));Ce(n,e,d,12,24),be(n,E,d,17,.4,.3),be(n,E,d,23.4,.6,.4),We(n,d,{rows:[[18,4.2]],w:1.8,step:5,arch:1,gl:Q,fr:E}),Ia(n,$e,d,24,7,.5),ms(n,h,29.5,u,.9,2,E,P(3108784,255,.3,.5),2.4,"onion",4)},lights:[[20,16,18],[-24,-20,18],[14,-26,18]]})}function ud(c){let e=P(15130834);Rr(c,"vusp",0,{wall:e,roof:he,h:20,rh:4,belts:[10],win:[N({rows:[[3,4.6],[12,3]],w:1.5,step:4.8,arch:1})],ex:(t,n)=>{let i=ae(n),s=Ri(n),r=Math.cos(s),o=Math.sin(s),a=[],l=n.map(g=>[(g[0]-i[0])*r+(g[1]-i[1])*o,g]).sort((g,x)=>x[0]-g[0]),f=l.slice(-2).map(g=>g[1]),h=l.slice(0,2).map(g=>g[1]),u=f;for(let g of u){let x=g[0]+(i[0]-g[0])*.1,v=g[1]+(i[1]-g[1])*.1,b=T=>It([[1,1],[-1,1],[-1,-1],[1,-1]].map(([S,R])=>[x+(r*S-o*R)*T,v+(o*S+r*R)*T])),y=b(3.9),w=b(3.4),_=b(2.9);Ce(t,e,y,-5,22),be(t,E,y,10,.4,.3),be(t,E,y,21.4,.7,.6),We(t,y,N({rows:[[3.4,3.6],[12.6,4]],w:1.4,step:5,arch:1})),Ce(t,e,w,22,33),pt(t,he,y,22.1),be(t,E,w,32.3,.7,.6),We(t,w,{rows:[[24,5.4]],w:1.8,step:5,arch:1,gl:Q,fr:E}),Ce(t,e,_,33,40),pt(t,he,w,33.05),be(t,E,_,39.4,.6,.5),We(t,_,{rows:[[34.4,3.4]],w:1.3,step:4,arch:1,gl:Q,fr:E}),Se(t,he,x,40,v,3.3,11,"bar",8,W/8-s),Zn(t,x,50.6,v,3)}let d=ae(f),p=Math.atan2(d[0]-i[0],d[1]-i[1]),m=Ai({W:10,H:7,n:4,D:1,r:.45,mt:E,wl:e,st:6,ph:2.4});t.put(m,d[0]+(d[0]-i[0])*0,0,d[1],p);{let g=ae(h);ms(t,i[0]+(g[0]-i[0])*.55,20,i[1]+(g[1]-i[1])*.55,4.2,6.5,e,he,7,"dome",10)}},lights:[[24,4,22],[-44,18,22],[-10,-14,20],[-8,34,20]]})}function dd(c){let e=P(15394524);Rr(c,"polo",3,{wall:e,roof:ne,rk:0,h:22,belts:[12],win:[N({rows:[[4,5],[13.6,2.6]],w:1.5,step:4.6,arch:1,min:3})],ex:(t,n)=>{let i=n.map(v=>v[0]),s=n.map(v=>v[1]),r=ae(n),a=n.slice().sort((v,b)=>b[1]-v[1])[0][1]-4.2,l=n.filter(v=>v[1]>a-3),f=Math.min(...l.map(v=>v[0])),h=Math.max(...l.map(v=>v[0]));for(let v of[f+3.6,h-3.6]){let b=w=>It([[v-w,a-w],[v+w,a-w],[v+w,a+w],[v-w,a+w]]),y=[[3.6,-5,24],[3.1,24,35],[2.6,35,42]];for(let[w,_,T]of y)Ce(t,e,b(w),_,T),be(t,E,b(w),T-.7,.7,.5),pt(t,ne,b(w),T+.02),We(t,b(w),_<0?N({rows:[[4,4],[14,4]],w:1.3,step:4,arch:1}):{rows:[[_+1.6,T-_-4]],w:1.6,step:4,arch:1,gl:Q,fr:E});Se(t,he,v,42,a,3,9.5,"bar",8,W/8),_t(t,v,51.2,a,3)}let u=Math.min(...s);Sr(t,ne,e,[[f+3,u+3],[h-3,u+3],[h-3,a+2],[f+3,a+2]],22,7,.5);let d=(f+h)/2,p=new ze,m=(h-f)/2-6.6;p.moveTo(-m,0),p.lineTo(m,0),p.lineTo(m,6),p.bezierCurveTo(m*.7,6.5,m*.75,10,m*.45,10.5),p.bezierCurveTo(m*.4,13,m*.2,14,0,14.2),p.bezierCurveTo(-m*.2,14,-m*.4,13,-m*.45,10.5),p.bezierCurveTo(-m*.75,10,-m*.7,6.5,-m,6);let g=new Ke(p,{depth:1.2,bevelEnabled:!1});t.add(g,e,d,18,a+2.2),t.box(e,d,7,a+2.8,m*2+1,22,1.2),t.box(E,d,17.8,a+3.1,m*2+.6,.5,1),t.box(E,d,10,a+3.1,m*2+.6,.35,.9);for(let v of[-1,1])ve(t,d+v*m*.55,4,a+3.42,-1,0,1.3,4,{arch:1,fr:E,bar:1,sill:1}),ve(t,d+v*m*.55,12,a+3.42,-1,0,1.2,3,{arch:1,fr:E,bar:1,sill:1});ve(t,d,11.6,a+3.42,-1,0,1.4,3.8,{arch:1,fr:E,bar:1,sill:1}),ve(t,d,21,a+3.42,-1,0,1.6,4.4,{arch:1,fr:E,bar:1}),_t(t,d,32.2,a+2.8,2.4);let x=new oe;x.box(E,0,3.4,0,5,6.8,.8),ve(x,0,0,.41,-1,0,2.6,5,{arch:1,gl:dt,fr:Ca}),t.put(x,d,0,a+3.8,0)},lights:[[0,34,22],[-26,0,20],[28,0,20],[0,-38,20]]})}function pd(c){let e=P(15720628);Ee(c,"gopp",t=>t.i===0?{wall:e,roof:he,rk:2,rh:2.4,h:15,cor:E,cw:.7,win:[N({rows:[[3,3.4],[9,1.8]],w:1.4,step:4.2,arch:0})]}:t.i===4?{wall:e,y0:12,h:27,rk:4,rh:4.5,helm:"dome",hr:1,roof:he,cor:E,belts:[17],win:{rows:[[18.2,3.4]],w:1.3,step:4,arch:1,gl:Q,fr:E},top:(n,i,s)=>{n.cyl(E,i[0],s+.6,i[1],.7,.7,1.8,"y",14),Se(n,sn,i[0],s+1.5,i[1],.8,1.6),Zn(n,i[0],s+3,i[1],2)}}:null,(t,n)=>{let i=ae(_i(Ie.gopp.l.find(f=>f[0]===3)[8]));t.cyl(e,i[0],17,i[1],7.2,7.2,7,"y",36);for(let f=0;f<16;f++){let h=f*W/8,u=Math.cos(h),d=Math.sin(h);f%2?t.cyl(E,i[0]+u*7.4,17,i[1]+d*7.4,.42,.36,6.2,"y",12):ve(t,i[0]+u*7.15,14.6,i[1]+d*7.15,-d,u,1.3,4.2,{arch:1,fr:E})}t.cyl(E,i[0],20.7,i[1],8,8,.6,"y",36),Se(t,he,i[0],21,i[1],7.4,7,"dome",36),t.cyl(E,i[0],28.8,i[1],1.1,1.1,2.2,"y",16),Se(t,sn,i[0],29.9,i[1],1.2,2.2,"onion"),Zn(t,i[0],32,i[1],2.6);let s=n[0],r=Ri(s),o=Math.cos(r),a=Math.sin(r),l=0;for(let f of s)l=Math.max(l,Math.abs((f[0]-i[0])*-a+(f[1]-i[1])*o));for(let f of[1,-1]){let h=Ai({W:12.5,H:8.6,n:6,D:2.6,r:.58,mt:E,wl:e,ph:2.4}),u=La(s,i,-a*f,o*f)-.3;t.put(h,i[0]-a*f*u,0,i[1]+o*f*u,Math.atan2(-a*f,o*f))}},{lights:[[24,14,20],[-22,-18,20],[16,-22,18],[-18,22,18]]})}function md(c){let e=P(15785897);Ee(c,"gopal",t=>{if(t.i===0)return null;if(t.i===4)return{wall:e,roof:he,rk:0,h:17,cor:E,cw:.7,belts:[6],bc:E,par:.9,win:[N({rows:[[1.8,2.4]],w:1.4,step:3.8,arch:1}),N({rows:[[7,3.6],[12.6,1.6]],w:1.4,step:3.8})]};let n=t.i===2;return{wall:e,roof:he,rk:n?0:2,rh:2,h:n?20:12.2,cor:E,cw:.6,belts:n?[5.4,11,16]:[5.4],bc:E,par:n?.9:0,win:[N({rows:[[1.6,2.2],[6.6,3],...n?[[12.4,2.4]]:[]],w:1.3,step:3.5,ped:0}),...n?[{rows:[[17,1.6]],w:1,step:3.5,arch:1,gl:Je,fr:E}]:[]],top:(i,s,r,o)=>{if(n){for(let a of et(o,-.6))i.box(E,a[0],r+1.2,a[1],1.1,.9,1.1),i.sph(E,a[0],r+2.1,a[1],.55,[1,1.3,1],10);i.cyl(Q,s[0],r+5,s[1],.08,.05,10,"y",6)}}}},(t,n)=>{let i=n[4],s=ae(i),r=Ri(i),o=Math.cos(r),a=Math.sin(r),l=0;for(let f of n[4])l=Math.max(l,Math.abs((f[0]-s[0])*-a+(f[1]-s[1])*o));for(let f of[1,-1]){let h=Ai({W:17,H:12.6,n:6,D:3,r:.75,mt:E,wl:e,ph:3.4}),u=La(n[4],s,-a*f,o*f)-.2;t.put(h,s[0]-a*f*u,0,s[1]+o*f*u,Math.atan2(-a*f,o*f))}t.cyl(e,s[0],19.6,s[1],6,6,5.2,"y",36);for(let f=0;f<12;f++){let h=f*W/6;ve(t,s[0]+Math.cos(h)*5.96,18.4,s[1]+Math.sin(h)*5.96,-Math.sin(h),Math.cos(h),1.2,2.6,{arch:1,fr:E})}t.cyl(E,s[0],22.4,s[1],6.6,6.6,.5,"y",36),Se(t,he,s[0],22.6,s[1],6.2,3.8,"dome",36),t.cyl(Q,s[0],30,s[1],.07,.05,8,"y",6);for(let f of[-1,1]){let h=new oe;h.box(_n,0,.6,0,1.4,1.2,2.6),h.sph(E,0,1.65,-.2,.5,[.9,.9,1.8],10),h.sph(E,0,2.15,.75,.46,[1,1,1],10),h.box(E,.25,1.3,.8,.2,.3,.9),h.box(E,-.25,1.3,.8,.2,.3,.9),t.put(h,s[0]-a*(l+7)+o*f*9,0,s[1]+o*(l+7)+a*f*9,Math.atan2(-a,o))}},{base:5,lights:[[0,24,22],[0,-24,22],[-38,50,18],[27,-60,18]]})}function gd(c){let e=P(14258026);Ee(c,"vrat",t=>t.i===0?{wall:e,roof:Ei,rk:2,rh:3.4,h:15,cor:E,cw:.6,belts:[4.6],bc:E,win:[N({rows:[[1.3,2.4]],w:1.4,step:3.3,arch:1}),N({rows:[[5.8,2.5],[9.4,1.4]],w:1.2,step:3.3,ped:0})]}:t.i===5?{wall:e,y0:9,h:23,rk:0,cor:E,cw:.5,belts:[17],win:N({rows:[[12.6,2.6]],w:1.2,step:4,arch:1})}:null,(t,n)=>{let i=ae(n[5]);for(let o=0;o<4;o++){let a=n[5]}ue(n[5],(o,a,l,f,h)=>{h>3.5&&_r(t,o[0]+l*h/2+f*.12,20,o[1]+f*h/2-l*.12,Math.atan2(f,-l),1.15)});let s=[];for(let o=0;o<8;o++)s.push([i[0]+Math.cos((o+.5)*W/4)*2.6,i[1]+Math.sin((o+.5)*W/4)*2.6]);let r=It(s);Ce(t,e,r,23,28.5),be(t,E,r,28,.6,.4),We(t,r,{rows:[[24,3]],w:1.1,step:2,arch:1,gl:Q,fr:E,min:1.2,pad:0}),Se(t,$e,i[0],28.6,i[1],2.8,7.5,"bar",8,W/8),Dt(t,i[0],35.6,i[1],3)},{lights:[[0,14,18],[18,-14,18],[-18,0,16]]})}function xd(c){let e=P(15855074);Ee(c,"mrat",t=>t.i===3?{wall:e,roof:ne,rk:2,rh:4,h:13.5,cor:E,cw:.6,belts:[4.7],bc:E,win:N({rows:[[1.4,2.2],[5.8,2.4]],w:1.2,step:3.1,ped:0})}:t.i===4?{wall:e,h:31,rk:0,cor:E,cw:.7,belts:[9.4,16,23],bc:E,win:[N({rows:[[2,3.4],[10.6,3],[17.4,3]],w:1,step:3,arch:1,min:2}),{rows:[[24.6,3.6]],w:1.2,step:3,arch:1,gl:Q,fr:E,min:2}]}:null,(t,n)=>{let i=ae(n[4]),s=Math.sqrt(ut(n[4])/W);for(let a=0;a<4;a++){let l=a*W/2+.5;_r(t,i[0]+Math.sin(l)*(s+.25),21.5,i[1]+Math.cos(l)*(s+.25),l,1)}t.cyl(Da,i[0],31.7,i[1],s+.9,s+.9,.3,"y",24);for(let a=0;a<24;a++){let l=a*W/12;t.box(Q,i[0]+Math.cos(l)*(s+.75),32.3,i[1]+Math.sin(l)*(s+.75),.06,1,.06)}t.tor(Q,i[0],32.8,i[1],s+.75,.05,W/2,0,0,6.2832,28),t.cyl(e,i[0],34,i[1],s*.62,s*.62,5,"y",8);for(let a=0;a<8;a++){let l=a*W/4;ve(t,i[0]+Math.cos(l)*s*.6,32.6,i[1]+Math.sin(l)*s*.6,-Math.sin(l),Math.cos(l),.8,2.8,{arch:1,gl:Q,fr:E,fw:.12})}Se(t,$e,i[0],36.4,i[1],s*.75,8.6,"bar",8,W/8),Dt(t,i[0],44.4,i[1],3.2);let r=n[3],o=null;ue(r,(a,l,f,h,u)=>{(!o||u>o.l)&&(o={p:a,dx:f,dz:h,l:u})});for(let a of[.28,.72]){let l=o.p[0]+o.dx*o.l*a+o.dz*1.4,f=o.p[1]+o.dz*o.l*a-o.dx*1.4,h=Math.atan2(o.dz,-o.dx),u=new oe;u.box(_n,0,1.1,0,3,2.2,2.4);for(let d of[-1,1])for(let p=0;p<7;p++)u.box(_n,d*(1.7+p*.36),1.05-p*.15,0,.36,2.1-p*.3,2);for(let d of[-1,1])u.cyl(E,d*1.2,3.6,.9,.13,.13,2.8,"y",10);u.box(ne,0,5.1,0,3.4,.25,2.8),t.put(u,l,0,f,h)}},{lights:[[10,14,18],[14,-14,18],[-12,0,18]]})}function vd(c){let e=P(11888460,52);Ee(c,"mdr",t=>({wall:e,roof:$e,rk:t.i?0:2,rh:3.6,h:t.i?17:15,cor:E,cw:.6,belts:[4.6],bc:E,win:[N({rows:[[1.2,2.6]],w:1.4,step:3.6,arch:1}),N({rows:[[5.8,4]],w:1.4,step:3.6,arch:1,ped:0})]}),(t,n)=>{let i=ae(n[1]);for(let s of et(n[1],-.8))t.box(E,s[0],17.6,s[1],1.4,1.4,1.4),Se(t,he,s[0],18.2,s[1],.9,2.4,"bell",8)},{lights:[[-16,-14,18],[20,20,18]]})}function yd(c){let e=_i(Ie.vamf.l.find(m=>m[0]===1)[8]),t=new oe,n=[],i=ae(e);Ce(t,P(13619924),e,-5,4.5),pt(t,P(9409688),e,4.5),We(t,e,{rows:[[.6,3]],w:2.4,step:3,gl:Je,fr:P(15264750)}),be(t,E,e,4.2,.5,.4);let s=0;for(let m of e)s=Math.max(s,Math.hypot(m[0]-i[0],m[1]-i[1]));let r=.78,o=i[0],a=i[1];for(let m=0;m<14;m++){let g=14+m*2.1,x=4.5+m*.5,v=new wt([[g,0],[g,.5],[g+2.1,.5],[g+2.1,-x-.5]].map(b=>new Yn(...b)),40,r-1.05,2.1);t.add(v,m%2?P(2908062):P(4158644),o,x,a);for(let b=0;b<4;b++){let y=new wt([[g+1.3,.5],[g+1.3,.95],[g+1.7,.95],[g+1.75,1.3],[g+1.85,1.3],[g+1.85,.5]].map(w=>new Yn(...w)),10,r-1.02+b*.52,.46);t.add(y,P(14278371),o,x,a)}}let l=[],f=22,h=9,u=(m,g)=>{let x=r+(m-.5)*2.9,v=6+g*36;return[o+Math.sin(x)*v,15+Math.sin(g*W*.5)*9-(m-.5)**2*16+g*g*2,a+Math.cos(x)*v]};for(let m=0;m<f;m++)for(let g=0;g<h;g++){let x=u(m/f,g/h),v=u((m+1)/f,g/h),b=u((m+1)/f,(g+1)/h),y=u(m/f,(g+1)/h);t.q(P(15659507,56,.4),x,v,b,y,[0,1,0]);let w=_=>[_[0],_[1]-.35,_[2]];t.q(P(13489368),w(x),w(v),w(b),w(y),[0,-1,0])}for(let m=0;m<=f;m+=2){let g=u(m/f,0);for(let v=1;v<=h;v++){let b=u(m/f,v/h);t.bar(P(10134698,255,.4,.6),[g[0],g[1]-.6,g[2]],[b[0],b[1]-.6,b[2]],.16,6),g=b}let x=u(m/f,1);t.bar(P(14673127,255,.4,.3),[x[0],-4,x[2]],[x[0],x[1]-.4,x[2]],.32,10),n.push([x[0],x[2],.8])}for(let m of[-1,1]){let g=r+W+m*.9,x=o+Math.sin(g)*12,v=a+Math.cos(g)*12;t.bar(E,[x,-3,v],[x-Math.sin(g)*4,34,v-Math.cos(g)*4],.6,14);let b=u(.5+m*.3,.7);t.bar(P(9279131,255,.4,.7),[x-Math.sin(g)*4,33,v-Math.cos(g)*4],b,.09,6)}t.box(P(2106410),o-Math.sin(r)*6,6.2,a-Math.cos(r)*6,20,.8,12,0,r),Ar(n,e);let[d,p]=Ie.vamf.o;c.add(t,d,p,0);for(let m of n)c.eng.solids.push([d+m[0],p+m[1],m[2]]);for(let m of[[-20,-20],[20,-20],[30,30],[-10,40]])c.lights.push([d+m[0],p+m[1],24,.6,.75,1])}function Md(c){let e=new oe,t={c:5070900,t:31,r:.95},n=P(11844029,255,.3,.8),i=35,s=50,r=56,o=[[s+6,-6],[s,0],[34,14],[20,26],[10,33.4],[8,i]],a=new wt(o.map(h=>new Yn(...h)),r);e.add(a,t),e.cyl(_n,0,i+.1,0,8.2,8.2,.6,"y",40);for(let h of[0,W])for(let u=0;u<88;u++){let d=u/88,p=d*i,m=(()=>{for(let g=1;g<o.length-1;g++)if(p<=o[g+1][1])return o[g][0]+(o[g+1][0]-o[g][0])*(p-o[g][1])/(o[g+1][1]-o[g][1]);return 8})();e.box(_n,Math.sin(h)*(m+.2),p+.15,Math.cos(h)*(m+.2),4.2,.5,.9)}e.cyl(P(9408916),0,i+3.2,0,5.4,5.4,3.6,"y",48,!0),e.cyl(P(9408916),0,i+3.2,0,4.9,4.9,3.6,"y",48,!0),e.cyl(P(9408916),0,i+5,0,5.5,5.5,.3,"y",48);for(let h=0;h<4;h++){let u=h*W/2+W/4,d=Math.cos(u)*1.25,p=Math.sin(u)*1.25,m=35.6-h*1.6,g=[],x=5,v=new oe;v.ext(n,[[-.95,0],[.95,0],[.85,m-7],[0,m],[-.85,m-7]],.5,0,0,0,.06),v.bar(P(9212566,255,.3,.8),[0,0,.3],[0,m-2,.05],.12,6),e.put(v,d,i,p,-u+W/2)}for(let h of[i+8,i+16])e.tor(P(13214282,255,.3,.8),0,h,0,2.2,.16,W/2,0,0,6.2832,30);for(let h=0;h<20;h++){let u=h*W/10;e.sph(P(8290950),Math.cos(u)*5.45,i+4,Math.sin(u)*5.45,.42,[1,1.25,1],8),e.box(P(8290950),Math.cos(u)*5.4,i+2.9,Math.sin(u)*5.4,.5,1.5,.9,0,-u)}let[l,f]=Ie.kurg.o;c.add(e,l,f,0);for(let h=0;h<40;h++){let u=h*W/20;c.eng.solids.push([l+Math.cos(u)*47,f+Math.sin(u)*47,4.2])}for(let h=0;h<6;h++)c.lights.push([l+Math.cos(h*1.05)*54,f+Math.sin(h*1.05)*54,22,.9,.85,.75])}var bd=[[49.7,-155.8],[126.3,48.3],[112.5,66.2],[31.1,-122.8],[273,-89.6],[305.5,-119.4],[173.1,-100.8],[133.7,-120.9],[108.9,-158.1],[55.3,-195],[86.4,-175.7],[27,-232.5],[-2.2,-268.5],[-7.1,-295.4],[-10.8,-220.2],[13.5,-193.1],[81.4,-115.6],[165.4,-30.3],[366.8,41.4],[387.2,31.8],[336.8,79.8],[307.6,-7.8],[319.5,2.6],[-23.9,-290.1],[120,-98.5],[362.6,79.3]];function wd(c){let[e,t]=Ie.hat.o;{let n=new oe,i=P(3815734,56,.5);n.box(P(5592666),0,.2,0,7,.4,7),n.box(P(4868942),0,.6,0,4.4,.6,4);let s=.9,r=[[-.42,0,.55,-.4,.05,.95,.2,.15],[.44,0,-.05,.46,.05,.35,.2,.15],[-.42,.1,.55,-.36,1.35,.22,.17,.23],[.44,.1,-.05,.34,1.35,.02,.17,.23],[-.36,1.35,.22,-.26,2.5,.02,.25,.36],[.34,1.35,.02,.26,2.5,0,.25,.36],[0,1.9,.05,0,2.7,0,.5,.46],[-.12,2.5,0,-.16,3.6,-.04,.4,.44],[.12,2.5,0,.16,3.6,-.04,.4,.44],[-.62,4.02,-.05,.62,4.02,-.05,.28,.28],[0,3.6,-.02,0,4.15,-.02,.44,.3],[0,4.1,0,0,4.55,.08,.17,.15],[-.7,4,-.05,-.98,3,.02,.24,.18],[-.98,3,.02,-.62,2.78,.98,.18,.13],[-.62,2.78,.98,-.3,2.86,1.18,.13,.1],[.7,4,-.05,1,3,.02,.24,.18],[1,3,.02,.66,2.72,.98,.18,.13],[.66,2.72,.98,.36,2.8,1.2,.13,.1]],o=[[0,4.78,.06,0,5.02,.04,.24,.27],[0,4.62,.18,0,4.72,.18,.13,.17],[0,4.8,.3,0,4.88,.27,.045,.04],[-.24,4.8,.04,-.24,4.88,.02,.05,.06],[.24,4.8,.04,.24,4.88,.02,.05,.06],[-.12,4.94,.25,.12,4.94,.25,.05,.05],[-.1,4.5,.05,.1,4.5,.05,.13,.13]],a=[[-.62,3.02,1.08,.1,2.94,1.12,.25,.24],[.1,2.94,1.12,.62,2.98,1.12,.24,.2],[.6,3,1.02,1.18,2.92,1.05,.16,.12],[1.18,2.92,1.05,1.42,2.1,1.02,.12,.08],[.6,2.96,1.2,1.14,2.8,1.28,.16,.12],[1.14,2.8,1.28,1.3,1.98,1.3,.12,.08],[1.42,2.1,1.02,1.5,2,1.14,.08,.07],[1.3,1.98,1.3,1.38,1.88,1.42,.08,.07],[-.66,3.04,1.1,-.92,2.98,1.12,.12,.11],[-1,2.82,1.12,-1.1,2.7,1.12,.22,.2],[-.52,2.98,1.3,-.6,2.36,1.42,.09,.07],[-.6,2.36,1.42,-.56,1.86,1.4,.07,.05]];n.add(wr(r,.3,.075,.05),i,0,s,0),n.add(wr(o,.09,.036,.018),i,0,s,0),n.add(wr(a,.12,.05,.02),i,0,s,0),c.add(n,e+38.8,t-100.9,.8),c.eng.solids.push([e+38.8,t-100.9,2.6]),c.lights.push([e+44,t-95,14,.9,.9,.85])}{let n=new oe;n.ext(P(2895151,56,.4),[[-6,0],[6,0],[5.2,.5],[0,2.4],[-5.2,.5]],8,0,.3,0,0),c.add(n,e+68,t-88,.7),c.eng.solids.push([e+68,t-88,4])}for(let[n,i]of bd.slice(1)){let s=new oe,r=P(9145740),o=P(5987678);s.box(o,0,.12,0,5.4,.24,4.4);for(let a of[[-2.5,0,.25,4.2],[2.5,0,.25,4.2]])s.box(r,a[0],.42,a[1],a[2],.5,a[3]);s.box(r,0,.42,-2,5,.5,.25),s.box(r,-1.5,.42,2,2,.5,.25),s.box(r,1,2.6,-.6,1.5,5,1.2),s.box(r,1,5.4,-.6,1.1,1.2,.9);for(let a of[-1,1])s.box(r,1+a*.55,6.5,-.6,.18,1.3,.8);s.box(r,1,7.2,-.6,1.5,.2,1.1),s.add(new wt([[.3,0],[.24,.16],[.17,.42],[.05,.52]].map(a=>new Yn(...a)),12),sn,1,6.3,-.6),s.box(Q,1,3,.03,.9,.6,.05),c.add(s,e+n,t+i,(n*7+i)%3),c.eng.solids.push([e+n,t+i,2.2])}}function Td(c){let e=P(9387308,52),t=P(10701366,52),n=P(7286818,24),i=(s,r={})=>({rows:s,w:1.1,step:3.4,arch:1,gl:Je,fr:t,fw:.3,bar:1,bc:t,min:2.4,...r});Ee(c,"red",s=>s.i===0||s.i>=8&&s.i<=19||s.i===7?null:s.i===4?{wall:e,roof:n,rk:0,h:39,cor:0,belts:[9,17,26],bc:t,win:[i([[11,3.6],[19,4]],{w:.9,step:2.6}),i([[28.5,6.4]],{w:1.3,step:2.5,gl:Q,bar:0})],teeth:t}:s.i===3||s.i===5?{wall:e,rk:0,h:27,cor:0,belts:[15,21],bc:t,win:i([[16.4,3],[22.4,3.4]],{w:.55,step:1.6,min:1,pad:0,gl:Q,bar:0}),top:(r,o,a,l)=>{let f=Math.sqrt(ut(l)/W);r.cyl(t,o[0],a+.2,o[1],f+.5,f+.2,.5,"y",12),Se(r,n,o[0],a+.4,o[1],f+.25,8.6,"cone",12),_t(r,o[0],a+8.8,o[1],1.6,0,Q)}}:s.i===22?{wall:e,roof:n,rk:0,h:9.5,cor:t,win:i([[3,4]],{w:.9,step:2.8})}:s.h<9?{wall:e,roof:Ei,rk:3,rh:3,h:8,cor:0,win:i([[1.6,2.6]],{w:.9,step:2.6})}:{wall:e,roof:Ei,rk:3,rh:9,h:24.5,cor:0,belts:[7.6],bc:t,win:[i([[1.8,3.6]],{w:1,step:3.6}),i([[8.8,5]],{w:1.3,step:3.4})]},(s,r)=>{let o=r[4],a=ae(o),l=Ri(o),f=Math.sqrt(ut(o))/2,h=It([[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[a[0]+(Math.cos(l)*u-Math.sin(l)*d)*f,a[1]+(Math.sin(l)*u+Math.cos(l)*d)*f]));Sr(s,n,e,h,39,8.5,.3),Sr(s,n,e,h.slice(1).concat([h[0]]).map((u,d)=>u),38.95,.02,.3),_t(s,a[0],47.4,a[1],2.4,0,Q);for(let u of h)s.box(t,u[0],40,u[1],.9,3.4,.9,0,-l),Se(s,n,u[0],41.6,u[1],.6,2.2,"cone",4,W/4-l);s.cyl(e,-6,6,-14,6.1,6.1,18,"y",14);for(let u=0;u<9;u++){let d=-W/2-1.9+u*.475;ve(s,-6+Math.cos(d)*6.15,5.6,-14+Math.sin(d)*6.15,-Math.sin(d),Math.cos(d),.9,6,{arch:1,fr:t,bar:1,bc:t})}s.cyl(t,-6,15,-14,6.5,6.3,.6,"y",14),Se(s,n,-6,15.2,-14,6.2,7,"cone",14);for(let u of[2,6]){let d=r[u];ue(d,(p,m,g,x,v)=>{if(v<8)return;let b=p[0]+g*v/2+x*.12,y=p[1]+x*v/2-g*.12,w=new oe;w.cyl(t,0,0,0,2.3,2.3,.16,"z",28),w.cyl(Je,0,0,.06,1.9,1.9,.14,"z",28);for(let _=0;_<6;_++)w.box(t,0,0,.15,3.7,.14,.06,0,0,_*W/6);w.cyl(t,0,0,.1,.55,.55,.16,"z",16),v<15&&s.put(w,b,17.2,y,Math.atan2(x,-g))})}},{lights:[[24,16,20,[1,.6,.4]],[-14,18,20,[1,.6,.4]],[14,-14,18,[1,.6,.4]],[-20,-18,16,[1,.6,.4]]]})}function Sd(c){let e=P(16052712),t=P(7245684,56,.45);Ee(c,"rat",n=>n.i===2||n.i===3?{wall:e,roof:t,rk:2,rh:3.2,h:14.2,cor:E,cw:.7,belts:[4.9],bc:E,win:[N({rows:[[1.4,2.4]],w:1.3,step:3.3,arch:1}),N({rows:[[5.9,3]],w:1.3,step:3.3,ped:1})]}:n.i===4?{wall:e,y0:9,h:23.4,rk:0,cor:E,cw:.6,belts:[15.4],roof:t,win:N({rows:[[11.6,2.6]],w:1.2,step:3.4,arch:1})}:null,(n,i)=>{let s=ae(i[4]);ue(i[4],(l,f,h,u,d)=>{d>3.5&&_r(n,l[0]+h*d/2+u*.12,19,l[1]+u*d/2-h*.12,Math.atan2(u,-h),1.35)}),n.cyl(e,s[0],25.6,s[1],2.7,2.7,4.6,"y",24);for(let l=0;l<8;l++){let f=l*W/4;ve(n,s[0]+Math.cos(f)*2.68,24,s[1]+Math.sin(f)*2.68,-Math.sin(f),Math.cos(f),1,3,{arch:1,gl:Q,fr:E,fw:.14}),n.cyl(E,s[0]+Math.cos(f+.39)*2.85,25.6,s[1]+Math.sin(f+.39)*2.85,.17,.15,4.2,"y",8)}n.cyl(E,s[0],28,s[1],3.3,3.1,.4,"y",24),Se(n,t,s[0],28.2,s[1],2.9,2.8,"dome",24),n.cyl(E,s[0],31.4,s[1],.6,.6,1.2,"y",12),Se(n,t,s[0],32,s[1],.65,.9),Dt(n,s[0],32.8,s[1],2.6);let r=Ai({W:11,H:9.2,n:6,D:2.6,r:.5,mt:E,wl:e,st:4,ph:2.3}),o=[.43,.9],a=La(i[3],s,...o)-.4;n.put(r,s[0]+o[0]*a,0,s[1]+o[1]*a,Math.atan2(...o))},{lights:[[6,18,18],[-18,-8,18],[18,-14,18]]})}function Ed(c){let e=P(14857561),t=P(8011048,24);Rr(c,"pp",1,{wall:e,roof:t,h:19.5,rh:5,belts:[1.6],win:[{rows:[[4.4,4.6]],w:1.3,step:5,arch:1,gl:Je,fr:E,fw:.4,bar:1,sill:1},{rows:[[11.6,1.9]],w:1,step:5,arch:1,gl:Je,fr:E,fw:.3,bar:1}],ex:(n,i)=>{let s=ae(i),r=Ri(i),o=Math.cos(r),a=Math.sin(r),l=i.map(S=>[(S[0]-s[0])*o+(S[1]-s[1])*a,(S[1]-s[1])*o-(S[0]-s[0])*a]),f=Math.min(...l.map(S=>S[0])),h=Math.max(...l.map(S=>S[0])),u=S=>{let R=l.filter(A=>Math.abs(A[0]-S)<3).map(A=>A[1]);return[Math.min(...R),Math.max(...R)]},d=u(f),p=u(h),m=d[1]-d[0]>p[1]-p[0],g=m?d:p,x=m?1:-1,v=(S,R)=>[s[0]+o*S-a*R,s[1]+a*S+o*R],b=(m?f:h)+x*3.1;for(let S of[g[0]+3,g[1]-3]){let R=v(b,S),A=It([[1,1],[-1,1],[-1,-1],[1,-1]].map(([D,k])=>[R[0]+(o*D-a*k)*3.2,R[1]+(a*D+o*k)*3.2]));Ce(n,e,A,-4,25);for(let D of[9,17,24.4])be(n,E,A,D,.4,.3);We(n,A,{rows:[[4,3],[11,3.4]],w:.8,step:5,arch:1,gl:Je,fr:E,bar:1}),We(n,A,{rows:[[18.6,4]],w:1.3,step:3,arch:1,gl:Q,fr:E}),Ia(n,t,A,25,8.5,.6),n.sph(sn,R[0],33.5,R[1],.4),Zn(n,R[0],33.6,R[1],2.2)}let y=v(b-x*3.2,(g[0]+g[1])/2),w=[-o*x,-a*x],_=new oe;_.box(e,0,8.6,-.6,g[1]-g[0]-12,17,1),_.box(E,0,17,-.5,g[1]-g[0]-12,.5,1.3),_.ext(e,[[-(g[1]-g[0])/2+6,0],[(g[1]-g[0])/2-6,0],[0,4.6]],1,0,17,-.6,0),_.box(E,0,2.6,.1,4,5.2,.6),ve(_,0,0,.42,-1,0,2,3.8,{arch:1,gl:dt,fr:e}),_.cyl(E,0,13,.05,1.3,1.3,.2,"z",20),_.cyl(Je,0,13,.1,1,1,.22,"z",20),n.put(_,y[0],0,y[1],Math.atan2(...w));let T=v((f+h)/2-x*-4,0);ms(n,T[0],20,T[1],1.7,3.6,e,t,3.4,"onion",6)},lights:[[20,16,18],[-24,14,18],[8,-20,18]]})}function _d(c){let e=P(15987178),t=P(3949634,56,.4),n=P(8369290,56,.45);Ee(c,"duh",i=>i.i<17?null:[25,26,30,32,33,34,23].includes(i.i)?i.i===33?{wall:e,y0:12.6,h:19.5,rk:0,cor:E,roof:t}:null:[27,29].includes(i.i)?{wall:e,y0:12.6,h:20,rk:0,cor:E,cw:.6,win:{rows:[[14,4.2]],w:1.4,step:3.4,arch:1,gl:Q,fr:E},roof:t}:[28,31].includes(i.i)?{wall:e,y0:19.9,h:26,rk:0,cor:E,cw:.6,roof:t,win:{rows:[[20.9,3.6]],w:1.2,step:3,arch:1,gl:Q,fr:E},top:(s,r,o,a)=>{let l=Math.sqrt(ut(a)/W);Se(s,t,r[0],o,r[1],l,7.6,"bar",20),Zn(s,r[0],o+7.4,r[1],2.4)}}:i.i===35?{wall:e,h:13,rk:0,cor:E,cw:.6,belts:[7.2],bc:E,roof:t,win:N({rows:[[2,3.6],[8.6,2.4]],w:1.2,step:3.6,arch:1})}:i.i===24?{wall:e,roof:n,rk:2,rh:5,h:21,cor:E,cw:.6,win:N({rows:[[11,3]],w:1.3,step:4,arch:1})}:{wall:e,roof:n,rk:0,h:i.h>12?15:9.6,cor:E,cw:.4,win:N({rows:[[2.4,4]],w:1.2,step:4,arch:1})},(i,s)=>{let r=ae(s[24]),o=ae(s[33]),a=[o[0]-r[0],o[1]-r[1]],l=Math.hypot(...a),f=Math.atan2(...a),h=new oe,u=new ze;u.moveTo(-4,0),u.lineTo(4,0),u.bezierCurveTo(3.4,1.6,3.2,3.4,1.8,3.8),u.bezierCurveTo(1.4,5,.6,5.4,0,5.5),u.bezierCurveTo(-.6,5.4,-1.4,5,-1.8,3.8),u.bezierCurveTo(-3.2,3.4,-3.4,1.6,-4,0),h.add(new Ke(u,{depth:.8,bevelEnabled:!1}),e,0,0,0),_t(h,0,5.4,.4,2),i.put(h,o[0],19.4,o[1],f);let d=[s[35].reduce((m,g)=>Math.max(m,(g[0]-r[0])*a[0]/l+(g[1]-r[1])*a[1]/l),0)],p=Ai({W:7,H:5.4,n:4,D:1.4,r:.32,mt:E,wl:e,st:8,ph:1.7});i.put(p,r[0]+a[0]/l*(d[0]-.3),0,r[1]+a[1]/l*(d[0]-.3),f)},{lights:[[-26,-2,20],[-20,-22,16],[20,12,18],[0,20,18]]})}function Ad(c){let e=P(15262416),t=P(14077882);Ee(c,"opera",n=>{if(!n.i)return null;let i=n.h<12,s=n.h>40;return{wall:s?t:e,rk:0,h:n.h*.92,cor:E,cw:s?.4:.8,roof:P(10133664),par:s?0:1,ph:1.4,belts:n.h>30&&!s?[n.h*.92-6]:i?[]:[n.h*.92-4],bc:E,win:s?null:i?N({rows:[[1.3,4.6]],w:1.7,step:3.3,fr:E,arch:1}):[{rows:[[10.4,n.h*.92-16]],w:1.1,step:3,gl:Je,fr:E,fw:.16,bar:1},...n.h>30?[{rows:[[n.h*.92-4.6,2.4]],w:1.1,step:3,gl:Je,fr:E,fw:.16}]:[]].filter(r=>r.rows[0][1]>1.5)}},null,{lights:[[-20,56,24],[-50,10,22],[50,20,22],[60,-30,22],[10,-86,22]]})}var Dl=[["red",Td],["rat",Sd],["pp",Ed],["duh",_d],["opera",Ad],["mir",$u],["nes",ed],["nest",td],["nesr",nd],["nesf",id],["kos",sd],["lida",rd],["kam",od],["ruz",ad],["gfar",cd],["gkol",ld],["gold",fd],["gpok",hd],["vusp",ud],["vrat",gd],["vamf",yd],["polo",dd],["gopp",pd],["gopal",md],["mrat",xd],["mdr",vd],["kurg",Md],["hat",wd]].map(([c,e])=>[Ie[c].o[0],Ie[c].o[1],t=>{try{e(t)}catch(n){console.error("\u043C\u0435\u0441\u0442\u043E",c,n.message,n.stack?.split(`
`)[1])}},c]).concat([[-267060,195060,c=>{try{Cl(c)}catch(e){console.error("\u043C\u0435\u0441\u0442\u043E bfort",e.message,e.stack?.split(`
`)[1])}},"bfort"]]);onmessage=({data:{k:c,id:e}})=>{let t=Dl.find(s=>s[3]===c),n=[],i={lights:[],flags:[],crowd:[],eng:{solids:[]},add(s,r,o,a){n.push({p:new Float32Array(s.p),n:new Float32Array(s.n),c:new Uint8Array(s.c),m:new Uint8Array(s.m),i:new Uint32Array(s.i),x:r,z:o,a})}};t[2](i),postMessage({id:e,out:n,lights:i.lights,solids:i.eng.solids},n.flatMap(s=>[s.p.buffer,s.n.buffer,s.c.buffer,s.m.buffer,s.i.buffer]))};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
