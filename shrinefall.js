(()=>{
 let begun=false,paint
 function boot(){
   if(begun)return
   begun=true
   if(paint){paint.disconnect()}
   (()=>{var $g=0,dp=1,Qg=2;var P1=1,md=2,gr=3,Kr=0,$n=1,mt=2,jr=0,Po=1,In=2,pp=3,mp=4,e2=5,Ds=100,t2=101,n2=102,i2=103,r2=104,s2=200,o2=201,a2=202,l2=203,Yf=204,jf=205,c2=206,u2=207,f2=208,h2=209,d2=210,p2=211,m2=212,g2=213,x2=214,Zf=0,Jf=1,Kf=2,zo=3,$f=4,Qf=5,eh=6,th=7,I1=0,y2=1,v2=2,Zr=0,_2=1,b2=2,M2=3,gd=4,S2=5,w2=6,T2=7,gp="attached",A2="detached",D1=300,Uo=301,No=302,nh=303,ih=304,jc=306,Us=1e3,zs=1001,rh=1002,gi=1003,E2=1004;var Fl=1005;var ri=1006,cf=1007;var Ki=1008;var Gi=1009,L1=1010,z1=1011,La=1012,xd=1013,Ns=1014,Vi=1015,rs=1016,yd=1017,vd=1018,Fo=1020,U1=35902,N1=1021,F1=1022,ui=1023,k1=1024,B1=1025,Io=1026,ko=1027,_d=1028,bd=1029,O1=1030,Md=1031;var Sd=1033,dc=33776,pc=33777,mc=33778,gc=33779,sh=35840,oh=35841,ah=35842,lh=35843,ch=36196,uh=37492,fh=37496,hh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,yh=37814,vh=37815,_h=37816,bh=37817,Mh=37818,Sh=37819,wh=37820,Th=37821,xc=36492,Ah=36494,Eh=36495,V1=36283,Ch=36284,Rh=36285,Ph=36286;var yc=2300,Ih=2301,uf=2302,xp=2400,yp=2401,vp=2402;var C2=3200,R2=3201;var G1=0,P2=1,qr="",Pn="srgb",Xo="srgb-linear",Zc="linear",$t="srgb";var lo=7680;var _p=519,I2=512,D2=513,L2=514,H1=515,z2=516,U2=517,N2=518,F2=519,Dh=35044,ss=35048;var bp="300 es",yr=2e3,vc=2001,$r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,Lh=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function kn(n,e,t){return Math.max(e,Math.min(t,n))}function k2(n,e){return(n%e+e)%e}function hf(n,e,t){return(1-t)*n+t*e}function Ji(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],y=r[0],g=r[3],m=r[6],v=r[1],_=r[4],b=r[7],E=r[2],S=r[5],T=r[8];return s[0]=o*y+a*v+l*E,s[3]=o*g+a*_+l*S,s[6]=o*m+a*b+l*T,s[1]=c*y+u*v+f*E,s[4]=c*g+u*_+f*S,s[7]=c*m+u*b+f*T,s[2]=h*y+p*v+x*E,s[5]=h*g+p*_+x*S,s[8]=h*m+p*b+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,x=t*f+i*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},df=new Ct;function W1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B2(){let n=za("canvas");return n.style.display="block",n}var Mp={};function Ca(n){n in Mp||(Mp[n]=!0,console.warn(n))}function O2(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function V2(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function G2(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Vt={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===$t&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===$t&&(n.r=Do(n.r),n.g=Do(n.g),n.b=Do(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qr?Zc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sp=[.64,.33,.3,.6,.15,.06],wp=[.2126,.7152,.0722],Tp=[.3127,.329],Ap=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Xo]:{primaries:Sp,whitePoint:Tp,transfer:Zc,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:wp,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:Sp,whitePoint:Tp,transfer:$t,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:wp,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});var co,zh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{co===void 0&&(co=za("canvas")),co.width=e.width,co.height=e.height;let i=co.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=co}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H2=0,_c=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H2++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pf(r[o].image)):s.push(pf(r[o]))}else s=pf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W2=0,si=class n extends $r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zs,r=zs,s=ri,o=Ki,a=ui,l=Gi,c=n.DEFAULT_ANISOTROPY,u=qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=$i(),this.name="",this.source=new _c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case zs:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case zs:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=D1;si.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(p+1)/2,E=(m+1)/2,S=(u+h)/4,T=(f+y)/4,C=(x+g)/4;return _>b&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=S/i,s=T/i):b>E?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=C/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=T/s,r=C/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(f-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uh=class extends $r{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new si(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _c(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Uh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bc=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nh=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==h||c!==p||u!==x){let g=1-a,m=l*h+c*p+u*x+f*y,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,m*v);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let b=a*v;if(l=l*g+h*b,c=c*g+p*b,u=u*g+x*b,f=f*g+y*b,g===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*p-c*h,e[t+1]=l*x+u*h+c*f-a*p,e[t+2]=c*x+u*p+a*h-l*f,e[t+3]=u*x-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mf=new q,Cp=new Hn,Qi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kl.copy(i.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Bl.subVectors(this.max,ya),uo.subVectors(e.a,ya),fo.subVectors(e.b,ya),ho.subVectors(e.c,ya),Or.subVectors(fo,uo),Vr.subVectors(ho,fo),Ts.subVectors(uo,ho);let t=[0,-Or.z,Or.y,0,-Vr.z,Vr.y,0,-Ts.z,Ts.y,Or.z,0,-Or.x,Vr.z,0,-Vr.x,Ts.z,0,-Ts.x,-Or.y,Or.x,0,-Vr.y,Vr.x,0,-Ts.y,Ts.x,0];return!gf(t,uo,fo,ho,Bl)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,uo,fo,ho,Bl))?!1:(Ol.crossVectors(Or,Vr),t=[Ol.x,Ol.y,Ol.z],gf(t,uo,fo,ho,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fr=[new q,new q,new q,new q,new q,new q,new q,new q],Fi=new q,kl=new Qi,uo=new q,fo=new q,ho=new q,Or=new q,Vr=new q,Ts=new q,ya=new q,Bl=new q,Ol=new q,As=new q;function gf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){As.fromArray(n,s);let a=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),u=i.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var X2=new Qi,va=new q,xf=new q,Hi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):X2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(xf)),this.expandByPoint(va.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hr=new q,yf=new q,Vl=new q,Gr=new q,vf=new q,Gl=new q,_f=new q,Mc=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yf.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(yf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),a=Gr.dot(this.direction),l=-Gr.dot(Vl),c=Gr.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*l-a,h=o*a-l,x=s*u,f>=0)if(h>=-x)if(h<=x){let y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(yf).addScaledVector(Vl,h),p}intersectSphere(e,t){hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),r=hr.dot(hr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,r,s){vf.subVectors(t,e),Gl.subVectors(i,e),_f.crossVectors(vf,Gl);let o=this.direction.dot(_f),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gr.subVectors(this.origin,e);let l=a*this.direction.dot(Gl.crossVectors(Gr,Gl));if(l<0)return null;let c=a*this.direction.dot(vf.cross(Gr));if(c<0||l+c>o)return null;let u=-a*Gr.dot(_f);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,x,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,x,y,g)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,x,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/po.setFromMatrixColumn(e,0).length(),s=1/po.setFromMatrixColumn(e,1).length(),o=1/po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,x=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+x,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q2,e,Y2)}lookAt(e,t,i){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Hr.crossVectors(i,pi),Hr.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Hr.crossVectors(i,pi)),Hr.normalize(),Hl.crossVectors(pi,Hr),r[0]=Hr.x,r[4]=Hl.x,r[8]=pi.x,r[1]=Hr.y,r[5]=Hl.y,r[9]=pi.y,r[2]=Hr.z,r[6]=Hl.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],y=i[6],g=i[10],m=i[14],v=i[3],_=i[7],b=i[11],E=i[15],S=r[0],T=r[4],C=r[8],A=r[12],M=r[1],D=r[5],z=r[9],P=r[13],I=r[2],U=r[6],F=r[10],B=r[14],X=r[3],j=r[7],H=r[11],J=r[15];return s[0]=o*S+a*M+l*I+c*X,s[4]=o*T+a*D+l*U+c*j,s[8]=o*C+a*z+l*F+c*H,s[12]=o*A+a*P+l*B+c*J,s[1]=u*S+f*M+h*I+p*X,s[5]=u*T+f*D+h*U+p*j,s[9]=u*C+f*z+h*F+p*H,s[13]=u*A+f*P+h*B+p*J,s[2]=x*S+y*M+g*I+m*X,s[6]=x*T+y*D+g*U+m*j,s[10]=x*C+y*z+g*F+m*H,s[14]=x*A+y*P+g*B+m*J,s[3]=v*S+_*M+b*I+E*X,s[7]=v*T+_*D+b*U+E*j,s[11]=v*C+_*z+b*F+E*H,s[15]=v*A+_*P+b*B+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],y=e[7],g=e[11],m=e[15];return x*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*p-i*l*p)+y*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*u-s*l*u)+g*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+m*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],y=e[13],g=e[14],m=e[15],v=f*g*c-y*h*c+y*l*p-a*g*p-f*l*m+a*h*m,_=x*h*c-u*g*c-x*l*p+o*g*p+u*l*m-o*h*m,b=u*y*c-x*f*c+x*a*p-o*y*p-u*a*m+o*f*m,E=x*f*l-u*y*l-x*a*h+o*y*h+u*a*g-o*f*g,S=t*v+i*_+r*b+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=v*T,e[1]=(y*h*s-f*g*s-y*r*p+i*g*p+f*r*m-i*h*m)*T,e[2]=(a*g*s-y*l*s+y*r*c-i*g*c-a*r*m+i*l*m)*T,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*p-i*l*p)*T,e[4]=_*T,e[5]=(u*g*s-x*h*s+x*r*p-t*g*p-u*r*m+t*h*m)*T,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*m-t*l*m)*T,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*p+t*l*p)*T,e[8]=b*T,e[9]=(x*f*s-u*y*s-x*i*p+t*y*p+u*i*m-t*f*m)*T,e[10]=(o*y*s-x*a*s+x*i*c-t*y*c-o*i*m+t*a*m)*T,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*T,e[12]=E*T,e[13]=(u*y*r-x*f*r+x*i*h-t*y*h-u*i*g+t*f*g)*T,e[14]=(x*a*r-o*y*r-x*i*l+t*y*l+o*i*g-t*a*g)*T,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,x=s*f,y=o*u,g=o*f,m=a*f,v=l*c,_=l*u,b=l*f,E=i.x,S=i.y,T=i.z;return r[0]=(1-(y+m))*E,r[1]=(p+b)*E,r[2]=(x-_)*E,r[3]=0,r[4]=(p-b)*S,r[5]=(1-(h+m))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(x+_)*T,r[9]=(g-v)*T,r[10]=(1-(h+y))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=po.set(r[0],r[1],r[2]).length(),o=po.set(r[4],r[5],r[6]).length(),a=po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ki.copy(this);let c=1/s,u=1/o,f=1/a;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=f,ki.elements[9]*=f,ki.elements[10]*=f,t.setFromRotationMatrix(ki),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yr){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),p,x;if(a===yr)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===vc)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yr){let l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,p=(i+r)*u,x,y;if(a===yr)x=(o+s)*f,y=-2*f;else if(a===vc)x=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},po=new q,ki=new _t,q2=new q(0,0,0),Y2=new q(1,1,1),Hr=new q,Hl=new q,pi=new q,Rp=new _t,Pp=new Hn,xi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Sc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j2=0,Ip=new q,mo=new Hn,dr=new _t,Wl=new q,_a=new q,Z2=new q,J2=new Hn,Dp=new q(1,0,0),Lp=new q(0,1,0),zp=new q(0,0,1),Up={type:"added"},K2={type:"removed"},go={type:"childadded",child:null},bf={type:"childremoved",child:null},nn=class n extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j2++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new xi,i=new Hn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ct}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(Dp,e)}rotateY(e){return this.rotateOnAxis(Lp,e)}rotateZ(e){return this.rotateOnAxis(zp,e)}translateOnAxis(e,t){return Ip.copy(e).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dp,e)}translateY(e){return this.translateOnAxis(Lp,e)}translateZ(e){return this.translateOnAxis(zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wl.copy(e):Wl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(_a,Wl,this.up):dr.lookAt(Wl,_a,this.up),this.quaternion.setFromRotationMatrix(dr),r&&(dr.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(dr),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),go.child=e,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K2),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,Z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,J2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};nn.DEFAULT_UP=new q(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new q,pr=new q,Mf=new q,mr=new q,xo=new q,yo=new q,Np=new q,Sf=new q,wf=new q,Tf=new q,Af=new Dt,Ef=new Dt,Cf=new Dt,Yr=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bi.subVectors(e,t),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bi.subVectors(r,t),pr.subVectors(i,t),Mf.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(pr),l=Bi.dot(Mf),c=pr.dot(pr),u=pr.dot(Mf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,x=(o*u-a*l)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Af.setScalar(0),Ef.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Af,s.x),o.addScaledVector(Ef,s.y),o.addScaledVector(Cf,s.z),o}static isFrontFacing(e,t,i,r){return Bi.subVectors(i,t),pr.subVectors(e,t),Bi.cross(pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Bi.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;xo.subVectors(r,i),yo.subVectors(s,i),Sf.subVectors(e,i);let l=xo.dot(Sf),c=yo.dot(Sf);if(l<=0&&c<=0)return t.copy(i);wf.subVectors(e,r);let u=xo.dot(wf),f=yo.dot(wf);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(xo,o);Tf.subVectors(e,s);let p=xo.dot(Tf),x=yo.dot(Tf);if(x>=0&&p<=x)return t.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(yo,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Np.subVectors(s,r),a=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(Np,a);let m=1/(g+y+h);return o=y*m,a=h*m,t.copy(i).addScaledVector(xo,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},X1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Xl={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Lt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Vt.workingColorSpace){if(e=k2(e,1),t=kn(t,0,1),i=kn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rf(o,s,e+1/3),this.g=Rf(o,s,e),this.b=Rf(o,s,e-1/3)}return Vt.toWorkingColorSpace(this,r),this}setStyle(e,t=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=X1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Vt.fromWorkingColorSpace(Jn.copy(this),e),Math.round(kn(Jn.r*255,0,255))*65536+Math.round(kn(Jn.g*255,0,255))*256+Math.round(kn(Jn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Jn.copy(this),t);let i=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Pn){Vt.fromWorkingColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,r=Jn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Xl);let i=hf(Wr.h,Xl.h,t),r=hf(Wr.s,Xl.s,t),s=hf(Wr.l,Xl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Lt;Lt.NAMES=X1;var $2=0,Qr=class extends $r{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$2++}),this.uuid=$i(),this.name="",this.blending=Po,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yf,this.blendDst=jf,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(i.blending=this.blending),this.side!==Kr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yf&&(i.blendSrc=this.blendSrc),this.blendDst!==jf&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_p&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends Qr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=I1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xr=Q2();function Q2(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function ex(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=kn(n,-65504,65504),xr.floatView[0]=n;let e=xr.uint32View[0],t=e>>23&511;return xr.baseTable[t]+((e&8388607)>>xr.shiftTable[t])}function tx(n){let e=n>>10;return xr.uint32View[0]=xr.mantissaTable[xr.offsetTable[e]+(n&1023)]+xr.exponentTable[e],xr.floatView[0]}var q1={toHalfFloat:ex,fromHalfFloat:tx},En=new q,ql=new ve,on=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ql.fromBufferAttribute(this,t),ql.applyMatrix3(e),this.setXY(t,ql.x,ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dh&&(e.usage=this.usage),e}};var wc=class extends on{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Bo=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tc=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ge=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},nx=0,wi=new _t,Pf=new nn,vo=new q,mi=new Qi,ba=new Qi,Fn=new q,Mt=class n extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?Tc:Bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(mi.min,ba.min),mi.expandByPoint(Fn),Fn.addVectors(mi.max,ba.max),mi.expandByPoint(Fn)):(mi.expandByPoint(ba.min),mi.expandByPoint(ba.max))}mi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fn.fromBufferAttribute(a,c),l&&(vo.fromBufferAttribute(e,c),Fn.add(vo)),r=Math.max(r,i.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new q,l[C]=new q;let c=new q,u=new q,f=new q,h=new ve,p=new ve,x=new ve,y=new q,g=new q;function m(C,A,M){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,M),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(h),x.sub(h);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[C].add(y),a[A].add(y),a[M].add(y),l[C].add(g),l[A].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let M=v[C],D=M.start,z=M.count;for(let P=D,I=D+z;P<I;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new q,b=new q,E=new q,S=new q;function T(C){E.fromBufferAttribute(r,C),S.copy(E);let A=a[C];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),b.crossVectors(S,A);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,A=v.length;C<A;++C){let M=v[C],D=M.start,z=M.count;for(let P=D,I=D+z;P<I;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let m=0;m<u;m++)h[x++]=c[p++]}return new on(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new _t,Es=new Mc,Yl=new Hi,kp=new q,jl=new q,Zl=new q,Jl=new q,If=new q,Kl=new q,Bp=new q,$l=new q,Kn=class extends nn{constructor(e=new Mt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(If.fromBufferAttribute(f,e),o?Kl.addScaledVector(If,u):Kl.addScaledVector(If.sub(t),u))}t.add(Kl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),Es.copy(e.ray).recast(e.near),!(Yl.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Yl,kp)===null||Es.origin.distanceToSquared(kp)>(e.far-e.near)**2))&&(Fp.copy(s).invert(),Es.copy(e.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=_;b<E;b+=3){let S=a.getX(b),T=a.getX(b+1),C=a.getX(b+2);r=Ql(this,m,e,i,c,u,f,S,T,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);r=Ql(this,o,e,i,c,u,f,v,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],v=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,E=_;b<E;b+=3){let S=b,T=b+1,C=b+2;r=Ql(this,m,e,i,c,u,f,S,T,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let v=g,_=g+1,b=g+2;r=Ql(this,o,e,i,c,u,f,v,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function ix(n,e,t,i,r,s,o,a){let l;if(e.side===$n?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Kr,a),l===null)return null;$l.copy(a),$l.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($l);return c<t.near||c>t.far?null:{distance:c,point:$l.clone(),object:n}}function Ql(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,jl),n.getVertexPosition(l,Zl),n.getVertexPosition(c,Jl);let u=ix(n,e,t,i,jl,Zl,Jl,Bp);if(u){let f=new q;Yr.getBarycoord(Bp,jl,Zl,Jl,f),r&&(u.uv=Yr.getInterpolatedAttribute(r,a,l,c,f,new ve)),s&&(u.uv1=Yr.getInterpolatedAttribute(s,a,l,c,f,new ve)),o&&(u.normal=Yr.getInterpolatedAttribute(o,a,l,c,f,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new q,materialIndex:0};Yr.getNormal(jl,Zl,Jl,h.normal),u.face=h,u.barycoord=f}return u}var Qn=class n extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(f,2));function x(y,g,m,v,_,b,E,S,T,C,A){let M=b/T,D=E/C,z=b/2,P=E/2,I=S/2,U=T+1,F=C+1,B=0,X=0,j=new q;for(let H=0;H<F;H++){let J=H*D-P;for(let ie=0;ie<U;ie++){let V=ie*M-z;j[y]=V*v,j[g]=J*_,j[m]=I,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=S>0?1:-1,u.push(j.x,j.y,j.z),f.push(ie/T),f.push(1-H/C),B+=1}}for(let H=0;H<C;H++)for(let J=0;J<T;J++){let ie=h+J+U*H,V=h+J+U*(H+1),W=h+(J+1)+U*(H+1),K=h+(J+1)+U*H;l.push(ie,V,K),l.push(V,W,K),X+=6}a.addGroup(p,X,A),p+=X,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=Oo(n[t]);for(let r in i)e[r]=i[r]}return e}function rx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Y1(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var sx={clone:Oo,merge:ii},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Qr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ac=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new q,Op=new ve,Vp=new ve,Vn=class extends Ac{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lh*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Op,Vp),t.subVectors(Vp,Op)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ff*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_o=-90,bo=1,Fh=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vn(_o,bo,e,t);r.layers=this.layers,this.add(r);let s=new Vn(_o,bo,e,t);s.layers=this.layers,this.add(s);let o=new Vn(_o,bo,e,t);o.layers=this.layers,this.add(o);let a=new Vn(_o,bo,e,t);a.layers=this.layers,this.add(a);let l=new Vn(_o,bo,e,t);l.layers=this.layers,this.add(l);let c=new Vn(_o,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===yr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ec=class extends si{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Uo,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kh=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ec(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qn(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:jr});s.uniforms.tEquirect.value=t;let o=new Kn(r,s),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=ri),new Fh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Df=new q,lx=new q,cx=new Ct,Oi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Df.subVectors(i,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Df),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cx.getNormalMatrix(e),r=this.coplanarPoint(Df).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Hi,ec=new q,es=class{constructor(e=new Oi,t=new Oi,i=new Oi,r=new Oi,s=new Oi,o=new Oi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yr){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],p=r[8],x=r[9],y=r[10],g=r[11],m=r[12],v=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-s,h-c,g-p,b-m).normalize(),i[1].setComponents(l+s,h+c,g+p,b+m).normalize(),i[2].setComponents(l+o,h+u,g+x,b+v).normalize(),i[3].setComponents(l-o,h-u,g-x,b-v).normalize(),i[4].setComponents(l-a,h-f,g-y,b-_).normalize(),t===yr)i[5].setComponents(l+a,h+f,g+y,b+_).normalize();else if(t===vc)i[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function j1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ux(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Dn=class n extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],x=[],y=[],g=[];for(let m=0;m<u;m++){let v=m*h-o;for(let _=0;_<c;_++){let b=_*f-s;x.push(b,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,b=v+c*(m+1),E=v+1+c*(m+1),S=v+1+c*m;p.push(_,b,S),p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Ge(x,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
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
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`struct PhysicalMaterial {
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
}`,uy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,Uv=`#define STANDARD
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
}`,Nv=`#define TOON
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
}`,Fv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:fx,alphahash_pars_fragment:hx,alphamap_fragment:dx,alphamap_pars_fragment:px,alphatest_fragment:mx,alphatest_pars_fragment:gx,aomap_fragment:xx,aomap_pars_fragment:yx,batching_pars_vertex:vx,batching_vertex:_x,begin_vertex:bx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Rx,color_fragment:Px,color_pars_fragment:Ix,color_pars_vertex:Dx,color_vertex:Lx,common:zx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:kx,emissivemap_fragment:Bx,emissivemap_pars_fragment:Ox,colorspace_fragment:Vx,colorspace_pars_fragment:Gx,envmap_fragment:Hx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:jx,fog_pars_vertex:Zx,fog_fragment:Jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Qx,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ty,lights_pars_begin:ny,lights_toon_fragment:ry,lights_toon_pars_fragment:sy,lights_phong_fragment:oy,lights_phong_pars_fragment:ay,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:uy,lights_fragment_maps:fy,lights_fragment_end:hy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:yy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:by,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Cy,normal_fragment_maps:Ry,normal_pars_fragment:Py,normal_pars_vertex:Iy,normal_vertex:Dy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Fy,opaque_fragment:ky,packing:By,premultiplied_alpha_fragment:Oy,project_vertex:Vy,dithering_fragment:Gy,dithering_pars_fragment:Hy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:qy,shadowmap_pars_vertex:Yy,shadowmap_vertex:jy,shadowmask_pars_fragment:Zy,skinbase_vertex:Jy,skinning_pars_vertex:Ky,skinning_vertex:$y,skinnormal_vertex:Qy,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:rv,transmission_pars_fragment:sv,uv_pars_fragment:ov,uv_pars_vertex:av,uv_vertex:lv,worldpos_vertex:cv,background_vert:uv,background_frag:fv,backgroundCube_vert:hv,backgroundCube_frag:dv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:xv,distanceRGBA_vert:yv,distanceRGBA_frag:vv,equirect_vert:_v,equirect_frag:bv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Ev,meshmatcap_vert:Cv,meshmatcap_frag:Rv,meshnormal_vert:Pv,meshnormal_frag:Iv,meshphong_vert:Dv,meshphong_frag:Lv,meshphysical_vert:zv,meshphysical_frag:Uv,meshtoon_vert:Nv,meshtoon_frag:Fv,points_vert:kv,points_frag:Bv,shadow_vert:Ov,shadow_frag:Vv,sprite_vert:Gv,sprite_frag:Hv},Be={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Zi={basic:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:ii([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:ii([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:ii([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:ii([Be.points,Be.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:ii([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:ii([Be.common,Be.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:ii([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:ii([Be.sprite,Be.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:ii([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:ii([Be.lights,Be.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Zi.physical={uniforms:ii([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var tc={r:0,b:0,g:0},Rs=new xi,Wv=new _t;function Xv(n,e,t,i,r,s,o){let a=new Lt(0),l=s===!0?0:1,c,u,f=null,h=0,p=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function y(v){let _=!1,b=x(v);b===null?m(a,l):b&&b.isColor&&(m(b,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let b=x(_);b&&(b.isCubeTexture||b.mapping===jc)?(u===void 0&&(u=new Kn(new Qn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Oo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Rs)),u.material.toneMapped=Vt.getTransfer(b.colorSpace)!==$t,(f!==b||h!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,h=b.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Kn(new Dn(2,2),new yn({name:"BackgroundMaterial",uniforms:Oo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(b.colorSpace)!==$t,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,_){v.getRGB(tc,Y1(n)),i.buffers.color.setClear(tc.r,tc.g,tc.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:y,addToRenderList:g}}function qv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(M,D,z,P,I){let U=!1,F=f(P,z,D);s!==F&&(s=F,c(s.object)),U=p(M,P,z,I),U&&x(M,P,z,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(M,D,z,P),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,D,z){let P=z.wireframe===!0,I=i[M.id];I===void 0&&(I={},i[M.id]=I);let U=I[D.id];U===void 0&&(U={},I[D.id]=U);let F=U[P];return F===void 0&&(F=h(l()),U[P]=F),F}function h(M){let D=[],z=[],P=[];for(let I=0;I<t;I++)D[I]=0,z[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,D,z,P){let I=s.attributes,U=D.attributes,F=0,B=z.getAttributes();for(let X in B)if(B[X].location>=0){let H=I[X],J=U[X];if(J===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;F++}return s.attributesNum!==F||s.index!==P}function x(M,D,z,P){let I={},U=D.attributes,F=0,B=z.getAttributes();for(let X in B)if(B[X].location>=0){let H=U[X];H===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(H=M.instanceColor));let J={};J.attribute=H,H&&H.data&&(J.data=H.data),I[X]=J,F++}s.attributes=I,s.attributesNum=F,s.index=P}function y(){let M=s.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function g(M){m(M,0)}function m(M,D){let z=s.newAttributes,P=s.enabledAttributes,I=s.attributeDivisors;z[M]=1,P[M]===0&&(n.enableVertexAttribArray(M),P[M]=1),I[M]!==D&&(n.vertexAttribDivisor(M,D),I[M]=D)}function v(){let M=s.newAttributes,D=s.enabledAttributes;for(let z=0,P=D.length;z<P;z++)D[z]!==M[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function _(M,D,z,P,I,U,F){F===!0?n.vertexAttribIPointer(M,D,z,I,U):n.vertexAttribPointer(M,D,z,P,I,U)}function b(M,D,z,P){y();let I=P.attributes,U=z.getAttributes(),F=D.defaultAttributeValues;for(let B in U){let X=U[B];if(X.location>=0){let j=I[B];if(j===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let H=j.normalized,J=j.itemSize,ie=e.get(j);if(ie===void 0)continue;let V=ie.buffer,W=ie.type,K=ie.bytesPerElement,le=W===n.INT||W===n.UNSIGNED_INT||j.gpuType===xd;if(j.isInterleavedBufferAttribute){let te=j.data,we=te.stride,de=j.offset;if(te.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)m(X.location+Re,te.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<X.locationSize;Re++)g(X.location+Re);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Re=0;Re<X.locationSize;Re++)_(X.location+Re,J/X.locationSize,W,H,we*K,(de+J/X.locationSize*Re)*K,le)}else{if(j.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)m(X.location+te,j.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<X.locationSize;te++)g(X.location+te);n.bindBuffer(n.ARRAY_BUFFER,V);for(let te=0;te<X.locationSize;te++)_(X.location+te,J/X.locationSize,W,H,J*K,J/X.locationSize*te*K,le)}}else if(F!==void 0){let H=F[B];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(X.location,H);break;case 3:n.vertexAttrib3fv(X.location,H);break;case 4:n.vertexAttrib4fv(X.location,H);break;default:n.vertexAttrib1fv(X.location,H)}}}}v()}function E(){C();for(let M in i){let D=i[M];for(let z in D){let P=D[z];for(let I in P)u(P[I].object),delete P[I];delete D[z]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let z in D){let P=D[z];for(let I in P)u(P[I].object),delete P[I];delete D[z]}delete i[M.id]}function T(M){for(let D in i){let z=i[D];if(z[M.id]===void 0)continue;let P=z[M.id];for(let I in P)u(P[I].object),delete P[I];delete z[M.id]}}function C(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Yv(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*h[y];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==ui&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:E,maxSamples:S}}function Zv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Oi,a=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let v=s?0:i,_=v*4,b=m.clippingState||null;l.value=b,b=u(x,h,_,p);for(let E=0;E!==_;++E)b[E]=t[E];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=p;_!==y;++_,b+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Jv(n){let e=new WeakMap;function t(o,a){return a===nh?o.mapping=Uo:a===ih&&(o.mapping=No),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===nh||a===ih)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Vo=class extends Ac{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Co=4,Gp=[.125,.215,.35,.446,.526,.582],Ls=20,Lf=new Vo,Hp=new Lt,zf=null,Uf=0,Nf=0,Ff=!1,Is=(1+Math.sqrt(5))/2,Mo=1/Is,Wp=[new q(-Is,Mo,0),new q(Is,Mo,0),new q(-Mo,0,Is),new q(Mo,0,Is),new q(0,Is,-Mo),new q(0,Is,Mo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){zf=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zf,Uf,Nf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Uo||e.mapping===No?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zf=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:rs,format:ui,colorSpace:Xo,depthBuffer:!1},r=Xp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(s)),this._blurMaterial=$v(s,e,t)}return r}_compileMaterial(e){let t=new Kn(this._lodPlanes[0],e);this._renderer.compile(t,Lf)}_sceneToCubeUV(e,t,i,r){let a=new Vn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Hp),u.toneMapping=Zr,u.autoClear=!1;let p=new en({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),x=new Kn(new Qn,p),y=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,y=!0):(p.color.copy(Hp),y=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;nc(r,v*_,m>2?_:0,_,_),u.setRenderTarget(r),y&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Uo||e.mapping===No;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Kn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;nc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Lf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wp[(r-s-1)%Wp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Kn(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ls-1),y=s/x,g=isFinite(s)?1+Math.floor(u*y):Ls;g>Ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let m=[],v=0;for(let T=0;T<Ls;++T){let C=T/y,A=Math.exp(-C*C/2);m.push(A),T===0?v+=A:T<g&&(v+=2*A)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=x,h.mipInt.value=_-i;let b=this._sizeLods[r],E=3*b*(r>_-Co?r-_+Co:0),S=4*(this._cubeSize-b);nc(t,E,S,3*b,2*b),l.setRenderTarget(t),l.render(f,Lf)}};function Kv(n){let e=[],t=[],i=[],r=n,s=n-Co+1+Gp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Co?l=Gp[o-n+Co-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,g=2,m=1,v=new Float32Array(y*x*p),_=new Float32Array(g*x*p),b=new Float32Array(m*x*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,C=S>2?0:-1,A=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(A,y*x*S),_.set(h,g*x*S);let M=[S,S,S,S,S,S];b.set(M,m*x*S)}let E=new Mt;E.setAttribute("position",new on(v,y)),E.setAttribute("uv",new on(_,g)),E.setAttribute("faceIndex",new on(b,m)),e.push(E),r>Co&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xp(n,e,t){let i=new Ti(n,e,t);return i.texture.mapping=jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $v(n,e,t){let i=new Float32Array(Ls),r=new q(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wd(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function qp(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wd(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Yp(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function wd(){return`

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
	`}function Qv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===nh||l===ih,u=l===Uo||l===No;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Cc(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Cc(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function e3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ca("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function t3(n,e,t,i){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);for(let x in h.morphAttributes){let y=h.morphAttributes[x];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let x in h)e.update(h[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let g=0,m=y.length;g<m;g++)e.update(y[g],n.ARRAY_BUFFER)}}function c(f){let h=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let v=p.array;y=p.version;for(let _=0,b=v.length;_<b;_+=3){let E=v[_+0],S=v[_+1],T=v[_+2];h.push(E,S,S,T,T,E)}}else if(x!==void 0){let v=x.array;y=x.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let E=_+0,S=_+1,T=_+2;h.push(E,S,S,T,T,E)}}else return;let g=new(W1(h)?Tc:Bo)(h,1);g.version=y;let m=s.get(f);m&&e.remove(m),s.set(f,g)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function n3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function c(h,p,x){x!==0&&(n.drawElementsInstanced(i,p,s,h*o,x),t.update(p,i,x))}function u(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];t.update(g,i,1)}function f(h,p,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)c(h[m]/o,p[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,y,0,x);let m=0;for(let v=0;v<x;v++)m+=p[v]*y[v];t.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function i3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function r3(n,e,t){let i=new WeakMap,r=new Dt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let A=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),y===!0&&(_=3);let b=a.attributes.position.count*_,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*f),T=new bc(S,b,E,f);T.type=Vi,T.needsUpdate=!0;let C=_*4;for(let M=0;M<f;M++){let D=g[M],z=m[M],P=v[M],I=b*E*4*M;for(let U=0;U<D.count;U++){let F=U*C;p===!0&&(r.fromBufferAttribute(D,U),S[I+F+0]=r.x,S[I+F+1]=r.y,S[I+F+2]=r.z,S[I+F+3]=0),x===!0&&(r.fromBufferAttribute(z,U),S[I+F+4]=r.x,S[I+F+5]=r.y,S[I+F+6]=r.z,S[I+F+7]=0),y===!0&&(r.fromBufferAttribute(P,U),S[I+F+8]=r.x,S[I+F+9]=r.y,S[I+F+10]=r.z,S[I+F+11]=P.itemSize===4?r.w:1)}}h={count:f,texture:T,size:new ve(b,E)},i.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function s3(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Rc=class extends si{constructor(e,t,i,r,s,o,a,l,c,u=Io){if(u!==Io&&u!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Io&&(i=Ns),i===void 0&&u===ko&&(i=Fo),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gi,this.minFilter=l!==void 0?l:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Z1=new si,jp=new Rc(1,1),J1=new bc,K1=new Nh,$1=new Ec,Zp=[],Jp=[],Kp=new Float32Array(16),$p=new Float32Array(9),Qp=new Float32Array(4);function qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Zp[r];if(s===void 0&&(s=new Float32Array(r),Zp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),zn(t,e)}}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),zn(t,e)}}function c3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),zn(t,e)}}function u3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),zn(t,i)}}function f3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),zn(t,i)}}function h3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Ln(t,i))return;Kp.set(i),n.uniformMatrix4fv(this.addr,!1,Kp),zn(t,i)}}function d3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),zn(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),zn(t,e)}}function g3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),zn(t,e)}}function x3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),zn(t,e)}}function v3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),zn(t,e)}}function _3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),zn(t,e)}}function b3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(jp.compareFunction=H1,s=jp):s=Z1,t.setTexture2D(e||s,r)}function M3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||K1,r)}function S3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||$1,r)}function w3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||J1,r)}function T3(n){switch(n){case 5126:return o3;case 35664:return a3;case 35665:return l3;case 35666:return c3;case 35674:return u3;case 35675:return f3;case 35676:return h3;case 5124:case 35670:return d3;case 35667:case 35671:return p3;case 35668:case 35672:return m3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return y3;case 36295:return v3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return w3}}function A3(n,e){n.uniform1fv(this.addr,e)}function E3(n,e){let t=qo(e,this.size,2);n.uniform2fv(this.addr,t)}function C3(n,e){let t=qo(e,this.size,3);n.uniform3fv(this.addr,t)}function R3(n,e){let t=qo(e,this.size,4);n.uniform4fv(this.addr,t)}function P3(n,e){let t=qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I3(n,e){let t=qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function D3(n,e){let t=qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function L3(n,e){n.uniform1iv(this.addr,e)}function z3(n,e){n.uniform2iv(this.addr,e)}function U3(n,e){n.uniform3iv(this.addr,e)}function N3(n,e){n.uniform4iv(this.addr,e)}function F3(n,e){n.uniform1uiv(this.addr,e)}function k3(n,e){n.uniform2uiv(this.addr,e)}function B3(n,e){n.uniform3uiv(this.addr,e)}function O3(n,e){n.uniform4uiv(this.addr,e)}function V3(n,e,t){let i=this.cache,r=e.length,s=Jc(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),zn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Z1,s[o])}function G3(n,e,t){let i=this.cache,r=e.length,s=Jc(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),zn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||K1,s[o])}function H3(n,e,t){let i=this.cache,r=e.length,s=Jc(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),zn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||$1,s[o])}function W3(n,e,t){let i=this.cache,r=e.length,s=Jc(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),zn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||J1,s[o])}function X3(n){switch(n){case 5126:return A3;case 35664:return E3;case 35665:return C3;case 35666:return R3;case 35674:return P3;case 35675:return I3;case 35676:return D3;case 5124:case 35670:return L3;case 35667:case 35671:return z3;case 35668:case 35672:return U3;case 35669:case 35673:return N3;case 5125:return F3;case 36294:return k3;case 36295:return B3;case 36296:return O3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return G3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return W3}}var Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T3(t.type)}},Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X3(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},kf=/(\w+)(\])?(\[|\.)?/g;function e1(n,e){n.seq.push(e),n.map[e.id]=e}function q3(n,e,t){let i=n.name,r=i.length;for(kf.lastIndex=0;;){let s=kf.exec(i),o=kf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){e1(t,c===void 0?new Bh(a,n,e):new Oh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Vh(a),e1(t,f)),t=f}}}var Lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);q3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function t1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Y3=37297,j3=0;function Z3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var n1=new Ct;function J3(n){Vt._getMatrix(n1,Vt.workingColorSpace,n);let e=`mat3( ${n1.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(n)){case Zc:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function i1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Z3(n.getShaderSource(e),o)}else return r}function K3(n,e){let t=J3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $3(n,e){let t;switch(e){case _2:t="Linear";break;case b2:t="Reinhard";break;case M2:t="Cineon";break;case gd:t="ACESFilmic";break;case w2:t="AgX";break;case T2:t="Neutral";break;case S2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new q;function Q3(){Vt.getLuminanceCoefficients(ic);let n=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function t_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function r1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function s1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(n){return n.replace(i_,s_)}var r_=new Map;function s_(n,e){let t=Pt[e];if(t===void 0){let i=r_.get(e);if(i!==void 0)t=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(n){return n.replace(o_,a_)}function a_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function a1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function l_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===P1?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===md?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gr&&(e="SHADOWMAP_TYPE_VSM"),e}function c_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Uo:case No:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===No&&(e="ENVMAP_MODE_REFRACTION"),e}function f_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case I1:e="ENVMAP_BLENDING_MULTIPLY";break;case y2:e="ENVMAP_BLENDING_MIX";break;case v2:e="ENVMAP_BLENDING_ADD";break}return e}function h_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l_(t),c=c_(t),u=u_(t),f=f_(t),h=h_(t),p=e_(t),x=t_(s),y=r.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(g=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[a1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Zr?$3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,K3("linearToOutputTexel",t.outputColorSpace),Q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Gh(o),o=r1(o,t),o=s1(o,t),a=Gh(a),a=r1(a,t),a=s1(a,t),o=o1(o),a=o1(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,b=v+m+a,E=t1(r,r.VERTEX_SHADER,_),S=t1(r,r.FRAGMENT_SHADER,b);r.attachShader(y,E),r.attachShader(y,S),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function T(D){if(n.debug.checkShaderErrors){let z=r.getProgramInfoLog(y).trim(),P=r.getShaderInfoLog(E).trim(),I=r.getShaderInfoLog(S).trim(),U=!0,F=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,E,S);else{let B=i1(r,E,"vertex"),X=i1(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+B+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||I==="")&&(F=!1);F&&(D.diagnostics={runnable:U,programLog:z,vertexShader:{log:P,prefix:g},fragmentShader:{log:I,prefix:m}})}r.deleteShader(E),r.deleteShader(S),C=new Lo(r,y),A=n_(r,y)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,Y3)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var p_=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wh(e),t.set(e,i)),i}},Wh=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function m_(n,e,t,i,r,s,o){let a=new Sc,l=new Hh,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,M,D,z,P){let I=z.fog,U=P.geometry,F=A.isMeshStandardMaterial?z.environment:null,B=(A.isMeshStandardMaterial?t:e).get(A.envMap||F),X=B&&B.mapping===jc?B.image.height:null,j=x[A.type];A.precision!==null&&(p=r.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=H!==void 0?H.length:0,ie=0;U.morphAttributes.position!==void 0&&(ie=1),U.morphAttributes.normal!==void 0&&(ie=2),U.morphAttributes.color!==void 0&&(ie=3);let V,W,K,le;if(j){let Kt=Zi[j];V=Kt.vertexShader,W=Kt.fragmentShader}else V=A.vertexShader,W=A.fragmentShader,l.update(A),K=l.getVertexShaderID(A),le=l.getFragmentShaderID(A);let te=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),de=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Ve=!!A.map,he=!!A.matcap,_e=!!B,G=!!A.aoMap,Ye=!!A.lightMap,be=!!A.bumpMap,Xe=!!A.normalMap,xe=!!A.displacementMap,He=!!A.emissiveMap,Ie=!!A.metalnessMap,k=!!A.roughnessMap,L=A.anisotropy>0,ne=A.clearcoat>0,ue=A.dispersion>0,Te=A.iridescence>0,pe=A.sheen>0,it=A.transmission>0,We=L&&!!A.anisotropyMap,Ke=ne&&!!A.clearcoatMap,Ut=ne&&!!A.clearcoatNormalMap,De=ne&&!!A.clearcoatRoughnessMap,Qe=Te&&!!A.iridescenceMap,gt=Te&&!!A.iridescenceThicknessMap,vt=pe&&!!A.sheenColorMap,et=pe&&!!A.sheenRoughnessMap,Ft=!!A.specularMap,Rt=!!A.specularColorMap,rn=!!A.specularIntensityMap,$=it&&!!A.transmissionMap,qe=it&&!!A.thicknessMap,fe=!!A.gradientMap,Me=!!A.alphaMap,Je=A.alphaTest>0,je=!!A.alphaHash,At=!!A.extensions,_n=Zr;A.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(_n=n.toneMapping);let jn={shaderID:j,shaderType:A.type,shaderName:A.name,vertexShader:V,fragmentShader:W,defines:A.defines,customVertexShaderID:K,customFragmentShaderID:le,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:de,instancingColor:de&&P.instanceColor!==null,instancingMorph:de&&P.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xo,alphaToCoverage:!!A.alphaToCoverage,map:Ve,matcap:he,envMap:_e,envMapMode:_e&&B.mapping,envMapCubeUVHeight:X,aoMap:G,lightMap:Ye,bumpMap:be,normalMap:Xe,displacementMap:h&&xe,emissiveMap:He,normalMapObjectSpace:Xe&&A.normalMapType===P2,normalMapTangentSpace:Xe&&A.normalMapType===G1,metalnessMap:Ie,roughnessMap:k,anisotropy:L,anisotropyMap:We,clearcoat:ne,clearcoatMap:Ke,clearcoatNormalMap:Ut,clearcoatRoughnessMap:De,dispersion:ue,iridescence:Te,iridescenceMap:Qe,iridescenceThicknessMap:gt,sheen:pe,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:rn,transmission:it,transmissionMap:$,thicknessMap:qe,gradientMap:fe,opaque:A.transparent===!1&&A.blending===Po&&A.alphaToCoverage===!1,alphaMap:Me,alphaTest:Je,alphaHash:je,combine:A.combine,mapUv:Ve&&y(A.map.channel),aoMapUv:G&&y(A.aoMap.channel),lightMapUv:Ye&&y(A.lightMap.channel),bumpMapUv:be&&y(A.bumpMap.channel),normalMapUv:Xe&&y(A.normalMap.channel),displacementMapUv:xe&&y(A.displacementMap.channel),emissiveMapUv:He&&y(A.emissiveMap.channel),metalnessMapUv:Ie&&y(A.metalnessMap.channel),roughnessMapUv:k&&y(A.roughnessMap.channel),anisotropyMapUv:We&&y(A.anisotropyMap.channel),clearcoatMapUv:Ke&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:et&&y(A.sheenRoughnessMap.channel),specularMapUv:Ft&&y(A.specularMap.channel),specularColorMapUv:Rt&&y(A.specularColorMap.channel),specularIntensityMapUv:rn&&y(A.specularIntensityMap.channel),transmissionMapUv:$&&y(A.transmissionMap.channel),thicknessMapUv:qe&&y(A.thicknessMap.channel),alphaMapUv:Me&&y(A.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Xe||L),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Ve||Me),fog:!!I,useFog:A.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:_n,decodeVideoTexture:Ve&&A.map.isVideoTexture===!0&&Vt.getTransfer(A.map.colorSpace)===$t,decodeVideoTextureEmissive:He&&A.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(A.emissiveMap.colorSpace)===$t,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===mt,flipSided:A.side===$n,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:At&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&A.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return jn.vertexUv1s=c.has(1),jn.vertexUv2s=c.has(2),jn.vertexUv3s=c.has(3),c.clear(),jn}function m(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)M.push(D),M.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(v(M,A),_(M,A),M.push(n.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function v(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function _(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function b(A){let M=x[A.type],D;if(M){let z=Zi[M];D=sx.clone(z.uniforms)}else D=A.uniforms;return D}function E(A,M){let D;for(let z=0,P=u.length;z<P;z++){let I=u[z];if(I.cacheKey===M){D=I,++D.usedTimes;break}}return D===void 0&&(D=new d_(n,M,A,s),u.push(D)),D}function S(A){if(--A.usedTimes===0){let M=u.indexOf(A);u[M]=u[u.length-1],u.pop(),A.destroy()}}function T(A){l.remove(A)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:C}}function g_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function x_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function l1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function c1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,p,x,y,g){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},n[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=y,m.group=g),e++,m}function a(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):t.push(m)}function l(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||x_),i.length>1&&i.sort(h||l1),r.length>1&&r.sort(h||l1)}function u(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function y_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new c1,n.set(i,[o])):r>=s.length?(o=new c1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function v_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Lt};break;case"SpotLight":t={position:new q,direction:new q,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function __(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var b_=0;function M_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function S_(n){let e=new v_,t=__(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let r=new q,s=new _t,o=new _t;function a(c){let u=0,f=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,x=0,y=0,g=0,m=0,v=0,_=0,b=0,E=0,S=0,T=0;c.sort(M_);for(let A=0,M=c.length;A<M;A++){let D=c[A],z=D.color,P=D.intensity,I=D.distance,U=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=z.r*P,f+=z.g*P,h+=z.b*P;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],P);T++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,X=t.get(D);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=D.shadow.matrix,v++}i.directional[p]=F,p++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(z).multiplyScalar(P),F.distance=I,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[y]=F;let B=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,B.updateMatrices(D),D.castShadow&&S++),i.spotLightMatrix[y]=B.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=U,b++}y++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(z).multiplyScalar(P),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=F,g++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let B=D.shadow,X=t.get(D);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=U,i.pointShadowMatrix[x]=D.shadow.matrix,_++}i.point[x]=F,x++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(P),F.groundColor.copy(D.groundColor).multiplyScalar(P),i.hemi[m]=F,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==b||C.numSpotMaps!==E||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,C.directionalLength=p,C.pointLength=x,C.spotLength=y,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=b,C.numSpotMaps=E,C.numLightProbes=T,i.version=b_++)}function l(c,u){let f=0,h=0,p=0,x=0,y=0,g=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function u1(n){let e=new S_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function w_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new u1(n),e.set(r,[a])):s>=o.length?(a=new u1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xh=class extends Qr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=C2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qh=class extends Qr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function E_(n,e,t){let i=new es,r=new ve,s=new ve,o=new Dt,a=new Xh({depthPacking:R2}),l=new qh,c={},u=t.maxTextureSize,f={[Kr]:$n,[$n]:Kr,[mt]:mt},h=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Mt;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kn(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=P1;let m=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let A=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(jr),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=m!==gr&&this.type===gr,I=m===gr&&this.type!==gr;for(let U=0,F=S.length;U<F;U++){let B=S[U],X=B.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let j=X.getFrameExtents();if(r.multiply(j),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,X.mapSize.y=s.y)),X.map===null||P===!0||I===!0){let J=this.type!==gr?{minFilter:gi,magFilter:gi}:{};X.map!==null&&X.map.dispose(),X.map=new Ti(r.x,r.y,J),X.map.texture.name=B.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let H=X.getViewportCount();for(let J=0;J<H;J++){let ie=X.getViewport(J);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),z.viewport(o),X.updateMatrices(B,J),i=X.getFrustum(),b(T,C,X.camera,B,this.type)}X.isPointLightShadow!==!0&&this.type===gr&&v(X,C),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,M,D)};function v(S,T){let C=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ti(r.x,r.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,h,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,p,y,null)}function _(S,T,C,A){let M=null,D=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)M=D;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let z=M.uuid,P=T.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let U=I[P];U===void 0&&(U=M.clone(),I[P]=U,T.addEventListener("dispose",E)),M=U}if(M.visible=T.visible,M.wireframe=T.wireframe,A===gr?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=C}return M}function b(S,T,C,A,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===gr)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let P=e.update(S),I=S.material;if(Array.isArray(I)){let U=P.groups;for(let F=0,B=U.length;F<B;F++){let X=U[F],j=I[X.materialIndex];if(j&&j.visible){let H=_(S,j,A,M);S.onBeforeShadow(n,S,T,C,P,H,X),n.renderBufferDirect(C,null,P,H,S,X),S.onAfterShadow(n,S,T,C,P,H,X)}}}else if(I.visible){let U=_(S,I,A,M);S.onBeforeShadow(n,S,T,C,P,U,null),n.renderBufferDirect(C,null,P,U,S,null),S.onAfterShadow(n,S,T,C,P,U,null)}}let z=S.children;for(let P=0,I=z.length;P<I;P++)b(z[P],T,C,A,M)}function E(S){S.target.removeEventListener("dispose",E);for(let C in c){let A=c[C],M=S.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var C_={[Zf]:Jf,[Kf]:eh,[$f]:th,[zo]:Qf,[Jf]:Zf,[eh]:Kf,[th]:$f,[Qf]:zo};function R_(n,e){function t(){let $=!1,qe=new Dt,fe=null,Me=new Dt(0,0,0,0);return{setMask:function(Je){fe!==Je&&!$&&(n.colorMask(Je,Je,Je,Je),fe=Je)},setLocked:function(Je){$=Je},setClear:function(Je,je,At,_n,jn){jn===!0&&(Je*=_n,je*=_n,At*=_n),qe.set(Je,je,At,_n),Me.equals(qe)===!1&&(n.clearColor(Je,je,At,_n),Me.copy(qe))},reset:function(){$=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let $=!1,qe=!1,fe=null,Me=null,Je=null;return{setReversed:function(je){if(qe!==je){let At=e.get("EXT_clip_control");qe?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);let _n=Je;Je=null,this.setClear(_n)}qe=je},getReversed:function(){return qe},setTest:function(je){je?te(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(je){fe!==je&&!$&&(n.depthMask(je),fe=je)},setFunc:function(je){if(qe&&(je=C_[je]),Me!==je){switch(je){case Zf:n.depthFunc(n.NEVER);break;case Jf:n.depthFunc(n.ALWAYS);break;case Kf:n.depthFunc(n.LESS);break;case zo:n.depthFunc(n.LEQUAL);break;case $f:n.depthFunc(n.EQUAL);break;case Qf:n.depthFunc(n.GEQUAL);break;case eh:n.depthFunc(n.GREATER);break;case th:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=je}},setLocked:function(je){$=je},setClear:function(je){Je!==je&&(qe&&(je=1-je),n.clearDepth(je),Je=je)},reset:function(){$=!1,fe=null,Me=null,Je=null,qe=!1}}}function r(){let $=!1,qe=null,fe=null,Me=null,Je=null,je=null,At=null,_n=null,jn=null;return{setTest:function(Kt){$||(Kt?te(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Kt){qe!==Kt&&!$&&(n.stencilMask(Kt),qe=Kt)},setFunc:function(Kt,Ui,cr){(fe!==Kt||Me!==Ui||Je!==cr)&&(n.stencilFunc(Kt,Ui,cr),fe=Kt,Me=Ui,Je=cr)},setOp:function(Kt,Ui,cr){(je!==Kt||At!==Ui||_n!==cr)&&(n.stencilOp(Kt,Ui,cr),je=Kt,At=Ui,_n=cr)},setLocked:function(Kt){$=Kt},setClear:function(Kt){jn!==Kt&&(n.clearStencil(Kt),jn=Kt)},reset:function(){$=!1,qe=null,fe=null,Me=null,Je=null,je=null,At=null,_n=null,jn=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],x=null,y=!1,g=null,m=null,v=null,_=null,b=null,E=null,S=null,T=new Lt(0,0,0),C=0,A=!1,M=null,D=null,z=null,P=null,I=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=B>=2);let j=null,H={},J=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),V=new Dt().fromArray(J),W=new Dt().fromArray(ie);function K($,qe,fe,Me){let Je=new Uint8Array(4),je=n.createTexture();n.bindTexture($,je),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<fe;At++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(qe,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Je):n.texImage2D(qe+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Je);return je}let le={};le[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(zo),be(!1),Xe(dp),te(n.CULL_FACE),G(jr);function te($){u[$]!==!0&&(n.enable($),u[$]=!0)}function we($){u[$]!==!1&&(n.disable($),u[$]=!1)}function de($,qe){return f[$]!==qe?(n.bindFramebuffer($,qe),f[$]=qe,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=qe),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=qe),!0):!1}function Re($,qe){let fe=p,Me=!1;if($){fe=h.get(qe),fe===void 0&&(fe=[],h.set(qe,fe));let Je=$.textures;if(fe.length!==Je.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let je=0,At=Je.length;je<At;je++)fe[je]=n.COLOR_ATTACHMENT0+je;fe.length=Je.length,Me=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(fe)}function Ve($){return x!==$?(n.useProgram($),x=$,!0):!1}let he={[Ds]:n.FUNC_ADD,[t2]:n.FUNC_SUBTRACT,[n2]:n.FUNC_REVERSE_SUBTRACT};he[i2]=n.MIN,he[r2]=n.MAX;let _e={[s2]:n.ZERO,[o2]:n.ONE,[a2]:n.SRC_COLOR,[Yf]:n.SRC_ALPHA,[d2]:n.SRC_ALPHA_SATURATE,[f2]:n.DST_COLOR,[c2]:n.DST_ALPHA,[l2]:n.ONE_MINUS_SRC_COLOR,[jf]:n.ONE_MINUS_SRC_ALPHA,[h2]:n.ONE_MINUS_DST_COLOR,[u2]:n.ONE_MINUS_DST_ALPHA,[p2]:n.CONSTANT_COLOR,[m2]:n.ONE_MINUS_CONSTANT_COLOR,[g2]:n.CONSTANT_ALPHA,[x2]:n.ONE_MINUS_CONSTANT_ALPHA};function G($,qe,fe,Me,Je,je,At,_n,jn,Kt){if($===jr){y===!0&&(we(n.BLEND),y=!1);return}if(y===!1&&(te(n.BLEND),y=!0),$!==e2){if($!==g||Kt!==A){if((m!==Ds||b!==Ds)&&(n.blendEquation(n.FUNC_ADD),m=Ds,b=Ds),Kt)switch($){case Po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.ONE,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,_=null,E=null,S=null,T.set(0,0,0),C=0,g=$,A=Kt}return}Je=Je||qe,je=je||fe,At=At||Me,(qe!==m||Je!==b)&&(n.blendEquationSeparate(he[qe],he[Je]),m=qe,b=Je),(fe!==v||Me!==_||je!==E||At!==S)&&(n.blendFuncSeparate(_e[fe],_e[Me],_e[je],_e[At]),v=fe,_=Me,E=je,S=At),(_n.equals(T)===!1||jn!==C)&&(n.blendColor(_n.r,_n.g,_n.b,jn),T.copy(_n),C=jn),g=$,A=!1}function Ye($,qe){$.side===mt?we(n.CULL_FACE):te(n.CULL_FACE);let fe=$.side===$n;qe&&(fe=!fe),be(fe),$.blending===Po&&$.transparent===!1?G(jr):G($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let Me=$.stencilWrite;a.setTest(Me),Me&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),He($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function be($){M!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),M=$)}function Xe($){$!==$g?(te(n.CULL_FACE),$!==D&&($===dp?n.cullFace(n.BACK):$===Qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),D=$}function xe($){$!==z&&(F&&n.lineWidth($),z=$)}function He($,qe,fe){$?(te(n.POLYGON_OFFSET_FILL),(P!==qe||I!==fe)&&(n.polygonOffset(qe,fe),P=qe,I=fe)):we(n.POLYGON_OFFSET_FILL)}function Ie($){$?te(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function k($){$===void 0&&($=n.TEXTURE0+U-1),j!==$&&(n.activeTexture($),j=$)}function L($,qe,fe){fe===void 0&&(j===null?fe=n.TEXTURE0+U-1:fe=j);let Me=H[fe];Me===void 0&&(Me={type:void 0,texture:void 0},H[fe]=Me),(Me.type!==$||Me.texture!==qe)&&(j!==fe&&(n.activeTexture(fe),j=fe),n.bindTexture($,qe||le[$]),Me.type=$,Me.texture=qe)}function ne(){let $=H[j];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pe(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ke(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function De(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qe(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt($){V.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),V.copy($))}function et($){W.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),W.copy($))}function Ft($,qe){let fe=c.get(qe);fe===void 0&&(fe=new WeakMap,c.set(qe,fe));let Me=fe.get($);Me===void 0&&(Me=n.getUniformBlockIndex(qe,$.name),fe.set($,Me))}function Rt($,qe){let Me=c.get(qe).get($);l.get(qe)!==Me&&(n.uniformBlockBinding(qe,Me,$.__bindingPointIndex),l.set(qe,Me))}function rn(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,H={},f={},h=new WeakMap,p=[],x=null,y=!1,g=null,m=null,v=null,_=null,b=null,E=null,S=null,T=new Lt(0,0,0),C=0,A=!1,M=null,D=null,z=null,P=null,I=null,V.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:we,bindFramebuffer:de,drawBuffers:Re,useProgram:Ve,setBlending:G,setMaterial:Ye,setFlipSided:be,setCullFace:Xe,setLineWidth:xe,setPolygonOffset:He,setScissorTest:Ie,activeTexture:k,bindTexture:L,unbindTexture:ne,compressedTexImage2D:ue,compressedTexImage3D:Te,texImage2D:Qe,texImage3D:gt,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:Ut,texStorage3D:De,texSubImage2D:pe,texSubImage3D:it,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:vt,viewport:et,reset:rn}}function f1(n,e,t,i){let r=P_(i);switch(t){case N1:return n*e;case k1:return n*e;case B1:return n*e*2;case _d:return n*e/r.components*r.byteLength;case bd:return n*e/r.components*r.byteLength;case O1:return n*e*2/r.components*r.byteLength;case Md:return n*e*2/r.components*r.byteLength;case F1:return n*e*3/r.components*r.byteLength;case ui:return n*e*4/r.components*r.byteLength;case Sd:return n*e*4/r.components*r.byteLength;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(n,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case ch:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xc:case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case V1:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rh:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P_(n){switch(n){case Gi:case L1:return{byteLength:1,components:1};case La:case z1:case rs:return{byteLength:2,components:1};case yd:case vd:return{byteLength:2,components:4};case Ns:case xd:case Vi:return{byteLength:4,components:1};case U1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function I_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,L){return p?new OffscreenCanvas(k,L):za("canvas")}function y(k,L,ne){let ue=1,Te=Ie(k);if((Te.width>ne||Te.height>ne)&&(ue=ne/Math.max(Te.width,Te.height)),ue<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let pe=Math.floor(ue*Te.width),it=Math.floor(ue*Te.height);f===void 0&&(f=x(pe,it));let We=L?x(pe,it):f;return We.width=pe,We.height=it,We.getContext("2d").drawImage(k,0,0,pe,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+pe+"x"+it+")."),We}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){n.generateMipmap(k)}function v(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(k,L,ne,ue,Te=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let pe=L;if(L===n.RED&&(ne===n.FLOAT&&(pe=n.R32F),ne===n.HALF_FLOAT&&(pe=n.R16F),ne===n.UNSIGNED_BYTE&&(pe=n.R8)),L===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.R8UI),ne===n.UNSIGNED_SHORT&&(pe=n.R16UI),ne===n.UNSIGNED_INT&&(pe=n.R32UI),ne===n.BYTE&&(pe=n.R8I),ne===n.SHORT&&(pe=n.R16I),ne===n.INT&&(pe=n.R32I)),L===n.RG&&(ne===n.FLOAT&&(pe=n.RG32F),ne===n.HALF_FLOAT&&(pe=n.RG16F),ne===n.UNSIGNED_BYTE&&(pe=n.RG8)),L===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RG8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RG16UI),ne===n.UNSIGNED_INT&&(pe=n.RG32UI),ne===n.BYTE&&(pe=n.RG8I),ne===n.SHORT&&(pe=n.RG16I),ne===n.INT&&(pe=n.RG32I)),L===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),ne===n.UNSIGNED_INT&&(pe=n.RGB32UI),ne===n.BYTE&&(pe=n.RGB8I),ne===n.SHORT&&(pe=n.RGB16I),ne===n.INT&&(pe=n.RGB32I)),L===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),ne===n.UNSIGNED_INT&&(pe=n.RGBA32UI),ne===n.BYTE&&(pe=n.RGBA8I),ne===n.SHORT&&(pe=n.RGBA16I),ne===n.INT&&(pe=n.RGBA32I)),L===n.RGB&&ne===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),L===n.RGBA){let it=Te?Zc:Vt.getTransfer(ue);ne===n.FLOAT&&(pe=n.RGBA32F),ne===n.HALF_FLOAT&&(pe=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(pe=it===$t?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function b(k,L){let ne;return k?L===null||L===Ns||L===Fo?ne=n.DEPTH24_STENCIL8:L===Vi?ne=n.DEPTH32F_STENCIL8:L===La&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ns||L===Fo?ne=n.DEPTH_COMPONENT24:L===Vi?ne=n.DEPTH_COMPONENT32F:L===La&&(ne=n.DEPTH_COMPONENT16),ne}function E(k,L){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==gi&&k.minFilter!==ri?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function S(k){let L=k.target;L.removeEventListener("dispose",S),C(L),L.isVideoTexture&&u.delete(L)}function T(k){let L=k.target;L.removeEventListener("dispose",T),M(L)}function C(k){let L=i.get(k);if(L.__webglInit===void 0)return;let ne=k.source,ue=h.get(ne);if(ue){let Te=ue[L.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&A(k),Object.keys(ue).length===0&&h.delete(ne)}i.remove(k)}function A(k){let L=i.get(k);n.deleteTexture(L.__webglTexture);let ne=k.source,ue=h.get(ne);delete ue[L.__cacheKey],o.memory.textures--}function M(k){let L=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(L.__webglFramebuffer[ue]))for(let Te=0;Te<L.__webglFramebuffer[ue].length;Te++)n.deleteFramebuffer(L.__webglFramebuffer[ue][Te]);else n.deleteFramebuffer(L.__webglFramebuffer[ue]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ue])}else{if(Array.isArray(L.__webglFramebuffer))for(let ue=0;ue<L.__webglFramebuffer.length;ue++)n.deleteFramebuffer(L.__webglFramebuffer[ue]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ue=0;ue<L.__webglColorRenderbuffer.length;ue++)L.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ue]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ne=k.textures;for(let ue=0,Te=ne.length;ue<Te;ue++){let pe=i.get(ne[ue]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(ne[ue])}i.remove(k)}let D=0;function z(){D=0}function P(){let k=D;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),D+=1,k}function I(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function U(k,L){let ne=i.get(k);if(k.isVideoTexture&&xe(k),k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){let ue=k.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ne,k,L);return}}t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+L)}function F(k,L){let ne=i.get(k);if(k.version>0&&ne.__version!==k.version){W(ne,k,L);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+L)}function B(k,L){let ne=i.get(k);if(k.version>0&&ne.__version!==k.version){W(ne,k,L);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+L)}function X(k,L){let ne=i.get(k);if(k.version>0&&ne.__version!==k.version){K(ne,k,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+L)}let j={[Us]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},H={[gi]:n.NEAREST,[E2]:n.NEAREST_MIPMAP_NEAREST,[Fl]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[cf]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},J={[I2]:n.NEVER,[F2]:n.ALWAYS,[D2]:n.LESS,[H1]:n.LEQUAL,[L2]:n.EQUAL,[N2]:n.GEQUAL,[z2]:n.GREATER,[U2]:n.NOTEQUAL};function ie(k,L){if(L.type===Vi&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===ri||L.magFilter===cf||L.magFilter===Fl||L.magFilter===Ki||L.minFilter===ri||L.minFilter===cf||L.minFilter===Fl||L.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,j[L.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,j[L.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,j[L.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,H[L.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,H[L.minFilter]),L.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,J[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===gi||L.minFilter!==Fl&&L.minFilter!==Ki||L.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function V(k,L){let ne=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",S));let ue=L.source,Te=h.get(ue);Te===void 0&&(Te={},h.set(ue,Te));let pe=I(L);if(pe!==k.__cacheKey){Te[pe]===void 0&&(Te[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),Te[pe].usedTimes++;let it=Te[k.__cacheKey];it!==void 0&&(Te[k.__cacheKey].usedTimes--,it.usedTimes===0&&A(L)),k.__cacheKey=pe,k.__webglTexture=Te[pe].texture}return ne}function W(k,L,ne){let ue=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ue=n.TEXTURE_3D);let Te=V(k,L),pe=L.source;t.bindTexture(ue,k.__webglTexture,n.TEXTURE0+ne);let it=i.get(pe);if(pe.version!==it.__version||Te===!0){t.activeTexture(n.TEXTURE0+ne);let We=Vt.getPrimaries(Vt.workingColorSpace),Ke=L.colorSpace===qr?null:Vt.getPrimaries(L.colorSpace),Ut=L.colorSpace===qr||We===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let De=y(L.image,!1,r.maxTextureSize);De=He(L,De);let Qe=s.convert(L.format,L.colorSpace),gt=s.convert(L.type),vt=_(L.internalFormat,Qe,gt,L.colorSpace,L.isVideoTexture);ie(ue,L);let et,Ft=L.mipmaps,Rt=L.isVideoTexture!==!0,rn=it.__version===void 0||Te===!0,$=pe.dataReady,qe=E(L,De);if(L.isDepthTexture)vt=b(L.format===ko,L.type),rn&&(Rt?t.texStorage2D(n.TEXTURE_2D,1,vt,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,vt,De.width,De.height,0,Qe,gt,null));else if(L.isDataTexture)if(Ft.length>0){Rt&&rn&&t.texStorage2D(n.TEXTURE_2D,qe,vt,Ft[0].width,Ft[0].height);for(let fe=0,Me=Ft.length;fe<Me;fe++)et=Ft[fe],Rt?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,et.width,et.height,Qe,gt,et.data):t.texImage2D(n.TEXTURE_2D,fe,vt,et.width,et.height,0,Qe,gt,et.data);L.generateMipmaps=!1}else Rt?(rn&&t.texStorage2D(n.TEXTURE_2D,qe,vt,De.width,De.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De.width,De.height,Qe,gt,De.data)):t.texImage2D(n.TEXTURE_2D,0,vt,De.width,De.height,0,Qe,gt,De.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Rt&&rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,vt,Ft[0].width,Ft[0].height,De.depth);for(let fe=0,Me=Ft.length;fe<Me;fe++)if(et=Ft[fe],L.format!==ui)if(Qe!==null)if(Rt){if($)if(L.layerUpdates.size>0){let Je=f1(et.width,et.height,L.format,L.type);for(let je of L.layerUpdates){let At=et.data.subarray(je*Je/et.data.BYTES_PER_ELEMENT,(je+1)*Je/et.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,je,et.width,et.height,1,Qe,At)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,et.width,et.height,De.depth,Qe,et.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,vt,et.width,et.height,De.depth,0,et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,et.width,et.height,De.depth,Qe,gt,et.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,vt,et.width,et.height,De.depth,0,Qe,gt,et.data)}else{Rt&&rn&&t.texStorage2D(n.TEXTURE_2D,qe,vt,Ft[0].width,Ft[0].height);for(let fe=0,Me=Ft.length;fe<Me;fe++)et=Ft[fe],L.format!==ui?Qe!==null?Rt?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,et.width,et.height,Qe,et.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,vt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,et.width,et.height,Qe,gt,et.data):t.texImage2D(n.TEXTURE_2D,fe,vt,et.width,et.height,0,Qe,gt,et.data)}else if(L.isDataArrayTexture)if(Rt){if(rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,vt,De.width,De.height,De.depth),$)if(L.layerUpdates.size>0){let fe=f1(De.width,De.height,L.format,L.type);for(let Me of L.layerUpdates){let Je=De.data.subarray(Me*fe/De.data.BYTES_PER_ELEMENT,(Me+1)*fe/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,De.width,De.height,1,Qe,gt,Je)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Qe,gt,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,De.width,De.height,De.depth,0,Qe,gt,De.data);else if(L.isData3DTexture)Rt?(rn&&t.texStorage3D(n.TEXTURE_3D,qe,vt,De.width,De.height,De.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Qe,gt,De.data)):t.texImage3D(n.TEXTURE_3D,0,vt,De.width,De.height,De.depth,0,Qe,gt,De.data);else if(L.isFramebufferTexture){if(rn)if(Rt)t.texStorage2D(n.TEXTURE_2D,qe,vt,De.width,De.height);else{let fe=De.width,Me=De.height;for(let Je=0;Je<qe;Je++)t.texImage2D(n.TEXTURE_2D,Je,vt,fe,Me,0,Qe,gt,null),fe>>=1,Me>>=1}}else if(Ft.length>0){if(Rt&&rn){let fe=Ie(Ft[0]);t.texStorage2D(n.TEXTURE_2D,qe,vt,fe.width,fe.height)}for(let fe=0,Me=Ft.length;fe<Me;fe++)et=Ft[fe],Rt?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Qe,gt,et):t.texImage2D(n.TEXTURE_2D,fe,vt,Qe,gt,et);L.generateMipmaps=!1}else if(Rt){if(rn){let fe=Ie(De);t.texStorage2D(n.TEXTURE_2D,qe,vt,fe.width,fe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Qe,gt,De)}else t.texImage2D(n.TEXTURE_2D,0,vt,Qe,gt,De);g(L)&&m(ue),it.__version=pe.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function K(k,L,ne){if(L.image.length!==6)return;let ue=V(k,L),Te=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+ne);let pe=i.get(Te);if(Te.version!==pe.__version||ue===!0){t.activeTexture(n.TEXTURE0+ne);let it=Vt.getPrimaries(Vt.workingColorSpace),We=L.colorSpace===qr?null:Vt.getPrimaries(L.colorSpace),Ke=L.colorSpace===qr||it===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Ut=L.isCompressedTexture||L.image[0].isCompressedTexture,De=L.image[0]&&L.image[0].isDataTexture,Qe=[];for(let Me=0;Me<6;Me++)!Ut&&!De?Qe[Me]=y(L.image[Me],!0,r.maxCubemapSize):Qe[Me]=De?L.image[Me].image:L.image[Me],Qe[Me]=He(L,Qe[Me]);let gt=Qe[0],vt=s.convert(L.format,L.colorSpace),et=s.convert(L.type),Ft=_(L.internalFormat,vt,et,L.colorSpace),Rt=L.isVideoTexture!==!0,rn=pe.__version===void 0||ue===!0,$=Te.dataReady,qe=E(L,gt);ie(n.TEXTURE_CUBE_MAP,L);let fe;if(Ut){Rt&&rn&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ft,gt.width,gt.height);for(let Me=0;Me<6;Me++){fe=Qe[Me].mipmaps;for(let Je=0;Je<fe.length;Je++){let je=fe[Je];L.format!==ui?vt!==null?Rt?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,je.width,je.height,vt,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Ft,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,je.width,je.height,vt,et,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Ft,je.width,je.height,0,vt,et,je.data)}}}else{if(fe=L.mipmaps,Rt&&rn){fe.length>0&&qe++;let Me=Ie(Qe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,Ft,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(De){Rt?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Qe[Me].width,Qe[Me].height,vt,et,Qe[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ft,Qe[Me].width,Qe[Me].height,0,vt,et,Qe[Me].data);for(let Je=0;Je<fe.length;Je++){let At=fe[Je].image[Me].image;Rt?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,At.width,At.height,vt,et,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Ft,At.width,At.height,0,vt,et,At.data)}}else{Rt?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,vt,et,Qe[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ft,vt,et,Qe[Me]);for(let Je=0;Je<fe.length;Je++){let je=fe[Je];Rt?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,vt,et,je.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Ft,vt,et,je.image[Me])}}}g(L)&&m(n.TEXTURE_CUBE_MAP),pe.__version=Te.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function le(k,L,ne,ue,Te,pe){let it=s.convert(ne.format,ne.colorSpace),We=s.convert(ne.type),Ke=_(ne.internalFormat,it,We,ne.colorSpace),Ut=i.get(L),De=i.get(ne);if(De.__renderTarget=L,!Ut.__hasExternalTextures){let Qe=Math.max(1,L.width>>pe),gt=Math.max(1,L.height>>pe);Te===n.TEXTURE_3D||Te===n.TEXTURE_2D_ARRAY?t.texImage3D(Te,pe,Ke,Qe,gt,L.depth,0,it,We,null):t.texImage2D(Te,pe,Ke,Qe,gt,0,it,We,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Xe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Te,De.__webglTexture,0,be(L)):(Te===n.TEXTURE_2D||Te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,Te,De.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(k,L,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,k),L.depthBuffer){let ue=L.depthTexture,Te=ue&&ue.isDepthTexture?ue.type:null,pe=b(L.stencilBuffer,Te),it=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=be(L);Xe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,pe,L.width,L.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,pe,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,pe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,k)}else{let ue=L.textures;for(let Te=0;Te<ue.length;Te++){let pe=ue[Te],it=s.convert(pe.format,pe.colorSpace),We=s.convert(pe.type),Ke=_(pe.internalFormat,it,We,pe.colorSpace),Ut=be(L);ne&&Xe(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Ke,L.width,L.height):Xe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Ke,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ke,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ue=i.get(L.depthTexture);ue.__renderTarget=L,(!ue.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),U(L.depthTexture,0);let Te=ue.__webglTexture,pe=be(L);if(L.depthTexture.format===Io)Xe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Te,0);else if(L.depthTexture.format===ko)Xe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function de(k){let L=i.get(k),ne=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let ue=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ue){let Te=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ue.removeEventListener("dispose",Te)};ue.addEventListener("dispose",Te),L.__depthDisposeCallback=Te}L.__boundDepthTexture=ue}if(k.depthTexture&&!L.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");we(L.__webglFramebuffer,k)}else if(ne){L.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[ue]),L.__webglDepthbuffer[ue]===void 0)L.__webglDepthbuffer[ue]=n.createRenderbuffer(),te(L.__webglDepthbuffer[ue],k,!1);else{let Te=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=L.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),te(L.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(k,L,ne){let ue=i.get(k);L!==void 0&&le(ue.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&de(k)}function Ve(k){let L=k.texture,ne=i.get(k),ue=i.get(L);k.addEventListener("dispose",T);let Te=k.textures,pe=k.isWebGLCubeRenderTarget===!0,it=Te.length>1;if(it||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=L.version,o.memory.textures++),pe){ne.__webglFramebuffer=[];for(let We=0;We<6;We++)if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer[We]=[];for(let Ke=0;Ke<L.mipmaps.length;Ke++)ne.__webglFramebuffer[We][Ke]=n.createFramebuffer()}else ne.__webglFramebuffer[We]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer=[];for(let We=0;We<L.mipmaps.length;We++)ne.__webglFramebuffer[We]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(it)for(let We=0,Ke=Te.length;We<Ke;We++){let Ut=i.get(Te[We]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Xe(k)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let We=0;We<Te.length;We++){let Ke=Te[We];ne.__webglColorRenderbuffer[We]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[We]);let Ut=s.convert(Ke.format,Ke.colorSpace),De=s.convert(Ke.type),Qe=_(Ke.internalFormat,Ut,De,Ke.colorSpace,k.isXRRenderTarget===!0),gt=be(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,Qe,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,ne.__webglColorRenderbuffer[We])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),te(ne.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),ie(n.TEXTURE_CUBE_MAP,L);for(let We=0;We<6;We++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ke=0;Ke<L.mipmaps.length;Ke++)le(ne.__webglFramebuffer[We][Ke],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ke);else le(ne.__webglFramebuffer[We],k,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);g(L)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(it){for(let We=0,Ke=Te.length;We<Ke;We++){let Ut=Te[We],De=i.get(Ut);t.bindTexture(n.TEXTURE_2D,De.__webglTexture),ie(n.TEXTURE_2D,Ut),le(ne.__webglFramebuffer,k,Ut,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,0),g(Ut)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let We=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(We=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(We,ue.__webglTexture),ie(We,L),L.mipmaps&&L.mipmaps.length>0)for(let Ke=0;Ke<L.mipmaps.length;Ke++)le(ne.__webglFramebuffer[Ke],k,L,n.COLOR_ATTACHMENT0,We,Ke);else le(ne.__webglFramebuffer,k,L,n.COLOR_ATTACHMENT0,We,0);g(L)&&m(We),t.unbindTexture()}k.depthBuffer&&de(k)}function he(k){let L=k.textures;for(let ne=0,ue=L.length;ne<ue;ne++){let Te=L[ne];if(g(Te)){let pe=v(k),it=i.get(Te).__webglTexture;t.bindTexture(pe,it),m(pe),t.unbindTexture()}}}let _e=[],G=[];function Ye(k){if(k.samples>0){if(Xe(k)===!1){let L=k.textures,ne=k.width,ue=k.height,Te=n.COLOR_BUFFER_BIT,pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(k),We=L.length>1;if(We)for(let Ke=0;Ke<L.length;Ke++)t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let Ke=0;Ke<L.length;Ke++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Te|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Te|=n.STENCIL_BUFFER_BIT)),We){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[Ke]);let Ut=i.get(L[Ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,ne,ue,0,0,ne,ue,Te,n.NEAREST),l===!0&&(_e.length=0,G.length=0,_e.push(n.COLOR_ATTACHMENT0+Ke),k.depthBuffer&&k.resolveDepthBuffer===!1&&(_e.push(pe),G.push(pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),We)for(let Ke=0;Ke<L.length;Ke++){t.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,it.__webglColorRenderbuffer[Ke]);let Ut=i.get(L[Ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,Ut,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let L=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function be(k){return Math.min(r.maxSamples,k.samples)}function Xe(k){let L=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function xe(k){let L=o.render.frame;u.get(k)!==L&&(u.set(k,L),k.update())}function He(k,L){let ne=k.colorSpace,ue=k.format,Te=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ne!==Xo&&ne!==qr&&(Vt.getTransfer(ne)===$t?(ue!==ui||Te!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),L}function Ie(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=Re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Xe}function D_(n,e){function t(i,r=qr){let s,o=Vt.getTransfer(r);if(i===Gi)return n.UNSIGNED_BYTE;if(i===yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===U1)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===L1)return n.BYTE;if(i===z1)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===xd)return n.INT;if(i===Ns)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===rs)return n.HALF_FLOAT;if(i===N1)return n.ALPHA;if(i===F1)return n.RGB;if(i===ui)return n.RGBA;if(i===k1)return n.LUMINANCE;if(i===B1)return n.LUMINANCE_ALPHA;if(i===Io)return n.DEPTH_COMPONENT;if(i===ko)return n.DEPTH_STENCIL;if(i===_d)return n.RED;if(i===bd)return n.RED_INTEGER;if(i===O1)return n.RG;if(i===Md)return n.RG_INTEGER;if(i===Sd)return n.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(o===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===dc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===dc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===oh||i===ah||i===lh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===uh||i===fh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===uh)return o===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===bh||i===Mh||i===Sh||i===wh||i===Th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===Ah||i===Eh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xc)return o===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===V1||i===Ch||i===Rh||i===Ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yh=class extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L_={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new si,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:z_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kn(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends $r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,y=new jh,g=t.getContextAttributes(),m=null,v=null,_=[],b=[],E=new ve,S=null,T=new Vn;T.viewport=new Dt;let C=new Vn;C.viewport=new Dt;let A=[T,C],M=new Yh,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=_[W];return K===void 0&&(K=new Pa,_[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=_[W];return K===void 0&&(K=new Pa,_[W]=K),K.getGripSpace()},this.getHand=function(W){let K=_[W];return K===void 0&&(K=new Pa,_[W]=K),K.getHandSpace()};function P(W){let K=b.indexOf(W.inputSource);if(K===-1)return;let le=_[K];le!==void 0&&(le.update(W.inputSource,W.frame,c||o),le.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",U);for(let W=0;W<_.length;W++){let K=b[W];K!==null&&(b[W]=null,_[W].disconnect(K))}D=null,z=null,y.reset(),e.setRenderTarget(m),p=null,h=null,f=null,r=null,v=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",I),r.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let K={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ti(p.framebufferWidth,p.framebufferHeight,{format:ui,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let K=null,le=null,te=null;g.depth&&(te=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=g.stencil?ko:Io,le=g.stencil?Fo:Ns);let we={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(we),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Ti(h.textureWidth,h.textureHeight,{format:ui,type:Gi,depthTexture:new Rc(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(W){for(let K=0;K<W.removed.length;K++){let le=W.removed[K],te=b.indexOf(le);te>=0&&(b[te]=null,_[te].disconnect(le))}for(let K=0;K<W.added.length;K++){let le=W.added[K],te=b.indexOf(le);if(te===-1){for(let de=0;de<_.length;de++)if(de>=b.length){b.push(le),te=de;break}else if(b[de]===null){b[de]=le,te=de;break}if(te===-1)break}let we=_[te];we&&we.connect(le)}}let F=new q,B=new q;function X(W,K,le){F.setFromMatrixPosition(K.matrixWorld),B.setFromMatrixPosition(le.matrixWorld);let te=F.distanceTo(B),we=K.projectionMatrix.elements,de=le.projectionMatrix.elements,Re=we[14]/(we[10]-1),Ve=we[14]/(we[10]+1),he=(we[9]+1)/we[5],_e=(we[9]-1)/we[5],G=(we[8]-1)/we[0],Ye=(de[8]+1)/de[0],be=Re*G,Xe=Re*Ye,xe=te/(-G+Ye),He=xe*-G;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(He),W.translateZ(xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),we[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ie=Re+xe,k=Ve+xe,L=be-He,ne=Xe+(te-He),ue=he*Ve/k*Ie,Te=_e*Ve/k*Ie;W.projectionMatrix.makePerspective(L,ne,ue,Te,Ie,k),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let K=W.near,le=W.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(le=y.depthFar)),M.near=C.near=T.near=K,M.far=C.far=T.far=le,(D!==M.near||z!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),T.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;let te=W.parent,we=M.cameras;j(M,te);for(let de=0;de<we.length;de++)j(we[de],te);we.length===2?X(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),H(W,M,te)};function H(W,K,le){le===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(le.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Lh*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let J=null;function ie(W,K){if(u=K.getViewerPose(c||o),x=K,u!==null){let le=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let te=!1;le.length!==M.cameras.length&&(M.cameras.length=0,te=!0);for(let de=0;de<le.length;de++){let Re=le[de],Ve=null;if(p!==null)Ve=p.getViewport(Re);else{let _e=f.getViewSubImage(h,Re);Ve=_e.viewport,de===0&&(e.setRenderTargetTextures(v,_e.colorTexture,h.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(v))}let he=A[de];he===void 0&&(he=new Vn,he.layers.enable(de),he.viewport=new Dt,A[de]=he),he.matrix.fromArray(Re.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Re.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),de===0&&(M.matrix.copy(he.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),te===!0&&M.cameras.push(he)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let de=f.getDepthInformation(le[0]);de&&de.isValid&&de.texture&&y.init(e,de,r.renderState)}}for(let le=0;le<_.length;le++){let te=b[le],we=_[le];te!==null&&we!==void 0&&we.update(te,K,c||o)}J&&J(W,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),x=null}let V=new j1;V.setAnimationLoop(ie),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},Ps=new xi,N_=new _t;function F_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Y1(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),x(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,b=v.envMapRotation;_&&(g.envMap.value=_,Ps.copy(b),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Ps)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function k_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let b=_.program;i.uniformBlockBinding(v,b)}function c(v,_){let b=r[v.id];b===void 0&&(x(v),b=u(v),r[v.id]=b,v.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(v,E);let S=e.render.frame;s[v.id]!==S&&(h(v),s[v.id]=S)}function u(v){let _=f();v.__bindingPointIndex=_;let b=n.createBuffer(),E=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let _=r[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=b.length;S<T;S++){let C=Array.isArray(b[S])?b[S]:[b[S]];for(let A=0,M=C.length;A<M;A++){let D=C[A];if(p(D,S,A,E)===!0){let z=D.__offset,P=Array.isArray(D.value)?D.value:[D.value],I=0;for(let U=0;U<P.length;U++){let F=P[U],B=y(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,z+I,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,_,b,E){let S=v.value,T=_+"_"+b;if(E[T]===void 0)return typeof S=="number"||typeof S=="boolean"?E[T]=S:E[T]=S.clone(),!0;{let C=E[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return E[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function x(v){let _=v.uniforms,b=0,E=16;for(let T=0,C=_.length;T<C;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,D=A.length;M<D;M++){let z=A[M],P=Array.isArray(z.value)?z.value:[z.value];for(let I=0,U=P.length;I<U;I++){let F=P[I],B=y(F),X=b%E,j=X%B.boundary,H=X+j;b+=j,H!==0&&E-H<B.storage&&(b+=E-H),z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=B.storage}}}let S=b%E;return S>0&&(b+=E-S),v.__size=b,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Pc=class{constructor(e={}){let{canvas:t=B2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=Zr,this.toneMappingExposure=1;let b=this,E=!1,S=0,T=0,C=null,A=-1,M=null,D=new Dt,z=new Dt,P=null,I=new Lt(0),U=0,F=t.width,B=t.height,X=1,j=null,H=null,J=new Dt(0,0,F,B),ie=new Dt(0,0,F,B),V=!1,W=new es,K=!1,le=!1,te=new _t,we=new _t,de=new q,Re=new Dt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function _e(){return C===null?X:1}let G=i;function Ye(N,Q){return t.getContext(N,Q)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",je,!1),G===null){let Q="webgl2";if(G=Ye(Q,N),G===null)throw Ye(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let be,Xe,xe,He,Ie,k,L,ne,ue,Te,pe,it,We,Ke,Ut,De,Qe,gt,vt,et,Ft,Rt,rn,$;function qe(){be=new e3(G),be.init(),Rt=new D_(G,be),Xe=new jv(G,be,e,Rt),xe=new R_(G,be),Xe.reverseDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),He=new i3(G),Ie=new g_,k=new I_(G,be,xe,Ie,Xe,Rt,He),L=new Jv(b),ne=new Qv(b),ue=new ux(G),rn=new qv(G,ue),Te=new t3(G,ue,He,rn),pe=new s3(G,Te,ue,He),vt=new r3(G,Xe,k),De=new Zv(Ie),it=new m_(b,L,ne,be,Xe,rn,De),We=new F_(b,Ie),Ke=new y_,Ut=new w_(be),gt=new Xv(b,L,ne,xe,pe,p,l),Qe=new E_(b,pe,Xe),$=new k_(G,He,Xe,xe),et=new Yv(G,be,He),Ft=new n3(G,be,He),He.programs=it.programs,b.capabilities=Xe,b.extensions=be,b.properties=Ie,b.renderLists=Ke,b.shadowMap=Qe,b.state=xe,b.info=He}qe();let fe=new Zh(b,G);this.xr=fe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let N=be.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=be.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(N){N!==void 0&&(X=N,this.setSize(F,B,!1))},this.getSize=function(N){return N.set(F,B)},this.setSize=function(N,Q,re=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=N,B=Q,t.width=Math.floor(N*X),t.height=Math.floor(Q*X),re===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(F*X,B*X).floor()},this.setDrawingBufferSize=function(N,Q,re){F=N,B=Q,X=re,t.width=Math.floor(N*re),t.height=Math.floor(Q*re),this.setViewport(0,0,N,Q)},this.getCurrentViewport=function(N){return N.copy(D)},this.getViewport=function(N){return N.copy(J)},this.setViewport=function(N,Q,re,se){N.isVector4?J.set(N.x,N.y,N.z,N.w):J.set(N,Q,re,se),xe.viewport(D.copy(J).multiplyScalar(X).round())},this.getScissor=function(N){return N.copy(ie)},this.setScissor=function(N,Q,re,se){N.isVector4?ie.set(N.x,N.y,N.z,N.w):ie.set(N,Q,re,se),xe.scissor(z.copy(ie).multiplyScalar(X).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(N){xe.setScissorTest(V=N)},this.setOpaqueSort=function(N){j=N},this.setTransparentSort=function(N){H=N},this.getClearColor=function(N){return N.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(N=!0,Q=!0,re=!0){let se=0;if(N){let ee=!1;if(C!==null){let ze=C.texture.format;ee=ze===Sd||ze===Md||ze===bd}if(ee){let ze=C.texture.type,Ze=ze===Gi||ze===Ns||ze===La||ze===Fo||ze===yd||ze===vd,ot=gt.getClearColor(),at=gt.getClearAlpha(),bt=ot.r,Et=ot.g,lt=ot.b;Ze?(x[0]=bt,x[1]=Et,x[2]=lt,x[3]=at,G.clearBufferuiv(G.COLOR,0,x)):(y[0]=bt,y[1]=Et,y[2]=lt,y[3]=at,G.clearBufferiv(G.COLOR,0,y))}else se|=G.COLOR_BUFFER_BIT}Q&&(se|=G.DEPTH_BUFFER_BIT),re&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",je,!1),Ke.dispose(),Ut.dispose(),Ie.dispose(),L.dispose(),ne.dispose(),pe.dispose(),rn.dispose(),$.dispose(),it.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",sp),fe.removeEventListener("sessionend",op),ws.stop()};function Me(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Je(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=He.autoReset,Q=Qe.enabled,re=Qe.autoUpdate,se=Qe.needsUpdate,ee=Qe.type;qe(),He.autoReset=N,Qe.enabled=Q,Qe.autoUpdate=re,Qe.needsUpdate=se,Qe.type=ee}function je(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function At(N){let Q=N.target;Q.removeEventListener("dispose",At),_n(Q)}function _n(N){jn(N),Ie.remove(N)}function jn(N){let Q=Ie.get(N).programs;Q!==void 0&&(Q.forEach(function(re){it.releaseProgram(re)}),N.isShaderMaterial&&it.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,re,se,ee,ze){Q===null&&(Q=Ve);let Ze=ee.isMesh&&ee.matrixWorld.determinant()<0,ot=Zg(N,Q,re,se,ee);xe.setMaterial(se,Ze);let at=re.index,bt=1;if(se.wireframe===!0){if(at=Te.getWireframeAttribute(re),at===void 0)return;bt=2}let Et=re.drawRange,lt=re.attributes.position,Ht=Et.start*bt,sn=(Et.start+Et.count)*bt;ze!==null&&(Ht=Math.max(Ht,ze.start*bt),sn=Math.min(sn,(ze.start+ze.count)*bt)),at!==null?(Ht=Math.max(Ht,0),sn=Math.min(sn,at.count)):lt!=null&&(Ht=Math.max(Ht,0),sn=Math.min(sn,lt.count));let hn=sn-Ht;if(hn<0||hn===1/0)return;rn.setup(ee,se,ot,re,at);let ci,Yt=et;if(at!==null&&(ci=ue.get(at),Yt=Ft,Yt.setIndex(ci)),ee.isMesh)se.wireframe===!0?(xe.setLineWidth(se.wireframeLinewidth*_e()),Yt.setMode(G.LINES)):Yt.setMode(G.TRIANGLES);else if(ee.isLine){let ut=se.linewidth;ut===void 0&&(ut=1),xe.setLineWidth(ut*_e()),ee.isLineSegments?Yt.setMode(G.LINES):ee.isLineLoop?Yt.setMode(G.LINE_LOOP):Yt.setMode(G.LINE_STRIP)}else ee.isPoints?Yt.setMode(G.POINTS):ee.isSprite&&Yt.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Yt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ut=ee._multiDrawStarts,ur=ee._multiDrawCounts,jt=ee._multiDrawCount,Ni=at?ue.get(at).bytesPerElement:1,ao=Ie.get(se).currentProgram.getUniforms();for(let di=0;di<jt;di++)ao.setValue(G,"_gl_DrawID",di),Yt.render(ut[di]/Ni,ur[di])}else if(ee.isInstancedMesh)Yt.renderInstances(Ht,hn,ee.count);else if(re.isInstancedBufferGeometry){let ut=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ur=Math.min(re.instanceCount,ut);Yt.renderInstances(Ht,hn,ur)}else Yt.render(Ht,hn)};function Kt(N,Q,re){N.transparent===!0&&N.side===mt&&N.forceSinglePass===!1?(N.side=$n,N.needsUpdate=!0,Nl(N,Q,re),N.side=Kr,N.needsUpdate=!0,Nl(N,Q,re),N.side=mt):Nl(N,Q,re)}this.compile=function(N,Q,re=null){re===null&&(re=N),m=Ut.get(re),m.init(Q),_.push(m),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),N!==re&&N.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(m.pushLight(ee),ee.castShadow&&m.pushShadow(ee))}),m.setupLights();let se=new Set;return N.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ze=ee.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let ot=ze[Ze];Kt(ot,re,ee),se.add(ot)}else Kt(ze,re,ee),se.add(ze)}),_.pop(),m=null,se},this.compileAsync=function(N,Q,re=null){let se=this.compile(N,Q,re);return new Promise(ee=>{function ze(){if(se.forEach(function(Ze){Ie.get(Ze).currentProgram.isReady()&&se.delete(Ze)}),se.size===0){ee(N);return}setTimeout(ze,10)}be.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Ui=null;function cr(N){Ui&&Ui(N)}function sp(){ws.stop()}function op(){ws.start()}let ws=new j1;ws.setAnimationLoop(cr),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(N){Ui=N,fe.setAnimationLoop(N),N===null?ws.stop():ws.start()},fe.addEventListener("sessionstart",sp),fe.addEventListener("sessionend",op),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Q),Q=fe.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,Q,C),m=Ut.get(N,_.length),m.init(Q),_.push(m),we.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W.setFromProjectionMatrix(we),le=this.localClippingEnabled,K=De.init(this.clippingPlanes,le),g=Ke.get(N,v.length),g.init(),v.push(g),fe.enabled===!0&&fe.isPresenting===!0){let ze=b.xr.getDepthSensingMesh();ze!==null&&lf(ze,Q,-1/0,b.sortObjects)}lf(N,Q,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(j,H),he=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,he&&gt.addToRenderList(g,N),this.info.render.frame++,K===!0&&De.beginShadows();let re=m.state.shadowsArray;Qe.render(re,N,Q),K===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,ee=g.transmissive;if(m.setupLights(),Q.isArrayCamera){let ze=Q.cameras;if(ee.length>0)for(let Ze=0,ot=ze.length;Ze<ot;Ze++){let at=ze[Ze];lp(se,ee,N,at)}he&&gt.render(N);for(let Ze=0,ot=ze.length;Ze<ot;Ze++){let at=ze[Ze];ap(g,N,at,at.viewport)}}else ee.length>0&&lp(se,ee,N,Q),he&&gt.render(N),ap(g,N,Q);C!==null&&(k.updateMultisampleRenderTarget(C),k.updateRenderTargetMipmap(C)),N.isScene===!0&&N.onAfterRender(b,N,Q),rn.resetDefaultState(),A=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],K===!0&&De.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function lf(N,Q,re,se){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)re=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||W.intersectsSprite(N)){se&&Re.setFromMatrixPosition(N.matrixWorld).applyMatrix4(we);let Ze=pe.update(N),ot=N.material;ot.visible&&g.push(N,Ze,ot,re,Re.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||W.intersectsObject(N))){let Ze=pe.update(N),ot=N.material;if(se&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Re.copy(N.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Re.copy(Ze.boundingSphere.center)),Re.applyMatrix4(N.matrixWorld).applyMatrix4(we)),Array.isArray(ot)){let at=Ze.groups;for(let bt=0,Et=at.length;bt<Et;bt++){let lt=at[bt],Ht=ot[lt.materialIndex];Ht&&Ht.visible&&g.push(N,Ze,Ht,re,Re.z,lt)}}else ot.visible&&g.push(N,Ze,ot,re,Re.z,null)}}let ze=N.children;for(let Ze=0,ot=ze.length;Ze<ot;Ze++)lf(ze[Ze],Q,re,se)}function ap(N,Q,re,se){let ee=N.opaque,ze=N.transmissive,Ze=N.transparent;m.setupLightsView(re),K===!0&&De.setGlobalState(b.clippingPlanes,re),se&&xe.viewport(D.copy(se)),ee.length>0&&Ul(ee,Q,re),ze.length>0&&Ul(ze,Q,re),Ze.length>0&&Ul(Ze,Q,re),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function lp(N,Q,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new Ti(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?rs:Gi,minFilter:Ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let ze=m.state.transmissionRenderTarget[se.id],Ze=se.viewport||D;ze.setSize(Ze.z,Ze.w);let ot=b.getRenderTarget();b.setRenderTarget(ze),b.getClearColor(I),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),he&&gt.render(re);let at=b.toneMapping;b.toneMapping=Zr;let bt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),K===!0&&De.setGlobalState(b.clippingPlanes,se),Ul(N,re,se),k.updateMultisampleRenderTarget(ze),k.updateRenderTargetMipmap(ze),be.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let lt=0,Ht=Q.length;lt<Ht;lt++){let sn=Q[lt],hn=sn.object,ci=sn.geometry,Yt=sn.material,ut=sn.group;if(Yt.side===mt&&hn.layers.test(se.layers)){let ur=Yt.side;Yt.side=$n,Yt.needsUpdate=!0,cp(hn,re,se,ci,Yt,ut),Yt.side=ur,Yt.needsUpdate=!0,Et=!0}}Et===!0&&(k.updateMultisampleRenderTarget(ze),k.updateRenderTargetMipmap(ze))}b.setRenderTarget(ot),b.setClearColor(I,U),bt!==void 0&&(se.viewport=bt),b.toneMapping=at}function Ul(N,Q,re){let se=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,ze=N.length;ee<ze;ee++){let Ze=N[ee],ot=Ze.object,at=Ze.geometry,bt=se===null?Ze.material:se,Et=Ze.group;ot.layers.test(re.layers)&&cp(ot,Q,re,at,bt,Et)}}function cp(N,Q,re,se,ee,ze){N.onBeforeRender(b,Q,re,se,ee,ze),N.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ee.onBeforeRender(b,Q,re,se,N,ze),ee.transparent===!0&&ee.side===mt&&ee.forceSinglePass===!1?(ee.side=$n,ee.needsUpdate=!0,b.renderBufferDirect(re,Q,se,ee,N,ze),ee.side=Kr,ee.needsUpdate=!0,b.renderBufferDirect(re,Q,se,ee,N,ze),ee.side=mt):b.renderBufferDirect(re,Q,se,ee,N,ze),N.onAfterRender(b,Q,re,se,ee,ze)}function Nl(N,Q,re){Q.isScene!==!0&&(Q=Ve);let se=Ie.get(N),ee=m.state.lights,ze=m.state.shadowsArray,Ze=ee.state.version,ot=it.getParameters(N,ee.state,ze,Q,re),at=it.getProgramCacheKey(ot),bt=se.programs;se.environment=N.isMeshStandardMaterial?Q.environment:null,se.fog=Q.fog,se.envMap=(N.isMeshStandardMaterial?ne:L).get(N.envMap||se.environment),se.envMapRotation=se.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,bt===void 0&&(N.addEventListener("dispose",At),bt=new Map,se.programs=bt);let Et=bt.get(at);if(Et!==void 0){if(se.currentProgram===Et&&se.lightsStateVersion===Ze)return fp(N,ot),Et}else ot.uniforms=it.getUniforms(N),N.onBeforeCompile(ot,b),Et=it.acquireProgram(ot,at),bt.set(at,Et),se.uniforms=ot.uniforms;let lt=se.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(lt.clippingPlanes=De.uniform),fp(N,ot),se.needsLights=Kg(N),se.lightsStateVersion=Ze,se.needsLights&&(lt.ambientLightColor.value=ee.state.ambient,lt.lightProbe.value=ee.state.probe,lt.directionalLights.value=ee.state.directional,lt.directionalLightShadows.value=ee.state.directionalShadow,lt.spotLights.value=ee.state.spot,lt.spotLightShadows.value=ee.state.spotShadow,lt.rectAreaLights.value=ee.state.rectArea,lt.ltc_1.value=ee.state.rectAreaLTC1,lt.ltc_2.value=ee.state.rectAreaLTC2,lt.pointLights.value=ee.state.point,lt.pointLightShadows.value=ee.state.pointShadow,lt.hemisphereLights.value=ee.state.hemi,lt.directionalShadowMap.value=ee.state.directionalShadowMap,lt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,lt.spotShadowMap.value=ee.state.spotShadowMap,lt.spotLightMatrix.value=ee.state.spotLightMatrix,lt.spotLightMap.value=ee.state.spotLightMap,lt.pointShadowMap.value=ee.state.pointShadowMap,lt.pointShadowMatrix.value=ee.state.pointShadowMatrix),se.currentProgram=Et,se.uniformsList=null,Et}function up(N){if(N.uniformsList===null){let Q=N.currentProgram.getUniforms();N.uniformsList=Lo.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function fp(N,Q){let re=Ie.get(N);re.outputColorSpace=Q.outputColorSpace,re.batching=Q.batching,re.batchingColor=Q.batchingColor,re.instancing=Q.instancing,re.instancingColor=Q.instancingColor,re.instancingMorph=Q.instancingMorph,re.skinning=Q.skinning,re.morphTargets=Q.morphTargets,re.morphNormals=Q.morphNormals,re.morphColors=Q.morphColors,re.morphTargetsCount=Q.morphTargetsCount,re.numClippingPlanes=Q.numClippingPlanes,re.numIntersection=Q.numClipIntersection,re.vertexAlphas=Q.vertexAlphas,re.vertexTangents=Q.vertexTangents,re.toneMapping=Q.toneMapping}function Zg(N,Q,re,se,ee){Q.isScene!==!0&&(Q=Ve),k.resetTextureUnits();let ze=Q.fog,Ze=se.isMeshStandardMaterial?Q.environment:null,ot=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xo,at=(se.isMeshStandardMaterial?ne:L).get(se.envMap||Ze),bt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Et=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),lt=!!re.morphAttributes.position,Ht=!!re.morphAttributes.normal,sn=!!re.morphAttributes.color,hn=Zr;se.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(hn=b.toneMapping);let ci=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Yt=ci!==void 0?ci.length:0,ut=Ie.get(se),ur=m.state.lights;if(K===!0&&(le===!0||N!==M)){let Si=N===M&&se.id===A;De.setState(se,N,Si)}let jt=!1;se.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==ur.state.version||ut.outputColorSpace!==ot||ee.isBatchedMesh&&ut.batching===!1||!ee.isBatchedMesh&&ut.batching===!0||ee.isBatchedMesh&&ut.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&ut.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&ut.instancing===!1||!ee.isInstancedMesh&&ut.instancing===!0||ee.isSkinnedMesh&&ut.skinning===!1||!ee.isSkinnedMesh&&ut.skinning===!0||ee.isInstancedMesh&&ut.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ut.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ut.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ut.instancingMorph===!1&&ee.morphTexture!==null||ut.envMap!==at||se.fog===!0&&ut.fog!==ze||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==De.numPlanes||ut.numIntersection!==De.numIntersection)||ut.vertexAlphas!==bt||ut.vertexTangents!==Et||ut.morphTargets!==lt||ut.morphNormals!==Ht||ut.morphColors!==sn||ut.toneMapping!==hn||ut.morphTargetsCount!==Yt)&&(jt=!0):(jt=!0,ut.__version=se.version);let Ni=ut.currentProgram;jt===!0&&(Ni=Nl(se,Q,ee));let ao=!1,di=!1,ga=!1,dn=Ni.getUniforms(),ji=ut.uniforms;if(xe.useProgram(Ni.program)&&(ao=!0,di=!0,ga=!0),se.id!==A&&(A=se.id,di=!0),ao||M!==N){xe.buffers.depth.getReversed()?(te.copy(N.projectionMatrix),V2(te),G2(te),dn.setValue(G,"projectionMatrix",te)):dn.setValue(G,"projectionMatrix",N.projectionMatrix),dn.setValue(G,"viewMatrix",N.matrixWorldInverse);let kr=dn.map.cameraPosition;kr!==void 0&&kr.setValue(G,de.setFromMatrixPosition(N.matrixWorld)),Xe.logarithmicDepthBuffer&&dn.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&dn.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,di=!0,ga=!0)}if(ee.isSkinnedMesh){dn.setOptional(G,ee,"bindMatrix"),dn.setOptional(G,ee,"bindMatrixInverse");let Si=ee.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),dn.setValue(G,"boneTexture",Si.boneTexture,k))}ee.isBatchedMesh&&(dn.setOptional(G,ee,"batchingTexture"),dn.setValue(G,"batchingTexture",ee._matricesTexture,k),dn.setOptional(G,ee,"batchingIdTexture"),dn.setValue(G,"batchingIdTexture",ee._indirectTexture,k),dn.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dn.setValue(G,"batchingColorTexture",ee._colorsTexture,k));let xa=re.morphAttributes;if((xa.position!==void 0||xa.normal!==void 0||xa.color!==void 0)&&vt.update(ee,re,Ni),(di||ut.receiveShadow!==ee.receiveShadow)&&(ut.receiveShadow=ee.receiveShadow,dn.setValue(G,"receiveShadow",ee.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ji.envMap.value=at,ji.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Q.environment!==null&&(ji.envMapIntensity.value=Q.environmentIntensity),di&&(dn.setValue(G,"toneMappingExposure",b.toneMappingExposure),ut.needsLights&&Jg(ji,ga),ze&&se.fog===!0&&We.refreshFogUniforms(ji,ze),We.refreshMaterialUniforms(ji,se,X,B,m.state.transmissionRenderTarget[N.id]),Lo.upload(G,up(ut),ji,k)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Lo.upload(G,up(ut),ji,k),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&dn.setValue(G,"center",ee.center),dn.setValue(G,"modelViewMatrix",ee.modelViewMatrix),dn.setValue(G,"normalMatrix",ee.normalMatrix),dn.setValue(G,"modelMatrix",ee.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Si=se.uniformsGroups;for(let kr=0,Br=Si.length;kr<Br;kr++){let hp=Si[kr];$.update(hp,Ni),$.bind(hp,Ni)}}return Ni}function Jg(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function Kg(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(N,Q,re){Ie.get(N.texture).__webglTexture=Q,Ie.get(N.depthTexture).__webglTexture=re;let se=Ie.get(N);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Q){let re=Ie.get(N);re.__webglFramebuffer=Q,re.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(N,Q=0,re=0){C=N,S=Q,T=re;let se=!0,ee=null,ze=!1,Ze=!1;if(N){let at=Ie.get(N);if(at.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(G.FRAMEBUFFER,null),se=!1;else if(at.__webglFramebuffer===void 0)k.setupRenderTarget(N);else if(at.__hasExternalTextures)k.rebindTextures(N,Ie.get(N.texture).__webglTexture,Ie.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let lt=N.depthTexture;if(at.__boundDepthTexture!==lt){if(lt!==null&&Ie.has(lt)&&(N.width!==lt.image.width||N.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(N)}}let bt=N.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(Ze=!0);let Et=Ie.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Et[Q])?ee=Et[Q][re]:ee=Et[Q],ze=!0):N.samples>0&&k.useMultisampledRTT(N)===!1?ee=Ie.get(N).__webglMultisampledFramebuffer:Array.isArray(Et)?ee=Et[re]:ee=Et,D.copy(N.viewport),z.copy(N.scissor),P=N.scissorTest}else D.copy(J).multiplyScalar(X).floor(),z.copy(ie).multiplyScalar(X).floor(),P=V;if(xe.bindFramebuffer(G.FRAMEBUFFER,ee)&&se&&xe.drawBuffers(N,ee),xe.viewport(D),xe.scissor(z),xe.setScissorTest(P),ze){let at=Ie.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Q,at.__webglTexture,re)}else if(Ze){let at=Ie.get(N.texture),bt=Q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,at.__webglTexture,re||0,bt)}A=-1},this.readRenderTargetPixels=function(N,Q,re,se,ee,ze,Ze){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(ot=ot[Ze]),ot){xe.bindFramebuffer(G.FRAMEBUFFER,ot);try{let at=N.texture,bt=at.format,Et=at.type;if(!Xe.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-se&&re>=0&&re<=N.height-ee&&G.readPixels(Q,re,se,ee,Rt.convert(bt),Rt.convert(Et),ze)}finally{let at=C!==null?Ie.get(C).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(N,Q,re,se,ee,ze,Ze){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ze!==void 0&&(ot=ot[Ze]),ot){let at=N.texture,bt=at.format,Et=at.type;if(!Xe.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=N.width-se&&re>=0&&re<=N.height-ee){xe.bindFramebuffer(G.FRAMEBUFFER,ot);let lt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,lt),G.bufferData(G.PIXEL_PACK_BUFFER,ze.byteLength,G.STREAM_READ),G.readPixels(Q,re,se,ee,Rt.convert(bt),Rt.convert(Et),0);let Ht=C!==null?Ie.get(C).__webglFramebuffer:null;xe.bindFramebuffer(G.FRAMEBUFFER,Ht);let sn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await O2(G,sn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,lt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ze),G.deleteBuffer(lt),G.deleteSync(sn),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Q=null,re=0){N.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,N=arguments[1]);let se=Math.pow(2,-re),ee=Math.floor(N.image.width*se),ze=Math.floor(N.image.height*se),Ze=Q!==null?Q.x:0,ot=Q!==null?Q.y:0;k.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Ze,ot,ee,ze),xe.unbindTexture()},this.copyTextureToTexture=function(N,Q,re=null,se=null,ee=0){N.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,N=arguments[1],Q=arguments[2],ee=arguments[3]||0,re=null);let ze,Ze,ot,at,bt,Et,lt,Ht,sn,hn=N.isCompressedTexture?N.mipmaps[ee]:N.image;re!==null?(ze=re.max.x-re.min.x,Ze=re.max.y-re.min.y,ot=re.isBox3?re.max.z-re.min.z:1,at=re.min.x,bt=re.min.y,Et=re.isBox3?re.min.z:0):(ze=hn.width,Ze=hn.height,ot=hn.depth||1,at=0,bt=0,Et=0),se!==null?(lt=se.x,Ht=se.y,sn=se.z):(lt=0,Ht=0,sn=0);let ci=Rt.convert(Q.format),Yt=Rt.convert(Q.type),ut;Q.isData3DTexture?(k.setTexture3D(Q,0),ut=G.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(k.setTexture2DArray(Q,0),ut=G.TEXTURE_2D_ARRAY):(k.setTexture2D(Q,0),ut=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let ur=G.getParameter(G.UNPACK_ROW_LENGTH),jt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ni=G.getParameter(G.UNPACK_SKIP_PIXELS),ao=G.getParameter(G.UNPACK_SKIP_ROWS),di=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,hn.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,hn.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,at),G.pixelStorei(G.UNPACK_SKIP_ROWS,bt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Et);let ga=N.isDataArrayTexture||N.isData3DTexture,dn=Q.isDataArrayTexture||Q.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let ji=Ie.get(N),xa=Ie.get(Q),Si=Ie.get(ji.__renderTarget),kr=Ie.get(xa.__renderTarget);xe.bindFramebuffer(G.READ_FRAMEBUFFER,Si.__webglFramebuffer),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let Br=0;Br<ot;Br++)ga&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,ee,Et+Br),N.isDepthTexture?(dn&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(Q).__webglTexture,ee,sn+Br),G.blitFramebuffer(at,bt,ze,Ze,lt,Ht,ze,Ze,G.DEPTH_BUFFER_BIT,G.NEAREST)):dn?G.copyTexSubImage3D(ut,ee,lt,Ht,sn+Br,at,bt,ze,Ze):G.copyTexSubImage2D(ut,ee,lt,Ht,sn+Br,at,bt,ze,Ze);xe.bindFramebuffer(G.READ_FRAMEBUFFER,null),xe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else dn?N.isDataTexture||N.isData3DTexture?G.texSubImage3D(ut,ee,lt,Ht,sn,ze,Ze,ot,ci,Yt,hn.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(ut,ee,lt,Ht,sn,ze,Ze,ot,ci,hn.data):G.texSubImage3D(ut,ee,lt,Ht,sn,ze,Ze,ot,ci,Yt,hn):N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ee,lt,Ht,ze,Ze,ci,Yt,hn.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ee,lt,Ht,hn.width,hn.height,ci,hn.data):G.texSubImage2D(G.TEXTURE_2D,ee,lt,Ht,ze,Ze,ci,Yt,hn);G.pixelStorei(G.UNPACK_ROW_LENGTH,ur),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,jt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ni),G.pixelStorei(G.UNPACK_SKIP_ROWS,ao),G.pixelStorei(G.UNPACK_SKIP_IMAGES,di),ee===0&&Q.generateMipmaps&&G.generateMipmap(ut),xe.unbindTexture()},this.copyTextureToTexture3D=function(N,Q,re=null,se=null,ee=0){return N.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,N=arguments[2],Q=arguments[3],ee=arguments[4]||0),Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Q,re,se,ee)},this.initRenderTarget=function(N){Ie.get(N).__webglFramebuffer===void 0&&k.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?k.setTextureCube(N,0):N.isData3DTexture?k.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?k.setTexture2DArray(N,0):k.setTexture2D(N,0),xe.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,xe.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}},Ic=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ua=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ni=new q,Na=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ji(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fa=class extends Qr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},So,Ma=new q,wo=new q,To=new q,Ao=new ve,Sa=new ve,Q1=new _t,rc=new q,wa=new q,sc=new q,h1=new ve,Bf=new ve,d1=new ve,Lc=class extends nn{constructor(e=new Fa){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dc(t,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new Na(i,3,0,!1)),So.setAttribute("uv",new Na(i,2,3,!1))}this.geometry=So,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),Q1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),To.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-To.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;oc(rc.set(-.5,-.5,0),To,o,wo,r,s),oc(wa.set(.5,-.5,0),To,o,wo,r,s),oc(sc.set(.5,.5,0),To,o,wo,r,s),h1.set(0,0),Bf.set(1,0),d1.set(1,1);let a=e.ray.intersectTriangle(rc,wa,sc,!1,Ma);if(a===null&&(oc(wa.set(-.5,.5,0),To,o,wo,r,s),Bf.set(0,1),a=e.ray.intersectTriangle(rc,sc,wa,!1,Ma),a===null))return;let l=e.ray.origin.distanceTo(Ma);l<e.near||l>e.far||t.push({distance:l,point:Ma.clone(),uv:Yr.getInterpolation(Ma,rc,wa,sc,h1,Bf,d1,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oc(n,e,t,i,r,s){Ao.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Sa.x=s*Ao.x-r*Ao.y,Sa.y=r*Ao.x+s*Ao.y):Sa.copy(Ao),n.copy(e),n.x+=Sa.x,n.y+=Sa.y,n.applyMatrix4(Q1)}var p1=new q,m1=new Dt,g1=new Dt,B_=new q,x1=new _t,ac=new q,Of=new Hi,y1=new _t,Vf=new Mc,zc=class extends Kn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gp,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingBox.expandByPoint(ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ac),this.boundingSphere.expandByPoint(ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Of.copy(this.boundingSphere),Of.applyMatrix4(r),e.ray.intersectsSphere(Of)!==!1&&(y1.copy(r).invert(),Vf.copy(e.ray).applyMatrix4(y1),!(this.boundingBox!==null&&Vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===A2?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;m1.fromBufferAttribute(r.attributes.skinIndex,e),g1.fromBufferAttribute(r.attributes.skinWeight,e),p1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=g1.getComponent(s);if(o!==0){let a=m1.getComponent(s);x1.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(B_.copy(p1).applyMatrix4(x1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Jh=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends si{constructor(e=null,t=1,i=1,r,s,o,a,l,c=gi,u=gi,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},v1=new _t,O_=new _t,Uc=class n{constructor(e=[],t=[]){this.uuid=$i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new _t;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:O_;v1.multiplyMatrices(a,t[s]),v1.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ts(t,e,e,ui,Vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Jh),this.bones.push(o),this.boneInverses.push(new _t().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},ka=class extends on{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eo=new _t,_1=new _t,lc=[],b1=new Qi,V_=new _t,Ta=new Kn,Aa=new Hi,an=class extends Kn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ka(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,V_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),b1.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(b1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Aa.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Eo),_1.multiplyMatrices(i,Eo),Ta.matrixWorld=_1,Ta.raycast(e,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=s,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(r*this.count),r,this.count,_d,Vi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ns=class extends si{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ve:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new q,r=[],s=[],o=[],a=new q,l=new _t;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new q)}s[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(kn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(kn(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ba=class extends Ai{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kh=class extends Ba{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var cc=new q,Gf=new Td,Hf=new Td,Wf=new Td,_r=class extends Ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(cc.subVectors(r[0],r[1]).add(r[0]),c=cc);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(cc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Gf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,x,y,g),Hf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,x,y,g),Wf.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(Gf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Hf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Wf.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Gf.calc(l),Hf.calc(l),Wf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function M1(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function G_(n,e){let t=1-n;return t*t*e}function H_(n,e){return 2*(1-n)*n*e}function W_(n,e){return n*n*e}function Ia(n,e,t,i){return G_(n,e)+H_(n,t)+W_(n,i)}function X_(n,e){let t=1-n;return t*t*t*e}function q_(n,e){let t=1-n;return 3*t*t*n*e}function Y_(n,e){return 3*(1-n)*n*n*e}function j_(n,e){return n*n*n*e}function Da(n,e,t,i,r){return X_(n,e)+q_(n,t)+Y_(n,i)+j_(n,r)}var Nc=class extends Ai{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$h=class extends Ai{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y),Da(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends Ai{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qh=class extends Ai{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Ai{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ia(e,r.x,s.x,o.x),Ia(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends Ai{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ia(e,r.x,s.x,o.x),Ia(e,r.y,s.y,o.y),Ia(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(M1(a,l.x,c.x,u.x,f.x),M1(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},Vc=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:_r,CubicBezierCurve:Nc,CubicBezierCurve3:$h,EllipseCurve:Ba,LineCurve:Fc,LineCurve3:Qh,QuadraticBezierCurve:kc,QuadraticBezierCurve3:Bc,SplineCurve:Oc}),ed=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Vc[r.type]().fromJSON(r))}return this}},Gc=class extends ed{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fc(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new kc(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Nc(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ba(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oa=class n extends Mt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=kn(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new q,h=new ve,p=new q,x=new q,y=new q,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let v=0;v<=t;v++){let _=i+v*u*r,b=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*E,o.push(f.x,f.y,f.z),h.x=v/t,h.y=S/(e.length-1),a.push(h.x,h.y);let T=l[3*S+0]*b,C=l[3*S+1],A=l[3*S+0]*E;c.push(T,C,A)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let b=_+v*e.length,E=b,S=b+e.length,T=b+e.length+1,C=b+1;s.push(E,S,C),s.push(T,C,S)}this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Hc=class n extends Mt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new q,u=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},is=class n extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],x=0,y=[],g=i/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ge(f,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2));function v(){let b=new q,E=new q,S=0,T=(t-e)/i;for(let C=0;C<=s;C++){let A=[],M=C/s,D=M*(t-e)+e;for(let z=0;z<=r;z++){let P=z/r,I=P*l+a,U=Math.sin(I),F=Math.cos(I);E.x=D*U,E.y=-M*i+g,E.z=D*F,f.push(E.x,E.y,E.z),b.set(U,T,F).normalize(),h.push(b.x,b.y,b.z),p.push(P,1-M),A.push(x++)}y.push(A)}for(let C=0;C<r;C++)for(let A=0;A<s;A++){let M=y[A][C],D=y[A+1][C],z=y[A+1][C+1],P=y[A][C+1];(e>0||A!==0)&&(u.push(M,D,P),S+=3),(t>0||A!==s-1)&&(u.push(D,z,P),S+=3)}c.addGroup(m,S,0),m+=S}function _(b){let E=x,S=new ve,T=new q,C=0,A=b===!0?e:t,M=b===!0?1:-1;for(let z=1;z<=r;z++)f.push(0,g*M,0),h.push(0,M,0),p.push(.5,.5),x++;let D=x;for(let z=0;z<=r;z++){let I=z/r*l+a,U=Math.cos(I),F=Math.sin(I);T.x=A*F,T.y=g*M,T.z=A*U,f.push(T.x,T.y,T.z),h.push(0,M,0),S.x=U*.5+.5,S.y=F*.5*M+.5,p.push(S.x,S.y),x++}for(let z=0;z<r;z++){let P=E+z,I=D+z;b===!0?u.push(I,I+1,P):u.push(I+1,I,P),C+=3}c.addGroup(m,C,b===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wc=class n extends Mt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(s.slice(),3)),this.setAttribute("uv",new Ge(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new q,b=new q,E=new q;for(let S=0;S<t.length;S+=3)p(t[S+0],_),p(t[S+1],b),p(t[S+2],E),l(_,b,E,v)}function l(v,_,b,E){let S=E+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let A=v.clone().lerp(b,C/S),M=_.clone().lerp(b,C/S),D=S-C;for(let z=0;z<=D;z++)z===0&&C===S?T[C][z]=A:T[C][z]=A.clone().lerp(M,z/D)}for(let C=0;C<S;C++)for(let A=0;A<2*(S-C)-1;A++){let M=Math.floor(A/2);A%2===0?(h(T[C][M+1]),h(T[C+1][M]),h(T[C][M])):(h(T[C][M+1]),h(T[C+1][M+1]),h(T[C+1][M]))}}function c(v){let _=new q;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(v),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function u(){let v=new q;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let b=g(v)/2/Math.PI+.5,E=m(v)/Math.PI+.5;o.push(b,1-E)}x(),f()}function f(){for(let v=0;v<o.length;v+=6){let _=o[v+0],b=o[v+2],E=o[v+4],S=Math.max(_,b,E),T=Math.min(_,b,E);S>.9&&T<.1&&(_<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function p(v,_){let b=v*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function x(){let v=new q,_=new q,b=new q,E=new q,S=new ve,T=new ve,C=new ve;for(let A=0,M=0;A<s.length;A+=9,M+=6){v.set(s[A+0],s[A+1],s[A+2]),_.set(s[A+3],s[A+4],s[A+5]),b.set(s[A+6],s[A+7],s[A+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(v).add(_).add(b).divideScalar(3);let D=g(E);y(S,M+0,v,D),y(T,M+2,_,D),y(C,M+4,b,D)}}function y(v,_,b,E){E<0&&v.x===1&&(o[_]=v.x-1),b.x===0&&b.z===0&&(o[_]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var er=class extends Gc{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Gc().fromJSON(r))}return this}},Z_={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=em(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,h,p;if(i&&(s=eb(n,e,s,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let x=t;x<r;x+=t)f=n[x],h=n[x+1],f<a&&(a=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return Va(s,o,t,a,l,p,0),o}};function em(n,e,t,i,r){let s,o;if(r===fb(n,e,t,i)>0)for(s=e;s<t;s+=i)o=S1(s,n[s],n[s+1],o);else for(s=t-i;s>=e;s-=i)o=S1(s,n[s],n[s+1],o);return o&&Kc(o,o.next)&&(Ha(o),o=o.next),o}function Fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Kc(t,t.next)||xn(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Va(n,e,t,i,r,s,o){if(!n)return;!o&&s&&sb(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?K_(n,i,r,s):J_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$_(Fs(n),e,t),Va(n,e,t,i,r,s,2)):o===2&&Q_(n,e,t,i,r,s):Va(Fs(n),e,t,i,r,s,1);break}}}function J_(n){let e=n.prev,t=n,i=n.next;if(xn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,h=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=p&&Ro(r,a,s,l,o,c,x.x,x.y)&&xn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function K_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(xn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=a<l?a<c?a:c:l<c?l:c,x=u<f?u<h?u:h:f<h?f:h,y=a>l?a>c?a:c:l>c?l:c,g=u>f?u>h?u:h:f>h?f:h,m=td(p,x,e,t,i),v=td(y,g,e,t,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=m&&b&&b.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==r&&_!==o&&Ro(a,u,l,f,c,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=p&&b.x<=y&&b.y>=x&&b.y<=g&&b!==r&&b!==o&&Ro(a,u,l,f,c,h,b.x,b.y)&&xn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==r&&_!==o&&Ro(a,u,l,f,c,h,_.x,_.y)&&xn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=x&&b.y<=g&&b!==r&&b!==o&&Ro(a,u,l,f,c,h,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $_(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Kc(r,s)&&tm(r,i,i.next,s)&&Ga(r,s)&&Ga(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ha(i),Ha(i.next),i=n=s),i=i.next}while(i!==n);return Fs(i)}function Q_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lb(o,a)){let l=nm(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Va(o,e,t,i,r,s,0),Va(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function eb(n,e,t,i){let r=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=em(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(ab(c));for(r.sort(tb),s=0;s<r.length;s++)t=nb(r[s],t);return t}function tb(n,e){return n.x-e.x}function nb(n,e){let t=ib(n,e);if(!t)return e;let i=nm(t,n);return Fs(i,i.next),Fs(t,t.next)}function ib(n,e){let t=e,i=-1/0,r,s=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>i&&(i=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,u=1/0,f;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Ro(o<c?s:i,o,l,c,o<c?i:s,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(s-t.x),Ga(t,n)&&(f<u||f===u&&(t.x>r.x||t.x===r.x&&rb(r,t)))&&(r=t,u=f)),t=t.next;while(t!==a);return r}function rb(n,e){return xn(n.prev,n,e.prev)<0&&xn(e.next,n,n.next)<0}function sb(n,e,t,i){let r=n;do r.z===0&&(r.z=td(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ob(r)}function ob(n){let e,t,i,r,s,o,a,l,c=1;do{for(t=n,n=null,s=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(o>1);return n}function td(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ab(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ro(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function lb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cb(n,e)&&(Ga(n,e)&&Ga(e,n)&&ub(n,e)&&(xn(n.prev,n,e.prev)||xn(n,e.prev,e))||Kc(n,e)&&xn(n.prev,n,n.next)>0&&xn(e.prev,e,e.next)>0)}function xn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Kc(n,e){return n.x===e.x&&n.y===e.y}function tm(n,e,t,i){let r=fc(xn(n,e,t)),s=fc(xn(n,e,i)),o=fc(xn(t,i,n)),a=fc(xn(t,i,e));return!!(r!==s&&o!==a||r===0&&uc(n,t,e)||s===0&&uc(n,i,e)||o===0&&uc(t,n,i)||a===0&&uc(t,e,i))}function uc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function fc(n){return n>0?1:n<0?-1:0}function cb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&tm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ga(n,e){return xn(n.prev,n,n.next)<0?xn(n,e,n.next)>=0&&xn(n,n.prev,e)>=0:xn(n,e,n.prev)<0||xn(n,n.next,e)<0}function ub(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function nm(n,e){let t=new nd(n.i,n.x,n.y),i=new nd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function S1(n,e,t,i){let r=new nd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fb(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Jr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];w1(e),T1(i,e);let o=e.length;t.forEach(w1);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,T1(i,t[l]);let a=Z_.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function w1(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function T1(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wa=class n extends Mt{constructor(e=new er([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:hb,_,b=!1,E,S,T,C;m&&(_=m.getSpacedPoints(u),b=!0,h=!1,E=m.computeFrenetFrames(u,!1),S=new q,T=new q,C=new q),h||(g=0,p=0,x=0,y=0);let A=a.extractPoints(c),M=A.shape,D=A.holes;if(!Jr.isClockWise(M)){M=M.reverse();for(let he=0,_e=D.length;he<_e;he++){let G=D[he];Jr.isClockWise(G)&&(D[he]=G.reverse())}}let P=Jr.triangulateShape(M,D),I=M;for(let he=0,_e=D.length;he<_e;he++){let G=D[he];M=M.concat(G)}function U(he,_e,G){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(_e,G)}let F=M.length,B=P.length;function X(he,_e,G){let Ye,be,Xe,xe=he.x-_e.x,He=he.y-_e.y,Ie=G.x-he.x,k=G.y-he.y,L=xe*xe+He*He,ne=xe*k-He*Ie;if(Math.abs(ne)>Number.EPSILON){let ue=Math.sqrt(L),Te=Math.sqrt(Ie*Ie+k*k),pe=_e.x-He/ue,it=_e.y+xe/ue,We=G.x-k/Te,Ke=G.y+Ie/Te,Ut=((We-pe)*k-(Ke-it)*Ie)/(xe*k-He*Ie);Ye=pe+xe*Ut-he.x,be=it+He*Ut-he.y;let De=Ye*Ye+be*be;if(De<=2)return new ve(Ye,be);Xe=Math.sqrt(De/2)}else{let ue=!1;xe>Number.EPSILON?Ie>Number.EPSILON&&(ue=!0):xe<-Number.EPSILON?Ie<-Number.EPSILON&&(ue=!0):Math.sign(He)===Math.sign(k)&&(ue=!0),ue?(Ye=-He,be=xe,Xe=Math.sqrt(L)):(Ye=xe,be=He,Xe=Math.sqrt(L/2))}return new ve(Ye/Xe,be/Xe)}let j=[];for(let he=0,_e=I.length,G=_e-1,Ye=he+1;he<_e;he++,G++,Ye++)G===_e&&(G=0),Ye===_e&&(Ye=0),j[he]=X(I[he],I[G],I[Ye]);let H=[],J,ie=j.concat();for(let he=0,_e=D.length;he<_e;he++){let G=D[he];J=[];for(let Ye=0,be=G.length,Xe=be-1,xe=Ye+1;Ye<be;Ye++,Xe++,xe++)Xe===be&&(Xe=0),xe===be&&(xe=0),J[Ye]=X(G[Ye],G[Xe],G[xe]);H.push(J),ie=ie.concat(J)}for(let he=0;he<g;he++){let _e=he/g,G=p*Math.cos(_e*Math.PI/2),Ye=x*Math.sin(_e*Math.PI/2)+y;for(let be=0,Xe=I.length;be<Xe;be++){let xe=U(I[be],j[be],Ye);te(xe.x,xe.y,-G)}for(let be=0,Xe=D.length;be<Xe;be++){let xe=D[be];J=H[be];for(let He=0,Ie=xe.length;He<Ie;He++){let k=U(xe[He],J[He],Ye);te(k.x,k.y,-G)}}}let V=x+y;for(let he=0;he<F;he++){let _e=h?U(M[he],ie[he],V):M[he];b?(T.copy(E.normals[0]).multiplyScalar(_e.x),S.copy(E.binormals[0]).multiplyScalar(_e.y),C.copy(_[0]).add(T).add(S),te(C.x,C.y,C.z)):te(_e.x,_e.y,0)}for(let he=1;he<=u;he++)for(let _e=0;_e<F;_e++){let G=h?U(M[_e],ie[_e],V):M[_e];b?(T.copy(E.normals[he]).multiplyScalar(G.x),S.copy(E.binormals[he]).multiplyScalar(G.y),C.copy(_[he]).add(T).add(S),te(C.x,C.y,C.z)):te(G.x,G.y,f/u*he)}for(let he=g-1;he>=0;he--){let _e=he/g,G=p*Math.cos(_e*Math.PI/2),Ye=x*Math.sin(_e*Math.PI/2)+y;for(let be=0,Xe=I.length;be<Xe;be++){let xe=U(I[be],j[be],Ye);te(xe.x,xe.y,f+G)}for(let be=0,Xe=D.length;be<Xe;be++){let xe=D[be];J=H[be];for(let He=0,Ie=xe.length;He<Ie;He++){let k=U(xe[He],J[He],Ye);b?te(k.x,k.y+_[u-1].y,_[u-1].x+G):te(k.x,k.y,f+G)}}}W(),K();function W(){let he=r.length/3;if(h){let _e=0,G=F*_e;for(let Ye=0;Ye<B;Ye++){let be=P[Ye];we(be[2]+G,be[1]+G,be[0]+G)}_e=u+g*2,G=F*_e;for(let Ye=0;Ye<B;Ye++){let be=P[Ye];we(be[0]+G,be[1]+G,be[2]+G)}}else{for(let _e=0;_e<B;_e++){let G=P[_e];we(G[2],G[1],G[0])}for(let _e=0;_e<B;_e++){let G=P[_e];we(G[0]+F*u,G[1]+F*u,G[2]+F*u)}}i.addGroup(he,r.length/3-he,0)}function K(){let he=r.length/3,_e=0;le(I,_e),_e+=I.length;for(let G=0,Ye=D.length;G<Ye;G++){let be=D[G];le(be,_e),_e+=be.length}i.addGroup(he,r.length/3-he,1)}function le(he,_e){let G=he.length;for(;--G>=0;){let Ye=G,be=G-1;be<0&&(be=he.length-1);for(let Xe=0,xe=u+g*2;Xe<xe;Xe++){let He=F*Xe,Ie=F*(Xe+1),k=_e+Ye+He,L=_e+be+He,ne=_e+be+Ie,ue=_e+Ye+Ie;de(k,L,ne,ue)}}}function te(he,_e,G){l.push(he),l.push(_e),l.push(G)}function we(he,_e,G){Re(he),Re(_e),Re(G);let Ye=r.length/3,be=v.generateTopUV(i,r,Ye-3,Ye-2,Ye-1);Ve(be[0]),Ve(be[1]),Ve(be[2])}function de(he,_e,G,Ye){Re(he),Re(_e),Re(Ye),Re(_e),Re(G),Re(Ye);let be=r.length/3,Xe=v.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);Ve(Xe[0]),Ve(Xe[1]),Ve(Xe[3]),Ve(Xe[1]),Ve(Xe[2]),Ve(Xe[3])}function Re(he){r.push(l[he*3+0]),r.push(l[he*3+1]),r.push(l[he*3+2])}function Ve(he){s.push(he.x),s.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return db(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vc[r.type]().fromJSON(r)),new n(i,e.options)}},hb={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],p=e[r*3+1],x=e[r*3+2],y=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(h,1-x),new ve(y,1-m)]:[new ve(a,1-l),new ve(u,1-f),new ve(p,1-x),new ve(g,1-m)]}};function db(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var br=class n extends Wc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ln=class n extends Wc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xa=class n extends Mt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/r,p=new q,x=new ve;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=s+g/i*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let v=m+g,_=v,b=v+i+1,E=v+i+2,S=v+1;a.push(_,b,S),a.push(b,E,S)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Go=class n extends Mt{constructor(e=new er([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(s,3)),this.setAttribute("uv",new Ge(o,2));function c(u){let f=r.length/3,h=u.extractPoints(t),p=h.shape,x=h.holes;Jr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let v=x[g];Jr.isClockWise(v)===!0&&(x[g]=v.reverse())}let y=Jr.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let v=x[g];p=p.concat(v)}for(let g=0,m=p.length;g<m;g++){let v=p[g];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=y.length;g<m;g++){let v=y[g],_=v[0]+f,b=v[1]+f,E=v[2]+f;i.push(_,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pb(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function pb(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Mr=class n extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new q,h=new q,p=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,b=0;m===0&&o===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let S=E/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(S+b,1-_),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=u[m][v+1],b=u[m][v],E=u[m+1][v],S=u[m+1][v+1];(m!==0||o>0)&&p.push(_,b,S),(m!==i-1||l<Math.PI)&&p.push(b,E,S)}this.setIndex(p),this.setAttribute("position",new Ge(x,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class n extends Mt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new q,f=new q,h=new q;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let y=x/r*s,g=p/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,m=(r+1)*(p-1)+x,v=(r+1)*p+x;o.push(y,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ks=class n extends Mt{constructor(e=new Bc(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new ve,u=new q,f=[],h=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ge(f,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2));function y(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),v(),m()}function g(_){u=e.getPointAt(_/t,u);let b=o.normals[_],E=o.binormals[_];for(let S=0;S<=r;S++){let T=S/r*Math.PI*2,C=Math.sin(T),A=-Math.cos(T);l.x=A*b.x+C*E.x,l.y=A*b.y+C*E.y,l.z=A*b.z+C*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let b=1;b<=r;b++){let E=(r+1)*(_-1)+(b-1),S=(r+1)*_+(b-1),T=(r+1)*_+b,C=(r+1)*(_-1)+b;x.push(E,S,C),x.push(S,T,C)}}function v(){for(let _=0;_<=t;_++)for(let b=0;b<=r;b++)c.x=_/t,c.y=b/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ho=class extends Qr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=G1,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function hc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},id=class extends Wo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xp,endingEnd:xp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yp:s=e,a=2*t-i;break;case vp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yp:o=e,l=2*i-t;break;case vp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),y=x*x,g=y*x,m=-h*g+2*h*y-h*x,v=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,_=(-1-p)*g+(1.5+p)*y+.5*x,b=p*g-p*y;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+v*o[c+E]+_*o[l+E]+b*o[f+E];return s}},rd=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},sd=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new id(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yc:t=this.InterpolantFactoryMethodDiscrete;break;case Ih:t=this.InterpolantFactoryMethodLinear;break;case uf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yc;case this.InterpolantFactoryMethodLinear:return Ih;case this.InterpolantFactoryMethodSmooth:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&mb(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===uf,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let y=t[f+x];if(y!==t[h+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Ih;var Bs=class extends Xi{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=yc;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends Xi{};od.prototype.ValueTypeName="color";var ad=class extends Xi{};ad.prototype.ValueTypeName="number";var ld=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Xc=class extends Xi{InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};Xc.prototype.ValueTypeName="quaternion";Xc.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Xi{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=yc;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends Xi{};cd.prototype.ValueTypeName="vector";var A1={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ud=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},gb=new ud,qa=class{constructor(e){this.manager=e!==void 0?e:gb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fd=class extends qa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=A1.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=za("img");function l(){u(),A1.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var qc=class extends qa{constructor(e){super(e)}load(e,t,i,r){let s=new si,o=new fd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ya=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ja=class extends Ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xf=new _t,E1=new q,C1=new q,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;E1.setFromMatrixPosition(e.matrixWorld),t.position.copy(E1),C1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C1),t.updateMatrixWorld(),Xf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var R1=new _t,Ea=new q,qf=new q,hd=class extends Yc{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ea),qf.copy(i.position),qf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(qf),i.updateMatrixWorld(),r.makeTranslation(-Ea.x,-Ea.y,-Ea.z),R1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(R1)}},Za=class extends Ya{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},dd=class extends Yc{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ad="\\[\\]\\.:\\/",xb=new RegExp("["+Ad+"]","g"),Ed="[^"+Ad+"]",yb="[^"+Ad.replace("\\.","")+"]",vb=/((?:WC+[\/:])*)/.source.replace("WC",Ed),_b=/(WCOD+)?/.source.replace("WCOD",yb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ed),Mb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ed),Sb=new RegExp("^"+vb+_b+bb+Mb+"$"),wb=["material","materials","bones","map"],pd=class{constructor(e,t,i){let r=i||gn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xb,"")}static parseTrackName(e){let t=Sb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);wb.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=pd;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ja=new q;function Ei(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ja.copy(e),Ja[i]=0,Ja.normalize();let c=.5*o/(o+a),u=1-Ja.angleTo(n)/l;return Math.sign(Ja[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Yo=class extends Qn{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new q,l=new q,c=new q(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,x=new q,y=.5/r;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(a.fromArray(u,g),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[g+0]=c.x*Math.sign(a.x)+l.x*s,u[g+1]=c.y*Math.sign(a.y)+l.y*s,u[g+2]=c.z*Math.sign(a.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),h[m+0]=Ei(x,l,"z","y",s,i),h[m+1]=1-Ei(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[m+0]=1-Ei(x,l,"z","y",s,i),h[m+1]=1-Ei(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[m+0]=1-Ei(x,l,"x","z",s,e),h[m+1]=Ei(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),h[m+0]=1-Ei(x,l,"x","z",s,e),h[m+1]=1-Ei(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),h[m+0]=1-Ei(x,l,"x","y",s,e),h[m+1]=1-Ei(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[m+0]=Ei(x,l,"x","y",s,e),h[m+1]=1-Ei(x,l,"y","x",s,t);break}}};function os(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Mt,c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in s){let f=im(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][h]);let x=im(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function im(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new on(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let y=u.getComponent(h,x);a.setComponent(h+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var{abs:oe,min:Ce,max:ae,sqrt:bi,sin:R,cos:O,pow:Di,PI:Z,exp:cn,atan2:fn,floor:kt,hypot:Bt}=Math,Ue=Z*2,Ee=(n,e=0,t=1)=>ae(e,Ce(n,t)),me=(n,e,t)=>n+(e-n)*t,Y=(n,e,t)=>{let i=Ee((t-n)/(e-n));return i*i*(3-2*i)},w=(n=0,e=0,t=0)=>new q(n,e,t),$e=n=>new Lt(n),Ae=[-1,1],Oe=n=>document.getElementById(n),Ss=new URLSearchParams(location.search),ei=matchMedia("(pointer:coarse)").matches,rm=7397,Fe=(n=0,e=1)=>n+(e-n)*((rm=Math.imul(rm,1664525)+1013904223>>>0)/4294967296),_i=n=>n[kt(Fe(0,n.length))],zt=new Pc({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Ss.has("test")});document.body.prepend(zt.domElement);zt.shadowMap.enabled=!0;zt.shadowMap.type=md;zt.toneMapping=gd;zt.toneMappingExposure=1.09;var ke=new Ua,ft=new Vn(72,16/9,.043,310),ai=ft.clone(),u0=ei||Ss.has("light"),Ne=(n=ke,e=0,t=0,i=0)=>{let r=new Gn;return n.add(r),r.position.set(e,t,i),r},Le=(n,e,t,i=0,r=0,s=0)=>{let o=new Kn(e,t);return o.position.set(i,r,s),o.castShadow=o.receiveShadow=!0,n.add(o),o},Pe=(n,e=.56,t=.26,i={})=>new Ho({color:n,roughness:e,metalness:t,...i}),Rn=(n,e=1)=>new en({color:$e(n).multiplyScalar(e)}),Lm=new Mr(1,12,8);function tt(n,e,t,i,r,s,o,a){let l=Le(n,Lm,e,t,i,r);return l.scale.set(s,o,a),l}function ht(n,e,t,i,r,s,o,a,l=.012){return Le(n,new Yo(s,o,a,1,Ce(s*.39,o*.39,a*.39,l)),e,t,i,r)}var Pi=w(0,1,0);function ye(n,e,t,i,r,s=r,o=12){let a=i.clone().sub(t),l=Le(n,new is(s,r,a.length(),o),e,...t.clone().lerp(i,.5).toArray());return l.quaternion.setFromUnitVectors(Pi,a.normalize()),l}var Nt=(n,e,t,i,r=14)=>Le(n,new ks(new _r(t),r,i,7,!1),e);function Jt(n,e,t,i,r,s,o){return Le(n,new Wi(s,o,9,64),e,t,i,r)}function yt(n){let e=new Map;for(let t of[...n.children]){if(!t.isMesh||t.userData.dynamic)continue;e.has(t.material)||e.set(t.material,[]),t.updateMatrix();let i=t.geometry.clone();i.index||i.setIndex(Array.from({length:i.attributes.position.count},(r,s)=>s)),e.get(t.material).push(i.applyMatrix4(t.matrix)),n.remove(t)}for(let[t,i]of e){let r=Le(n,os(i),t);r.castShadow=!t.transparent}}var f0=[];function bl(n,e=!0){let t;return f0.push(new Promise((i,r)=>t=new qc().load(n,i,void 0,r))),e&&(t.colorSpace=Pn),t.wrapS=t.wrapT=Us,t.anisotropy=8,t}var Ab=bl("assets/cloud.png"),h0=bl("assets/ice.png"),zm=bl("assets/matter.png"),zr=bl("assets/basalt.jpg"),zi=bl("assets/relief.jpg",!1),wu=document.createElement("canvas");wu.width=wu.height=192;var d0=wu.getContext("2d"),Um=d0.createRadialGradient(96,96,0,96,96,96);for(let[n,e]of[[0,1],[.06,.83],[.16,.41],[.36,.129],[.76,.018],[1,0]])Um.addColorStop(n,"rgba(255,255,255,"+e+")");d0.fillStyle=Um;d0.fillRect(0,0,192,192);var Ur=new ns(wu);function Un(n,e,t,i,r,s,o=.6,a=s){let l=new Lc(new Fa({map:Ur,color:e,depthWrite:!1,transparent:!0,opacity:o,blending:In,fog:!1}));return n.add(l),l.position.set(t,i,r),l.scale.set(s,a,1),l}var Eb={value:0},io={value:0},Nm={value:0},Vu={value:0},Xs=Le(ke,new Mr(210,60,30),new yn({side:$n,depthWrite:!1,uniforms:{hour:Eb,dawn:Vu,t:io,cloud:{value:Ab},grit:{value:h0},flare:Nm},vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 D; uniform float t,flare,hour,dawn; uniform sampler2D cloud,grit;
float rand2(vec2 p){return fract(sin(dot(mod(p,777.),vec2(12.9,78.21)))*4378.54);}
void main(){
 vec3 n=normalize(D);vec2 uv=vec2(atan(n.x,-n.z),asin(n.y));
 vec2 p=uv-vec2(.005,.252);float d=max(.00001,length(p)),a=atan(p.y,p.x);
 float atSeam=smoothstep(2.24,3.126,abs(uv.x));
 vec2 w=vec2(uv.x,uv.y*.8)+p*.025*(1.-atSeam)/(.018+d*d);
 // Texture gradients along the equirectangular seam must not
 // request the coarsest mip level on a single vertical line.
 vec2 gx=dFdx(w),gy=dFdy(w);
 gx.x-=6.2831853*floor(gx.x/6.2831853+.5);
 gy.x-=6.2831853*floor(gy.x/6.2831853+.5);
 vec3 neb=textureGrad(cloud,w*vec2(.63661977,1.17)+vec2(.1,.45)+vec2(t*.00048,0.),gx*vec2(.63661977,1.17),gy*vec2(.63661977,1.17)).rgb;
 vec3 mass=textureGrad(grit,w*vec2(.79577472,1.15)+.37,gx*vec2(.79577472,1.15),gy*vec2(.79577472,1.15)).rgb;
 float clouds=smoothstep(.15,.83,neb.r+.22*mass.g);
 vec3 c=mix(vec3(.002,.006,.02),vec3(.034,.079,.139),clouds);
 c+=vec3(.44,.102,.049)*pow(clouds,3.)*exp(-abs(w.y-.12)*5.8);
 float star=rand2(floor(uv*539.));
 c+=vec3(.83,.78,.62)*step(.987,star)*(1.-smoothstep(.0,.33,length(fract(uv*539.)-.5)));
 float edge=.1185+.003*flare;
 float fl=texture2D(grit,vec2(cos(a),sin(a))*.52+vec2(.19*t*.04,d*2.7)).g;
 float co=texture2D(cloud,vec2(.11*a+.002*t,37.*d+.004*t)).r;
 float dist=abs(d-edge);
 c+=vec3(.42,.147,.05)*exp(-dist*14.)*(.44+clouds+.84*fl);
 c+=vec3(1.,.51,.17)*(.0022+.0013*flare)/(.00045+dist)*(.44+.88*fl+.25*co);
 c+=vec3(.95,.62,.22)*exp(-abs(dist-.003*fl)*630.)*(1.1+3.*fl);
 float b=p.y+.092*p.x-.009;
 float lens=.044*exp(-abs(p.x)*12.)/(abs(p.x)+.22);
 float fog=exp(-abs(b)*64.);
 c+=vec3(.65,.155,.019)*fog*(.27+1.6*neb.r);
 float disk=abs(b-.064*lens/(.12+d));
 vec3 strata=texture2D(cloud,vec2(.58+p.x*.72+.008*t,17.*disk+sin(28.*d)*.044)).rgb;
 c+=(vec3(1.,.51,.15)+strata)*(.41+strata.r*2.1)*exp(-disk*412.)/(.75+2.7*abs(p.x));
 c+=vec3(.97,.491,.16)*exp(-abs(uv.y+.025)*21.)*(.18+clouds*.42);
 float sil=1.-smoothstep(edge-.00068,edge+.00068,d);
 c=mix(c,vec3(.00035,.00068,.0029)+vec3(.07,.012,.007)*pow(max(0.,d/edge),21.)+.003*neb,sil);
 float spark=length(p-vec2(-.116,.021));c+=vec3(1.,.73,.27)*.00023/(.000023+spark*spark);
 c+=vec3(1.,.31,.06)*exp(-abs(p.y-.024)*800.-abs(p.x+.103)*17.);
 c+=flare*vec3(.63,.24,.055)*exp(-dist*5.);
 if(hour>.5&&hour<1.5)c=c.bgr*vec3(1.,.98,1.3)+c.rgb*vec3(.14,.067,.095)+vec3(.012,.009,.067)*clouds;
 if(hour>2.5)c=c.brg*vec3(.6,1.15,.88)+c*vec3(.095,.12,.19)+vec3(.0,.034,.065)*clouds;
 else if(hour>1.5)c=c*vec3(1.37,.535,.47)+vec3(.055,.007,.012)*clouds;
 // The rear horizon wraps without the accretion line jumping across the seam.
 vec3 farCloud=mix(vec3(.003,.008,.022),vec3(.039,.086,.165),clouds);
 farCloud+=vec3(.54,.172,.074)*pow(clouds,2.4)*exp(-abs(w.y-.12)*5.8);
 farCloud+=vec3(1.,.51,.19)*exp(-abs(uv.y+.025)*18.)*(.23+clouds*.38);
 c=mix(c,farCloud,atSeam);
 // The moon uncovers a real, separate luminous disk. Rebuild the sky from
 // two periodic cloud layers as the distant horizon warms behind the torii.
 if(dawn>.0001){
   float h=clamp(uv.y*.87,0.,1.);
   vec2 atlas=vec2(uv.x*.318309886,uv.y);
   vec3 cloudA=textureGrad(cloud,vec2(atlas.x,.91*atlas.y)+vec2(.000535*t,.225),gx*vec2(.31831,1.1375),gy*vec2(.31831,1.1375)).rgb;
   vec3 cloudB=textureGrad(grit,vec2(2.*atlas.x,1.52*atlas.y)+vec2(-.000732*t,.24),gx*vec2(.63662,1.9),gy*vec2(.63662,1.9)).rgb;
   float v=clamp(.65*cloudA.r+.36*cloudA.g+.32*cloudB.r,0.,1.);
   vec3 dome=mix(vec3(.974,.26,.092),vec3(.064,.146,.26),smoothstep(.032,.39,h));
   dome=mix(dome,vec3(.007,.032,.087),smoothstep(.28,.774,h));
   vec3 cover=mix(vec3(.086,.045,.112),vec3(.638,.246,.129),smoothstep(.18,.863,v));
   float shade=smoothstep(.043,.571,v)*.681;
   dome=mix(dome,cover,shade);
   dome+=vec3(.061,.035,.021)*cloudA.g;
   float reveal=smoothstep(.032,.883,dawn);
   vec2 back=vec2(-.165,.245)*reveal;
   float lightD=length(p-back);
   float rim=length(p-vec2(.052,.059)*reveal);
   float lunar=(1.-smoothstep(edge-.0007,edge+.0007,rim))*(1.-smoothstep(.622,.993,dawn));
   float halo=exp(-lightD*6.01);
   dome+=vec3(1.17,.411,.077)*halo*(.518+.57*cloudB.r);
   float radius=.115-.038*reveal;
   float glowDisk=1.-smoothstep(radius-.00092,radius+.00099,lightD);
   dome+=vec3(5.4,3.43,1.467)*glowDisk*(.81+.22*cloudB.g);
   dome+=vec3(.479,.186,.051)*exp(-abs(lightD-radius)*127.);
   dome+=vec3(.472,.34,.165)*exp(-lightD*23.);
   dome=mix(dome,vec3(.009,.013,.024)+cloudA*.055,lunar);
   dome+=vec3(.863,.487,.216)*exp(-abs(rim-edge)*141.)*(1.-smoothstep(.21,.88,dawn));
   c=mix(c,dome,smoothstep(.0,.806,dawn));
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}));Xs.renderOrder=20;Xs.castShadow=!1;var Ml=new Ti(1,1,{type:zt.extensions.has("EXT_color_buffer_float")?rs:Gi,depthBuffer:!0}),Tu=new _t,Cd=!1,Li=u0,cu=!1;function p0(){let n=Ss.has("capture")?1:cu?Ce(devicePixelRatio,Math.sqrt(8294400/(innerWidth*innerHeight))):Ce(devicePixelRatio,Math.sqrt((Li?139e4:33e5)/(innerWidth*innerHeight))),e=Math.round(Cd?innerWidth/innerHeight*252:innerWidth*n),t=Cd?252:Math.round(innerHeight*n);zt.domElement.style.imageRendering=Cd?"pixelated":"auto",zt.setSize(e,t,!1),ft.aspect=e/t,ft.updateProjectionMatrix(),Ml.setSize(Math.round(e*(Li?.305:.56)),Math.round(t*(Li?.305:.56)))}addEventListener("resize",p0);p0();var oa=Array.from({length:12},()=>new Dt(0,0,9,0)),Rd=0;function or(n,e,t=1){oa[Rd].set(n,e,0,t),Rd=(Rd+1)%oa.length}var ys=Le(ke,new Dn(270,270),new yn({uniforms:{t:io,mirror:{value:Ml.texture},roughnessMap1:{value:zi},iceMap:{value:h0},projection:{value:Tu},ripples:{value:oa},actors:{value:new ve}},vertexShader:"varying vec3 W; varying vec4 U;uniform mat4 projection;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;U=projection*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 W; varying vec4 U;uniform sampler2D mirror,roughnessMap1,iceMap;uniform float t;uniform vec4 ripples[12];uniform vec2 actors;
 void main(){
  vec2 p=W.xz, V=U.xy/U.w*.5+.5;
  vec2 m=texture2D(roughnessMap1,p*vec2(.112,.38)+t*vec2(.006,-.022)).rg-.5;
  m+=.61*(texture2D(roughnessMap1,p*vec2(.28,.91)-t*.014).rg-.5);
  vec2 pulse=vec2(0.); float foam=0.;
  for(int j=0;j<12;j++){
   vec2 r=p-ripples[j].xy;float age=ripples[j].z;
   float l=length(r);float edge=l-age*1.7;
   float e=exp(-abs(edge)*7.)*(1.-smoothstep(.1,1.65,age))*ripples[j].w;
   float ring=sin(edge*32.); pulse+=r/(.001+l)*ring*e;
   foam+=max(0.,ring)*e;
  }
  float dist=length(W-cameraPosition);
  vec2 wave=(m*vec2(.014,.033)+pulse*vec2(.008,.025))*(.32+.68*smoothstep(3.,11.,dist));
  vec3 refl=texture2D(mirror,clamp(V+wave,.001,.999)).rgb;
  vec3 caustic=texture2D(iceMap,p*.071+m*.034).rgb;
  vec3 c=mix(vec3(.006,.026,.037),vec3(.012,.036,.057),caustic.b)+caustic*.146;
  // Carved brass beneath the thin floodwater. Ripples refract the inlay.
  vec2 bed=p+vec2(0.,8.)+.064*m+.026*pulse;
  float r=length(bed), a=atan(bed.y,bed.x);
  float thick=max(.009,fwidth(r)*.89);
  float band=1.-smoothstep(.012,.012+thick,min(abs(r-2.37),abs(r-2.53)));
  float band2=1.-smoothstep(.008,.009+thick,min(abs(r-1.48),abs(r-3.63)));
  float filigree=1.-smoothstep(.009,.009+thick,abs(r-2.45-.052*sin(a*36.)));
  float lines=1.-smoothstep(.0,.01+thick,abs(fract(r*.665+.5)-.5));
  float petal=1.-smoothstep(.003,.017+thick,abs(r-.84-.55*cos(a*8.)));
  float scrape=texture2D(roughnessMap1,bed*.4).r;
  float gilt=max(max(band,pow(filigree,2.)),max(petal*.6,band2*.68));
  c+=vec3(.39,.219,.066)*gilt*(.28+scrape)*exp(-r*.21);
  c*=1.-.25*lines;
  float facing=1.-abs(normalize(W-cameraPosition).y);
  float cob=texture2D(roughnessMap1,p*.074).r;
  c+=refl*(.205+.54*pow(facing,2.1))*(.91+cob*.18);
  c+=vec3(.29,.49,.45)*foam*.57;
  c*=.34+.66*smoothstep(.0,.92,length(p-actors));
  c=mix(c,vec3(.195,.126,.159),smoothstep(42.,122.,dist));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));ys.position.z=-12;ys.rotation.x=-Z/2;ys.renderOrder=16;ys.castShadow=!1;var Mw=[new Oi(w(0,1,0),-.004)],Sw=w();ke.fog=new Ic(10123136,.0147);var hi=new Vs(16756579,3.85);hi.position.set(-19,27,-34);hi.castShadow=!0;Object.assign(hi.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.8,far:91});hi.shadow.mapSize.setScalar(u0?1536:3072);hi.shadow.normalBias=.021;hi.shadow.bias=-2e-4;var sl=new Vs(10214655,1.82);sl.position.set(6,5,2);var Fm=new Vs(16772571,1.5);Fm.position.set(-4,3,4);ke.add(new ja(13625599,13733760,1.04),hi,sl,Fm);var ge=Pe(13078851,.28,.8),ce=Pe(16764786,.29,.68),Zt=Pe(1251359,.42,.49),Wt=Pe(10363924,.43,.32),km=Pe(15657421,.54,.27),ds=Pe(12028504,.83,0),Pr=Rn(16756794,3.8),Cb=Rn(16728069,1.6),Rb=Rn(16756040,1.89),Gu=Pe(8622236,.73,.09,{map:zr,normalMap:zi,normalScale:new ve(1.09,1.09)}),m0=Pe(4415347,.17,.42,{map:h0,normalMap:zi,normalScale:new ve(.21,.21),emissive:398874});Gu.onBeforeCompile=n=>{n.vertexShader=`varying vec3 cliff;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cliff=position;
#ifdef USE_INSTANCING
cliff=(instanceMatrix*vec4(position,1.)).xyz;
#endif`),n.fragmentShader=`varying vec3 cliff;
`+n.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 coords=vec2(cliff.x+.31*cliff.z,cliff.y+.24*cliff.x-.39*cliff.z);
 float grain=texture2D(map,coords*.59).r;
 float strata=texture2D(map,coords*vec2(.13,.74)+.031*grain).g;
 float seam=1.-smoothstep(.004,.044,abs(strata+.15*grain-.302));
 diffuseColor.rgb*=.89+grain*.58+strata*.51;
 diffuseColor.rgb+=vec3(.11,.087,.063)*seam+.065*vec3(.25,.42,.49)*smoothstep(.23,.44,grain);
 float quartz=texture2D(map,coords*vec2(.73,.217)+strata*.039).b;
 float hairline=1.-smoothstep(.006,.021,abs(quartz-.135+.018*sin(coords.y*5.)));
 float bed=texture2D(map,cliff.xz*.19).g;
 float patina=(1.-smoothstep(.12,1.19,cliff.y+.19*grain))*smoothstep(.037,.217,.79*bed+.433*strata);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.108,.042)*(.28+grain*3.1),patina*.644);
 diffuseColor.rgb+=vec3(.14,.08,.034)*hairline*(.25+strata);
 diffuseColor.rgb*=.531+.469*smoothstep(.0,.77,cliff.y);
 `)};function Pb(n){let e=new br(1,3),t=e.attributes.position;for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),o=t.getZ(i),a=1+.184*R(4*s+r*2+n)*O(3*o+r)+.082*O(s*9+o+n)*R(7*r+s)+.037*R(21*r+n+o*13);a+=.044*R(16*s+7*r+1.9*R(o*7))+.019*O(25*o+37*r+29*s),t.setXYZ(i,r*a+.19*s,s*a+.16*r+.054*R(o*9)-.014*O(38*s+18*r),o*a)}return e.computeVertexNormals(),e}var g0=Array.from({length:6},(n,e)=>Pb(e));var Hu=Ne(),uu=[],Pd;function Ib(n,e,t,i=0,r=0){Pd||(Pd=[sm(vs),sm(Sl)]);let s=Ne(Hu,n,Tt(n,e),e);s.scale.setScalar(t),s.rotation.set(0,i,r);for(let o of Pd)s.add(o.clone());return Bb(s),s}function sm(n){let{box:e,ball:t,rod:i,ring:r}=n,s=new Gn;for(let o of Ae){let a=2.04*o;for(let c=0;c<3;c++){let u=2.19+.13*c;i(s,c===1?Zt:ce,w(a*(1-u*.016),u,0),w(a*(1-u*.016),u+.025,0),.208,.208,22)}for(let c=0;c<8;c++){let u=(c+.26)*.313*o;e(s,ge,u,3.319,.153,.045,.045,.019).rotation.z=Z*.25,e(s,Zt,u,4.039,.098,.103,.119,.366)}r(s,ce,o*2.15,3.349,.174,.159,.014),r(s,Zt,o*2.15,3.349,.172,.12,.02);for(let c=0;c<8;c++)t(s,ce,o*2.15+.095*O(c*.7854),3.349+.095*R(c*.7854),.178,.019,.019,.016);i(s,Wt,w(a,-.5,0),w(a*.93,4.12,0),.216,.164,18);for(let[c,u,f,h]of[[.12,.333,.61,Zt],[.45,.32,.053,ge],[.62,.246,.046,ce],[3.77,.221,.044,ge],[3.84,.216,.041,ge],[3.95,.24,.21,Zt]])i(s,h,w(a*(1-c*.016),c,0),w(a*(1-c*.016),c+f,0),u,u,18);let l=c=>w(a*(1-.07*(c+.5)/4.62),c,0);for(let c=0;c<13;c++){let u=.9+.024*c,f=.222-38e-5*c+(c%5?0:.002);i(s,c%5?ds:ce,l(u),l(u+.0245),f,f-38e-5,24)}for(let c of[.89,1.208])i(s,ge,l(c),l(c+.014),.229,.229,24);for(let[c,u,f]of[[.06,.342,.019],[.099,.341,.012],[.356,.34,.026],[.399,.342,.012],[.557,.257,.012]])i(s,ge,w(a*(1-c*.016),c,0),w(a*(1-c*.016),c+f,0),u,u,24);for(let c=0;c<12;c++){let u=Ue*c/12,f=a*.997+.328*R(u),h=.328*O(u),p=Le(s,new ln(1),ge,f,.236,h);p.scale.set(.057,.078,.021),p.rotation.y=u,t(s,ce,f+.015*R(u),.237,h+.015*O(u),.018,.018,.018)}e(s,Zt,o*2.08,4.4,0,.68,.32,.64);for(let c=0;c<6;c++)e(s,c%2?ce:Zt,o*2.18,4.39+.061*c,0,.73+.04*c,.053,.73+.039*c);for(let c=0;c<4;c++){let u=.24*c,f=(2.76+u)*o,h=4.736+.315*u*u;e(s,Zt,f,h,0,.31,.217,.85,.02).rotation.z=o*.62*u,e(s,ce,f,h-.11,.4,.32,.042,.08).rotation.z=o*.62*u}}e(s,Wt,0,3.34,0,5.59,.23,.29),e(s,ge,0,3.457,.147,5.55,.026,.023),e(s,Wt,0,4.22,0,6.17,.348,.532),e(s,Zt,0,4.635,0,5.45,.35,.844),e(s,ce,0,4.481,.437,5.47,.052,.04),e(s,Zt,0,3.82,.33,.64,1,.088),e(s,ge,0,3.82,.38,.54,.92,.065),e(s,Wt,0,3.82,.42,.48,.86,.036),r(s,Pr,0,3.82,.46,.176,.015);for(let o of Ae)e(s,Pr,0,3.82,.468,.048,.29,.03).rotation.z=o*.74;yt(s);for(let o of s.children)o.layers.set(n===vs?1:3);return s}var Ar=Pe(2630964,.54,.42),Db=Rn(16751154,1.56),Lb=new Mr(1,6,3);function Ci(n,e,t,i,r,s,o,a){let l=Le(n,Lb,e,t,i,r);return l.scale.set(s,o,a),l}function ir(n,e,t,i,r,s,o,a){return Le(n,new Qn(s,o,a),e,t,i,r)}var Id=new Map;function om(n,e,t,i){let r=a=>{let l=i+(a?10:0);if(!Id.has(l)){let c=zb(0,0,1,i,a);ke.remove(c),Id.set(l,c)}return Id.get(l).clone()},s=Bt(n,e+15)>48,o=r(s);if(!s){o.traverse(l=>l.layers.set(1));let a=r(!0);a.traverse(l=>l.layers.set(3)),a.position.set(0,0,0),a.rotation.set(0,0,0),o.add(a)}return o.position.set(n,.11,e),o.rotation.y=n*.36,o.scale.setScalar(t),ke.add(o),o}function zb(n,e,t,i,r){let s=Ne(ke,n,.11,e);s.scale.setScalar(t),s.rotation.y=n*.36;for(let o=0;o<i;o++){let a=o*1.22,l=2.61-.24*o;if(ir(s,Wt,0,a+.61,0,l,.99,l,.053),!r)for(let c of Ae){for(let u=-3;u<=3;u++){let f=(u+.5)*.129*l;ye(s,Zt,w(f,a+.44,c*.52*l),w(f,a+.883,c*.52*l),.0123,.0123,4),u%2===0&&Ci(s,Pr,f,a+.248,c*.565*l,.049,.074,.049)}for(let u of Ae){let f=u*(l/2+.5);ye(s,ge,w(f,a+1.18,c*(l/2+.62)),w(f,a+.686,c*(l/2+.62)),.012,.012,6),Ci(s,Cb,f,a+.825,c*(l/2+.62),.068,.109,.068)}}for(let c=0;c<2;c++)ir(s,ge,0,a+.36+c*.568,0,l+.18,.042,l+.18);for(let c of Ae){for(let u=0;u<7;u++){let f=(u-3)*l*.129;ir(s,um,f,a+.65,c*l*.505,l*.079,.44,.037),ir(s,um,c*l*.505,a+.65,f,.037,.44,l*.079)}for(let u of Ae)ye(s,Wt,w(c*l*.51,a+.18,u*l*.51),w(c*l*.51,a+1.11,u*l*.51),.091)}ir(s,Wt,0,a+1.008,0,l+1.042,.115,l+1.042),ir(s,Ar,0,a+1.104,0,l+.981,.122,l+.981),ir(s,ge,0,a+.942,0,l+1.073,.043,l+1.073),jb(s,a,l,o===i-1,r)}if(ye(s,Ar,w(0,i*1.22,0),w(0,i*1.22+1.961,0),.21,.014),!r)for(let o=0;o<5;o++)Le(s,new Wi(.2-o*.025,.044,6,24),ge,0,i*1.22+.688+o*.204,0).rotation.x=Z/2;Ci(s,ce,0,i*1.22+1.801,0,.098,.137,.098),yt(s);for(let o of s.children)o.castShadow=!1;return Un(s,16738344,0,1.91,1.36,8,.35),s}var aa=[],am=Pe(16777215,.771,.133,{vertexColors:!0}),lm=Pe(16777215,.331,.592,{vertexColors:!0,side:mt}),Ub=Pe(16777215,.754,.139,{vertexColors:!0,side:mt}),Nb=[659.255,783.991,987.767,880,587.329,1174.66,739.989],jo;function Qs(n){let e=[];return n.traverse(t=>{if(!t.isMesh)return;t.updateWorldMatrix(!0,!1);let i=t.geometry.clone();i.index||i.setIndex(Array.from({length:i.attributes.position.count},(o,a)=>a));let r=i.attributes.position.count,s=new Float32Array(3*r);for(let o=0;o<r;o++)t.material.color.toArray(s,3*o);i.setAttribute("color",new on(s,3)),i.applyMatrix4(t.matrixWorld),e.push(i)}),os(e)}var fu=[.125,.291,.465,.642,.815],tr=(n,e)=>w(1.966*n*e,3.126+.018*e-.149*R(Z*e),.021*O(e*Z)),Au=Pe(4201499),Fb=Pe(13465403),hu=Pe(16768921),kb=Pe(7619108),du=Pe(1193781);function Bb(n){if(!jo){let i=new Gn;for(let r of Ae){let o=function(a,l){let c=tr(r,a),u=tr(r,a+.01).sub(tr(r,a-.01)).normalize();for(let[f,h,p,x]of[[-1,1,.0538,Au],[-1,-.74,.0565,ce],[.74,1,.0565,ce],[-.42,.42,.056,Wt]])ye(i,x,c.clone().addScaledVector(u,l*f),c.clone().addScaledVector(u,l*h),p,p,10)},s=(a,l)=>tr(r,a).add(w(0,.0265*R(l+Ue*7.5*a),.0265*O(l+Ue*7.5*a)));for(let a=0;a<4;a++){let l=Ue*a/4,c=Array.from({length:89},(f,h)=>s(h/88,l));Le(i,new ks(new _r(c),97,.0228,7,!1),[hu,ds,kb,ds][a]);let u=c.map((f,h)=>f.clone().sub(tr(r,h/88)).multiplyScalar(1.754).add(tr(r,h/88)));Le(i,new ks(new _r(u),97,.0038,4,!1),a===1?Wt:hu)}for(let a of fu)o(a,a===fu[2]?.051:.029);o(.913,.076),o(.054,.028),ye(i,ce,w(r*1.873,3.126,0),w(r*1.878,3.24,0),.017)}ye(i,Zt,w(0,3.145,0),w(0,3.26,0),.055,.084),ye(i,ge,w(0,3.202,0),w(0,3.239,0),.073,.09);for(let r of Ae){let s=.081*r;ye(i,ge,w(s,3.124,-.03),w(s,3.124,.043),.029,.026,10)}ye(i,Zt,w(0,3.192,-.084),w(0,3.192,.076),.088,.096,14);for(let r of Ae)ye(i,ge,w(0,3.192,.067*r),w(0,3.192,.096*r),.096,.084,14),ye(i,du,w(0,3.192,.096*r),w(0,3.192,.11*r),.078,.078,14),Le(i,new Wi(.056,.008,6,24),hu,0,3.192,r*.113),ht(i,ce,0,3.192,r*.118,.054,.054,.021,.006).rotation.z=Z*.25,ht(i,Wt,0,3.192,r*.13,.029,.029,.008,.003).rotation.z=Z*.25;jo=Qs(i)}let e=Le(n,jo,am);if(e.castShadow=!1,e.layers.set(1),!jo.userData.echo){let i=new Gn;for(let r of Ae){let s=Array.from({length:9},(o,a)=>tr(r,a/8));Nt(i,ds,s,.049,12);for(let o of fu){let a=tr(r,o-.018),l=tr(r,o+.018);ye(i,Wt,a,l,.056,.056,7)}}ye(i,ge,w(0,3.102,0),w(0,3.218,0),.052,.07,10),jo.userData.echo=Qs(i)}let t=Le(n,jo.userData.echo,am);t.castShadow=!1,t.layers.set(3),n.updateMatrix(),aa.push({x:n.position.x,z:n.position.z,y:n.position.y,r:n.scale.x,a:n.rotation.y,transform:n.matrix.clone(),at:-9,thru:0,amp:0,note:Nb[aa.length]})}function Ob(){let n=new Gn;ye(n,Au,w(0,.012,0),w(0,-.077,0),.013,.009,9),Le(n,new Wi(.023,.007,5,14),ge,0,-.046,0);let t=[[.012,.067],[.031,.071],[.051,.095],[.057,.154],[.066,.186],[.077,.196],[.079,.209],[.066,.209],[.059,.192],[.042,.118],[.009,.095],[.012,.067]].map(([i,r])=>new ve(i,-r));Le(n,new Oa(t,22),Fb);for(let[i,r,s,o]of[[.084,.044,.005,ce],[.101,.054,.0075,du],[.112,.055,.003,ce],[.167,.061,.006,du],[.183,.067,.004,ce],[.202,.078,.0048,ce]])Le(n,new Wi(r,s,5,20),o,0,-i,0).rotation.x=Z*.5;for(let i=0;i<10;i++){let r=Ue*i/10,s=.056*O(r),o=.056*R(r),a=Le(n,new ln,i%2?ce:du,s,-.138,o);a.rotation.y=-r,a.scale.set(.008,.023,.013);let l=Le(n,new ln,i%2?Wt:ce,s*1.108,-.138,o*1.108);l.rotation.y=-r,l.scale.set(.005,.011,.007)}return Qs(n)}function Vb(){let n=new Gn;ye(n,Wt,w(),w(0,-.161,0),.005,.008,8),ye(n,ce,w(0,-.121,0),w(0,-.149,0),.016,.016,8);let e=Le(n,new br(.021,1),ge,0,-.158,0);return e.scale.y=1.316,Qs(n)}function Gb(){let n=new Gn;ye(n,Au,w(0,.008,0),w(0,-.082,0),.008,.005,7),ye(n,ge,w(-.042,-.067,0),w(.042,-.067,0),.008,.008,9);for(let e=0;e<3;e++){let t=e%2?-1:1,i=Ne(n,e%2?.014:0,-.092-.051*e,e*.01);i.rotation.set(.185*t,.09*t,.446*t),Le(i,new Qn(.061,.079,.006),km);for(let r of Ae)Le(i,new Qn(.004,.079,.007),ge,r*.025,0,0);if(e===2){let r=Le(i,new Qn(.03,.03,.008),Wt,0,-.01,0);r.rotation.z=.785,Le(i,new Qn(.012,.012,.009),hu,0,-.01,0).rotation.z=.785}else for(let r=0;r<3;r++)Le(i,new Qn(r===0?.033:.019,.005,.0078),Au,.001,.012-.012*r,0)}return Qs(n)}var ea=[],il=[],Eu,Cu,ol;function Hb(){let n=(t,i,r,s)=>({g:t,base:new _t().makeTranslation(i.x,i.y,i.z),w:r,i:s});for(let t of aa){ea.push(n(t,w(0,3.105,.015),1.22,0));for(let i of Ae)for(let[r,s]of fu.entries()){let o=tr(i,s);r===2?ea.push(n(t,o,.854,i)):il.push(n(t,o,r===1?.851:1,i*(r+1)))}}let e=(t,i,r)=>{let s=new an(t,i,r);return s.instanceMatrix.setUsage(ss),s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!0,Hu.add(s),s};Eu=e(Ob(),lm,ea.length),Cu=e(Vb(),lm,ea.length),ol=e(Gb(),Ub,il.length);for(let[t,i]of il.entries())ol.setColorAt(t,$e(oe(i.i)===4?15947328:16777215))}var $c=new _t,cm=new _t,Qc=new nn;function Wb(n){function e(t,i,r){let{g:s,base:o,w:a,i:l}=t,c=ae(0,n-s.at-.055*oe(l)),u=s.amp*cn(-2.154*c),f=2.416*n+.816*l+s.x+s.z,h=R(f)+R(.725*f)*.416,p=R((r?13:10.4)*c)*u*s.thru;Qc.rotation.set((r?.108:.036)*h-p*(r?1.063:.422),r?.28*R(f*.847)+.113*l:.061*R(f),.041*R(f*.471)+p*.089*l),Qc.scale.setScalar(a),Qc.updateMatrix(),$c.multiplyMatrices(s.transform,o).multiply(Qc.matrix),r?ol.setMatrixAt(i,$c):(Eu.setMatrixAt(i,$c),cm.makeRotationX(-.11*R(f)-.74*R(15.91*c)*u*s.thru).setPosition(0,-.086,0),Cu.setMatrixAt(i,$c.multiply(cm)))}for(let t=0;t<ea.length;t++)e(ea[t],t,!1);for(let t=0;t<il.length;t++)e(il[t],t,!0);for(let t of[Eu,Cu,ol])t.instanceMatrix.needsUpdate=!0}function Xb(n,e){if(!d.ride)for(let t of aa){let i=d.x-t.x,r=d.z-t.z;if(oe(i)>4.4||oe(r)>4.4||Se-t.at<1.484)continue;let s=O(t.a),o=R(t.a),a=i*o+r*s,l=n*o+e*s;if(oe(a)>.603||oe(i*s-r*o)>1.77*t.r||oe(l)<3.15||d.y>t.y+2.787*t.r||a*l>0)continue;t.thru=l>0?1:-1,t.at=Se;let c=t.amp=Ee(.197+.078*(oe(l)-3.15),.14,1),u=t.note;nt("sine",u*1.003,u,c*.159,1.67,.008),nt("sine",u*2.113,u*2.107,c*.075,.737,.027),nt("sine",u*3.745,u*3.743,c*.056,.266,.003),nt("sine",u*1.504,u*1.498,c*.105,1.113,.09),st(915,2488,.113*c,.213,.346*t.thru,.016,.052)}}function qb(){let n=document.createElement("canvas"),e=n.getContext("2d");n.width=256,n.height=512;let t=e.createRadialGradient(114,268,16,146,248,303);t.addColorStop(0,"#fff8bc"),t.addColorStop(.58,"#ffa54d"),t.addColorStop(1,"#651d12"),e.fillStyle=t,e.fillRect(0,0,256,512),e.globalAlpha=.131;for(let r=0;r<90;r++)e.fillStyle=r%3?"#da6821":"#fff9cf",e.fillRect(4,4+r*5.61,248,1);e.globalAlpha=1,e.strokeStyle="#602318",e.lineWidth=13,e.strokeRect(4,6,248,500);for(let r of[65,448]){e.save(),e.translate(128,r);for(let s=0;s<8;s++)e.rotate(Z/4),e.beginPath(),e.moveTo(0,-37),e.lineTo(13,-18),e.lineTo(0,-8),e.lineTo(-13,-18),e.closePath(),e.lineWidth=6,e.stroke();e.restore()}e.lineWidth=8,e.strokeStyle="#903720";for(let r=0;r<5;r++)e.beginPath(),e.moveTo(0,111+72*r),e.lineTo(256,111+72*r),e.stroke();e.fillStyle="#622115";for(let r of[42,126,207])e.fillRect(r,107,6,294);for(let r of[119,391])e.fillRect(6,r,244,6);let i=new ns(n);return i.colorSpace=Pn,i.anisotropy=4,new en({map:i,color:$e(16770749).multiplyScalar(1.62)})}var um=qb(),Yb=Pe(4608617,.421,.383,{vertexColors:!0,side:mt,normalMap:zi,normalScale:new ve(.116,.116)});function jb(n,e,t,i,r){let s=.5*t+.63,o=i?.093:s-.716,a=[],l=[],c=[],u=[],f=r?2:i?7:4,h=r?5:18,p=(g,m,v,_=0)=>{let b=me(o,s,v),E=g*Z*.5,S=m*b,T=b,C=(i?.763:.324)*Di(1-v,1.44);return w(S*O(E)+T*R(E),e+1.126+_+C+.366*Di(oe(m),4.661)*Di(v,2),T*O(E)-S*R(E))},x=$e(16777215);for(let g=0;g<4;g++){for(let T=0;T<=f;T++)for(let C=0;C<=h*4;C++){let A=C/(2*h)-1,M=T/f,D=(C%4===0?.046:C%2?.014:.002)*(.35+.65*M),z=p(g,A,M,D),P=a.length/3,I=C%4===0?1.147:C%2?.753:.513;if(I*=.873+.073*R(C*7.433+T*17.513)+.049*O(C*.13-T),x.setRGB(I,I,I),a.push(z.x,z.y,z.z),l.push(x.r,x.g,x.b),c.push(C/23,T/f),C>0&&T>0){let U=P-(h*4+1);u.push(U-1,P-1,U,P-1,P,U)}}if(r){let T=Array.from({length:7},(A,M)=>p(g,M/3-1,1,-.059));Nt(n,Ar,T,.068,7);let C=p(g,1,1,.088);Ci(n,ce,C.x,C.y,C.z,.082,.084,.082);for(let A=1;A<6;A+=2){let M=T[A];Ci(n,ge,M.x,M.y+.066,M.z,.077,.071,.077)}ye(n,Wt,p(g,-1,.854).setY(e+.336),p(g,1,.854).setY(e+.336),.024,.024,4);continue}let m=T=>p(g,-1+T/9,1),v=T=>p(g,-1+T/9,1,-.114);for(let T=0;T<=18;T++){let C=m(T),A=v(T);if(Ci(n,T%3?ge:ce,C.x,C.y+.026,C.z,.058,.053,.058),T%2===0){Ci(n,Wt,A.x,A.y,A.z,.056,.073,.056);let M=p(g,-1+T/9,.854);M.y=e+.054,ye(n,Wt,M,M.clone().add(w(0,.334,0)),.023,.024,5),Ci(n,ge,M.x,e+.38,M.z,.041,.046,.041)}if(T%3===0){let M=p(g,-1+T/9,.72);ye(n,Wt,M.setY(e+.927),p(g,-1+T/9,.11).setY(e+.931),.041,.052,5)}}for(let[T,C,A]of[[ge,.108,.018],[Wt,.204,.022],[ge,.339,.022]]){let M=p(g,-1,.854).setY(e+C),D=p(g,1,.854).setY(e+C);ye(n,T,M,D,A,A,6)}let _=Array.from({length:11},(T,C)=>p(g,C/5-1,1,-.064));Nt(n,Ar,_,.063,16),Nt(n,ge,_.map(T=>T.clone().add(w(0,-.074,0))),.017,16);let b=Array.from({length:7},(T,C)=>p(g,1,C/6,.066)),E=p(g,1,1,.066);b.push(w(E.x*1.034,E.y+.112,E.z*1.034)),Nt(n,Ar,b,.071,10),Nt(n,ge,b.map(T=>T.clone().add(w(0,.058,0))),.021,10),Ci(n,ce,E.x*1.034,E.y+.127,E.z*1.034,.092,.091,.092);let S=p(g,.937,1);ye(n,ge,S,S.clone().add(w(0,-.311,0)),.012,.012,5),Ci(n,Wt,S.x,S.y-.299,S.z,.066,.059,.066),Ci(n,Pr,S.x,S.y-.389,S.z,.067,.104,.067),Ci(n,ge,S.x,S.y-.497,S.z,.059,.028,.059)}let y=new Mt;for(let[g,m,v]of[["position",a,3],["color",l,3],["uv",c,2]])y.setAttribute(g,new Ge(m,v));y.setIndex(u),y.computeVertexNormals(),Le(n,y,Yb)}function Zb(){let n=Pe(12635611,.859,.088,{map:zr,normalMap:zi,normalScale:new ve(.571,.571)});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,{fogClock:io,mistGlow:Vu}),e.vertexShader=`varying vec3 caldera;
`+e.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   caldera=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 caldera;uniform float fogClock,mistGlow;
`+e.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 rim=vec2(.938*caldera.x+.77*caldera.z,caldera.y+caldera.x*.32+caldera.z*.131);
   vec3 colorRock=texture2D(map,rim*vec2(.179,.038)).rgb;
   float cliffBed=texture2D(map,rim*vec2(.058,.258)+colorRock.r*.016).r;
   float flint=smoothstep(.096,.326,colorRock.r)*.817;
   float crystal=(1.-smoothstep(.007,.028,abs(cliffBed-.26)))*flint;
   float facet=1.-abs(normalize(cross(dFdx(caldera),dFdy(caldera))).y);
   diffuseColor.rgb=mix(vec3(.045,.054,.096),vec3(.276,.189,.164),flint)*(.413+1.94*cliffBed+diffuseColor.g);
   diffuseColor.rgb*=1.24-.543*facet;
   diffuseColor.rgb+=vec3(.136,.102,.049)*crystal;
   `).replace("#include <opaque_fragment>",`
   vec2 horizon=caldera.xz*.011;
   float quiet=texture2D(map,horizon+fogClock*.0021).g;
   float mantle=texture2D(map,horizon*2.319-.0035*fogClock).r;
   float fog=1.-smoothstep(1.34,13.2,caldera.y-quiet*15.-mantle*9.);
   vec3 cloud=mix(vec3(.237,.157,.157),vec3(.39,.267,.191),mistGlow);
   outgoingLight=mix(outgoingLight,cloud,fog*.767);
   #include <opaque_fragment>`)},n}var pu=new Map;function Jb(n,e,t=1){let i=Ne(Hu,n,Tt(n,e),e);i.scale.setScalar(t),i.updateMatrix();let r=kt(n/22)+12*kt(e/20);return pu.has(r)||pu.set(r,[]),pu.get(r).push(i.matrix.clone()),i}var Wu={value:0},Ir={value:new Dt(0,0,9,0)};function Kb(){let n=document.createElement("canvas");n.width=384,n.height=512;let e=n.getContext("2d"),t=e.createRadialGradient(192,257,16,192,257,288);t.addColorStop(0,"#fff3c9"),t.addColorStop(.64,"#ffd891"),t.addColorStop(.9,"#eb7027"),t.addColorStop(1,"#763020"),e.fillStyle=t,e.fillRect(0,0,384,512);for(let s=0;s<512;s+=5)e.fillStyle="rgba(129,68,31,.18)",e.fillRect(0,s,384,1);e.lineWidth=7,e.strokeStyle="#632e14",e.strokeRect(17,21,350,470),e.lineWidth=3,e.strokeRect(27,31,330,450);for(let s=0;s<4;s++)e.fillStyle="#974322",e.beginPath(),e.arc(192,249,125+s*10,.073+s%2*.143,Math.PI-.051),e.stroke(),e.beginPath(),e.arc(192,249,125+s*10,Math.PI+.053,Math.PI*2-.073-s%2*.143),e.stroke();e.translate(192,249),e.fillStyle="#7d2013";for(let s of[-1,1]){e.save(),e.scale(s,1);for(let o=0;o<5;o++)e.beginPath(),e.moveTo(6,25+o*5),e.quadraticCurveTo(32,-10+o*18,64+o*10,-86+o*24),e.quadraticCurveTo(75+o*9,-3+17*o,6,42+o*3),e.closePath(),e.fill();for(let o of[0,1])e.beginPath(),e.moveTo(8,28),e.quadraticCurveTo(73-33*o,63,59-38*o,97+13*o),e.quadraticCurveTo(36-37*o,63,4,50),e.fill();e.restore()}e.beginPath(),e.moveTo(-1,51),e.quadraticCurveTo(-31,-22,-9,-41),e.quadraticCurveTo(2,-56,33,-29),e.lineTo(9,-29),e.quadraticCurveTo(1,-13,15,20),e.fill(),e.fillStyle="#ffdb75",e.beginPath(),e.arc(0,-38,3,0,Ue),e.fill(),e.beginPath(),e.arc(1,-79,21,0,Ue),e.fillStyle="#9f3014",e.fill();for(let s of[-1,1])for(let o=-4;o<5;o++)e.save(),e.translate(o*36,191*s),e.rotate(.7854),e.fillRect(-10,-10,20,20),e.restore();let i=new ns(n);i.colorSpace=Pn,i.anisotropy=6;let r=new en({map:i,color:16774866});return r.onBeforeCompile=s=>{s.uniforms.sparkTime=Wu,s.uniforms.callingEmber=Ir,s.vertexShader=`varying vec2 lanternBase;
`+s.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     lanternBase=instanceMatrix[3].xz;
   `),s.fragmentShader=`varying vec2 lanternBase;uniform float sparkTime;uniform vec4 callingEmber;
`+s.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    float f=5.28*sparkTime+lanternBase.x*2.39+lanternBase.y;
    float h=length(lanternBase-callingEmber.xy);
    float dipped=1.-smoothstep(.15,.83,h);
    float heat=max(0.,callingEmber.w);
    float awake=1.-smoothstep(0.,2.15,callingEmber.z);
    diffuseColor.rgb*=vec3(3.57,2.38,1.44)*(1.12+.053*sin(f)+.031*sin(1.47*f))*(1.-dipped*heat*.879);
    diffuseColor.rgb+=dipped*awake*vec3(1.,.452,.092)*.86;
   `)},r}function $b(){let n=new Gn;for(let e=0;e<4;e++){let t=Z*.5*e;Le(n,new Dn(.271,.372),km,.138*R(t),.925,.138*O(t)).rotation.y=t}return Qs(n)}function fm(n){let e=new Gn,t=n?12:8,i=Pe(1383719),r=Pe(2437699),s=Pe(14986319),o=Pe(2961466),a=Pe(9187872),{rod:l,tube:c}=n?vs:Sl;function u(h,p,x,y,g,m=!1){let v=vs.rod(e,h,w(0,p,0),w(0,y,0),x*(m?1:1.414214),g*(m?1:1.414214),m?t:4);m||(v.rotation.y=Z/4)}for(let[h,p,x,y,g]of[[i,-.046,.283,.053,.283],[o,.053,.283,.082,.256],[ge,.082,.246,.096,.246],[i,.096,.235,.164,.227],[r,.164,.227,.211,.184],[s,.211,.193,.226,.194],[o,.226,.172,.31,.141],[i,.532,.108,.604,.159],[ge,.604,.159,.622,.19],[i,.622,.19,.691,.195],[ge,.691,.231,.713,.231],[r,.713,.221,.749,.198],[ge,1.102,.184,1.127,.211],[i,1.127,.211,1.149,.292]])u(h,p,x,y,g);u(i,.266,.144,.592,.121,!0);for(let h of[.302,.339,.534,.561])u(ge,h,.144,h+.015,.144,!0);if(n)for(let h=0;h<t;h++){let p=Ue*(h+.5)/t,x=Le(e,new ln,h%2?ge:s,.129*R(p),.443,.129*O(p));x.rotation.y=p,x.scale.set(.026,.078,.008)}function f(h,p,x,y,g,m,v){let _=[],b=[],E=[];for(let T=0;T<4;T++)for(let C=0;C<=t;C++){let A=T*Z*.5,M=C*2/t-1,D=Di(oe(M),4.7),z=_.length/3;for(let[P,I,U]of[[x,p,m],[g,y,v]]){let F=n&&C%2?.003:0;_.push(P*(M*O(A)+R(A)),I+U*D+F,P*(O(A)-M*R(A))),E.push(C/t,P)}C&&b.push(z-2,z,z-1,z-1,z,z+1)}let S=new Mt;S.setAttribute("position",new Ge(_,3)),S.setAttribute("uv",new Ge(E,2)),S.setIndex(b),S.computeVertexNormals(),Le(e,S,h)}f(i,1.142,.244,1.127,.302,.038,.061),f(ge,1.127,.302,1.151,.303,.061,.061),f(r,1.15,.303,1.194,.153,.061,.005),f(r,1.194,.153,1.331,.061,.005,.005),u(ge,1.322,.068,1.371,.077,!0),u(i,1.371,.062,1.408,.044,!0),u(s,1.4,.039,1.452,.069,!0),u(ge,1.452,.069,1.548,.006,!0);for(let h of Ae)for(let p of Ae){let x=.15*h,y=.15*p;if(ir(e,i,x,.932,y,.038,.397,.038),n){ir(e,ge,x*1.07,.931,y*1.07,.021,.386,.023);for(let v of[.767,1.083])ir(e,a,x,v,y,.056,.031,.056)}let g=w(.312*h,1.221,.312*p);c(e,ge,[w(.041*h,1.327,.041*p),w(.145*h,1.201,.145*p),w(.249*h,1.194,.249*p),g],.012,7),n&&(l(e,ge,g,w(g.x,1.086,g.z),.005,.005,5),l(e,s,w(g.x,1.114,g.z),w(g.x,1.074,g.z),.013,.028,7),l(e,a,w(g.x,1.073,g.z),w(g.x,1.007,g.z),.012,.003,6)),Le(e,new ln,s,...g.toArray()).scale.set(.022,.037,.022)}return Qs(e)}function Qb(){let n=Kb(),e=Pe(16777215,.39,.538,{vertexColors:!0,side:mt});t4(),n4(e);let t=[[fm(!0),e,1],[fm(!1),e,3],[$b(),n,0]];for(let i of pu.values())for(let[r,s,o]of t){let a=new an(r,s,i.length);a.layers.set(o),i.forEach((l,c)=>a.setMatrixAt(c,l)),a.receiveShadow=s===e,a.castShadow=s===e&&o===3,a.computeBoundingSphere(),s===n&&a.layers.enable(1),Hu.add(a)}for(let i of Tl){let r=Un(i,16738340,0,.957,0,2.545,.556);uu.push(r)}}function e4(n){Wu.value=n;for(let e=0;e<uu.length;e++){let t=uu[e].parent.position,i=Ir.value,r=oe(t.x-i.x)+oe(t.z-i.y)<.2?1-.84*i.w:1;uu[e].material.opacity=r*(.476+.034*R(n*3+e))}}var Bm={value:null},mu={value:new Dt(0,0,0,0)};function t4(){let t=new Uint16Array(327680),i=new Float32Array(256*320).fill(99);for(let s of Tl){let{x:o,y:a,z:l}=s.position,c=s.scale.x,u=kt((o+32)*4),f=kt((l+53)*4),h=[o,a+.928*c,l,c].map(p=>q1.toHalfFloat(p));for(let p=f-11;p<=f+11;p++)for(let x=u-11;x<=u+11;x++){if(p<0||x<0||x>=256||p>=320)continue;let y=((x+.5)*.25-32-o)**2+((p+.5)*.25-53-l)**2,g=p*256+x;y>=i[g]||(t.set(h,4*g),i[g]=y)}}let r=new ts(t,256,320,ui,rs);r.needsUpdate=!0,Bm.value=r}function x0(n,e){Object.assign(n.uniforms,{wickGrid:Bm,callingEmber:Ir,lightClock:Wu,wingLight:mu}),n.fragmentShader=`
 uniform sampler2D wickGrid;
 uniform vec4 callingEmber,wingLight;
 uniform float lightClock;
 vec3 lampWash(vec3 wp,vec3 norm,vec3 color,vec3 diffuse){
    vec2 uv=(wp.xz+vec2(32.,53.))/vec2(64.,80.);
    vec4 lamp=texture2D(wickGrid,uv);
    if(lamp.w>.01){
       vec3 ray=lamp.xyz-wp;
       float d2=dot(ray,ray);
       if(d2<5.64){
          vec2 offset=abs(ray.xz)/lamp.w;
          float span=max(offset.x,offset.y);
          float ground=ray.y/lamp.w;
          float footing=(1.-smoothstep(.243,.562,span))*smoothstep(.48,.91,ground);
          color*=1.-.84*footing;
          float heat=1.-.91*callingEmber.w*(1.-smoothstep(.24,.84,length(lamp.xz-callingEmber.xy)));
          float phase=5.28*lightClock+lamp.x*2.39+lamp.z;
          heat*=1.+.037*sin(phase)+.023*sin(phase*1.47);
          float light=max(0.,dot(norm,ray)*inversesqrt(d2+.023));
          float edge=1.-smoothstep(1.43,5.64,d2);
          // Lattice shadow from the corner posts and a soft occlusion
          // below the gallery of the lantern.
          float slat=.49+.51*smoothstep(.03,.286,abs(offset.x-offset.y));
          float ao=smoothstep(.255,.583,span);
          vec3 warmth=vec3(1.,.352,.097);
          vec3 glint=normalize(normalize(cameraPosition-wp)+normalize(ray));
          float spec=pow(max(0.,dot(norm,glint)),27.);
          color+=warmth*heat*edge*ao*slat*(diffuse*(2.344*light+.186)+.081*spec)/(.62+d2);
       }
    }
    if(wingLight.w>.001){
       vec3 r=wingLight.xyz-wp;
       float d=dot(r,r);
       color+=vec3(1.,.261,.045)*wingLight.w*diffuse*max(.032,dot(norm,r))*(1.-smoothstep(.8,8.2,d))/(.48+d);
    }
    return color;
 }
 `+n.fragmentShader,e==="W"?n.fragmentShader=n.fragmentShader.replace("c*=.34+.66*",`
      c=lampWash(W+vec3(wave.x,0.,wave.y)*2.65,normalize(vec3(wave.x*7.,1.,wave.y*7.)),c,vec3(.119,.147,.162));
      c*=.34+.66*`):n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight=lampWash(`+e+`,inverseTransformDirection(normal,viewMatrix),outgoingLight,diffuseColor.rgb);
   #include <opaque_fragment>`)}function n4(n){n.onBeforeCompile=e=>{e.uniforms.chasePattern={value:zi},e.uniforms.callingEmber=Ir,e.uniforms.lightClock=Wu,e.vertexShader=`varying vec3 carvedLamp;varying vec2 wickLocation;
`+e.vertexShader.replace("#include <project_vertex>",`
       carvedLamp=position;wickLocation=instanceMatrix[3].xz;
       #include <project_vertex>
   `),e.fragmentShader=`varying vec3 carvedLamp;varying vec2 wickLocation;uniform sampler2D chasePattern;uniform vec4 callingEmber;uniform float lightClock;
`+e.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 q=carvedLamp;
     vec2 local=vec2(q.x+q.z,q.y)+vec2(q.x-q.z,q.z)*.146;
     vec3 roughGold=texture2D(chasePattern,local*1.894).rgb;
     float bite=smoothstep(.421,.824,roughGold.g+roughGold.b*.24);
     float face=max(abs(q.x),abs(q.z));
     float top=smoothstep(1.147,1.158,q.y)*(1.-smoothstep(1.31,1.34,q.y));
     float ribs=abs(fract(min(abs(q.x),abs(q.z))/max(.017,face)*5.)-.5);
     float trace=(1.-smoothstep(.027,.09,ribs))*top;
     diffuseColor.rgb*=.72+.682*roughGold.r+.052*bite;
     diffuseColor.rgb+=trace*vec3(.071,.064,.043);
   `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(.489-.133*bite-.16*trace,.21,.56);
   `).replace("#include <opaque_fragment>",`
     float heat=1.-.94*callingEmber.w*(1.-smoothstep(.09,.61,length(wickLocation-callingEmber.xy)));
     float flicker=1.+.063*sin(lightClock*5.28+wickLocation.x*2.39+wickLocation.y);
     float ember=1.-smoothstep(.121,.367,abs(q.y-.931));
     outgoingLight+=heat*flicker*vec3(.197,.058,.012)*ember*(1.-smoothstep(1.11,1.21,q.y)*.86)*(.46+.76*bite);
     #include <opaque_fragment>
   `)}}var cs=Pe(1448745,.84,.026),Wn=Pe(1780807,.39,.61),Xn=Pe(594982,.26,.56),Ru=Pe(15524808,.35,.48),eo=Pe(9809849,.21,.79),Zd=Pe(12723469,.63,.18,{side:mt}),Jd=Pe(1417128,.53,.2,{side:mt}),qi=Rn(6487295,3.8),Kd=Rn(16735515,4.7);function ls(n,e,t,i=.015){let r=new er(t.map(([o,a])=>new ve(o,a))),s=Le(n,new Wa(r,{depth:i,bevelSize:.0034,bevelThickness:.0034,bevelSegments:2}),e);return s.position.z=-i/2,s}var vs={box:ht,ball:tt,tube:Nt,rod:ye,ring:Jt,bladeShape:ls},i4=new Mr(1,7,5),Sl={box:(n,e,t,i,r,s,o,a)=>Le(n,new Qn(s,o,a),e,t,i,r),ball(n,e,t,i,r,s,o,a){let l=Le(n,i4,e,t,i,r);return l.scale.set(s,o,a),l},tube:(n,e,t,i,r=14)=>Le(n,new ks(new _r(t),ae(4,kt(r*.57)),i,4,!1),e),rod:(n,e,t,i,r,s=r,o=12)=>ye(n,e,t,i,r,s,ae(5,kt(o*.545))),ring:(n,e,t,i,r,s,o)=>Le(n,new Wi(s,o,5,21),e,t,i,r),bladeShape(n,e,t,i=.015){let r=new er(t.map(([s,o])=>new ve(s,o)));return Le(n,new Wa(r,{depth:i,bevelEnabled:!1}),e,0,0,-i/2)}};function $d(n,e=vs){let{box:t,ball:i,tube:r,rod:s,ring:o,bladeShape:a}=e,l=n===1,c=l?Ru:Wn,u=l?ge:eo,f=l?Pe(5444878,.53,.31):Xn,h=l?Zd:Jd,p=l?Kd:qi,x=l?16730893:4386047,y=Ne(),g=Ne(y),m=Ne(g),v=Ne(m,.04,.875),_=Ne(y);v.scale.setScalar(.81);let b=[],E=[],S=[],T=[],C=Ne(g);i(C,cs,-.018,.203,0,.151,.239,.194);for(let V=0;V<5;V++){let W=.153+.009*V,K=.104+.044*V,le=i(C,V===1?f:cs,0,K,0,W,.067,W*1.21);le.rotation.z=.12*R(V*2)}yt(C),i(m,cs,0,.482,0,.194,.278,.264);for(let V of Ae){let W=a(m,c,[[-.162,.25],[.102,.232],[.202,.429],[.187,.618],[.098,.718],[-.139,.656],[-.209,.515]],.115);W.position.z=V*.145-.057;for(let[te,we,de]of[[-.015,.037,f],[.03,.026,h],[.067,.006,ce]])r(m,de,[w(-.129+te,.668,V*.168),w(-.003+te,.554,V*.226),w(.071+te,.45,V*.222),w(.109+te,.29,V*.16)],we);for(let te=0;te<4;te++){let we=.28+te*.063;r(m,te===0?ce:f,[w(-.144,we,V*.197),w(-.064,we+.007,V*.213),w(.041,we+.049,V*.227)],.009,10),i(m,ce,-.117,we,V*.207,.014,.014,.013)}let K=o(m,ce,.058,.547,V*.229,.068,.007);i(m,f,.058,.547,V*.225,.063,.063,.015);let le=t(m,p,.058,.547,V*.248,.047,.047,.008,.003);le.rotation.z=Z*.25}for(let V=0;V<3;V++){let W=i(m,h,0,.716+.032*V,0,.225-.01*V,.061,.231-.012*V);W.rotation.z=.104*R(2*V),W.rotation.x=.1*V}i(m,Zt,.018,.814,0,.133,.158,.146),i(g,f,0,0,0,.218,.193,.265);for(let V=0;V<5;V++)s(g,V===1?ce:V===3?f:h,w(0,.026*V,0),w(0,.026*V+.031,0),.267,.263,23);t(g,ge,0,.048,.259,.198,.115,.029),t(g,Zt,0,.048,.277,.17,.087,.015),o(g,ce,0,.05,.29,.036,.007);for(let V=0;V<3;V++){let W=-.15-.021*V;t(g,V===4?u:c,W,-.044-.06*V,.219,.258,.1,.047,.018).rotation.z=-.23,t(g,ce,W,-.086-.06*V,.245,.26,.012,.02).rotation.z=-.23;for(let K of Ae)i(g,h,W+.078*K,-.04-.059*V,.252,.017,.014,.014)}let A=Pe(l?12219984:13207132,.78,.035),M=Pe(l?2758679:1053215,.54,.07),D=Pe(1445652,.71,.08);i(v,M,-.052,.193,0,.233,.231,.201),i(v,M,-.215,.263,0,.146,.119,.133);for(let V of Ae){i(v,A,-.023,.098,.155*V,.049,.061,.031),i(v,ce,-.023,.047,.18*V,.017,.017,.015);for(let W=0;W<7;W++){let K=a(v,W%3?M:D,[[.112,.276],[-.011,.332],[-.219,.302],[-.329-W*.009,.091+W*.029],[-.21,.167],[-.112,.154],[.014,.142]],.028);K.position.z=V*(.117+.011*W)-.016,K.rotation.z=.215-W*.052}for(let W=0;W<3;W++)r(v,W===0?u:W===1?c:h,[w(-.25,.214+.021*W,V*.082),w(-.102,.239+.019*W,V*.199),w(.093,.225+.021*W,V*.164),w(.198,.211+.019*W,V*.063),w(.206,.211+.019*W,0)],W===0?.009:.022,19);r(v,M,[w(.028,.258,.174*V),w(.074,.177,.167*V),w(.045,.047,.177*V)],.019)}for(let V=0;V<5;V++){let W=.313+V*.067,K=.156+.011*V,le=.195+.005*V,te=de=>le-.072*de*de,we=[-1,-.5,0,.5,1].map(de=>w(te(de),W+.031*oe(de),de*K));for(let de=0;de<4;de++){let Re=we[de].clone().lerp(we[de+1],.5),Ve=t(m,V%2?f:c,Re.x,Re.y,Re.z,.026,.076,we[de].distanceTo(we[de+1])+.015,.008);Ve.rotation.y=fn(we[de+1].x-we[de].x,K/2),Ve.rotation.x=de<2?.132:-.132}r(m,V%2?ge:ce,we.map(de=>de.clone().add(w(.016,-.026,0))),.0049,10);for(let de of Ae){let Re=K*.68;s(m,h,w(te(.72)+.023,W-.019,de*Re),w(te(.72)+.029,W+.039,de*Re),.008,.01,6),i(m,ce,te(.72)+.025,W+.028,de*Re,.009,.009,.009)}}for(let V of Ae){r(m,h,[w(.078,.679,.174*V),w(.161,.646,.116*V),w(.244,.58,.021*V)],.025,10),r(m,ce,[w(.105,.681,.18*V),w(.198,.624,.134*V),w(.239,.536,.027*V)],.006,9),r(m,c,[w(.185,.227,.122*V),w(.231,.333,.053*V),w(.243,.499,.015*V)],.016,10),t(g,f,.217,-.036,V*.119,.059,.172,.143,.022).rotation.y=-V*.56;for(let W=0;W<3;W++)t(g,W===0?ge:c,.249,-.023-W*.046,V*.13,.023,.032,.144,.006).rotation.y=-V*.56}if(i(m,f,.239,.536,0,.022,.079,.079),o(m,ce,.253,.536,0,.067,.007).rotation.y=Z/2,t(m,p,.265,.536,0,.014,.048,.048,.003).rotation.x=.79,t(g,ge,.261,.071,0,.041,.129,.179,.01),t(g,f,.284,.071,0,.015,.11,.158,.008),o(g,ce,.295,.073,0,.042,.006).rotation.y=Z/2,t(g,h,.299,.073,0,.014,.039,.039).rotation.x=.78,t(v,ce,.203,.232,0,.025,.077,.081,.006).rotation.x=.76,l||s(v,h,w(-.16,.313,0),w(-.275,.423,0),.067,.084),l||i(v,M,-.305,.439,0,.124,.098,.101),!l)for(let V=0;V<3;V++)o(v,V===1?ce:f,-.205-.014*V,.364+.013*V,0,.074,.007).rotation.y=.97;let z=Ne(v);if(v.userData.crown=z,l)o(z,f,-.014,.25,0,.303,.012).rotation.x=Z*.5;else{for(let V of Ae){let W=a(z,ce,[[.155,.247],[.246,.253],[.328,.37],[.395,.603],[.351,.536],[.23,.39],[.188,.38]],.025);W.position.z=V*.084,W.rotation.x=V*.39}i(z,qi,.226,.312,0,.026,.054,.041)}for(let V of Ae){let W=Ne(y),K=Ne(y),le=Ne(y),te=Ne(y),we=Ne(y);for(let[de,Re,Ve]of[[W,.54,.146],[K,.527,.109],[te,.37,.104],[we,.355,.081]]){let he=de===W||de===te;i(de,he?cs:f,0,-Re*.46,0,Ve*(he?1.06:.86),Re*.557,Ve*(he?1.02:.84));for(let _e=0;_e<5;_e++){let G=Re*(.14+_e*.148),Ye=Ve*(1-.076*_e)*(he?1.15:1.04),be=i(de,he?cs:_e===0||_e===4?u:c,0,-G,0,Ye,.058,Ye*.98);be.rotation.z=.17*R(2*_e+V)}if(!he)for(let _e of Ae){let G=a(de,c,[[-Ve*.57,-Re*.11],[Ve*.73,-Re*.05],[Ve*.96,-Re*.39],[Ve*.48,-Re*.85],[-Ve*.23,-Re*.91],[-Ve*.54,-Re*.54]],.029);G.position.z=Ve*.75*_e-.015,r(de,ce,[w(-.014,-Re*.14,Ve*.92*_e),w(.028,-Re*.49,Ve*.96*_e),w(.015,-Re*.83,Ve*.92*_e)],.006,9);for(let Ye=0;Ye<4;Ye++)i(de,u,-.034,-Re*(.2+.136*Ye),Ve*.932*_e,.008,.008,.007)}}for(let de=0;de<3;de++){a(te,de===0?c:f,[[-.173,.02],[-.121,.113],[.065,.126],[.141,.053],[.13,-.028],[-.099,-.078],[-.191,-.054]],.047).position.set(-.022*de,-.076*de,V*(.095+de*.011)-.024),r(te,de===2?h:ce,[w(-.165,-.035-de*.08,.14*V),w(-.083,-.065-de*.078,.14*V),w(.119,-.017-de*.076,.14*V)],.009,9);for(let Ve=0;Ve<3;Ve++)i(te,ce,-.093+Ve*.071,-.011-de*.074,V*.15,.012,.012,.01)}i(K,c,.054,0,.018,.104,.125,.11),i(K,ge,.112,.022,.035,.063,.071,.065),i(te,cs,0,-.339,0,.088,.106,.084),i(we,f,0,.005,0,.091,.088,.091),s(we,f,w(0,-.303,0),w(0,-.365,0),.071,.058,14),s(we,u,w(0,-.318,0),w(0,-.333,0),.074,.072,14),s(we,h,w(0,-.336,0),w(0,-.348,0),.069,.068,14),t(le,Zt,.066,.087,0,.34,.141,.184,.054),t(le,u,.144,.073,0,.189,.069,.195,.026),t(le,f,.071,.029,0,.358,.048,.195);for(let de=0;de<3;de++)t(le,de===1?h:c,.01+.038*de,.145,0,.035,.053,.17).rotation.z=-.32;T.push([W,K,le,V]),S.push([te,we,V]);for(let de of[W,K,le,te,we])yt(de)}for(let V=0;V<2;V++){let W=new Dn(1,1,29,3),K=Le(y,W,h);K.frustumCulled=!1,b.push(K)}s(_,Zt,w(-.39,0,0),w(.09,0,0),.032);for(let V=0;V<18;V++)s(_,V%3?h:ce,w(-.379+.024*V,0,0),w(-.372+.024*V,0,0),.035);s(_,ce,w(.053,0,0),w(.082,0,0),.119,.119,14),s(_,Zt,w(.081,0,0),w(.091,0,0),.089),s(_,ce,w(.091,0,0),w(.173,0,0),.042,.029);let P=[],I=[],U=[];for(let V=0;V<=22;V++){let W=.14+1.57*V/22,K=.133*(V/22)**2;P.push(w(W,K,0)),I.push(w(W,K-.025,0)),U.push(w(W,K+.017,0))}let F=P.map(V=>[V.x,V.y-.04]);a(_,eo,[...F,[1.862,.188],...P.slice().reverse().map(V=>[V.x,V.y+.033])],.018);for(let V of Ae){r(_,f,P.map(W=>w(W.x,W.y+.012,V*.012)),.0092,26),r(_,p,P.map(W=>w(W.x,W.y-.024,V*.011)),.0052,26);for(let W=0;W<6;W++)t(_,ce,.23+W*.019,.01,V*.022,.006,.028,.004).rotation.z=.22}r(_,p,[...I.map(V=>w(V.x,V.y-.017,0)),w(1.8,.141,0),w(1.862,.188,0)],.0087,33),r(_,ge,U.map(V=>w(V.x,V.y+.016,0)),.0057,27);for(let V of Ae){let W=Array.from({length:45},(K,le)=>{let te=.36+le*.029;return w(te,.133*((te-.14)/1.57)**2-.011+.0046*O(39*te),V*.0175)});r(_,ce,W,.0021,50);for(let K=0;K<3;K++)s(_,u,w(.081,-.064+K*.043,V*.084),w(.108,-.052+K*.043,V*.091),.009)}for(let V of[g,m,v,_])yt(V);_.scale.set(.849,1,1);for(let V of[.41,1.12,1.69])Un(_,x,V,V*V*.048,.01,1.11,.26,.54);let B=new Za(x,.58,2.4);B.position.set(.66,-.023,.21);let X=new Mt,j=new Float32Array(96),H=new Float32Array(j.length),J=[];for(let V=0;V<16;V++){for(let W=0;W<2;W++)$e(x).multiplyScalar((W?1.55:.051)*Di(1-V/15,1.67)).toArray(H,V*6+W*3);V&&J.push(V*2-2,V*2-1,V*2,V*2,V*2-1,V*2+1)}X.setAttribute("position",new on(j,3)),X.setAttribute("color",new on(H,3)),X.setIndex(J);let ie=Le(ke,X,new en({side:mt,transparent:!0,vertexColors:!0,blending:In,depthWrite:!1,opacity:0}));return ie.castShadow=!1,ie.frustumCulled=!1,{id:n,root:y,waist:C,torso:m,head:v,hip:g,sword:_,arms:S,legs:T,lines:b,lamp:B,light:x,trail:ie,pts:j}}function hm(n,e,t,i,r,s,o){let a=i.clone().sub(t),l=ae(.035,a.length()),c=ae(1,l/(r+s-.003)),u=r*c,f=s*c;a.normalize();let h=(l*l+u*u-f*f)/(2*l),p=bi(ae(0,u*u-h*h)),x=t.clone().addScaledVector(a,h).addScaledVector(w(-a.y,a.x,0).normalize(),o*p);for(let[y,g,m,v]of[[n,t,x,r],[e,x,i,s]]){y.position.copy(g);let _=m.clone().sub(g);y.scale.y=_.length()/v,y.quaternion.setFromUnitVectors(Pi.clone().negate(),_.normalize())}}function al(n,e){let{root:t,head:i,hip:r,sword:s,torso:o,arms:a,legs:l,lines:c}=n,u=1,f=n.step,h=Ce(1,oe(n.vx)*.31),p=n.y,x=n.reel,y=n.fall,g=n.arc;t.position.set(n.x,p+.019,0),t.scale.x=u,t.rotation.z=u*(n.flip||0),n.flip&&(t.position.x+=u*R(n.flip)*1.03,t.position.y+=(1-O(n.flip))*1.03),t.rotation.y=n.spin*u,y&&(t.position.y+=.024*y);let m=n.lunge,v=n.guard,_=n.win,b=.136*R(Z*Ee(n.land/.26)),E=n.coil,S=n.twist,T=(n.player17?.59:.63)*R(f)*h*(1-m*.64),C=Ee(p*1.72),A=n.attack?.type,M=n.attack?.age||0,D=n.unwind??1,z=A===16,P=A===17,I=z||P,U=I?D*R(Z*Y(.025,z?.73:1.04,M)):0,F=z?D*Y(.18,.339,M)*(1-Y(.395,.608,M)):P?Y(.376,.543,M)*(1-Y(.589,.83,M)):0,B=R(e*3.49+n.id*2.9)*(1-v)*(1-_)*(1-y),X=R(Z*Y(0,.63,M)),j=n.chamber||0,H=n.drive||0,J=A===18?D*R(Z*Y(.004,.552,M)):0,ie=C*(1-y),V=n.vault?R(Z*Ee(1-n.vault/.674)):0,W=h*R(f*.5),K=I?F:0,le=0,te=n.attack&&!I?D*R(Z*Y(0,n.attack.d,M)):0,we=R(Z*Y(0,.21,n.dash)),de=I?D*Ce(.96,ae(0,n.range-1.548))*Y(.08,z?.312:.493,M)*(1-Y(z?.43:.589,z?.756:1.034,M)):0;t.position.x+=u*de;let Re=.972+K*.088-U*.08-.049*te-.32*(n.crouch||0)-.154*E-b+.019*R(e*3+n.id*2)+h*.041*O(f*2)-.095*m-.114*n.bend-.102*v-.089*p-.428*y;r.position.set(.196*m+.262*n.lean-.112*n.bend+.039*B+.135*K+.022*le+.126*H+.051*W-.072*V,Re,.034*T),n.waist.rotation.z=-.109-.128*n.lean+.19*x+.12*K-.074*te+.12*j-.21*V-.119*T+.104*x,r.rotation.y=.048*B-.191*S+.079*T+.128*K,r.rotation.z=.057*T-.093*te+.095*U-.065*we+.094*j-.113*ie+.057*B,o.rotation.z=-.182-n.lean*.59-.203*m+.443*x+.112*_-.47*y-.204*E-.062*n.bend+.089*T-.27*b,o.rotation.z+=-.27*(n.crouch||0)+.289*n.crumple+n.tumble+(-.091*n.bend-.062*m+.079*S),o.rotation.y=S*.73+.128*T+.047*R(e*3+n.id)-.23*v,o.rotation.x=.066*R(e*3.1+n.id)*h+S*.23,o.rotation.z+=.028*B-.18*te+.166*S+.53*K+.24*U-.21*we+.23*le,o.rotation.y+=.078*B+.28*S-.21*K+.12*T,o.rotation.x+=.094*te+.23*U-.116*x,o.rotation.z+=.398*H-.199*ie+.097*j-.203*V+.138*T-.143*J-.183*(n.pierce||0),o.rotation.y+=.286*T-.393*H-.26*J+.31*ie,o.rotation.x+=.137*W+.117*j+.113*T-.146*te;let Ve=n.opened||0,he=n.flinch||0;o.rotation.x+=Ve*.126+he*.213,o.rotation.z-=Ve*.116;let _e=w(0,.265,0).applyQuaternion(n.waist.quaternion);o.position.copy(_e).sub(w(0,.265,0).applyQuaternion(o.quaternion)),i.rotation.y=-o.rotation.y*.76-.03*B,i.rotation.x=-o.rotation.x*.74,i.rotation.z=.114-.09*v+.15*(n.crouch||0)-.15*_-.27*y+.104*m+.23*n.lean+.121*E+.023*R(e*3.4)-.37*K-.14*U+.15*te-.14*S+.09*we+.233*le-.312*H+.256*V+.125*ie-.089*T-.124*x,i.rotation.y+=.223*he,i.rotation.z+=.127*Ve-.129*oe(he);for(let[be,Xe,xe,He]of l){let Ie=n.feet?.[He===1?1:0],k=Ie?(Ie.x-n.x)*u:He*.45,L=Ie?.y||0,ne=(He>0?.227:.091)+.083*(n.kickLeg||0)*R(11*Se+He*2.7);if(xe.position.set(me(k+He*.139*(n.crouch||0)+He*.121*E+He*.094*m-(He<0?.23:.09)*C,He===1?.64:-.53,y),L+(Ie?.terrain||0)+C*ne+(He<0?.067*m:0),He*.143+(Ie?.z||0)),xe.rotation.z=-L*1.25+(He<0?-.44*m-.47*C-.14*E:.21*C),I?He===1?(xe.position.lerp(w(.255+.93*F,.387+F*(z?.988:.934),.095+.174*R(Z*F)),D*Y(.012,.183,M)*(1-Y(z?.57:.695,z?.758:1.003,M))),xe.rotation.z+=.64*F-.339*U):(xe.position.x=me(xe.position.x,-.205,K),xe.position.y+=P?.205*U:0,xe.rotation.z-=P?.64*U:0):y||(xe.position.x+=He*.041*te-.078*T*(He===1?1:-1)*C,xe.rotation.z-=He===-1?.212*ae(0,m)+.31*E:0,xe.position.y+=He===-1?.035*ae(0,m)+.038*E:0),!I&&!y){let ue=He===1;xe.position.x+=ie*(ue?.061:-.199)+.102*V*(ue?1:-1),xe.position.y+=(ue?.187:.046)*ie+(ue?.218:.277)*V,xe.rotation.z+=(ue?-.324:-.266)*V,ue&&j&&(xe.position.lerp(w(.185+.899*H,.536+.953*H,.207),j),xe.rotation.z=me(xe.rotation.z,-.549+1.316*H,j)),!ue&&j&&(xe.position.x=me(xe.position.x,-.093,j))}hm(be,Xe,w(r.position.x,Re,He*.108),xe.position.clone().add(w(0,.103,0)),.54,.527,1)}let G=w(.566+.22*m+.152*n.poke-.25*x-.108*v-.28*_,Re+.236+.036*R(2*e)+.16*v+.19*R(g)+.206*_+.19*n.bend-.216*y-.076*E+.041*T,.166-.245*S);G.x+=.06*B+.062*te+.062*S,G.y+=.039*B+.12*S-.098*te,I&&G.lerp(w(.02,1.51,-.246),U),(le||j)&&G.lerp(w(.146-.293*H,.945+.218*H,-.278),ae(le,j)),J&&G.lerp(w(-.041,1.279,-.273),J),n.pierce&&G.lerp(w(.342+.481*n.plunge,1.191+.021*n.plunge,-.117),n.pierce);let Ye=n.dual||0;Ye>0&&G.lerp(w(.514+.081*Ye,1.383+n.splitReach+.064*n.split,.376),Ye),G.z+=.193*(n.kickLeg||0),G.lerp(w(.312,1.278,-.499),Ve),G.z-=.237*he,G.y+=.109*oe(he),s.position.copy(G),s.rotation.z=g,s.rotation.y=n.sweep*.44+S*.24,s.rotation.x=S*.37,n.pierce&&(s.rotation.y*=1-n.pierce,s.rotation.x*=1-n.pierce),n.lamp.intensity=.59+ae(n.flash,0)*5.3+.45*ae(0,n.lunge);for(let[be,Xe,xe]of a){let He=w(.024,.598,xe*.245).applyQuaternion(o.quaternion).add(o.position).applyQuaternion(r.quaternion).add(r.position),Ie=G.clone().add(w(xe<0?-.029:-.204,0,0).applyQuaternion(s.quaternion));Ie.z+=xe*.04,xe<0&&Ye&&Ie.lerp(n.twin.position.clone().add(w(-.117,0,0).applyQuaternion(n.twin.quaternion)),Ye);let k=xe===1&&!Ye?ae(le,U,E*.65,A===5||A===14?.9*X:0):0;if(k){let L=le?w(.857-.122*(n.drawCore||0),1.389+.146*(n.drawCore||0),.276):w(-.616+.212*T,1.055+.366*U-.155*E,.324);Ie.lerp(L,k)}if(xe===1&&(Ie.lerp(w(-.046,1.246,.561),Ve),J&&Ie.lerp(w(.949,1.338,.193),J),j&&Ie.lerp(w(.121-.245*H,1.303+.381*H,.38),j),V&&Ie.lerp(w(-.445,1.107,.354),V),n.attack||Ie.lerp(w(-.17+.65*T,1.058+.23*T,.301),h*(1-v)*.86)),n.gloves){let L=xe===1?Ee(ae(k,Ve,J,j,V,n.attack?0:h*(1-v)*.64)):0;vS(n,xe,G,Ie,L,J,Ve)}hm(be,Xe,He,Ie,.37,.361,-1)}for(let be=0;be<c.length;be++){let Xe=c[be].geometry,xe=Xe.attributes.position,He=w(-.12,.744,.083).applyQuaternion(o.quaternion).add(o.position).applyQuaternion(r.quaternion).add(r.position);for(let Ie=0;Ie<xe.count;Ie++){let k=Ie%30/29,L=kt(Ie/30)/3-.5,ne=k*6.4-5.3*e+be*.76,ue=.915+.312*be+.212*h+.137*te,Te=He.x-k*ue+k*k*k*(.105*L+.032*O(L*5+k*.44)),pe=He.y+k*(.168*R(ne)+.19*h+.087*p-.13-.13*be+.171*m*R(ne*.5)+.1*E+.042*R(ne*2.7))+L*(.125+be*.057)*(1-.24*k);xe.setXYZ(Ie,Te,pe,.059+.036*O(L*5+ne*.53)*k+k*.158*O(ne)+L*.07+S*k*.368+.08*k*R(e*3.31)-(n.player17?.55*k:0))}xe.needsUpdate=!0,Xe.computeVertexNormals()}}function Dr(n,e=0){n.userData.forge||(n.userData.forge=!0,n.customProgramCacheKey=()=>"forge"+e,n.onBeforeCompile=t=>{t.uniforms.clad={value:zm},t.uniforms.clothTex={value:zr},t.vertexShader=`varying vec3 restP;varying vec3 restN;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restP=position;restN=normal;`),t.fragmentShader=`varying vec3 restP;varying vec3 restN;uniform sampler2D clad,clothTex;
`+t.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 atlas=vec2(restP.x+.41*restP.z,restP.y+.57*restP.z);
   vec3 surf=texture2D(clad,.012+.474*fract(atlas*${e===2?"0.33":"1.4"})).rgb;
   float f=texture2D(clothTex,atlas*3.09).x;
   float s=texture2D(clothTex,atlas*.721).r;
   float edgeLight=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.);
   float wear=smoothstep(.14,.41,f+.37*s+.094*edgeLight);
   diffuseColor.rgb*=.71+.61*surf.r+.62*f+.37*s;
   diffuseColor.rgb+=vec3(.11,.091,.069)*wear*(.39+edgeLight);
   ${e===1?`float weft=.5+.5*cos(atlas.x*343.+5.*cos(atlas.y*270.));diffuseColor.rgb*=.84+.13*weft+f*.38;
 float seam=abs(fract(restP.y*7.16)-.5);
 diffuseColor.rgb+=.034*vec3(1.,.72,.44)*smoothstep(.436,.494,seam);`:""}
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+.34*f+.18*s+.14*(1.-surf.r),.25,.98);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+vec3(f-s,s-.12,f-.12)*.17);`)})}for(let n of[cs,Wn,Xn,eo,Ru,ge,ce,Zt,Wt,ds])Dr(n,n===cs?1:2);var Er=[["Kael",1780807,1417128,4386047,"Twin Current",1,1,1,"Two crossing cuts"],["Ren",15524808,12723469,16730893,"Crimson Sun",1,1,1,"Turning overhead strike"],["Sora",2765410,10060522,12684031,"Sky Vault",1.17,.91,.98,"Leaping reverse slash"],["Goro",5326908,14446109,16756017,"Iron Bell",.82,1.18,1.04,"Guard-crushing overhead"],["Mika",13877945,12723041,16732299,"Wild Rose",1.13,.91,.97,"Three rapid jabs"],["Rin",1527109,10079317,10485624,"Reed Step",1.11,.94,1.02,"Retreat into a thrust"],["Yuna",4403540,8209326,11363583,"Night Wheel",1.03,.96,1.04,"Two sweeping turns"],["Daigo",6695447,14850875,16758870,"Meteor",.85,1.15,1.01,"Leaping ground strike"],["Nami",4286592,10282487,10087167,"Undertow",1.05,.95,1.06,"Low sweep and lift"],["Taro",1513504,14762023,16730684,"Rift",.94,1.12,.97,"Flash lunge"],["Kiri",7819561,1856839,8519629,"Verdant Fang",.92,1.03,1.13,"Long reaching spiral"],["Aoi",2570086,13953021,5808127,"Blue Comet",1.16,.91,.98,"Aerial crosscut"]];function r4(n,e){let t=Ne(n.head),i=n.style.sash,r=n.style.main,s=n.style.edge;if(e===0||e===1){if(e===n.id)return t.visible=!1,t;if(e===1)ye(t,r,w(-.04,.21,0),w(-.12,.49,0),.391,.02,36),Jt(t,ce,-.04,.21,0,.39,.014).rotation.x=Z/2;else for(let o of Ae)Nt(t,ce,[w(.21,.21,o*.08),w(.34,.36,o*.16),w(.397,.6,o*.23)],.029)}else for(let o of Ae){let l=function(c,u,f=ce){for(let h=1;h<c.length;h++){let p=1-(h-1)/(c.length-1),x=1-h/(c.length-1);h>1&&tt(t,f,...a(...c[h-1]).toArray(),u*p,u*p,u*p),ye(t,f,a(...c[h-1]),a(...c[h]),u*p,u*x+.004)}},a=(c,u,f)=>w(c,u,o*f);switch(e){case 2:case 11:for(let c=0;c<5;c++){let u=-.38-c*.066;l([[-.06,.22,.186],[-.23,.311,.209],[u,.34+.074*c,.25+c*.014]],.057,c%2?i:r),Nt(t,c%2?s:ce,[a(-.08,.22,.237),a(-.23,.31,.248),a(u,.34+.074*c,.25+c*.014)],.006)}e===11&&l([[.18,.21,.128],[.29,.43,.164],[.27,.593,.197]],.044);break;case 3:case 7:l([[.04,.221,.134],[.201,.275,.297],[.34,.4,.314],[.34,.568,.249],[.288,.613,.214]],.107,e===3?ce:i);for(let c=0;c<4;c++)tt(t,ge,.05-.05*c,.277,.207*o,.029,.035,.023);if(e===7)for(let c=0;c<6;c++)l([[-.02,.413,.03],[-.185,.53,.056],[-.38-c*.015,.512-.049*c,.077]],.05,i);break;case 4:case 5:for(let c=0;c<7;c++){let u=c*Ue/7,f=tt(t,c%2?ce:i,-.119+O(u)*.1,.251+R(u)*.1,.236*o,.066,.029,.019);f.rotation.z=u}tt(t,s,-.119,.251,.26*o,.043,.043,.027),l([[.092,.231,.093],[.028,.418,.158],[-.098,e===4?.57:.685,.21]],.061,e===4?ce:r),e===5&&l([[.04,.219,.133],[.22,.362,.172],[.432,.568,.27]],.046,ge);break;case 6:Jt(t,ce,-.076,.346,.17*o,.232,.021),Jt(t,s,-.076,.346,.17*o,.207,.007);for(let c=0;c<5;c++)l([[-.237,.199,.161],[-.27,.303,.21],[-.42+.065*c,.423+.054*c,.23]],.03,i);break;case 8:for(let c=0;c<5;c++)l([[.162,.215,.105],[.1-c*.047,.357,.22],[.26-.16*c,.513+.112*O(c),.25]],.05,c%2?eo:i);break;case 9:for(let c=0;c<9;c++)l([[.121-c*.04,.302,.015],[.136-c*.052,.441,.06],[.17-c*.084,.579+.073*R(c*.57),.02]],.039,c%3?i:ce);l([[.205,.021,.132],[.27,.07,.17],[.261,.119,.201]],.022,eo);break;case 10:l([[.021,.18,.1],[.072,.434,.24],[.021,.53,.32],[-.086,.679,.41]],.059),l([[.064,.41,.214],[.215,.49,.279],[.206,.633,.315]],.035),l([[.062,.43,.21],[-.095,.473,.3],[-.202,.575,.34]],.039);break}if(e>1){for(let c=0;c<3;c++)Nt(t,ce,[a(-.18,.343-c*.024,.151+c*.018),a(.06,.359-c*.019,.196+c*.009),a(.183,.259-c*.014,.159)],.0046,9);ye(t,ge,a(-.16,.152,.222),a(-.167,-.025,.243),.006),tt(t,s,-.167,-.022,o*.243,.014,.025,.014)}}return yt(t),t}function y0(n,e){if(n.hero===e)return;let t=Er[e];if(n.hero=e,n.spec=t,n.name=t[0].toUpperCase(),!n.style){let r=(n.id?Ru:Wn).clone(),s=(n.id?Zd:Jd).clone(),o=(n.id?Kd:qi).clone();r.userData.forge=!1,s.userData.forge=!1,Dr(r,0),Dr(s,1),n.style={main:r,sash:s,edge:o,helms:[]},n.root.traverse(a=>{a.material===(n.id?Ru:Wn)&&(a.material=r),a.material===(n.id?Zd:Jd)&&(a.material=s),a.material===(n.id?Kd:qi)&&(a.material=o)}),yt(n.head.userData.crown)}let i=n.style;i.main.color.set(t[1]),i.sash.color.set(t[2]),i.edge.color.set(t[3]).multiplyScalar(3.55),n.light=t[3],n.lamp.color.set(n.light),n.trail.material.color.set(n.light),n.sword.traverse(r=>{r.isSprite&&r.material.color.set(n.light)}),n.sword.scale.set(.849*t[7],e===3||e===7?1.54:e===9?1.22:1,1),n.head.userData.crown.visible=e===n.id;for(let r of i.helms)r&&(r.visible=!1);i.helms[e]||(i.helms[e]=r4(n,e)),e!==n.id&&(i.helms[e].visible=!0)}function v0(n,e){let t=(_,b)=>Bt(_[0]-b[0],_[1]-b[1]),i=n[0],r=n[n.length-1],s=r[0]-i[0],o=r[1]-i[1],a=i[0],l=a,c=i[1],u=c,f=0;for(let _=1;_<n.length;_++){let[b,E]=n[_];a=Ce(a,b),l=ae(l,b),c=Ce(c,E),u=ae(u,E),f+=t(n[_],n[_-1])}let h=l-a,p=u-c,x=ae(h,p),y=t(i,r);if(x<e)return 1;if(Ce(h,p)<.31*x&&f>1.35*x&&!(h>p&&p>.19*h&&y<.39*h&&f>2.16*h)){if(h>p&&i[0]-a>h*.49&&r[0]-a>h*.42)return 11;if(p>h&&i[1]-c>p*.49&&r[1]-c>p*.42)return 9;if(p>h&&u-i[1]>p*.49&&u-r[1]>p*.42)return 10}if(h>1.16*p&&p>.19*h&&y<.39*h&&f>2.16*h&&f<5.4*h){let _=function(b){let E=c+.5*p,S=0;for(let T=1;T<=n.length;T++){let C=n[T-1],A=n[T%n.length],M=C[0]-b,D=C[1]-E,z=A[0]-b,P=A[1]-E;S+=fn(M*P-D*z,M*z+D*P)}return Math.round(S/Ue)};if(_(a+.255*h)*_(l-.255*h)===-1)return 25}let g=(_,b,E)=>{let S=b[0]-_[0],T=b[1]-_[1],C=Ee(((E[0]-_[0])*S+(E[1]-_[1])*T)/(S*S+T*T||1));return Bt(E[0]-_[0]-C*S,E[1]-_[1]-C*T)};function m(_,b){let E=[_[0]];function S(T,C,A){let M=b,D=-1;for(let z=T+1;z<C;z++){let P=g(_[T],_[C],_[z]);P>M&&(M=P,D=z)}D>0&&A<12?(S(T,D,A+1),S(D,C,A+1)):E.push(_[C])}return S(0,_.length-1,0),E}function v(_,b){let E=[0],S=[];for(let T=1;T<_.length;T++)E[T]=E[T-1]+t(_[T],_[T-1]);for(let T=0,C=1;T<(b?48:49);T++){let A=E.at(-1)*T/48;for(;C+1<_.length&&A>E[C];)C++;let M=(A-E[C-1])/(E[C]-E[C-1]||1),D=_[C-1],z=_[C];S.push([D[0]+(z[0]-D[0])*M,D[1]+(z[1]-D[1])*M])}return S.map(([T,C],A)=>{if(!b&&(A===0||A===48))return[T,C];let M=S[(A+S.length-1)%S.length],D=S[(A+1)%S.length];return[T*.5+.25*(M[0]+D[0]),C*.5+.25*(M[1]+D[1])]})}if(Ce(h,p)>.32*x&&y<.45*x&&f>2.02*x){let _=n.length-1,b=y,E=0;for(let P=1;P<n.length;P++)E+=t(n[P-1],n[P]),E>2.05*x&&E>.65*f&&t(i,n[P])<b&&(b=t(i,n[P]),_=P);let S=v([...n.slice(0,_+1),i],!0),T=0,C=0,A=0,M=0;for(let P=0;P<48;P++){let I=S[(P+45)%48],U=S[P],F=S[(P+3)%48],B=U[0]-I[0],X=U[1]-I[1],j=F[0]-U[0],H=F[1]-U[1],J=fn(B*H-X*j,B*j+X*H),ie=P*Ue/48;T+=J*O(3*ie),C+=J*R(3*ie),A+=J*O(4*ie),M+=J*R(4*ie)}let D=Bt(T,C),z=Bt(A,M);return D>8.16&&D>=z*.834?12:z>7.72?13:5}if(Ce(h,p)>.235*x){if(s>.35*h&&o>.44*p){let S=i;for(let T of n){if(S[0]>a+.632*h&&T[0]<a+.36*h&&T[1]-S[1]>.41*p)return 8;T[0]>S[0]&&T[1]<c+.46*p&&(S=T)}}let _=0,b=0,E=m(v(n,!1),.065*x);for(let S=2;S<E.length;S++){let T=E[S-2],C=E[S-1],A=E[S],M=fn(A[1]-C[1],A[0]-C[0])-fn(C[1]-T[1],C[0]-T[0]),D=fn(R(M),O(M));_+=D,b+=oe(D)}if(E.length>=4&&oe(_)>1.43&&oe(_)<4.86&&oe(_)>.65*b&&y<.84*f&&y>.197*f)return 14}return oe(s)>oe(o)*1.48?s>0?4:6:o<0?3:oe(s)>.28*o?1:2}var dt,Yi,la,Cr=!1;function s4(n=!1){if(dt){dt.state==="suspended"&&!n&&dt.resume().catch(()=>{});return}dt=n?new OfflineAudioContext(2,48e3*(Ss.has("encore")?44:105),48e3):new AudioContext({latencyHint:"interactive"});let e=dt.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,e.attack.value=.001,e.release.value=.15,Yi=dt.createGain(),Yi.gain.value=Cr?0:.49,Yi.connect(e),e.connect(dt.destination),la=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let t=la.getChannelData(0),i=231;for(let r=0;r<t.length;r++)i=Math.imul(i,1664525)+1013904223>>>0,t[r]=i/2147483648-1}function nt(n,e,t,i,r,s=0,o=.005){if(!dt||Cr)return;let a=(Ss.has("capture")?Se:dt.currentTime)+s,l=dt.createGain(),c;if(l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+o),l.gain.exponentialRampToValueAtTime(1e-4,a+r),l.connect(Yi),n==="n"){c=dt.createBufferSource(),c.buffer=la,c.loop=!0;let u=dt.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+r),u.Q.value=1.5,c.connect(u),u.connect(l)}else c=dt.createOscillator(),c.type=n,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+r),c.connect(l);c.start(a),c.stop(a+r+.016)}var Om=0;function st(n,e,t,i,r=0,s=.028,o=0,a=.76){if(!dt||Cr)return;let l=(Ss.has("capture")?Se:dt.currentTime)+o,c=dt.createBufferSource(),u=dt.createBiquadFilter(),f=dt.createGain(),h=dt.createStereoPanner();c.buffer=la,c.loop=!0,u.type="bandpass",u.Q.value=a,u.frequency.setValueAtTime(n,l),u.frequency.exponentialRampToValueAtTime(e,l+i),h.pan.setValueAtTime(-r,l),h.pan.linearRampToValueAtTime(r,l+i*.85),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(t,l+s),f.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(u),u.connect(f),f.connect(h),h.connect(Yi),c.start(l,++Om*.29177%1.75),c.stop(l+i+.01)}function Xu(n,e){let t=e.strong?1.09:.85,i=(n.id?-.41:.41)*(e.reverse?-1:1);if(e.type===18){st(1317,2506,.178,.149,-.33,.106);return}if(e.type===8||e.type===6||e.type===11){st(1616,319,.281,.244,.09,.082),st(912,163,.387,.317,-.28,.092);return}if(e.type===20){st(827,1785,.242,.191,-.52,.083),st(531,104,.456,.344,.46,.104);return}let r=e.type===3||e.type===14;st(490,130,.551*t,.275,i,.069),st(r?680:1890,r?2110:404,.237*t,.157,i,.062)}function Vm(n){nt("sine",n?161:189,43,.73,.265),st(431,82,.874,.258,.28,.006),st(1669,335,.41,.109,-.15,.003)}function rl(n,e=!1){let t=.97+.06*R(Om*7.7);n?(st(2260,790,.345,.098,.28,.003),st(688,305,.438,.137,-.18,.004),nt("triangle",532*t,379,.171,.118),nt("sine",1030*t,853,.058,.081),nt("sine",146,71,.336,.15)):(st(1152*t,206,.67,.141,-.31,.005),st(381,74,.81,e?.36:.245,.11,.016),st(2721,623,.174,.103,.23,.012),nt("sine",e?165:192,42,.53,e?.264:.195))}function ll(n,e,t,i=0,r=0,s=.034){if(!dt||Cr)return;let o=(Ss.has("capture")?Se:dt.currentTime)+r,a=dt.createGain(),l=dt.createStereoPanner(),c=dt.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(n*2.7+120,o),c.frequency.exponentialRampToValueAtTime(n*5+435,o+s),c.frequency.exponentialRampToValueAtTime(n*1.6+120,o+e),c.Q.value=.72,l.pan.value=i,a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+s),a.gain.exponentialRampToValueAtTime(t*.52,o+e*.58),a.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(a),a.connect(l),l.connect(Yi);for(let u of[-6.4,6.4]){let f=dt.createOscillator();f.type="sawtooth",f.detune.value=u,f.frequency.setValueAtTime(n*.985,o),f.frequency.exponentialRampToValueAtTime(n,o+.03),f.connect(c),f.start(o),f.stop(o+e+.005)}}function Tn(n,e,t=0){nt("sine",n*3.4,n*.77,.67*e,.63,t,.003),nt("sine",n*2.2,n*1.75,.23*e,.27,t+.007),nt("n",1900,180,.34*e,.186,t,.003),nt("n",634,198,.17*e,.7,t+.062,.018)}var Qd=null,Sr=null,Zo=null;f0.push((async()=>{try{let n=new Uint8Array(await(await fetch("assets/boss.ogg")).arrayBuffer());Qd=await new OfflineAudioContext(2,1,48e3).decodeAudioData(n.buffer)}catch(n){console.warn("Music decoder unavailable, using live score.",n.message)}})());function o4(){let n=10981,e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,t=512,i=64,r=7,s=Float32Array.from({length:i*i},e);function o(h,p,x=63){let y=kt(h),g=kt(p),m=Y(0,1,h-y),v=Y(0,1,p-g),_=(g&x)<<6,b=(g+1&x)<<6;return me(me(s[_+(y&x)],s[_+(y+1&x)],m),me(s[b+(y&x)],s[b+(y+1&x)],m),v)}let a=[],l=[],c=[];for(let h=0;h<r*r;h++)a.push(.13+e()*.74),l.push(.13+e()*.74),c.push(e());let u=new Uint8Array(4*t*t);for(let h=0,p=0;h<t;h++)for(let x=0;x<t;x++){let y=x/t,g=h/t,m=o(y*64,g*64),v=o(y*128,g*128),_=o(64*g+12,y*64),b=e(),E=y*r+.07852*m+.284*o(y*16,g*16,15)+.033*v+.008*b,S=g*r+.061*_+.291*o(g*16+3,y*16,15)+.031*m+.014*b,T=kt(E),C=kt(S),A=8,M=8,D=0;for(let I=C-1;I<=C+1;I++)for(let U=T-1;U<=T+1;U++){let F=(U+r)%r+(I+r)%r*r,B=U+a[F]-E,X=I+l[F]-S,j=B*B+X*X;j<A?(M=A,A=j,D=F):j<M&&(M=j)}let z=bi(M)-bi(A),P=o(y*16+14,g*16,15);u[p++]=255*(1-Y(.003,.051+.021*m,z))*Y(.19,.62,P+.057*v),u[p++]=255*(.65*c[D]+.24*P+.11*m),u[p++]=255*(.46*P+.247*m+.193*v+.1*b),u[p++]=255*Y(0,.188,z)}let f=new ts(u,t,t);return f.wrapS=f.wrapT=Us,f.magFilter=ri,f.minFilter=Ki,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var _0=o4();function a4(n){let e=new br(1,6),t=e.attributes.position,i=[];for(let r=0;r<7;r++){let s=(r+.21*R(r*91+n))*Ue/7;i.push([O(s),.145*R(r*43-n),R(s),.839+.073*R(r*12.23+n*23)]),i.push([O(s+.46)*.85,.54+.32*R(r*9-n),R(s+.46)*.85,.98+.11*O(n*7.9-r*7.2)])}i.push([.245*O(n*3),1,.198*R(n*3),.922+.128*R(n*4.77)]);for(let r=0;r<t.count;r++){let s=t.getX(r),o=t.getY(r),a=t.getZ(r),l=1.124+.069*O(s*4+n)*R(o*4.71+a*2.9);for(let[f,h,p,x]of i){let y=s*f+o*h+a*p;y>.05&&(l=Ce(l,x/y))}let c=o*l+.146*s+.231*a;l+=.023*R(c*24+n)+.017*O(c*52-s*3)+.018*R(a*18+s*8-o*43),l-=.092*(1-Y(.013,.109,oe(c-.19-.249*R(4*n))));let u=o*.166*O(.4+n*3);t.setXYZ(r,l*s+u,l*o+.016*R(s*12+n-a*7)+.006*O(a*48+s*22),l*a+.083*o*R(3*n))}return e.computeVertexNormals(),e}var Gm=Array.from({length:6},(n,e)=>a4(e)),Hm=Pe(16777215,.82,.055,{map:zr});Hm.onBeforeCompile=n=>{Object.assign(n.uniforms,{joints:{value:_0},cleave:{value:zi}}),n.vertexShader=`varying vec3 faultPos;varying float footY;
`+n.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 faultPos=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 footY=faultPos.y-instanceMatrix[3].y-.218;`),n.fragmentShader=`varying vec3 faultPos;varying float footY;uniform sampler2D joints,cleave;
`+n.fragmentShader.replace("#include <map_fragment>",`
 vec3 pStone=faultPos;
 vec3 surface=normalize(cross(dFdx(pStone),dFdy(pStone)));
 vec3 weight=pow(abs(surface),vec3(3.));
 weight/=weight.x+weight.y+weight.z;
 pStone.y+=pStone.x*.126-.24*pStone.z;
 vec2 rX=pStone.zy*vec2(.31,.43)+.127,rY=pStone.xz*.338,rZ=pStone.xy*vec2(.349,.405);
 vec3 stoneDye=weight.x*texture2D(map,rX).rgb+weight.y*texture2D(map,rY).rgb+weight.z*texture2D(map,rZ).rgb;
 vec4 jointsDye=weight.x*texture2D(joints,rX*.56).rgba+weight.y*texture2D(joints,rY*.56).rgba+weight.z*texture2D(joints,rZ*.56).rgba;
 vec2 bandCoord=vec2(pStone.x+pStone.z*.72,pStone.y);
 vec4 veins=texture2D(joints,bandCoord*vec2(.038,.341)+stoneDye.r*.061);
 float slab=texture2D(map,bandCoord*vec2(.111,.53)+.07*stoneDye.r).g;
 float split=jointsDye.r*.673+veins.r*.536;
 float pyrite=smoothstep(.625,.85,jointsDye.g)*smoothstep(.567,.762,veins.b);
 float quartz=(1.-smoothstep(.0,.018,abs(slab-.229)))*smoothstep(.46,.79,jointsDye.b);
 float value=dot(stoneDye,vec3(.51,.32,.17));
 vec3 slate=mix(vec3(.344,.437,.542),vec3(.577,.462,.372),.88*smoothstep(.33,.733,veins.g));
 vec3 grain=slate*value*(.464+slab*1.52+.398*jointsDye.g+.324*jointsDye.a);
 grain=mix(grain,vec3(.193,.099,.025)*(.4+value*4.),pyrite);
 grain+=.144*quartz*vec3(1.,.925,.813);
 float rinse=max(1.-smoothstep(.0,.604,footY),1.-smoothstep(.04,.37,faultPos.y));
 float moss=clamp(rinse*.666+max(surface.y,0.)*.379+.17,0.,1.)*smoothstep(.38,.655,.48*jointsDye.b+.32*veins.b+.2*value);
 grain=mix(grain,vec3(.16,.255,.073)*(.04+slab*1.88+jointsDye.b*.23),moss);
 diffuseColor.rgb=max(vec3(.004),grain*(1.-min(.82,split))*(1.-.49*rinse));
 `).replace("#include <normal_fragment_maps>",`
 vec2 cutX=texture2D(cleave,rX).xy-.5,cutY=texture2D(cleave,rY).xy-.5,cutZ=texture2D(cleave,rZ).xy-.5;
 vec3 detail=weight.x*vec3(0.,cutX.y,cutX.x)+weight.y*vec3(cutY.x,0.,cutY.y)+weight.z*vec3(cutZ,0.);
 vec3 gn=surface-(detail-surface*dot(detail,surface))*1.28;
 vec3 dx=dFdx(faultPos),dy=dFdy(faultPos);
 vec3 ds=cross(dy,surface),dt=cross(surface,dx);
 float fissure=.0044*split-.0027*jointsDye.a;
 vec3 broken=gn+((dFdx(fissure)*ds+dFdy(fissure)*dt)/max(.000001,dot(dx,ds)));
 normal=normalize(mat3(viewMatrix)*broken);
 `).replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor-.416*rinse-.14*veins.b+.16*moss,.277,.94);
 `),wl.bind(n,"faultPos",".54")};function l4(){let n=Pe(11645368,.51,.144);return n.onBeforeCompile=e=>{Object.assign(e.uniforms,{grainMap:{value:zr},weave:{value:zi},shineMap:{value:Ml.texture},mirrorEye:{value:Tu},bruises:{value:_0}}),e.vertexShader=`varying vec3 patio;varying vec2 tileID;varying vec4 tileLocal;
`+e.vertexShader.replace("#include <project_vertex>",`
  #include <project_vertex>
  patio=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  tileID=fract(instanceMatrix[3].xz*vec2(.1977,.17651));
  tileLocal=vec4(position.xz,instanceMatrix[0].x,instanceMatrix[2].z);`),e.fragmentShader=`varying vec3 patio;varying vec2 tileID;varying vec4 tileLocal;uniform sampler2D grainMap,weave,shineMap,bruises;uniform mat4 mirrorEye;
`+e.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec3 slabPlane=normalize(cross(dFdx(patio),dFdy(patio)));
  vec2 bed=patio.xz;
  if(abs(slabPlane.y)<.51)bed=vec2(abs(slabPlane.x)>.57?patio.z:patio.x,patio.y);
  vec2 stoneUV=bed+tileID;
  vec3 mineral=texture2D(grainMap,stoneUV*.454).rgb;
  vec2 micro=texture2D(weave,stoneUV*.484).xy-.5;
  float salt=texture2D(grainMap,patio.xz*.099+.044*micro).r;
  vec4 wear=texture2D(bruises,stoneUV*.238+.017*micro);
  vec4 dust=texture2D(bruises,stoneUV*.773);
  float brittle=smoothstep(.33,.664,wear.b*.73+.27*tileID.y);
  vec2 tileEdge=(.5-abs(tileLocal.xy))*tileLocal.zw;
  float edge=min(tileEdge.x,tileEdge.y);
  float rim=1.-smoothstep(.002,.021+.038*dust.b,edge);
  float pits=(1.-smoothstep(.057,.12,mineral.r))*smoothstep(.35,.76,dust.g);
  float fault=(wear.r+.29*dust.r)*brittle*.816+pits*.4;
  float pool=smoothstep(.111,.32,salt+.037*micro.x+.059*wear.b);
  vec3 stoneColor=vec3(.166,.191,.227)*(.752+salt*1.52)+mineral*.617;
  stoneColor+=vec3(.146,.146,.11)*rim*smoothstep(.247,.64,dust.b);
  stoneColor+=vec3(.184,.106,.039)*smoothstep(.676,.839,dust.b)*brittle;
  diffuseColor.rgb*=stoneColor*(.926+.099*wear.g-.252*pool)*max(.28,1.-fault*.78);
  diffuseColor.rgb*=.656+.344*smoothstep(.002,.034,edge);
  float cutHeight=-.0025*fault-.0023*rim*(1.-dust.b);
  `).replace("#include <normal_fragment_maps>",`
  vec3 dx=dFdx(patio),dy=dFdy(patio);
  vec3 ds=cross(dy,slabPlane),dt=cross(slabPlane,dx);
  vec3 stoneSlope=(dFdx(cutHeight)*ds+dFdy(cutHeight)*dt)/max(.000001,dot(dx,ds));
  vec3 cutNormal=abs(slabPlane.y)>.51 ? vec3(micro.x,0.,micro.y) : (abs(slabPlane.z)>.57 ? vec3(micro,0.) : vec3(0.,micro.yx));
  normal=normalize(normal+mat3(viewMatrix)*(cutNormal*(.61-.37*pool)-stoneSlope));
  `).replace("#include <roughnessmap_fragment>",`
  #include <roughnessmap_fragment>
  roughnessFactor=clamp(.634+.15*dust.b-.424*pool+.18*rim,.233,.843);
  `).replace("#include <opaque_fragment>",`
  vec4 mx=mirrorEye*vec4(patio.x,0.,patio.z,1.);
  vec3 ref=texture2D(shineMap,clamp(mx.xy/mx.w*.5+.5+micro*.051,0.,1.)).rgb;
  float fresnel=pow(1.-abs(normalize(cameraPosition-patio).y),3.);
  float flatRock=smoothstep(.69,.994,slabPlane.y)*(1.-smoothstep(.29,1.08,patio.y));
  outgoingLight+=ref*(.023+.18*fresnel)*(.111+.883*pool)*flatRock;
  #include <opaque_fragment>`),wl.bind(e,"patio",".699")},n}function c4(){let n=[],e=[],t=[],i=[[-.9,-1],[-1,-.923],[-1,.967],[-.965,1],[.936,1],[1,.914],[1,-.939],[.971,-1]];for(let[s,o]of[[.5,-.13],[.5,.105],[.489,.122],[.478,.129],[.456,.13]])for(let[a,l]of i){let c=n.length/3;if(c>=8){let u=c%8===7?c-7:c+1;t.push(c-8,u-8,c,c,u-8,u)}n.push(s*a,o,s*l),e.push(s*a,s*l)}for(let s=33;s<=38;s++)t.push(32,s,s+1);let r=new Mt;return r.setIndex(t),r.setAttribute("position",new Ge(n,3)),r.setAttribute("uv",new Ge(e,2)),r.computeVertexNormals(),r}function u4(){let n=u0?512:1024,e=document.createElement("canvas");e.width=e.height=n*2;let t=e.getContext("2d",{alpha:!1}),i="#111629",r="#ad6934",s="#efbf77",o="#fff1bc",a=(g,m,v=0,_=0)=>{t.beginPath(),t.arc(v,_,g,0,Ue),t.fillStyle=m,t.fill()},l=(g,m)=>{t.lineWidth=m,t.strokeStyle=g,t.stroke()},c=(g,m,v)=>{t.beginPath(),t.arc(0,0,g,0,Ue),l(m,v)},u=(g,m)=>{t.save();for(let v=0;v<g;v++)m(v),t.rotate(Ue/g);t.restore()};function f(g,...m){t.beginPath();for(let v=0;v<m.length;v+=2)t.lineTo(m[v],m[v+1]);t.closePath(),t.fillStyle=g,t.fill()}let h=["#153852","#116268","#391c40","#7c2021"];for(let g=0;g<4;g++){t.save(),t.translate((g%2+.5)*n,(kt(g/2)+.5)*n),t.scale(n/1024,n/1024),t.fillStyle=i,t.fillRect(-512,-512,1024,1024),a(486,"#4e2a21"),a(416,h[g]);for(let m=0;m<8;m++)c(401-26*m,"#152131",3);u(88,m=>{t.fillStyle=m%2?s:r,t.fillRect(-2,-473,4,m%2?10:17),t.fillRect(-2,-441,4,10)}),u(11,()=>{t.save(),t.rotate(Z/11),f(s,-78,-441,0,-453,78,-441,0,-432),f(i,-54,-441,0,-447,54,-441,0,-437),a(5,s,0,-442),t.restore()});for(let[m,v]of[[476,6],[468,2],[429,3],[418,7],[406,2],[192,5],[180,3]])c(m,s,v);u(22,m=>{t.beginPath(),t.moveTo(0,-201),t.bezierCurveTo(-26,-265,-58,-273,-36,-333),t.quadraticCurveTo(-4,-384,0,-400),t.quadraticCurveTo(4,-384,36,-333),t.bezierCurveTo(58,-273,26,-265,0,-201),t.fillStyle=m%2?i:"#522d26",t.fill(),l(m%2?r:s,3.8),t.beginPath(),t.moveTo(0,-228),t.bezierCurveTo(-67,-329,-11,-327,0,-386),t.bezierCurveTo(11,-327,67,-329,0,-228),l(r,3),m%2?(a(13,s,0,-326),a(9,h[g],0,-326),f(s,0,-307,-6,-282,0,-246,6,-282)):(f(s,0,-238,-17,-310,0,-367,17,-310),f(r,0,-238,-17,-310,0,-367)),t.rotate(Z/22),f(s,0,-246,-9,-368,0,-398,9,-368),a(6,o,0,-221),t.rotate(-Z/22)}),a(172,i),c(168,r,4),u(66,()=>a(2.6,s,0,-159)),g===0?(a(128,s),a(108,i,18,-9),a(82,h[g],18,-9),t.save(),t.translate(14,-12),u(8,m=>{let v=m%2?50:112;f(o,0,-v,-15,-6,0,0,15,-6)}),a(28,r),a(21,i),a(13,o),t.restore()):g===1?u(3,()=>{t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(94,8,105,-128,0,-141),t.bezierCurveTo(96,-151,167,-62,118,28),t.quadraticCurveTo(89,101,0,0),t.fillStyle=s,t.fill(),a(44,s,24,-58),a(25,h[g],24,-58),a(11,o,27,-59)}):g===2?(u(6,()=>{t.beginPath(),t.moveTo(0,-14),t.quadraticCurveTo(-66,-73,0,-144),t.quadraticCurveTo(66,-73,0,-14),t.fillStyle=s,t.fill(),f(i,0,-42,-14,-77,0,-124,14,-77),a(7,o,0,-78),a(8,r,49,-85)}),a(37,s),a(28,h[g]),a(16,o)):(u(11,()=>{f(s,0,-142,-21,-81,0,-45,21,-81),f(r,0,-142,-21,-81,0,-45),a(7,i,0,-86)}),a(54,r),a(45,o),a(39,h[g]),a(25,s)),t.restore()}let p=511;t.globalAlpha=.13;for(let g=0;g<8200;g++){p=Math.imul(p,16807)>>>0;let m=p%65536/65536*e.width,v=(p>>>16)/65536*e.height;t.fillStyle=p%2?"#141629":"#ffce87",t.fillRect(m,v,1+p%14,1)}let x=new ns(e);x.colorSpace=Pn,x.anisotropy=8;let y=Pe(16777215,.39,.5,{map:x,bumpMap:x,bumpScale:.00183});return y.onBeforeCompile=g=>{g.vertexShader=`varying vec3 discP;
`+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
discP=(modelMatrix*vec4(position,1.)).xyz;`),g.fragmentShader=`varying vec3 discP;
`+g.fragmentShader,wl.bind(g,"discP",".704"),g.uniforms.scratch={value:zr},g.fragmentShader=`uniform sampler2D scratch;
`+g.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   float wear=texture2D(scratch,vMapUv*5.7).g;
   diffuseColor.rgb*=.664+1.74*wear;
   `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(.565-.274*diffuseColor.r+.17*wear,.268,.654);
   `)},y}var na={last:-1};function f4(){let n=0;for(let i of pt)i.memorial&&(n|=1<<i.j);if(n===na.last)return;na.last=n;let{gems:e,embers:t}=na;for(let[i,r]of pt.entries()){let s=$e(Er[r.id][3]);for(let o=0;o<4;o++){let a=i+11*o;e.setColorAt(a,r.memorial?s.clone().multiplyScalar(2.51):$e(1447202)),t.setColorAt(a,r.memorial?s:$e(0))}}e.instanceColor.needsUpdate=t.instanceColor.needsUpdate=!0,t.visible=!!n}function h4(n){let e=Ne(n),t=u4(),i=Rn(16777215);i.toneMapped=!1,i.onBeforeCompile=l=>{l.vertexShader=`varying vec3 cabochon;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
cabochon=position;`),l.fragmentShader=`varying vec3 cabochon;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
    float peak=smoothstep(.32,.954,cabochon.y);
    float facet=.692+.278*cos(atan(cabochon.z,cabochon.x)*8.);
    float glint=1.-smoothstep(.087,.276,length(cabochon.xz+vec2(.27,.29)));
    outgoingLight=outgoingLight*(.079+.32*peak+.25*facet*(1.-peak))+.58*glint+.008*facet;
    #include <opaque_fragment>`)};let r=na.gems=new an(Lm,i,44),s=na.embers=new an(new Dn(1,1),new en({map:Ur,transparent:!0,opacity:.52,depthWrite:!1,blending:In,toneMapped:!1}),44),o=new nn,a=0;for(let[l,c]of[11.5,-8,-21.5,-41].entries()){let u=Tt(0,c),f=c===-41?3.05:c>0?2.45:1.415,h=new Hc(f*.877,96),p=h.attributes.uv;for(let x=0;x<p.count;x++)p.setXY(x,(.5+.938*(p.getX(x)-.5)+l%2)*.5,(.5+.938*(p.getY(x)-.5)+1-kt(l/2))*.5);Le(e,h,t,0,u+.01,c).rotation.x=-Z/2;for(let[x,y]of[[1,.012],[.976,.006],[.881,.013],[.851,.006],[.752,.009],[.343,.009],[.278,.005]]){let g=Le(e,new Wi(f*x,y,5,96),x===1||x===.343?ce:ge,0,u+.014,c);g.rotation.x=Z/2}for(let x=0;x<11;x++){let y=x*Ue/11,g=R(y)*f*.813,m=c-O(y)*f*.813;Le(e,new is(f*.041,f*.05,.013,16),ge,g,u+.016,m),tt(e,ce,g,u+.02,m,.036*f,.012,.036*f),o.position.set(g,u+.028,m),o.scale.set(.031*f,.015,.031*f),o.rotation.set(0,0,0),o.updateMatrix(),r.setMatrixAt(a,o.matrix),o.position.y+=.018,o.scale.setScalar(f*.326),o.rotation.x=-Z/2,o.updateMatrix(),s.setMatrixAt(a++,o.matrix)}for(let x=0;x<88;x++){let y=x*Ue/88,g=f*.928,m=Le(e,new ln(1),x%4?ge:ce,g*R(y),u+.015,c-g*O(y));m.scale.set(f*(x%4?.013:.025),.006,f*(x%4?.019:.036)),m.rotation.y=-y}}yt(e);for(let l of e.children)l.castShadow=!1;r.name="Eleven lights",s.name="Enamel glow",n.add(r,s)}function d4(){let n=Mn(_s,ge,!1,hs),e=Mn(new Mr(1,9,5),ce,!1,hs),t=Mn(_s,Pe(1060918,.425,.322,{map:zr}),!1,hs),i=Mn(new ln(1),ce,!1,hs);for(let r of Ae){for(let s=0;s<16;s++){let o=-30-s*.5,a=.22+(s+.5)*.165;s%4===0&&(n(r*1.697,a-.042,o-.005,2.799,.013,.028),n(r*1.697,a-.081,o-.005,2.799,.009,.027),i(r*.16,a-.06,o-.002,.109,.039,.023));for(let l of[1.617,2.802])n(r*l,a+.006,o-.26,.019,.01,.46),i(r*l,a+.014,o-.248,.044,.008,.085);n(r*2.88,a+.006,o-.267,.01,.011,.451);for(let l of[1.617,2.853])e(r*l,a-.068,o-.009,.027,.027,.023);s%4===3&&(n(r*1.226,a+.006,o-.11,2.235,.009,.021),i(r*1.23,a+.012,o-.11,.113,.009,.051)),r===1&&s%4===0&&(i(0,a-.065,o-.006,.072,.054,.03),e(0,a-.065,o+.013,.028,.028,.026))}for(let[s,o]of[[-19.74,-10.06],[-26,-23.26]]){let a=Math.round((o-s)/.812),l=(o-s)/a;for(let c=0;c<a;c++){let u=s+l*(c+.5);t(r*1.333,.131,u,.153,.01,l-.013);for(let f of Ae)n(r*1.333+.082*f,.136,u,.018,.012,l-.012),e(r*1.333,.143,u+f*l*.394,.018,.009,.018),i(r*1.333,.142,u+l*f*.16,.021,.005,.089);i(r*1.333,.143,u,.053,.008,.072)}}for(let[s,o,a]of[[0,-8,2.06],[0,-21.5,1.76]])for(let l of Ae){let c=8.186,u=r*5.602;n(u,.132,o+l*(a-.11),c,.018,.039),n(u,.131,o+l*(a-.193),c,.012,.014);for(let f=0;f<10;f++)i(r*(1.73+.846*f),.139,o+l*(a-.152),.092,.009,.055)}}}function b0(n){let e=(-30-n)*2;if(e<-.25)return .22;if(e>16.25)return 2.86;let t=Math.round(e),i=ae(0,t-.5),r=Ce(16,t+.5);return .22+.165*me(i,r,Y(-.202,.202,e-t))}function Wm(n,e){if(e.y>.365||n.dead)return;let t=e.spin+Z/2-n.face,i=1-Y(.021,.365,e.y);for(let r of Ae){let s=e.feet[(r+1)/2],o=n.z+((s.z+r*.143)*O(t)-(s.x+.068)*R(t))*n.size,a=n.x+((s.z+r*.143)*R(t)+(s.x+.068)*O(t))*n.size,l=Tt(a,o);if(n.z<-29.18&&n.z>-38.82)l=b0(o);else if(oe(a)<2.78){for(let[c,u]of[11.5,-8,-21.5,-41].entries())if(oe(o-u)<3.1&&Bt(a,o-u)<(c===0?2.16:c===3?2.683:1.246)){l+=.011;break}}s.terrain=(Ee((l-n.y)/n.size,-.204,.228)-.016)*i}}var wl=(()=>{let i=new Vo(-12.8,12.8,12.8,-12.8,.1,43),r=new Ti(1024,1024,{minFilter:ri,magFilter:ri,generateMipmaps:!1}),s=new _t,o={value:0},a=new en({side:mt,fog:!1,toneMapped:!1});a.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>","gl_FragColor=vec4(vec3(1.-gl_FragCoord.z),1.);")},i.layers.set(2);let l=w(-21,27,-33.9).normalize(),c=w().crossVectors(Pi,l).normalize(),u=w().crossVectors(l,c).normalize(),f=w(),h=!1;function p(){if(o.value=0,Li||!pt.some(v=>v.casts))return;if(!h){Cg(a);for(let v of pt){for(let[_]of v.f.details)_.layers.enable(2);v.f.root.traverseVisible(_=>{_.isMesh&&!_.material.transparent&&_.layers.enable(2)});for(let _ of v.f.actor.children)_.isSkinnedMesh&&_.layers.enable(2)}h=!0}for(let v of pt)if(v.f.actor.visible=v.casts,v.casts&&!v.f.far)for(let[_,b,E]of v.f.details)_.geometry=E;f.set(d.x,d.y+1,d.z);let y=f.dot(c),g=f.dot(u);f.addScaledVector(c,.025*Math.round(y/.025)-y).addScaledVector(u,.025*Math.round(g/.025)-g),i.position.copy(f).addScaledVector(l,21),i.lookAt(f),i.updateMatrixWorld(),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let m=zt.shadowMap.needsUpdate;zt.shadowMap.needsUpdate=!1,ke.overrideMaterial=a,zt.setRenderTarget(r),zt.render(ke,i),ke.overrideMaterial=null,zt.shadowMap.needsUpdate=m,zt.setRenderTarget(null);for(let v of pt){if(v.casts&&!v.f.far)for(let[_,b,E]of v.f.details)_.geometry=b;v.f.actor.visible=v.cameraVisible||v.reflected}o.value=1}function x(y,g,m){Object.assign(y.uniforms,{duelAtlas:{value:r.texture},duelTransform:{value:s},duelActive:o}),y.fragmentShader=`
   uniform sampler2D duelAtlas;uniform mat4 duelTransform;uniform float duelActive;
   float duelShade(vec3 point){
     if(duelActive<.5)return 0.;
     float fade=1.-smoothstep(8.,11.87,length(point-cameraPosition));
     if(fade<.0005)return 0.;
     vec3 q=(duelTransform*vec4(point,1.)).xyz*.5+.5;
     float d=1.-q.z;
     vec2 e=vec2(.000753,.000284);
     vec4 depth=vec4(texture2D(duelAtlas,q.xy+e).x,texture2D(duelAtlas,q.xy-e).x,
                     texture2D(duelAtlas,q.xy+vec2(e.y,-e.x)).x,texture2D(duelAtlas,q.xy+vec2(-e.y,e.x)).x);
     return fade*.25*dot(smoothstep(vec4(-.00047),vec4(.00143),depth-d),vec4(1.));
   }
   `+y.fragmentShader,g!=="discP"&&x0(y,g),g==="W"?y.fragmentShader=y.fragmentShader.replace("c*=.34+.66*",`c*=1.-.317*duelShade(W);
  c*=.34+.66*`):y.fragmentShader=y.fragmentShader.replace("#include <opaque_fragment>",`
     float intensity=clamp(dot(outgoingLight,vec3(.44,.49,.07))*1.89,.72,1.);
     outgoingLight*=vec3(1.)-`+m+"*vec3(1.,.928,.791)*intensity*duelShade("+g+`);
     #include <opaque_fragment>`)}return{paint:p,bind:x}})();wl.bind(ys.material,"W");var p4=(()=>{let n=new an(new Dn(1,1).rotateX(-Z/2),new en({map:Ur,color:1051664,transparent:!0,opacity:.93,depthWrite:!1}),22),e=new nn,t=w();return n.count=0,n.frustumCulled=!1,n.layers.set(1),n.renderOrder=18,ke.add(n),()=>{let i=0;for(let r of pt)if(!(!r.cameraVisible||r.dead>.47||r.air>.33))for(let[,,s]of r.f.legs){t.set(.072,.006,0).applyMatrix4(s.matrixWorld);let a=t.z>-38&&t.z<-30?.22+.165*(.5+kt((-30-t.z)*2)):Tt(t.x,t.z),l=(1-Y(.044,.334,t.y-a))*(1-Y(0,.46,r.dead));if(l<.036)continue;let c=s.matrixWorld.elements;e.rotation.y=fn(-c[2],c[0]),e.position.set(t.x,ae(.009,a+.021),t.z),e.scale.set(.744*l*r.size,1,.432*l*r.size),e.updateMatrix(),n.setMatrixAt(i++,e.matrix)}n.count=i,n.instanceMatrix.needsUpdate=!!i}})(),qu=[],Xm={value:new Dt(0,0,0,0)};function da(){let n=[],e=[],t=[],i=[];function r(c,u,f=0,h=0){let p=n.length/3;return n.push(c.x,c.y,c.z),e.push(u.r,u.g,u.b),t.push(f,h),p}function s(c,u,f){let h=n.length/3;for(let p=0;p<=c;p++)for(let x=0;x<=u;x++){f(p/c,x/u);let y=h+p*(u+1)+x;p&&x&&i.push(y-u-2,y-1,y,y-u-2,y,y-u-1)}}function o(c,u,f,h,p,x=0,y=0){let g=Array.from({length:u+1},(v,_)=>c(_/u));for(let v=0;v<=u;v++){let _=v/u,b=g[v],E=g[Ce(v+1,u)].clone().sub(g[ae(0,v-1)]).normalize(),S=w().crossVectors(E,oe(E.y)>.89?w(0,0,1):Pi).normalize();v&&S.copy(m).addScaledVector(E,-m.dot(E)).normalize();var m=S.clone();let T=w().crossVectors(E,S).normalize(),C=typeof h=="function"?h(_):h;for(let A=0;A<f;A++){let M=Ue*A/f,D=b.clone().addScaledVector(S,O(M)*C).addScaledVector(T,R(M)*C),z=r(D,typeof p=="function"?p(_,M):p,x,y);if(v){let P=z+(A===f-1?1-f:1);i.push(z-f,P-f,z,z,P-f,P)}}}}function a(c,u,f,h,p,x,y,g=0,m=0){let v=n.length/3;for(let E=0;E<5;E++){let S=E*Ue/5;r(w(c+h*O(S),u,f+x*R(S)),y,g,m)}let _=r(w(c,u+p,f),y.clone().multiplyScalar(1.34),g,m),b=r(w(c,u-p,f),y.clone().multiplyScalar(.48),g,m);for(let E=0;E<5;E++){let S=v+E,T=v+(E+1)%5;i.push(S,_,T,S,T,b)}}function l(){let c=new Mt;for(let[u,f,h]of[["position",n,3],["color",e,3],["uv",t,2]])c.setAttribute(u,new Ge(f,h));return c.setIndex(i),c.computeVertexNormals(),c.computeBoundingSphere(),c}return{dot3:r,sheet:s,thread:o,pebble:a,bake:l}}function m4(){let{dot3:n,sheet:e,bake:t}=da();for(let i=0;i<4;i++)e(3,1,(r,s)=>{let o=2*s-1,a=1.913-.238*i,l=(1+.3*i)*r*r*3.33,c=i*2.399,u=o*(.87-.83*r),f=u*O(c)-l*R(c),h=u*R(c)+l*O(c);n(w(f,a*r-1,h),$e(16777215).multiplyScalar((.37+1.327*r)*(1-.246*s)),.681)});return t()}function g4(){let{dot3:n,sheet:e,bake:t}=da();return e(5,2,(i,r)=>{let s=2*r-1,o=R(Z*i)*.156+.017*(1-i);n(w(s*o,.952*i+.155*R(i*Z)-.021*oe(s),.673*i*i+.072*(1-s*s)*R(Z*i)),$e(16776428).multiplyScalar((.251+.976*i)*(1-.274*s)),.984)}),t()}function eu(n,e=!0){let{dot3:t,sheet:i,thread:r,pebble:s,bake:o}=da(),a=$e(n?11875139:10420242),l=$e(n?16773088:16725531),c=$e(n?16757624:16746805),u=$e(7508261),f=$e(16309879),h=p=>w(.017*R(4*p),.55*p-.008,.11*p*p-.036*p);r(h,e?6:2,e?5:3,p=>.0095-.004*p,p=>u.clone().multiplyScalar(.381+p),1);for(let p=0;p<5;p++){let x=2.399*p,y=.052+.044*O(p*2.675),g=.077+.021*R(p*2.19),m=h(1).add(w(g*O(x),y,g*R(x)));r(v=>h(1).lerp(m,v),1,4,.0042,u,1);for(let v=0;v<5;v++){let _=(v+.13)*Ue/5+x,b=w(O(_),0,R(_)),E=w(-R(_),0,O(_)),S=.785+.166*O(_*3);if(i(e?6:3,e?2:1,(M,D)=>{let z=2*D-1,P=R(Z*M),I=.134*S*(.79*M+.53*R(M*Z*.91)),U=.061*R(4.62*M)+.033*M+.023*O(_-x)*M,F=(.003+(e?.013:.017)*P+.0013*R(M*9))*z,B=m.clone().addScaledVector(b,I-F*M*.61).addScaledVector(E,F+.017*M*M);B.y+=U+.006*(1-z*z)*P+F*M;let X=a.clone().lerp(l,Y(0,.62,M)).lerp(c,Y(.728,1,M)*.73);t(B,X.multiplyScalar((1.29-oe(z)*.31)*(.81+.29*R(_))),1,.059)}),v>=3||!e)continue;let T=.091+.046*R(_*.84),C=M=>{let D=m.clone().addScaledVector(b,T*M*M).addScaledVector(E,.021*M);return D.y+=.171*M-.084*M*M+.029*R(_-x)*M,D};r(C,4,3,.00163,M=>l.clone().lerp(f,M*M),1);let A=C(1);s(A.x,A.y,A.z,.007,.0048,.004,f,1)}s(m.x,m.y,m.z,.016,.018,.016,c,1)}for(let p=0;p<(e?10:5);p++){let x=p*2.399,y=.152+.145*(.5+.5*O(x*7));i(e?5:3,e?2:1,(g,m)=>{let v=g*(.188+.109*R(x*3.21)),_=m*2-1,b=_*(.008*(1-g)+.014*R(Z*g)),E=w(O(x)*v-R(x)*b,R(g*2.469)*y-.011*oe(_),R(x)*v+O(x)*b);t(E,$e(1323302).lerp($e(10203974),g*.794).multiplyScalar(.711+.23*m),.853)})}return o()}function dm(n=!0){let{dot3:e,sheet:t,bake:i}=da();for(let r=0;r<(n?5:4);r++){let s=r*2.399,o=.251+.145*R(5.52*s+.31),a=.28+.167*O(s*8.6),l=$e(r%2?7968563:4748086),c=w(R(s),0,O(s)),u=w(-O(s),0,R(s)),f=h=>c.clone().multiplyScalar(o*h).add(w(0,a*(1.843*h-1.153*h*h),0));t(n?6:3,1,(h,p)=>e(f(h).addScaledVector(u,(p-.5)*(.012-.007*h)),l,.932));for(let h=1;h<=7;h++)for(let p of Ae){let x=.13+.107*h+(p===1?.021:0),y=.11*Di(1-x,.619)+.01;t(n?2:1,n?2:1,(g,m)=>{let v=(n?.039:.032)*(m-.5)*(n?R((.159+g*.841)*Z):1-.6*g),_=f(x).addScaledVector(c,y*g*.695+v).addScaledVector(u,p*(y*g-.5*v));_.y+=.021*g+.009*(1-oe(m*2-1));let b=l.clone().lerp($e(13227636),.31*g+.117*x).multiplyScalar(.416+.41*x+.25*m);e(_,b,.937)})}}return i()}function M0(n){return n.vertexColors=!0,n.side=mt,n.onBeforeCompile=e=>{Object.assign(e.uniforms,{strideMark:Xm,reedClock:io,reedWind:$m}),e.vertexShader=`
    varying vec3 reedPoint;
    uniform vec4 strideMark,reedWind;
    uniform float reedClock;
   `+e.vertexShader.replace("#include <project_vertex>",`
     vec3 k=(instanceMatrix*vec4(transformed,1.)).xyz;
     vec3 base=instanceMatrix[3].xyz;
     float height=clamp((k.y-base.y)*2.1,0.,1.22);
     float flex=uv.x*height*height;
     vec2 offset=base.xz-strideMark.xy;
     vec2 seat=base.xz-reedWind.xy;
     float speed=sin(reedClock*2.1+base.x*2.17+base.z*3.035);
     float brush=(1.-smoothstep(.085,1.,dot(offset,offset)))*strideMark.w;
     float beat=sin(clamp(reedWind.z*8.99,0.,3.141593))*reedWind.w*(1.-smoothstep(.06,3.8,dot(seat,seat)));
     vec2 sway=vec2(.014*speed+.008*sin(reedClock*3.1+base.z),.012*speed);
     k.xz+=flex*(sway+offset*.249*brush+seat*.151*beat);
     k.y-=flex*(brush+beat)*.047;
     vec4 mvPosition=modelViewMatrix*vec4(k,1.);
     gl_Position=projectionMatrix*mvPosition;
     reedPoint=k;
   `),e.fragmentShader=`varying vec3 reedPoint;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=diffuseColor.rgb*(.063+pow(rim,2.)*.18);
      #include <opaque_fragment>
   `),x0(e,"reedPoint")},n}function pm(n=!0){let{dot3:e,sheet:t,pebble:i,bake:r}=da(),s=$e(1516060),o=$e(4608296);if(t(n?76:31,n?7:4,(a,l)=>{let c=Ue*a,u=(.18+.876*l)*(1+.173*O(c*5)+.123*R(7*c)+.074*R(c*17)),f=.271*Di(1-l,2)+.057*R(Z*l)*(.56+.49*R(c*9)+.188*R(c*24+l*9))-.056*Di(l,9),h=s.clone().lerp(o,Y(.31,.77,l)).multiplyScalar(.631+.199*O(c*8.4+l*9.34));e(w(u*O(c),f,u*R(c)),h,0,1)}),n)for(let a=0;a<109;a++){let l=a*2.399,c=.606+.431*R(3.9*a)**2,u=.017+.031*O(6.676*a)**2,f=O(l)*c,h=R(l)*c;i(f,.008+.028*(1-c),h,u,u*.678,.81*u,$e(a%3?5136693:3156522),0,1);let p=a*3.272;for(let x=0;x<4;x++){let y=p+x*1.873,g=w(f+.033*R(y),.004,h+.033*O(y)),m=g.clone().add(w(.049*R(y),.056+.067*R(3*p+x)**2,.049*O(y))),v=$e(x%3?5011755:9737266);t(2,1,(_,b)=>{let E=g.clone().lerp(m,_*_);E.y+=.037*R(_*Z);let S=(b-.5)*(.022-.019*_);E.x+=S*O(y),E.z-=S*R(y),e(E,v.clone().multiplyScalar(.164+.73*_))})}}return r()}function mm(n=!0){let{dot3:e,sheet:t,thread:i,pebble:r,bake:s}=da(),o=$e(12620105),a=$e(6039060),l=$e(16761182),c=$e(15590086),u=$e(13121046),f=(h,p=0,x=0)=>{let y=h*Ue,g=.405+.012*O(5*y)+.016*R(3*y)+p,m=.81+.089*O(y*4)+x;return w(.043+R(y)*g,m,-.178+O(y)*g)};for(let h=0;h<(n?3:1);h++){let p=x=>Ue*(x*21+h/3);i(x=>n?f(x,.019*O(p(x)),.019*R(p(x))):f(x),n?168:53,5,n?.0187:.037,(x,y)=>o.clone().lerp(l,.21*h+.13*R(y)))}if(n)for(let h of Ae)i(p=>f(p,.012,h*.042),92,4,.0068,u);for(let h=0;h<8;h++){let p=h/8,x=Ue*p,y=w(O(x),0,-R(x)),g=w(R(x),0,O(x)),m=f(p,.037);if(n)for(let v of[-1,0,1]){let _=m.clone().addScaledVector(y,v*.014);i(b=>_.clone().addScaledVector(Pi,.059*O(Ue*b)).addScaledVector(g,.021*R(Ue*b)-.018),10,4,.008,v?a:l)}if(h%2===1)for(let v=0;v<5;v++){let _=m.clone().addScaledVector(Pi,-.042-.048*v).addScaledVector(g,.032*v).addScaledVector(y,v%2?.017:-.017);t(1,1,(b,E)=>{let S=_.clone().addScaledVector(Pi,-b*.058).addScaledVector(g,b*.033).addScaledVector(y,(E-.5)*.056+b*.034*(v%2?-1:1));e(S,c.clone().multiplyScalar(v%2?.66:.97))})}else{let v=m.clone().addScaledVector(g,.037).addScaledVector(Pi,-.119);i(_=>m.clone().lerp(v,_),3,5,.012,a),r(...v.toArray(),.036,.05,.036,l);for(let _ of n?[-4,-3,-2,-1,0,1,2,3,4]:[0])i(b=>v.clone().addScaledVector(Pi,-.038-.184*b).addScaledVector(g,.081*b).addScaledVector(y,_*(.003+.006*b)),2,3,b=>n?.005-.002*b:.019+.012*b,!n||_%3?u:l)}}return s()}var S0=[];function x4(){for(let n of S0){let{high:e,low:t,markers:i,visibleFrom:r}=n,s=!n.primed;for(let o of i){let a=(d.x-o.x)**2+(d.z-o.z)**2<(o.near?r+2:r)**2;a!==o.near&&(o.near=a,s=!0)}if(s){n.primed=!0,e.count=t.count=0;for(let{matrix:o,near:a}of i){let l=a?e:t;l.setMatrixAt(l.count++,o)}for(let o of[t,e])o.visible=!!o.count,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),o.boundingSphere.radius+=.364)}}}function Dd(n,e,t,i,r=!1){let s=new an(n,t,i.length),o=new an(e,t,i.length);for(let l of[s,o])l.receiveShadow=!0,l.layers.set(1),l.count=0,l.visible=!1,ke.add(l);if(r){let l=new an(e,t,i.length);l.layers.set(3),i.forEach((c,u)=>l.setMatrixAt(u,c)),l.computeBoundingSphere(),ke.add(l)}let a=i.map(l=>({x:l.elements[12],z:l.elements[14],matrix:l,near:!1}));S0.push({high:s,low:o,markers:a,visibleFrom:r?13:10,primed:!1})}function y4(){let n=Pe(16777215,.627,.17,{vertexColors:!0,side:mt});n.onBeforeCompile=c=>{c.uniforms.naturalMap={value:zr},c.uniforms.lichen={value:_0},c.vertexShader=`varying vec3 cordPoint;varying float naturalDye;
`+c.vertexShader.replace("#include <project_vertex>",`
      cordPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
      naturalDye=uv.y;
      #include <project_vertex>
    `),c.fragmentShader=`uniform sampler2D naturalMap,lichen;varying vec3 cordPoint;varying float naturalDye;
`+c.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 fleck=texture2D(naturalMap,(cordPoint.xz+cordPoint.y*.78)*2.52).rgb;
      vec4 field=texture2D(lichen,cordPoint.xz*1.021+fleck.r*.122);
      vec3 earth=texture2D(naturalMap,cordPoint.zx*.827).rgb;
      float moss=smoothstep(.183,.57,earth.r*1.638+field.g*.61+fleck.g);
      float crumb=.023+.181*field.r+fleck.r*2.52;
      vec3 dirt=vec3(.147,.084,.032)*(.21+earth.g);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.823+.684*fleck.r),mix(dirt,diffuseColor.rgb,moss)*crumb,naturalDye);
      diffuseColor.rgb+=naturalDye*vec3(.038,.041,.002)*smoothstep(.643,.89,field.b);
    `),x0(c,"cordPoint")};let e=[],t=M0(Pe(16777215,.694,.023)),i=new Map,r=[eu(!1),eu(!0),dm()],s=[eu(!1,!1),eu(!0,!1),dm(!1)],o=6120677,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function l(c,u,f,h,p,x){let y=c*1e3+kt((u+38)/18)+8*kt((h+53)/18);i.has(y)||i.set(y,{j:c,nodes:[]});let g=p*(.926+.174*a());St.scale.set(g,p,g),St.position.set(u,f,h),St.rotation.set(.138*(a()-.5),x,.179*(a()-.5)),St.updateMatrix(),i.get(y).nodes.push(St.matrix.clone())}for(let[c,u]of qu.entries()){let f=u.r/.517;St.position.set(u.x,Tt(u.x,u.z),u.z),St.scale.setScalar(f),St.rotation.set(0,0,0),St.updateMatrix(),e.push(St.matrix.clone())}Dd(mm(),mm(!1),n,e,!0),Dd(pm(),pm(!1),n,e,!0);for(let c of li){if(c.kind!=="maple"&&c.kind!=="rock"||oe(c.x)>24.99||c.z>20||c.z<-46)continue;let u=c.kind==="maple",f=u?14:7;for(let h=0;h<f;h++){let p=h*2.399+c.z+(a()-.5)*.229,x=c.r+(u?.424:.192)+.443*a(),y=c.x+x*O(p),g=c.z+x*R(p),m=Tt(y,g);if(!(oe(y)<3.54||g>19.71||g<-46||g<-29.8&&g>-38||m<0&&oe(y)<6.8)&&!li.some(v=>v!==c&&(y-v.x)**2+(g-v.z)**2<(v.r+.139)**2))if(h%2===0&&u||h===3&&!u){let v=y<-10?1:0;l(v,y,m,g,.621+.532*a(),p),h%4===0&&l(v,y+.155*R(p),m,g-.155*O(p),.538+.236*a(),p+1.566)}else l(2,y,m,g,.73+a()*.58,p)}}for(let{j:c,nodes:u}of i.values())Dd(r[c],s[c],t,u)}var li=[],w0=[];var Yu=[];var Tl=[];function Tt(n,e){return e<=-30?.22+2.64*Ee((-e-30)/8):e<-26||e>=1.8||oe(n)>=9.7?.22:oe(e+8)<2.06||oe(e+21.5)<1.76?.122:oe(n)<1.51&&e<-10?.125:-.096}var qm=[];function Al(n,e,t,i,r,s=!1){qm.push({x:n,z:e,width:t,depth:i,base:r,radial:s})}function ar(n,e,t=.205){let i=99;for(let r of qm){let s=oe(n-r.x),o=oe(e-r.z);s>r.width+t||o>r.depth+t||r.radial&&s*s+o*o>(r.width+t)**2||(i=Ce(i,r.base))}return i}function ps(n,e){return ar(n,e)-1.91}function v4(n,e,t,i,r){if(r<=ps(t,i)+.012)return{x:t,z:i};let s=r<=ps(t,e)+.012,o=r<=ps(n,i)+.012;return s&&(!o||oe(t-n)>=oe(i-e))?{x:t,z:e}:o?{x:n,z:i}:{x:n,z:e}}var Ym=[];function El(n,e,t){let i=Tt(n,e);for(let r of Ym)t<r.top+.017||oe(n-r.x)>r.r+.363||oe(e-r.z)>r.r+.363||(n-r.x)**2+(e-r.z)**2<(r.r+.363)**2&&(i=ae(i,r.top+.024));return i}function ro(n,e,t,i=50,r="solid"){let s={x:n,z:e,r:t,top:Tt(n,e)+i,kind:r};(r==="lamp"||r==="rock")&&Ym.push(s),li.push(s)}function to(n,e,t,i=0){let r=29.1-t;for(let s=0;s<18;s++){let o=!1;n=Ee(n,-r,r);let a=-47.81+.346*(1-Y(5.84,6.53,oe(n)));e=Ee(e,a+t,20.1-t);for(let l of li){if(l.top<i-.018)continue;let c=n-l.x,u=e-l.z,f=t+l.r;if(oe(c)>=f||oe(u)>=f)continue;let h=c*c+u*u;if(h>=f*f-7e-7)continue;if(o=!0,h<1e-8){n+=f;continue}let p=f/bi(h)-1;n+=c*p,e+=u*p}if(!o)break}return{x:n,z:e}}function vn(n,e,t,i,r=.07,s=1.09){let o=t-n,a=i-e,l=o*o+a*a||1;for(let c of li){if(c.top<s)continue;let u=Ee(((c.x-n)*o+(c.z-e)*a)/l);if((n+u*o-c.x)**2+(e+u*a-c.z)**2<(c.r+r)**2)return!1}return!0}function _4(){let n=1209,e=Float32Array.from({length:65536},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);function t(c,u,f,h){c*=f,u*=h;let p=kt(c),x=kt(u),y=c-p,g=u-x,m=p&f-1,v=p+1&f-1,_=(x&h-1)<<8,b=(x+1&h-1)<<8,E=y*y*(3-2*y);return me(me(e[_+m],e[_+v],E),me(e[b+m],e[b+v],E),g*g*(3-2*g))}let i=512,r=1024,s=new Uint8ClampedArray(i*r*4),o=new Uint8ClampedArray(i*r*4);for(let c=0;c<r;c++)for(let u=0;u<i;u++){let f=u/i,h=c/r,p=4*(u+i*c),x=t(f,h,8,4),y=t(f,h,16,8),g=t(f,h,64,32),m=f+.048*(x-.5)+.0117*(y-.5)+.0054*(g-.5)+.0031*(t(f,h,128,64)-.5),v=t(m,h,32,8),_=t(m,h,64,16),b=t(m,h,128,64),E=t(m,h,256,128),S=1-Y(.011,.121,oe(v+.293*(_-.5)+.118*(b-.5)-.54)),T=1-Y(.006,.091,oe(_+.201*(b-.5)-.41)),C=Y(.631,.857,g*.42+t(f,h,16,32)*.37+E*.21),A=e[u*977+c*301&65535],M=130+57*(v-.5)+47*(_-.5)+42*(b-.5)+36*(E-.5)+34*(A-.5)-S*70-T*37+18*y,D=86+41*(x-.5)+.677*(M-130);s[p]=M+22*(x-.5)+C*19,s[p+1]=D+.046*M+C*44,s[p+2]=D*.66+g*16+C*35,s[p+3]=255,o[p]=o[p+1]=o[p+2]=122+62*(v-.5)+28*(_-.5)+28*(b-.5)+19*(E-.5)-S*55-T*29+18*C,o[p+3]=255}function a(c,u){let f=new ts(new Uint8Array(c.buffer),i,r);return u&&(f.colorSpace=Pn),f.anisotropy=4,f.magFilter=ri,f.minFilter=Ki,f.wrapS=f.wrapT=Us,f.generateMipmaps=!0,f.needsUpdate=!0,f}let l=Pe(12827064,.891,.012,{map:a(s,!0),bumpMap:a(o,!1),bumpScale:.032});return l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     vec3 seam=texture2D(map,vMapUv*vec2(4.,2.74)).rgb;
     float trace=texture2D(map,vMapUv.yx*vec2(12.,17.)).r;
     diffuseColor.rgb*=clamp(.646+1.141*seam.r+.503*trace,.684,1.34);
   `)},l}function Ld(n,e,t,i,r,s){let o=new _r(e),{normals:a,binormals:l}=o.computeFrenetFrames(i,!1),c=o.getSpacedPoints(i),u=[],f=[],h=[],p=r+1,x=o.getLength(),y=w(),g=s*.364413,m=me(2.78,1.67,Ee(t[0]*2));for(let E=0;E<=i;E++){let S=E/i,T=S*(t.length-1),C=Ce(kt(T),t.length-2),A=me(t[C],t[C+1],T-C);for(let M=0;M<=r;M++){let D=Ue*M/r,z=1+.101*R(D*5+s+S*2.7)+.042*R(7*D-S*5+s)+.032*R(3*D+S*15.3);if(D+=.093*R(S*3.1+s)+.097*S,y.copy(c[E]).addScaledVector(a[E],A*z*O(D)).addScaledVector(l[E],A*z*R(D)),u.push(y.x,y.y,y.z),h.push(g+M/r*(t[0]>.4?2:1),g+S*x/m),E&&M){let P=E*p+M;f.push(P-p-1,P-p,P,P-p-1,P,P-1)}}}let v=new Mt;v.setAttribute("position",new Ge(u,3)),v.setAttribute("uv",new Ge(h,2)),v.setIndex(f),v.computeVertexNormals();let _=v.attributes.normal,b=w();for(let E=0;E<=i;E++){let S=E*p,T=S+r;y.fromBufferAttribute(_,S).add(b.fromBufferAttribute(_,T)).normalize(),_.setXYZ(S,y.x,y.y,y.z),_.setXYZ(T,y.x,y.y,y.z)}Le(n,v,gu)}var jm=[],St=new nn,_s=new Qn,b4=new br(1,0),gu=_4(),M4=Pe(7349529,.49,.21),ww=Pe(12620385,.67,.23);function Mn(n,e,t=!0,i=ke){let r=[];return jm.push(()=>{if(!r.length)return;let s=new Map;for(let o of r){let a=o[0].elements,l=r.length>900?kt(a[12]/13)+32*kt(a[14]/13):0;s.has(l)||s.set(l,[]),s.get(l).push(o)}for(let o of s.values()){let a=new an(n,e,o.length);for(let[l,[c,u]]of o.entries())a.setMatrixAt(l,c),u!=null&&a.setColorAt(l,$e(u));e===Iu&&(e0.push(a),a.boundingSphere=null),a.castShadow=t,a.receiveShadow=!0,i.add(a),a.computeBoundingSphere(),e===Iu&&(a.boundingSphere.radius+=1.24),(n===Km&&!t||e===tg||e===ng||e===ig)&&a.layers.set(1)}}),(s,o,a,l,c,u,f=0,h=0,p=0,x=null)=>{St.position.set(s,o,a),St.scale.set(l,c,u),St.rotation.set(f,h,p),St.updateMatrix(),r.push([St.matrix.clone(),x])}}var S4=l4(),hs=Ne(),w4=Mn(c4(),S4,!1,hs),T4=Pe(2827824,.83,.09),A4=Mn(_s,T4,!1),Ka=Mn(_s,ge,!1),ju=Mn(_s,M4),Zm=Mn(_s,ge),Jm=Mn(_s,Zt),E4=Mn(_s,Db,!1);function Nr(n,e,t,i,r,s,o){let a=(i-t)/s;for(let l=0;l<s;l++){let c=typeof r=="number"?r:r(l),u=t+(l+.5)*a;A4((n+e)/2,c-2.223,u,e-n,4,a);let f=n;for(let h=0;h<o;h++){let p=h===o-1?e:n+(h+1+.21*(l%2?1:-1)+Fe(-.16,.16))/o*(e-n);w4((f+p)/2,c-.131+Fe(-.006,.006),u,p-f-.014,1,a-.018,0,0,0,_i([16768958,15331323,11322583,16116694,12700891,14605268,12041674])),f=p}}}Nr(-30,30,1.8,21,.22,20,38);Nr(-30,30,-30,-26,.22,5,39);Nr(-30,30,-38,-30,n=>.22+2.64*(15.5-n)/16,16,24);Nr(-30,30,-51,-38,2.86,14,39);for(let n of Ae){Nr(n===1?9.7:-30,n===1?30:-9.7,-26,1.8,.22,27,13),Ka(n*2.83,.229,11,.027,.02,18.3),Ka(n*3.077,.229,11,.055,.021,18.3),Ka(n*9.748,.231,-12,.07,.022,27.7);for(let e=0;e<16;e++)Ka(n*3.42,.235+2.64*(e+.5)/16,-30.043-e*.5,.59,.038,.071);for(let e=0;e<20;e++)Ka(n*2.95,.244,2.63+e*.91,.134,.023,.134,0,Z/4)}Nr(-9.7,9.7,-10.06,-5.94,.122,5,13);Nr(-9.7,9.7,-23.26,-19.74,.122,4,14);Nr(-1.51,1.51,-26,-23.26,.125,3,2);Nr(-1.51,1.51,-19.74,-10.06,.125,12,2);h4(hs);d4();var C4=Zb(),gm=Gm.map(n=>Mn(n,Hm)),R4=g0.map(n=>Mn(n,C4)),P4=Mn(b4,Gu,!1),Tw=Mn(g0[1],m0,!1);function tu(n,e,t,i,r=!0){let s=Tt(n,e),o=_i(gm);if(o(n,s-.25,e,t,i,t*.91,Fe(-.105,.105),Fe(0,6.2),Fe(-.136,.136)),r){let a=Gm[gm.indexOf(o)].attributes.position,l=w(),c=-1/0;for(let u=0;u<a.count;u++)c=ae(c,l.fromBufferAttribute(a,u).applyMatrix4(St.matrix).y);ro(n,e,t*1.03,ae(.28,c-s),"rock")}for(let a=0;a<32;a++){let l=Fe(0,Ue),c=Fe(.042,.29)*Ce(t,1.68),u=Fe(.71,1.37)*t,f=n+R(l)*u,h=e+O(l)*u;P4(f,Tt(f,h)+.015,h,c,c*Fe(.36,1.05),c*Fe(.51,1.17),Fe(0,.26),l,Fe(0,.37))}}for(let n of Ae){for(let e=0;e<19;e++){let t=19.8-e*3.87,i=Fe(1.7,3.8);tu(n*(29.5+Fe(-.6,.91)),t,i,i*Fe(.67,2.5))}for(let[e,t,i,r]of[[6.2,15,2.3,3.9],[8.35,12.25,1.48,2.3],[6.94,3.23,1.75,2.76],[8.55,1.2,1.04,1.58],[11.3,-1.7,1.65,3.55],[7.95,-15.58,2.15,3.68],[7.77,-17.84,1.137,2.45],[4.47,-13.1,.68,1.52],[13.74,-26.44,2.84,5.6],[5.69,-31.2,1.728,2.41],[8.34,-34.2,2.89,6.32],[19,4.1,2.54,4.68],[21.5,6.94,1.34,1.55],[21,-16.71,2.73,3.81],[19,-13.94,1.43,2.32],[18.6,-40.7,2.314,5.66],[15.48,-44.5,1.716,3.546]])tu(n*e,t+Fe(-.511,.591),i,r*Fe(.83,1.27));for(let e=0;e<12;e++)tu(n*(1.71+2.45*e),21.22,Fe(1.35,2.11),Fe(1.42,5.37));for(let e=0;e<9;e++)tu(n*(2.89+3.36*e),-51.2,Fe(2,3.2),Fe(3.21,7.53))}for(let n=0;n<180;n++){let e=Ue*n/180,t=Fe(53,123),i=Fe(3.68,13),r=Fe(4,36)*(oe(R(e))*.8+.37);_i(R4)(R(e)*t,-.73,-t*O(e)-12,i,r,i*.61,.07,e,.11*R(e*7))}for(let n=0;n<69;n++){let e=Fe(0,Ue),t=Fe(29,88),i=Fe(.22,2.713),r=Le(ke,_i(g0),n%9?Gu:m0,R(e)*t,Fe(9,39),-t*O(e)-11);r.rotation.set(e,t,2*e),r.scale.set(i*.62,i,i*.81),r.castShadow=!1,w0.push([r,r.position.y,e])}var Aw=Rn(16764271,2);function xm(n,e,t=1){let i=Jb(n,e,t);Tl.push(i),ro(n,e,.281*t,1.52*t,"lamp"),i.userData.base=Tt(n,e)}function cl(n,e,t,i=0){let r=Ib(n,e,t,i);Yu.push({x:n,y:Tt(n,e)+3.24*t,z:e,size:t,angle:i});let s=Tt(n,e),o=(a,l,c)=>Al(n,e,(i?l:a)*t,(i?a:l)*t,s+c*t);o(2.84,.177,3.192),o(1.98,.079,2.749),o(3.43,.414,4.027);for(let a of Ae)ro(n+2*a*t*O(i),e-2*a*t*R(i),.316*t);return r}cl(0,7.24,1.56);cl(0,-25.13,1.95);cl(0,-36.64,1.36);for(let n of Ae){cl(n*13.97,-8,1.41,Z/2),cl(n*14.64,-21.5,1.289,Z/2);for(let e of[16.12,12,8.48,4.15,1.06,-3.15,-7.95,-12,-16.28,-21.56,-26.77,-29.65,-33.5,-37.72,-43.1]){let t=e>1.8?3.84:e<=-26?4.611:e===-7.95||e===-21.56?7.53:3.376;xm(n*t,e,e>1.8?1.132:e<-30?1.31:.91)}for(let e of[8.52,-2,-12.1,-19.3,-28.63,-39.55])xm(n*16.1,e,1.04)}Qb();Hb();function I4(n,e,t,i,r){let s=new Mt,o=[],a=[],l=[],c=24;for(let h=0;h<=c;h++)for(let p=0;p<=c;p++){let x=p*2/c-1,y=h*2/c-1,g=ae(oe(x),oe(y));if(o.push(i*x,2.38*(1-g)**1.62+.81*(x*y)**4,r*y),a.push(p/c,h/c),p*h>0){let m=h*(c+1)+p;l.push(m,m-c-1,m-1,m-1,m-c-1,m-c-2)}}s.setIndex(l),s.setAttribute("position",new Ge(o,3)),s.setAttribute("uv",new Ge(a,2)),s.computeVertexNormals();let u=Pe(2897222,.51,.36,{side:mt,map:zm});Le(ke,s,u,n,e,t);let f=Ne(ke,n,e,t);for(let h of Ae)for(let p of Ae){let x=(g,m,v=0)=>p<0?w(i*g,v+2.38*ae(0,1-m)**1.62+.81*(g*m)**4,h*r*m):w(h*i*m,v+2.38*ae(0,1-m)**1.62+.81*(g*m)**4,r*g),y=p<0?i:r;for(let g=-kt(y*3.1);g<=kt(y*3.1);g++){let m=g/(y*3.1),v=oe(m);v<.991&&Nt(f,g%8===0?ge:Ar,[x(m,v),x(m,.5+v*.5),x(m,1)],.067,7);let _=x(m,1.008);if(tt(f,g%3===0?ce:Zt,_.x,_.y-.043,_.z,.101,.103,.101),g%2===0){let b=x(m,1,-.28);ht(f,Wt,b.x,b.y,b.z,.231,.346,.239,.01)}}for(let g of[-.045,-.141,-.528])Nt(f,g===-.141?ge:g===-.528?Wt:Zt,Array.from({length:17},(m,v)=>x(v/8-1,1,g)),g===-.141?.056:.114,24)}for(let h of Ae)for(let p of Ae){let x=w(i*h,.806,r*p);Nt(f,ce,[w(0,2.44,0),w(i*h*.5,.85,r*p*.5),x,w(i*h*1.07,1.455,r*p*1.07)],.116,15),ye(f,ge,x,x.clone().add(w(0,-1.47,0)),.028),tt(f,Pr,x.x,-.74,x.z,.22,.33,.22),Un(f,16748852,x.x,-.76,x.z,2.41,.7)}yt(f)}var ul=Ne();for(let n of[-7,-3.6,3.6,7])for(let e of[-38.6,-43.1,-47.6]){ro(n,e,.414);let t=2.86;ye(ul,Wt,w(n,t,e),w(n,t+5.23,e),.295,.249,18);for(let i=0;i<7;i++){let r=[.094,.254,.51,.697,4.259,4.488,4.671][i];ye(ul,i%2?ge:Zt,w(n,t+r-.119,e),w(n,t+r+.063,e),i<2?.408:.316,i<2?.405:.318,12)}for(let i=0;i<3;i++)ju(n,t+4.751+i*.183,e,.842+i*.574,.193,.571+i*.21),Zm(n,t+4.631+i*.183,e,.881+i*.574,.055,.59+i*.21)}for(let n of[-38.61,-43.1,-47.6])ju(0,7.946,n,18,.563,.433),Zm(0,7.767,n,18.05,.081,.472);for(let n of[-7,7])ju(n,8.05,-43.05,.613,.509,12.41);for(let n=-8;n<=8;n++){let e=n*.99;E4(e,5.174,-48.18,.941,4.13,.098),ju(e+.48,5.263,-48.01,.115,4.681,.28);for(let t=0;t<3;t++)Jm(e-.249+t*.235,5.137,-48.049,.038,4.084,.092)}for(let n=0;n<10;n++)Jm(0,3.32+n*.434,-47.947,17.4,.052,.098);for(let n of[-7.8,-5.15,5.15,7.8]){Al(n,-38.1,.351,.351,5.817,!0);let e=Ne(ul,n,6.41,-38.1);ye(e,ge,w(0,0,0),w(0,1.5,0),.026),tt(e,Rb,0,0,0,.313,.529,.313);for(let t of Ae)ye(e,Zt,w(0,.448*t,0),w(0,.55*t,0),.215);for(let t=-3;t<=3;t++)Jt(e,Wt,0,t*.108,0,.315*bi(1-t*t*.04),.009).rotation.x=Z/2;Un(ul,16738601,n,6.4,-37.93,2.21,.56),yt(e)}yt(ul);I4(0,8.331,-43,9.808,6.223);Al(0,-45.37,1.486,1.486,5.436,!0);Al(0,-43,9.842,6.227,7.648);var Pu=Ne(ke,0,7.902,-45.37),D4=Pe(8872258,.421,.671,{normalMap:zi,normalScale:new ve(.143,.143),side:mt}),nu=Pe(2114373,.587,.656,{normalMap:zi,normalScale:new ve(.112,.112)});function L4(){let n=Ne(Pu,0,-.984,0),e=[[.07,.606],[.625,.574],[.748,.412],[.76,.281],[.766,.132],[.795,.071],[.867,-.786],[.942,-.956],[.979,-1.082],[1.046,-1.137],[1.045,-1.241],[.965,-1.266],[.863,-1.228],[.846,-1.115],[.793,-.959],[.717,-.786],[.665,.111],[.486,.31],[.072,.317]];Le(n,new Oa(e.map(([t,i])=>new ve(t,i)),64),D4),tt(n,nu,0,.423,0,.715,.31,.715);for(let[t,i,r,s]of[[.556,.68,.038,ce],[.436,.734,.019,ge],[.279,.768,.024,ce],[.089,.789,.025,ge],[-.021,.803,.012,ce],[-.645,.861,.031,nu],[-.719,.871,.013,ce],[-.784,.88,.018,ge],[-.992,.96,.029,ce],[-1.056,.986,.012,ge],[-1.166,1.043,.022,ce],[-1.249,1,.022,ce],[-1.236,.863,.015,ge]])Jt(n,s,0,t,0,i,r).rotation.x=Z/2;ye(n,ge,w(0,.945,0),w(0,-.567,0),.102,.067),tt(n,nu,0,-.754,0,.202,.274,.202),Jt(n,ce,0,-.832,0,.196,.018).rotation.x=Z/2;for(let t of Ae)Jt(n,ce,.184*t,.755,0,.181,.036),Jt(n,ge,.184*t,.755,0,.127,.016);for(let t=0;t<24;t++){let i=Ue*t/24,r=(a,l,c)=>w(c*R(a),l,c*O(a)),s=(a,l)=>r(i,a,l);ye(n,ge,s(.064,.792),s(-.622,.867),.016,.016,7);for(let a=0;a<3;a++){if(t%6===0)continue;let l=i+Z/24,c=.834+.017*a,u=tt(n,a===1?ce:ge,...r(l,-.118-.174*a,c).toArray(),.051,.055,.051)}for(let a of Ae)ye(n,ge,s(-.963,.939),r(i+a*Z/24,-.811,.899),.011,.012,6);if(tt(n,ce,...s(.169,.774).toArray(),.026,.028,.026),t%6!==0)continue;let o=Ne(n,...s(-.348,.846).toArray());o.rotation.y=i,ye(o,nu,w(0,0,-.044),w(0,0,.037),.253,.237,32);for(let a of[.225,.169,.069])Jt(o,ce,0,0,.044,a,.009);for(let a=0;a<12;a++){let l=Ue*a/12,c=Le(o,new ln,a%2?ge:ce,.117*R(l),.117*O(l),.051);c.scale.set(.028,.046,.017),c.rotation.z=-l}tt(o,ce,0,0,.037,.061,.061,.047),yt(o)}yt(n),Pu.traverse(t=>t.castShadow=!1)}L4();for(let n of Ae){for(let[e,t,i,r]of[[11.7,-35.2,2.72,5],[16,-47,2.35,4],[23.25,10,2.14,4],[24,-25,2.417,5],[24.23,-4.53,1.9,3],[28,-40,1.98,5]]){let s=om(n*e,t,i,r);s.position.y=Tt(e,t)-.06,s.rotation.y=.138*n,ro(n*e,t,i*1.69)}for(let e=0;e<9;e+=2){let t=Z*e/9+.104,i=-15-64*O(t),r=n*58*R(t),s=om(r,i,Fe(1.63,3.11),3+e%3);s.position.y=Fe(-1.71,2)}}var Cl=Ne(ke,0,7,-76);for(let n=0;n<3;n++)Jt(Cl,n===2?ge:Ar,0,0,0,32+1.6*n,n===2?.073:.46);for(let n=0;n<195;n++){let e=Ue*n/195;ht(Cl,n%3?ge:Pr,33*R(e),33*O(e),0,.213,n%3?1.694:2.79,.188,.011).rotation.z=-e}yt(Cl);var Km=m4(),z4=Mn(new is(.63,1,1,5),Pe(6582581,.9,.03),!1),T0=Pe(16775920,.91,.01,{side:mt}),U4=Mn(Km,M0(Pe(16777215,.873,.042)),!1),ms=Array.from({length:4},()=>new Dt(0,0,9,0)),xu=ms.map(()=>new ve(0,-1)),$m={value:ms[0]};function so(n=1){for(let e=3;e>0;e--)ms[e].copy(ms[e-1]),xu[e].copy(xu[e-1]);ms[0].set(d.x,d.z,0,n),xu[0].set(R(d.yaw),-O(d.yaw))}var Iu=T0.clone();Iu.onBeforeCompile=n=>{n.uniforms.windTime=io,n.uniforms.strikeWind={value:ms},n.uniforms.windDir={value:xu},n.vertexShader=`
   uniform float windTime;
   uniform vec4 strikeWind[4];
   uniform vec2 windDir[4];
   varying vec2 veinXY;
   varying float emberSide;
   mat2 twistLeaf(float a){
     float c=cos(a),s=sin(a);
     return mat2(c,s,-s,c);
   }
 `+n.vertexShader.replace("#include <project_vertex>",`
   vec3 locus=instanceMatrix[3].xyz;
   vec3 local=mat3(instanceMatrix)*transformed;
   veinXY=transformed.xy;
   float root=locus.z< -30.? .22+2.64*clamp((-locus.z-30.)/8.,0.,1.):.22;
   float h=locus.y-root;
   vec3 push=vec3(0.);
   float roll=0.,yaw=0.;
   float r=fract(locus.x*109.31-locus.z*83.24);
   if(h>1.){
    float w=windTime*1.14+locus.x*.63+locus.z*.416;
    float fan=sin(w)*.084+sin(w*.472+windTime*.33)*.036;
    float gust=sin(w*1.44+windTime*3.1+locus.x*1.47+locus.y*1.71);
    float taper=smoothstep(.72,4.7,h);
    push=taper*fan*vec3(1.,.44,.22);
    roll=taper*(.296*gust+.092*sin(w+r*3.));
    yaw=taper*(.143*gust+fan);
   }else{
    for(int i=0;i<4;i++){
     vec4 wave=strikeWind[i];
     if(wave.z>=1.12)continue;
     vec2 delta=locus.xz-wave.xy;
     float gap=length(delta);
     if(gap>3.9)continue;
     float t=clamp((wave.z-gap*.034)*(1.12+.32*r),0.,1.);
     float lift=sin(t*3.14159265)*(1.-smoothstep(.72,3.8,gap))*wave.w;
     lift*=.42+.58*smoothstep(-.8,.7,dot(delta,windDir[i]));
     push.y+=lift*(.395+.636*r);
     push.xz+=lift*(.178*delta+.381*windDir[i]+.16*vec2(sin(t*4.+r),cos(t*6.+r)));
     roll+=lift*(2.33+sin(t*6.28+r)*1.246);
     yaw+=lift*(.78+cos(t*5.7+r*6.)*1.48);
    }
    push.y=1.48*(1.-exp(-push.y*.858));
   }
   // Rotate an already scaled vertex about its own centre. Local shape
   // coordinates are unit sized and must never be added as world metres.
   local.xy=twistLeaf(roll)*local.xy;
   local.xz=twistLeaf(yaw)*local.xz;
   emberSide=.94+.091*sin(roll*1.6)+.102*r;
   vec4 planted=vec4(locus+local+push,1.);
   vec4 mvPosition=modelViewMatrix*planted;
   gl_Position=projectionMatrix*mvPosition;
 `),n.fragmentShader=`varying vec2 veinXY; varying float emberSide;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 xy=vec2(abs(veinXY.x),veinXY.y);
   float aa=clamp(length(fwidth(veinXY))*.47,.005,.14);
   float width=min(xy.x,min(abs(xy.y-1.42*xy.x+.061),min(abs(xy.y-.411*xy.x+.067),abs(xy.y+.187*xy.x+.089))));
   float vein=1.-smoothstep(.002,.011+aa,width);
   float closeLeaf=1.-smoothstep(.018,.062,aa);
   float fade=smoothstep(.03,.604,length(xy));
   diffuseColor.rgb*=emberSide*(.73+.239*veinXY.y+.152*smoothstep(-.103,.054,veinXY.x)+.211*fade);
   diffuseColor.rgb+=vec3(.09,.021,.001)*closeLeaf*fade;
   diffuseColor.rgb+=closeLeaf*vein*vec3(.18,.048,.007);
 `)};var A0=new er;A0.moveTo(0,-.394);for(let[n,e]of[[-.524,-.197],[-.317,.017],[-.488,.291],[-.152,.208],[0,.695],[.18,.207],[.547,.23],[.327,-.02],[.473,-.227]])A0.lineTo(n,e);var Qm=new Go(A0),e0=[],E0=new er;E0.moveTo(-.044,-.481);for(let n of[[-.152,-.199],[-.493,-.212],[-.334,-.057],[-.612,.133],[-.248,.123],[-.339,.465],[-.099,.279],[0,.695],[.153,.204],[.393,.381],[.238,.131],[.61,.14],[.373,-.104],[.491,-.242],[.11,-.185],[.04,-.487]])E0.lineTo(...n);function N4(n){let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t);e.setZ(t,.174*i*i+.123*r*r-.024*r+.046*i)}return n.computeVertexNormals(),n}function F4(){let n=[];for(let e=0;e<8;e++){let t=e*2.39996323+.1,i=Qm.clone(),r=i.attributes.position,s=[],o=e===7?.13:.586+.166*O(2.84*e),a=.866+.19*R(e*1.77);for(let l=0;l<r.count;l++){let c=r.getX(l),u=r.getY(l),f=.372*u*u+.781*c*c+.24*R(e)*c;r.setXYZ(l,c*a,u*a,.131+f);let h=.78+.133*R(e*5.13)+.18*u;s.push(h,h*(1.062+.211*R(e)),h)}i.setAttribute("color",new Ge(s,3)),i.rotateX(-1.36+.368*R(e*7.714)),i.rotateY(-t),i.translate(o*R(t),.33*R(e*4.156),-o*O(t)),i.computeVertexNormals(),n.push(i)}return os(n)}var eg=T0.clone();eg.vertexColors=!0;var k4=Mn(F4(),eg),Rl=N4(new Go(E0)),t0=Mn(Rl,Iu,!1),B4=Ne(),C0=[10624017,16664338,14620678,11799303,16743444,13578253],O4=[15231344,16758937,13977419,16750971,15558229],V4=[2374444,5651995,6977058,2447176,3231031],R0=[];function G4(n,e,t=1,i=!1){let r=Tt(n,e),s=Ne(B4,n,r,e),o=n<0?-1:1,a=i?O4:C0;s.scale.setScalar(t),ro(n,e,t*.517,50,"maple"),qu.push(li.at(-1));let l=[w(0,-.344,0),w(.06,.68,-.197),w(-.211*o,1.53,.031),w(.075,2.361,.07),w(.16,3.19,.25),w(.46,4.177,.513)];Ld(s,l,[.531,.32,.282,.204,.123,.009],23,23,e);for(let c=0;c<9;c++){let u=c*2.39+e,f=Fe(1.14,2.893)*(1-.038*c),h=Fe(2.87,3.565)+c*.242,p=w(O(u)*f,h,R(u)*f),x=p.clone().multiplyScalar(.69);x.y=h-.66;let y=l[2+kt(c/3)],g=y.clone().lerp(x,.417);g.y-=.162,g.x+=.145*R(u),g.z-=.118*O(u),Ld(s,[y,g,x,p,p.clone().multiplyScalar(1.068)],[.174,.116,.075,.039,.001],10,10,u);for(let C=0;C<5;C++){let A=w(R(u+C)*1.17,.212*R(C),O(u+C)*1.17),M=p.clone().lerp(x,.34),D=p.clone().add(A),z=M.clone().lerp(D,.568);z.x+=.122*R(c+C*2.7),z.y+=.113*O(u+C),ye(s,gu,M,z,.031,.023,5),ye(s,gu,z,D,.023,.004,5);let P=z.clone().lerp(D,.62);P.y+=.137,P.z+=.267*R(c+C),ye(s,gu,z,P,.014,.003,4)}let m=w(.014,.381,-.067),v=w(.61*O(u),.084+.044*R(u*6.2),.61*R(u)),_=w(.232*O(u),.245,.232*R(u)-.107),b=1.071+.149*R(3.2*u);Ld(s,[m,_,v,w(b*O(u),-.142,b*R(u))],[.181,.163,.114,.019],7,9,u+5.23);let E=n+p.x*t,S=r+p.y*t,T=e+p.z*t;R0.push({x:E,z:T,r:1.817*t+.41});for(let C=0;C<10;C++){let A=Fe(-1.11,1.11),M=Fe(-1.02,1.02);k4(E+t*A,S+t*Fe(-.234,.324),T+t*M,t*Fe(.26,.677),t*Fe(.11,.33),t*Fe(.32,.68),.2*M,u+.11*C,.18*A,_i(a))}for(let C=0;C<166;C++){let A=Fe(.169,.382)*t,M=Fe(0,Ue),D=Fe(.16,1.776)*t;t0(E+R(M)*D,S+Fe(-.523,.53)*t,T+O(M)*D,A,A,A,Fe(-1.87,.27),M,Fe(-2,2),_i(a))}}yt(s);for(let c=0;c<236;c++){let u=Fe(0,6.28),f=Fe(.66,6.02),h=Fe(.043,.142),p=n+R(u)*f,x=e+O(u)*f;t0(p,ae(.012,Tt(p,x)+.014)+Fe(.001,.008),x,h,h,h,-1.54,Fe(-.057,.057),u,_i(a))}}for(let[n,e,t]of[[-5.49,10.32,1.551],[5.49,7.176,1.27],[-7.67,-4.01,1.441],[9.677,-11.33,1.47],[-11.228,-18.485,1.193],[6.006,-19.36,1.14],[-9.5,-25.5,1.912],[9.611,-28.413,1.344],[-19.235,-4.584,1.47],[20.54,-8.234,1.421],[-14.43,6.78,1.31],[12.1,14.321,1.666],[15.09,-36.57,1.65],[-12.52,-41.41,1.53],[-4.5,18.912,1.16],[7.571,19.254,1.09]])G4(n,e,t,n<-10);for(let n of li)if(!(n.r<.37||n.z<-30&&oe(n.x)<8))for(let e=0;e<71;e++){let t=Fe(0,Ue),i=n.r+Fe(-.182,.79),r=n.x+i*O(t),s=n.z+i*R(t),o=Tt(r,s),a=Fe(.049,.416),l=Fe(-.395,.395),c=Fe(-.64,.64),u=_i(V4);if(e%3===0&&oe(r)<26&&oe(r)>3.96&&s<19.92&&s>-45.8){let f=Ce(.277,a);U4(r,o+f*.36,s,.014,f*.491,.02,l,t,c,u)}}for(let n=0;n<260;n++){let e=Fe(0,Ue),t=Fe(1.124,8.36),i=Fe(.038,.133);t0(O(e)*t,ae(.015,Tt(O(e)*t,10+R(e)*t)+.022),10+R(e)*t,i,i,i,-1.546,.033,e,_i(C0))}var tg=M0(Pe(16777215,.82,.046,{side:mt})),ng=Pe(16767946,.49,.032,{side:mt});function H4(){let n=new Mt;return n.setAttribute("position",new Ge([0,0,0,-.18,.31,.05,.18,.31,.05,0,.39,.117,-.128,.681,.191,.128,.681,.191,0,.72,.272,0,.892,.546],3)),n.setIndex([0,2,3,3,1,0,3,2,5,5,6,3,3,6,4,4,1,3,4,6,7,7,6,5]),n.computeVertexNormals(),n}var W4=H4(),X4=Mn(g4(),tg,!1),zd=Mn(W4,ng,!1),ig=Pe(1052179,.8,.01,{transparent:!0,opacity:.754,depthWrite:!1,map:Ur}),q4=Mn(new Dn(1,1),ig,!1),Y4=[4805405,9677110,1792825,6981923,5280591,2508079,11250352];for(let n of li){if(oe(n.x)>27||n.z>20||n.z<-46||n.r>=3.12)continue;let e=Tt(n.x,n.z);if(e>=0&&n.z>=-30&&q4(n.x,e+.016,n.z,n.r*5.5,5.16*n.r,1,-Z/2),!(n.r<.52||n.z<-31&&oe(n.x)<10))for(let t=0;t<16;t++){let i=Fe(0,Ue),r=n.r+Fe(.03,.604),s=n.x+O(i)*r,o=n.z+R(i)*r,a=Tt(s,o);if(a<0||oe(s)<3.15||o<-29.8&&o>-38)continue;let l=Fe(.17,.61);for(let c=0;c<8;c++){let u=l*Fe(.55,1.24);X4(s,a-.014,o,u*Fe(.32,.68),u,u,Fe(-.54,.59),i+c*2.39,Fe(-.57,.47),_i(Y4))}if(t%4===0){let c=.08+l,u=Fe()>.214?[16732185,15601680,16745515]:[16768728,16770758,16751790];z4(s,a+c*.5,o,.006,c,.006,0,i,0);let f=a+c;for(let h=0;h<8;h++)zd(s,f,o,.137,.072,.126,.213,i+h*.785,.16,_i(u));zd(s,f+.029,o,.057,.056,.049,.12,-i,.4,16766260),zd(s,f+.017,o,.077,.076,.061,.17,i,-.53,16764482)}}}for(let n of Ae){let e=Ne(ke,n*5.32,7.68,-45.45);ye(e,ge,w(-1.27,0,0),w(1.27,0,0),.052);let t=Pe(8393749,.62,.08,{side:mt});Dr(t,1);for(let i=0;i<2;i++){let r=i===0?-1:1,s=new Dn(.917,3.83,20,20),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getY(a);o.setZ(a,.04*R((l+.15)*14)+.016*O(c*2.6-l*7)),o.setY(a,c+ae(0,-c-1.42)*.62*oe(l)*2)}s.computeVertexNormals(),Le(e,s,t,r*.473,-1.92,0),ye(e,ce,w(r*.881,-.037,.068),w(r*.881,-3.52,.066),.019);for(let a=0;a<4;a++)tt(e,ce,r*(.134+.213*a),-.16,.061,.031,.031,.025)}for(let i of[.49,.577])Jt(e,ge,0,-1.281,.081,i,.022);for(let i=0;i<16;i++){let r=i*Z/8,s=Le(e,new ln(1),ce,.71*O(r),-1.281+.71*R(r),.101);s.scale.set(i%4?.086:.174,.034,.023),s.rotation.z=r}for(let i of Ae)ht(e,ce,0,-1.281,.078,.073,.761,.02).rotation.z=i*.745;for(let i=0;i<5;i++)ht(e,ge,0,-2.16-i*.246,.077,.11-i*.012,.11-i*.012,.032).rotation.z=.785;yt(e)}y4();for(let n of jm)n();var no=new an(Rl,T0,324),n0=[];for(let n=0;n<no.count;n++)n0.push([Fe(-26,26),Fe(-45,20),Fe(0,12),Fe(.047,.149)]),no.setColorAt(n,$e(_i(C0)));no.layers.set(1);no.frustumCulled=!1;ke.add(no);var j4=new Set([Xs,hi,Cl,Pu,...w0.map(n=>n[0])]);ke.traverse(n=>{n!==ke&&!j4.has(n)&&(n.updateMatrix(),n.matrixAutoUpdate=!1)});function Z4(n){Wb(n),x4(),Xm.value.set(d.x,d.z,d.y,(1-Y(.21,1.44,d.y-Tt(d.x,d.z)))*(.526+.474*d.moving));for(let e=0;e<n0.length;e++){let[t,i,r,s]=n0[e],o=n*(.66+.079*(e%9))+r;St.position.set(t+R(o*.54)*1.6,ae(0,Tt(t,i))+8.5-o%9,i+1.63*O(o*.651)),St.rotation.set(o*2,o*1.45,o*.27),St.scale.setScalar(s),St.updateMatrix(),no.setMatrixAt(e,St.matrix)}no.instanceMatrix.needsUpdate=!0;for(let[e,t,i]of w0)e.position.y=t+.21*R(i+.37*n),e.rotation.y=i+.032*n;e4(n),Cl.rotation.z=.157+.006*n,io.value=n;for(let e of oa)e.z=Ce(30,e.z+0)}function ym(n=!1){let{ball:e,tube:t,rod:i,ring:r}=n?Sl:vs,s=Ne(),o=[[-3.47,.062,.105,-.121],[-3.404,.338,.239,-.095],[-3.21,.566,.449,-.032],[-2.793,.797,.676,.015],[-2.23,.971,.865,.013],[-1.636,1.097,.986,.042],[-.95,1.131,1.072,.061],[0,1.091,1.105,.056],[.86,.977,1.062,.043],[1.681,.742,.901,.019],[2.43,.523,.703,-.052],[3.17,.348,.467,-.115],[3.77,.22,.276,-.131],[4.32,.161,.228,-.127],[4.61,.043,.144,-.091]];function a(D,z,P=0){let I=0;for(;I<o.length-2&&D>o[I+1][0];)I++;let U=o[I],F=o[I+1],B=Ee((D-U[0])/(F[0]-U[0]));return w(R(z)*(me(U[1],F[1],B)+P),O(z)*(me(U[2],F[2],B)+P)+me(U[3],F[3],B),D)}let l=Pe(13074994,.333,.69),c=Pe(16764271,.226,.59),u=Pe(16768942,.413,.303),f=Pe(11281427,.37,.31),h=Pe(332578,.139,.419),p=Rn(16757566,2.4),x=Rn(12779519,1.91),y=Pe(16777215,.404,.239,{vertexColors:!0,side:mt}),g=Pe(16777215,.492,.195,{vertexColors:!0,side:mt,emissive:3281159,emissiveIntensity:.39}),m=$e(1324372),v=$e(16772308),_=$e(12529942),b=$e(16745499);function E(D,z){let P=R(z),I=O(z),U=R(2.42*D+2.74*P)+.58*O(4.5*P+1.6*D+.84)+.38*R(7.46*D+5*I),F=v.clone();if(I>-.54&&U>.163&&F.lerp(_,Y(.063,.514,U)),I>-.477&&U<-.522&&F.lerp(m,Y(.46,.817,-U)),D<-1.755){F=v.clone();let B=(D+2.507)**2*2.35+P*P*4.178;I>0&&F.lerp(_,1-Y(.834,1.08,B)),oe(P)>.41&&F.lerp(b,.24*Y(.12,.65,I))}return F.multiplyScalar(.84+.104*O(z*8+D*13)+.061*R(31*z-6*D))}function S(D){let z=[],P=[],I=[],U=[];return{patch(F,B,X){for(let j=0;j<=B;j++)for(let H=0;H<=F;H++){let[J,ie]=X(H/F,j/B),V=z.length/3;z.push(J.x,J.y,J.z),P.push(ie.r,ie.g,ie.b),I.push(H/F,j/B),H*j>0&&U.push(V-F-2,V-F-1,V-1,V-1,V-F-1,V)}},finish(){let F=new Mt;for(let[B,X,j]of[["position",z,3],["color",P,3],["uv",I,2]])F.setAttribute(B,new Ge(X,j));F.setIndex(U),F.computeVertexNormals(),Le(s,F,D)}}}let T=S(y);if(T.patch(n?23:58,n?25:62,(D,z)=>{let P=D*Ue,I=me(-3.47,4.61,z);return[a(I,P),E(I,P).multiplyScalar(n||I<-1.68?1:.42)]}),!n)for(let D=0;D<20;D++){let z=-1.873+D*.292,P=26-kt(ae(D-9,0)*1.44);for(let I=0;I<P;I++){let U=Ue*(I+D%2*.5)/P,F=E(z+.23,U);T.patch(6,5,(B,X)=>{let j=2*B-1,H=U+j*Z/P*1.14,J=.339+.133*(1-j*j),ie=.018+.031*X+.023*(1-j*j)*R(X*Z),V=F.clone().multiplyScalar((.54+.53*X)*(1-.24*j*j));return X===1&&V.lerp(b,.361).lerp(v,.19),[a(z+X*J,H,ie),V]})}}T.finish();let C=S(g);function A(D,z,P=!0){C.patch(n?z*2:z*5,n?6:12,(I,U)=>{let F=Di(.5+.5*O(I*z*Ue),4),B=U*(.966+.034*F),X=(P?_:m).clone().lerp(P?b:$e(2791354),Y(.21,.851,B));return X.lerp(v,.67*F+.24*Y(.83,.99,B)),U===1&&X.copy(v),[D(I,B),X]});for(let I=0;I<=z;I+=n?6:2){let U=I/z;t(s,I===0||I===z?c:l,Array.from({length:6},(F,B)=>D(U,B/5)),I===0||I===z?.024:.011,9)}}for(let D of Ae){A((I,U)=>w(D*(.89+(.446+.34*I)*R(U*Z)+U*(2.84-1.42*I)),-.309+U*(.338+.318*R(I*Z+U*3.1))+.33*U*U,-1.861+1.337*I+U*(1.546+1.1*I+1.051*R(Z*I))),12),A((I,U)=>w(D*(.52+U*(1.278-.755*I)),-.363-.42*U+.105*R(U*4.98),1.571+.711*I+U*(1.448+.468*R(I*Z))),6,!1),A((I,U)=>w(D*(.113+U*(1.43-1.25*I)+.2*R(Z*U)),-.106+.128*O(Z*I)+U*(.927-.368*I)*D,3.974+.405*I+U*(2.86-1.743*I+.421*R(Z*I))),10);for(let I=0;I<3;I++)t(s,[c,f,l][I],Array.from({length:9},(U,F)=>{let B=F/8;return a(-2.01+.344*R(B*Z)-.116*I,D*(.376+B*1.763),.061-.007*I)}),I===1?.051:.029,17);let z=a(-2.85,D*1.081),P=Ne(s,...z.toArray());P.rotation.y=D*2.121,P.rotation.x=-.476,e(P,f,0,0,0,.273,.242,.077);for(let[I,U,F]of[[.217,.033,c],[.17,.024,h],[.149,.019,p]])r(P,F,0,0,.067,I,U);e(P,l,0,0,.061,.137,.137,.114),e(P,h,0,0,.113,.108,.103,.109),e(P,x,-.046*D,.051,.208,.032,.032,.019),yt(P);for(let I=0;I<8;I++){let U=a(-3.003+.081*I,D*(.865-.071*R(I*Z/7)),.036);e(s,c,...U.toArray(),.039,.042,.049)}for(let I=0;I<2;I++){let U=F=>w(D*(.317+F*(I?1.41:1.75)+.219*R(F*6.28)),.057-.12*I+(I?.59:-.235)*F+.196*R(F*5.41),-3.399-.39*R(F*Z)+F*F*(I?1.02:2.55));t(s,I?c:l,Array.from({length:9},(F,B)=>U(B/8)),I?.023:.033,21),e(s,p,...U(1).toArray(),.047,.048,.066)}for(let I=0;I<3;I++){let U=-2.251+.158*I,F=[a(U,D*.329,.024),w(D*(.49+.117*I),1.073+.057*I,U+.164),w(D*(.622+.131*I),1.233-.108*I,U+.347),w(D*(.841+.15*I),1.404-.18*I,U+.614)];t(s,l,F,.048,10),i(s,c,F[2],F[3],.109,.006,8)}for(let I=0;I<2;I++){let U=[];for(let F=0;F<=19;F++){let B=-1.62+.311*F;U.push(a(B,D*(1.49+.136*I+.079*R(B*2.43)),.073))}t(s,I?l:c,U,I?.017:.023,39)}}A((D,z)=>w(.078*R(D*4.2)*z,a(1.11+2.646*D,0).y+z*(1.47-.983*D),1.17+2.646*D+z*(.48+.358*R(Z*D))),9,!1),C.finish(),e(s,f,0,-.076,-3.406,.377,.183,.116),e(s,h,0,-.086,-3.456,.277,.064,.092);for(let D of Ae)t(s,l,Array.from({length:7},(z,P)=>w((P/6-.5)*.695,-.082+D*.083*R(P*Z/6),-3.529+.084*O(Z*P/3))),.023,12);for(let D=0;D<3;D++){let z=-1.553+D*.125;t(s,D===1?f:c,Array.from({length:33},(P,I)=>a(z,I*Ue/32,.096)),D===1?.079:.031,58)}e(s,c,0,1.181,-1.426,.282,.112,.298),e(s,h,0,1.258,-1.426,.221,.095,.23),n?e(s,p,0,1.328,-1.426,.168,.069,.168):eM(s,c,h,l,x);for(let D=0;D<12;D++){let z=Ue*D/12;e(s,D%2?c:u,.23*R(z),1.229,-1.426+.23*O(z),.038,.047,.046)}yt(s);let M=new Set;return s.traverse(D=>{if(!D.isMesh||(D.castShadow=!1,D.receiveShadow=!1,M.has(D.material)))return;M.add(D.material);let z=D.material.isMeshBasicMaterial;D.material.customProgramCacheKey=()=>z?"koi_lamp":"koi_scale",D.material.onBeforeCompile=P=>{z||(P.uniforms.marbleKoi={value:zr},P.fragmentShader=`varying vec3 koiRest; uniform sampler2D marbleKoi;
`+P.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 etched=vec2(koiRest.x+.611*koiRest.y,koiRest.z+.617*koiRest.y);
 float scrape=texture2D(marbleKoi,etched*1.14).r;
 float rain=texture2D(marbleKoi,etched*3.86).r;
 float shine=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.06);
 diffuseColor.rgb*=.701+.891*scrape+rain*.438;
 diffuseColor.rgb+=shine*vec3(.058,.096,.139)*(.521+rain);
 `),P.vertexShader=`varying vec3 koiRest;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
koiRest=position;`)),P.uniforms.shoalTime=io,P.vertexShader=`uniform float shoalTime;
`+P.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float t=shoalTime*3.021;
     float f=position.z;
     float tail=smoothstep(-.2,6.83,f);
     float fin=smoothstep(1.084,3.456,abs(position.x));
     transformed.x+=1.397*tail*sin(t-f*.81);
     transformed.y+=.241*tail*cos(t*.728-f*.539)+fin*.574*sin(t*.812-position.z*.61);
     transformed.z+=fin*.074*cos(t*.812);
     `)}}),s.name="Kohaku",s}var Pl=Ae.map(n=>({x:n*3.614,z:-8,side:n})),rg=(()=>{let n=ym(),e=ym(!0),t=n.getObjectByName("Bearing"),i=[],r=new an(new ln(1),Rn(16777215),126);for(let u=0;u<126;u++)r.setColorAt(u,$e([8650747,16764771,16749634,16777151][u%4]).multiplyScalar(1.48));r.frustumCulled=!1,r.count=0,r.layers.set(1),ke.add(r);function s(){let u=n.clone();u.traverse(h=>h.layers.set(1));let f=e.clone();return f.traverse(h=>h.layers.set(3)),u.add(f),ke.add(u),u}let o=s(),a=Ne();for(let u of Pl){let{x:f,z:h,side:p}=u,x=s();x.scale.setScalar(.163),u.fish=x;let y=p<0?6679551:16756305,g=new en({color:y,map:Ur,transparent:!0,opacity:.573,blending:In,depthWrite:!1}),m=Le(ke,new Dn(3.43,2.88),g,f,.154,h);m.rotation.x=-Z/2,m.castShadow=!1,m.layers.set(1),u.water=m;for(let v of Ae){for(let _=0;_<3;_++){let b=[];for(let E=0;E<=12;E++){let S=E/12;b.push(w(f+me(-1.28,1.28,S),.142+.003*_,h+v*((.74-.145*_)*R(Z*S)+.127*R(Z*2*S))))}Nt(a,_===2?p<0?qi:Pr:ge,b,_===0?.016:.011,24)}for(let _=0;_<7;_++){let b=_/6,E=Le(a,new ln,_%2?ce:ge,f+(b-.5)*1.674,.142,h+v*(.91-.241*O(Ue*b)));E.scale.set(.078,.006,.136),E.rotation.y=v*(b-.5)*1.33}}}yt(a);for(let u of a.children)u.castShadow=!1,u.layers.set(1);for(let u=0;u<4;u++){let f=e.clone();f.visible=!1,ke.add(f),i.push(f)}ke.remove(e);let l=Ne(),c=Rn(10485758,1.42);for(let u=0;u<4;u++){let f=u*Z/2;for(let p of Ae){let x=w(R(f)*1.18,0,O(f)*1.18);ye(l,c,x,w(R(f+p*.19)*1.54,0,O(f+p*.19)*1.54),.036,.013,6)}let h=Le(l,new ln,c,.91*R(f),.018,.91*O(f));h.rotation.y=f,h.scale.set(.078,.017,.177)}yt(l);for(let u of l.children)u.castShadow=!1,u.layers.set(1);return l.visible=n.visible=!1,{carp:n,school:i,trace:l,sky:o,motes:r,tideLine:c,bearing:t,turns:new nn}})();function J4(n){nM();let{carp:e,school:t,trace:i,sky:r,motes:s,turns:o,tideLine:a,bearing:l}=rg,c=d.ride,u=0,f=(x,y,g,m,v)=>{o.position.set(x,y,g),o.rotation.set(.44*R(3*v),v*2,.34*O(3*v)),o.scale.set(m*.688,m*1.73,m*.688),o.updateMatrix(),s.setMatrixAt(u++,o.matrix)};for(let x of Pl){let y=n*1.514+x.side*.782,g=ct(x),v=Y(.59,1.71,g)*(d.ride?0:d.tideCD?.23+.77*(1-Y(.21,1.31,d.tideCD)):1);for(let _ of pt)_.hp&&(v*=.216+.784*Y(.646,2.52,ct(_,x)));if(x.fish.visible=v>.026,x.fish.visible&&(x.fish.position.set(x.x+.059*R(y),.749+.085*R(y*1.341),x.z+.108*O(y*1.137)),x.fish.scale.setScalar(.141*v),x.fish.rotation.set(.193+.122*R(y),x.side*1.192+.267*R(y*.679),.087*O(y))),x.water.material.opacity=(d.tideCD?.179:.414)+.08*O(y),!(g>29||v<.121))for(let _=0;_<18;_++){let b=(_*.382966+n*.363)%1,E=3.331*_+b*2.744;f(x.x+O(E)*.59,.18+b*1.49,x.z+.321*R(E),.016*R(b*Z)*v,E)}}let h=c?Y(.11,1.72,c.age):0,p=(n+2.931)*.193;r.position.set(13.18*R(p),14.6+1.12*O(p*2.36),-14.9+6.78*O(p)),r.rotation.set(.108*O(p*2.36),-fn(13.18*O(p),6.78*R(p)),.126*O(p*2.3),"YXZ"),r.scale.setScalar(.843*(1-h)),r.visible=h<.988,e.visible=!!c,i.visible=!1;for(let x of t)x.visible=!1;if(c){let x=!!c.drop,y=x?Y(0,.44,c.drop.age):0,m=1.18*(Y(.069,1.28,c.age)*(1-y)),v=c.heading,_=c.roll,b=c.aim||c.drop?.dest;l.rotation.y=b?-tn(v,Gt(d,b)):0,l.children[0].material.color.set(b?.target?16753982:6684415).multiplyScalar(1.422),e.visible=m>.002;let E=c.drop?c.drop.x:d.x,S=c.drop?c.drop.y:d.y,T=c.drop?c.drop.z:d.z;e.position.set(E+R(v)*y*6.28,S-1.171*m+y*.284,T-O(v)*y*6.28),e.scale.setScalar(ae(.001,m)),e.rotation.set(.054*R(n*1.837)-.089*h+.296*y,-v,_,"YXZ");for(let C=0;C<t.length;C++){let A=C%2?1:-1,M=t[C],D=n*(1.042+.073*C)+C*2.63,z=C>1,P=Y(1.03+.13*C,2.38+.086*C,c.age)*(1-y);if(P<.018)continue;M.visible=!0;let I=A*((z?7.46:4.832)+.583*O(D)),U=(z?8.23:5.72)+.904*R(D);M.position.set(E+I*O(v)+U*R(v),S-1.24-.566*C+.648*R(D*1.883)+y*3.85,T+I*R(v)-U*O(v));let F=Y(3.21,8.48,oe(M.position.x));M.position.z+=ae(0,-27.866-M.position.z)*F,M.rotation.set(.244*O(D*1.834),-v+A*.151+.157*R(D),.217*R(D*2.06)-_*.75,"YXZ"),M.scale.setScalar(P*(z?.229:.311))}if(!x&&c.aim){let C=c.aim;i.position.set(C.x,ae(.064,C.y+.081),C.z),i.visible=!0,i.rotation.y=n*.393,i.scale.setScalar(1+.055*R(n*3)),a.color.set(C.target?16760406:7995391).multiplyScalar(1.702)}for(let C=0;C<78;C++){let A=(C*.618033989+n*(.57+.081*(C%3)))%1,M=C*2.401+n*.62,D=(C%2?1:-1)*(2.21+.708*O(M)+A*.857),z=(.48-A)*12;(c.age<1.53||x)&&(D=(2.72-.93*A)*O(M),z=(2.72-.93*A)*R(M)),f(d.x+D*O(v)+R(v)*z,d.y+.314+(c.age<1.53||x?(.5-A)*7.42:1.482*R(M)),d.z+D*R(v)-z*O(v),.031*R(A*Z),M)}}s.count=u,u&&(s.instanceMatrix.needsUpdate=!0)}var iu;function sg(n,e){if(oe(n)>16.3||e>10.9||e<-32.4||e<-28.42&&oe(n)>5.27||ar(n,e,1.173)<88)return!1;for(let t of li){let i=t.r+(t.kind==="rock"?.996:t.kind==="lamp"?.863:1.021);if((n-t.x)**2+(e-t.z)**2<i*i)return!1}for(let t of R0)if((n-t.x)**2+(e-t.z)**2<t.r*t.r)return!1;return!0}function P0(){if(!iu){iu=[];for(let n=-54;n<=18;n++)for(let e=-27;e<=27;e++){let t=e*.6,i=n*.6;sg(t,i)&&iu.push({x:t,z:i,y:Tt(t,i)})}}return iu}function I0(){if(!(d.ride||!d.ground||d.pull||d.dash||d.attack?.kind===17))return Pl.find(n=>ct(n)<2.767&&oe(d.y-Tt(n.x,n.z))<.368&&vn(d.x,d.z,n.x,n.z,.058,d.y+.95))}var vm=Math.asin(-3.6/14.8);function og(n,e){return{x:e*5.28*O(n),z:-11.6-14.8*R(n),y:16.5+1.3*R(2*n+.94),heading:fn(-e*.644*R(n),O(n))}}function K4(n){if(!n||d.ride||!d.ground)return;if(d.tideCD>0&&!Nn){wt("Kohaku returns in "+Math.ceil(d.tideCD)+"s",.78);return}let e=og(vm,n.side);P0();let t={age:0,a:vm,x:d.x,y:d.y,z:d.z,side:n.side,heading:e.heading,roll:0,speed:1,bank:0,delta:tn(d.yaw,e.heading),tilt:-.287-d.pitch,measure:0,wind:0};d.ride=t,Ll(),Object.assign(d,{pull:null,attack:null,queue:null,drawing:!1,hold:!1,wave:!1,vx:0,vy:0,vz:0,ground:!1,dash:0,slide:0,spring:0,grace:0,jumpBuffer:0,weight:0,parry:0,moving:0,guide:0,immune:.844}),Cn=!1,qt=null,bn.length=0,so(1.218);for(let i of Ae)or(n.x,.107-8+2.31*i,1.31);Xt(n.x,.218,n.z,9759999,47,1.687),st(441,2054,.31,1.61,.189,.286);for(let[i,r]of[220,329.63,493.88,659.26,987.77].entries())nt("sine",r*.976,r,.086,1.96,.144*i,.044);wt("Kohaku   \xB7   The cloud koi",1.72)}function D0(n=!1){let e=R(d.yaw),t=-O(d.yaw),i=Ee((d.y+.6)/Math.tan(ae(.104,-d.pitch)),3.9,10.48),r=n?d.x:d.x+e*i,s=n?d.z:d.z+t*i,o,a=1/0,l=1/0,c;if(!n)for(let h of pt){if(!h.hp)continue;let p=ct(h),x=oe(An(h));if(p>11.88||x>.847&&p>2.047)continue;let y=x*.946+.027*oe(p-i)+.025*p;y<l&&(l=y,c=h)}let u=null,f=1/0;for(let h of P0()){let p=h.x,x=h.z;if((p-d.x)**2+(x-d.z)**2>141)continue;let y=(p-r)**2+(x-s)**2;if(y<a&&(o=h,a=y),!c)continue;let g=c.x-p,m=c.z-x,v=g*g+m*m;if(v>13.82||v<1.53)continue;let _=(g-e*1.961)**2+(m-t*1.961)**2;_>=f||!vn(p,x,c.x,c.z,.044,Ce(h.y,c.y)+1.045)||(u=h,f=_)}return u?{...u,target:c}:o}function Il(n){let e=d.ride;if(!e||e.drop||e.age<1.964)return;let t=D0(!n);t&&(e.drop={x:d.x,y:d.y,z:d.z,dest:t,age:0,length:1.036+ct(t)*.0223,strike:n,tilt:d.pitch},e.aim=null,d.hold=d.drawing=!1,bn.length=0,n&&(wt("Starfall",.62),nt("sine",794,179,.16,1.2)),st(2048,423,.312,1.036,0,.181))}function $4(n){let{dest:e,strike:t}=n;d.ride=null,$s=e.y,Object.assign(d,{x:e.x,z:e.z,y:e.y,ground:!0,vx:0,vy:0,vz:0,run:0,weight:0,jumps:0,grace:.086,dip:t?.684:.344,immune:.41,bounced:!1,stepAt:1,slideLatch:!0,comboT:0,jumpBuffer:0,tideCD:Nn?0:t?17:5}),e.y<.03&&(or(d.x,d.z,2.38),st(1167,327,.416,.61,.112,.096)),t?(d.starAt=Se,d.starX=d.x,d.starY=d.y,d.starZ=d.z,Nu({kind:15,index:0,damage:106,range:4.418,cone:Z}),Mi(d.x,d.y+.174,d.z,3.54,9698047),Xt(d.x,d.y+.168,d.z,16764780,64,1.734),Tn(57,.75),Tn(123,.414,.129),nt("sine",277,138,.166,.81,.024),lr=ae(lr,.182),Ms=.089):(d.attack=null,Xt(d.x,d.y+.051,d.z,10480378,11,.66),Tn(141,.22))}function Q4(n){let e=d.ride,t=e.age;if(e.age+=n,d.swayX*=cn(-11*n),d.swayY*=cn(-11*n),d.dip*=cn(-12*n),d.guard=xt(d.guard,0,22,n),d.duck=xt(d.duck,0,17,n),d.slidePose=xt(d.slidePose,0,24,n),d.dashPulse=xt(d.dashPulse,0,29,n),d.immune=.246,e.drop){let u=e.drop,f=u.dest;u.age+=n;let h=Ee(u.age/u.length),p=Y(0,.54,h),x=Y(.38,1.047,h);d.x=me(u.x,f.x,p),d.z=me(u.z,f.z,p),d.y=me(u.y,f.y,x)+.86*R(Z*h);let y=me(u.tilt,-.894,Y(.012,.417,h));if(d.pitch=me(y,-.116,Y(.648,1.029,h)),u.strike&&f.target&&f.target.hp){let g=tn(d.yaw,Gt(f,f.target)),m=Ee(g,-1.114,1.114)*Y(.156,.413,h)*(1-Y(.852,1,h));d.yaw+=m*(1-cn(-4.785*n))}d.weight=-R(Z*Y(.247,1.21,h)),d.run=xt(d.run,.104,6,n),u.strike&&(d.attack||(d.attack={kind:15,name:"Starfall",age:0,duration:.694,times:[.611],damage:106,range:4.42,cone:Z,index:0,dir:1}),d.attack.duration=.694,d.attack.age=.694*h*.611,!u.sound&&h>.728&&(u.sound=!0,Xu({id:0},{type:15,strong:!0}))),h>=1&&$4(u);return}let i=+un.has("KeyW")-+un.has("KeyS")+d.padY,r=Y(.831,2.316,e.age);e.speed=xt(e.speed,Ee(1+.561*i,.396,1.615),3.676,n),e.a+=.364*r*e.speed*n;let s=og(e.a,e.side),o=+un.has("KeyD")-+un.has("KeyA")+d.padX;e.bank=xt(e.bank,r*Ee(o,-1,1)*2.831,2.964,n),s.x+=e.bank*O(s.heading),s.z+=e.bank*R(s.heading);let a=tn(e.heading,s.heading);e.heading=s.heading,e.roll=xt(e.roll,a/n*.229-.043*e.bank,4.2,n);let l=Y(.531,2.219,e.age),c=Y(1.42,2.447,e.age);d.x=me(me(e.x,e.side*2.589,Y(0,.72,e.age)),s.x,c),d.z=me(me(e.z,-8,Y(0,.72,e.age)),s.z,c),d.y=me(e.y,s.y,l)+.126*R(Se*1.71)*l,d.yaw+=a+(Y(.011,1.837,e.age)-Y(.011,1.837,t))*e.delta,d.pitch=Ee(d.pitch+(Y(0,1.611,e.age)-Y(0,1.611,t))*e.tilt,-1.34,1.34),d.run=xt(d.run,.185*e.speed,4,n),d.moving=0,d.weight=R(Z*l)*.734,d.lateral=xt(d.lateral,e.roll,5.83,n),e.age>=1.964&&(Se>=e.measure&&(e.aim=D0(),e.measure=Se+.083),e.wind-=n,e.wind<=0&&(e.wind=1.914,st(311+82*e.speed,519,.105*e.speed,2.713,.25*R(e.a),.647)))}function eM(n,e,t,i,r){let a=Ne(n,0,1.307,-1.426);ye(a,t,w(0,-.099,0),w(0,.026,0),.288,.265,40),ye(a,i,w(0,-.029,0),w(0,-.008,0),.284,.284,40);for(let p of[.251,.189,.151])Jt(a,e,0,.027,0,p,.005).rotation.x=Z*.5;for(let p=0;p<32;p++){let x=p*Ue/32,y=Le(a,new ln,p%4?e:r);if(y.position.set(.224*R(x),.028,.224*O(x)),y.scale.set(p%4?.005:.012,.004,p%4?.011:.031),y.rotation.y=x,p%4===0){let g=Le(a,new ln,i);g.position.set(.101*R(x),.028,.101*O(x)),g.rotation.y=x,g.scale.set(.026,.006,.062)}}yt(a);let l=Ne(a);l.name="Bearing";let c=Rn(7470591,2);Le(l,new ln,c,0,.048,-.124).scale.set(.031,.01,.111),Le(l,new ln,e,0,.048,.095).scale.set(.018,.012,.075),tt(l,e,0,.048,0,.054,.024,.054),tt(l,c,0,.068,0,.038,.019,.038);for(let p of Ae){let x=[w(.267*p,1.18,-1.426),w(.699*p,1.128,-.932),w(.873*p,1.151,-.527),w(1.05*p,1.318,-.116),w(1.123*p,1.483,.231)];Nt(n,i,x,.033,17);let y=x.map(g=>g.clone().add(w(0,.02,0)));Nt(n,e,y,.016,17);for(let g=0;g<5;g++){let m=.39+g*.187,v=h(m,p);tt(n,e,...v,.042,.049,.043)}}function h(p,x){return[1.124*x*R(p),1.171*O(p)+.082,-1.426]}}function tM(){let n=Ne(),e=[];function t(r,s){let o=[],a=[],l=[];for(let h=0;h<=15;h++){let p=h/15;for(let x of Ae){let y=p*(s?.65:1.04)+.125*x*Di(R(Z*p),.71);o.push(y,R(p*1.41),p*p*.29+.08*x*R(p*Z)),a.push(.5+.5*x,p)}if(h){let x=h*2;l.push(x-2,x-1,x,x,x-1,x+1)}}let c=new Mt;c.setAttribute("position",new Ge(o,3)),c.setAttribute("uv",new Ge(a,2)),c.setIndex(l);let u=new yn({uniforms:{strength:{value:0},tint:{value:$e(s?16745272:4377343)}},vertexShader:`varying vec2 V;
       void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 V;uniform float strength;uniform vec3 tint;
       void main(){
         float lip=1.-smoothstep(.0,.181,V.x);
         float a=sin(3.14159265*V.y);
         vec3 radiance=mix(tint,vec3(1.,.959,.806),lip)*1.78;
         gl_FragColor=vec4(radiance,strength*(.78*lip+.63*a*(1.-V.x)));
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
       }`,side:mt,transparent:!0,depthWrite:!1,blending:In}),f=new an(c,u,r);f.frustumCulled=!1,f.layers.set(1),n.add(f),e.push({o:f,fire:s,m:u})}t(17,!1),t(13,!0),n.visible=!1;let i=new nn;return()=>{let r=Se-d.starAt;if(n.visible=r>=0&&r<.794,!!n.visible){n.position.set(d.starX,ae(.038,d.starY+.09),d.starZ);for(let{o:s,m:o,fire:a}of e){let l=Y(a?.026:0,a?.793:.594,r);o.uniforms.strength.value=Y(0,.084,r)*(1-Y(.291,.978,l));for(let c=0;c<s.count;c++){let u=c*Ue/s.count+(a?.513:-.44)*(1-l),f=(a?1.77:1.23)*(.951+.357*R(c*132.71))*R(Z*l)**.537,h=(a?1.31:1.011)+l*(a?2.301:3.202)+.183*O(c*47);i.position.set(h*R(u),.126*l,h*O(u)),i.rotation.set(.161+l*.273,u,(a?-.179:.22)*l,"YXZ"),i.scale.set(.621+.421*l,ae(.001,f),1.043),i.updateMatrix(),s.setMatrixAt(c,i.matrix)}s.instanceMatrix.needsUpdate=!0}}}}var nM=tM(),Dl=[];function ag(n){let e=n<0,t=n*15.82,i=.64,r=Tt(t,i),s=Ne(ke,t,r,i);s.rotation.y=-n*1.14;let o=Ne(s,0,2.035,0),a=[],l=e?qi:Pr,c=e?5307135:16737557,u=e?m0:Wt;ro(t,i,1.218,3.54,"relic");let f={x:t,y:r,z:i,subject:o,g:s,wings:a,moon:e,tint:c,key:e?"frost":"flame",title:e?"Moon Crane":"Dawn Drum"};Dl.push(f);let h=(g,m,v,_,b=_,E=12)=>ye(s,g,w(0,m-v*.5,0),w(0,m+v*.5,0),_,b,E);h(Gu,.083,.194,1.22,1.2),h(ce,.186,.035,1.12),h(Ar,.261,.119,1.12,1),h(u,.407,.196,.88),h(l,.536,.071,.804),h(Zt,.637,.159,.916,1.061),h(ge,.732,.062,1.09),h(Ar,.788,.056,1.08),h(ce,.844,.062,.784,.737,36),h(Zt,.897,.065,.69,.635,36);for(let g=0;g<36;g++){let m=Ue*(g+.5)/36,v=R(m),_=O(m),b=g%3===1?.051:.022;tt(s,g%3===1?l:ce,v*.693,.858,_*.693,b,b,b),ye(s,g%3===1?ce:ge,w(v*.887,.61,_*.887),w(v*.778,.782,_*.778),.021,.063,5);let E=ht(s,ce,v*1.065,.24,_*1.065,.025,g%3===1?.095:.055,.041);E.rotation.y=m}h(l,.935,.017,.552,.552,36);for(let g=0;g<12;g++){let m=(g+.5)*Ue/12,v=R(m),_=O(m);ht(s,ge,.854*v,.419,.854*_,.116,.14,.037).rotation.set(0,m,Z/4,"YXZ"),tt(s,l,.888*v,.421,.888*_,.031,.031,.031),ye(s,ce,w(v*.805,.716,_*.805),w(v*.934,.847,_*.934),.032,.03,7),g%3===0&&Un(s,c,v*.897,.525,_*.897,1.2,.35)}let p=new en({transparent:!0,opacity:.85,depthWrite:!1,color:328977,map:Ur}),x=Le(s,new Dn(5.4,5.4),p,0,.014,0);x.rotation.x=-Z/2,x.userData.dynamic=!0,x.castShadow=!1;let y=Un(s,c,0,1.132,0,3.07,.59,1.86);if(f.aureole=y,e){let m=function(z,P=1){let I=[],U=[];return{tri:(j,H,J,ie)=>{let V=$e(ie);for(let W of[j,H,J])I.push(P*W[0],W[1],W[2]),U.push(V.r,V.g,V.b)},seam:(j,H,J=.012,ie=ce)=>{let V=W=>w(P*W[0],W[1],W[2]);ye(z,ie,V(j),V(H),J,J*.55,6)},end:()=>{let j=new Mt;j.setAttribute("position",new Ge(I,3)),j.setAttribute("color",new Ge(U,3)),j.computeVertexNormals(),Le(z,j,g),yt(z)}}},g=Pe(16777215,.34,.18,{vertexColors:!0,side:mt,emissive:1916753}),v=[0,.077,.494],_=[0,-.254,.147],b=[0,.095,-.51],E=[0,.321,-.074],S=[0,.886,.862],T=[0,.672,.927],C=[0,.447,1.492],A=[0,.724,-1.34],M=m(o);for(let z of Ae){let P=[z*.256,.007,.084],I=[z*.092,.641,.797],U=[z*.132,.018,-.53];M.tri(v,_,P,11532025),M.tri(b,P,_,8050919),M.tri(v,P,E,16187390),M.tri(P,E,b,12645631),M.tri(P,_,I,11004399),M.tri(P,S,I,16580607),M.tri(v,S,P,13892863),M.tri(I,T,_,7653862),M.tri(I,T,S,16777215),M.tri(S,I,C,16755754),M.tri(I,T,C,7422765),M.tri(P,E,A,14613247),M.tri(P,A,U,9159911),M.tri(P,U,_,7058127),M.tri(U,_,A,7586265),M.seam(P,S,.018),M.seam(U,A),tt(o,Zt,z*.079,.723,.877,.032,.036,.035),tt(o,qi,z*.097,.731,.889,.012,.014,.014);let F=Ne(o,z*.173,.04,0);a.push({i:z,wing:F});let{tri:B,seam:X,end:j}=m(F,z),H=[0,-.099,.19],J=[0,.065,-.411],ie=[.645,.513,.212],V=[.709,.215,-.332],W=[1.57,.907,-.387];B(H,ie,V,16252924),B(H,V,J,11393005),B(ie,V,W,14350079),X(ie,W,.024),X(H,ie,.014);let K=W;for(let le=0;le<6;le++){let te=[1.49-.191*le,.798-.106*le,-.633-le*.111],we=[te[0]+.012,te[1]-.059,te[2]+.093];B(V,K,we,10805234),B(V,we,te,le%2?14286079:16644858),X(V,te,.009,le%2?qi:ce),K=te}B(V,K,J,15597567);for(let le=0;le<4;le++){let te=le*.155;X([.35+te,.164+te*.42,.095-te*.22],[.48+te,.341+te*.485,.11-te*.3],.019)}j()}M.seam(v,S,.014,qi),M.seam(S,C,.021),M.seam(E,A,.015),tt(o,Wt,0,.851,.866,.067,.054,.072),M.end(),o.rotation.y=-.584,o.scale.set(.784,1,.905);for(let z of Ae){let P=1.214+z*.069;Jt(s,z<0?ce:l,0,2.056,-.377,P,z<0?.035:.011);for(let I=0;I<11;I++){let U=z*(.2+.244*I),F=R(U),B=O(U),X=I%3?.055:.148;ye(s,ce,w(F*1.178,2.056+B*1.178,-.377),w(F*(1.189+X),2.056+B*(1.189+X),-.377),.014,.01,6)}}for(let z of Ae){let P=z*.83;ye(s,ce,w(P,.838,-.377),w(P,1.375,-.377),.05,.023),tt(s,l,P,1.247,-.373,.069,.069,.069)}let D=ht(s,ce,0,3.315,-.377,.19,.19,.129);D.rotation.z=.785,ht(s,qi,0,3.315,-.377,.114,.114,.151).rotation.z=.785,Un(s,c,0,3.326,-.305,.966,.79),Un(s,c,0,2.198,-.34,4.27,.477)}else{let g=Pe(16172172,.674,.085,{normalMap:zi,normalScale:new ve(.042,.042),emissive:5512711}),m=Pe(9771531,.4,.325,{emissive:4196352});o.position.y=2.002;for(let v of Ae){let _=w(-v*.623,.801,0),b=w(v*1.057,2.326,0);ye(s,Zt,_,b,.124,.099,8),ye(s,ce,b,b.clone().add(w(v*.087,.077,0)),.126,.116,8),ye(s,Wt,w(v*.63,.793,-.379),w(v*.63,1.461,-.39),.104,.097),ye(o,m,w(),w(0,0,v*.484),1.052,.937,48);for(let[C,A,M]of[[.451,.954,ce],[.387,.967,Zt],[.341,.979,ce],[.05,1.058,ge]])Jt(o,M,0,0,C*v,A,C===.387?.042:.019);ye(o,Zt,w(0,0,v*.464),w(0,0,v*.512),.955,.923,48),ye(o,g,w(0,0,.508*v),w(0,0,.528*v),.851,.851,64);let E=Ne(o,0,0,v*.53);v<0&&(E.rotation.y=Z),Jt(E,ge,0,0,0,.851,.016),Jt(E,m,0,0,0,.788,.01),Jt(E,m,0,0,0,.631,.027),Jt(E,ce,0,0,.015,.565,.012);for(let C=0;C<36;C++){let A=C*Ue/36,M=R(A),D=O(A);if(tt(E,C%3===0?l:ce,M*.901,D*.901,0,.034,.034,.031),C%2===0&&ye(E,m,w(M*.677,D*.677,0),w(M*.761,D*.761,0),.039,.006,5),C%2===0){let z=A+Z/18,P=w(M*.973,D*.973,.339*v),I=w(1.055*R(z),1.055*O(z),0);ye(o,ds,P,I,.017,.017,6),ye(o,ds,I,w(.977*R(z+Z/18),.977*O(z+Z/18),.338*v),.017,.017,6)}}for(let C=0;C<3;C++){let A=C*Ue/3,M=R(A),D=O(A);tt(E,m,M*.286,D*.286,.003,.157,.157,.026);let z=new er;z.moveTo(-.158,.281),z.bezierCurveTo(-.158,.626,.453,.656,.5,.005),z.bezierCurveTo(.447,.213,.228,.419,.158,.281),z.bezierCurveTo(.059,.341,-.056,.34,-.158,.281);let P=Le(E,new Go(z,26),m,0,0,.009);P.rotation.z=-A,tt(E,ge,M*.286,D*.286,.031,.048,.048,.012),tt(E,l,M*.286,D*.286,.045,.02,.02,.008)}tt(E,l,0,0,.034,.069,.069,.019),yt(E),Un(E,c,0,0,.066,1.99,.356);let S=w(v*.713,.877,.296),T=w(v*1.045,1.545,.556);ye(s,ds,S,T,.043,.039),ye(s,ce,T,T.clone().add(w(v*.043,.111,.022)),.073,.076),tt(s,Wt,T.x+v*.064,T.y+.154,T.z+.036,.106,.145,.109),ye(s,ge,w(v*1.05,2.387,0),w(v*1.05,1.823,0),.019,.02),tt(s,Pr,v*1.05,1.844,0,.067,.067,.067),ye(s,Wt,w(v*1.05,1.781,0),w(v*1.073,1.289,0),.044,.111,10),Un(s,c,v*1.056,1.856,.106,.981,.731)}yt(o)}o.traverse(g=>g.castShadow=!1),f.dust=new an(new ln(1),l,16),f.dust.frustumCulled=!1,s.add(f.dust),yt(s)}ag(-1);ag(1);function iM(n){for(let e of Dl){let t=n-d[e.key+"At"],i=t>=0&&t<1.6?(1-t/1.6)**2:0,r=e.subject;if(e.aureole.material.opacity=.57+i*.33+R(n*3)*.06,e.moon){r.position.y=2.025+.097*R(n*1.558)+i*.407,r.rotation.y=-.881+.119*R(n*.832)+Ue*Y(0,1.32,t);for(let{i:s,wing:o}of e.wings)o.rotation.z=s*(-.037+.156*R(n*1.862)+i*.117*R(17*n))}else r.rotation.x=-.067+i*.119*R(t*36),r.scale.z=1-.154*i*O(t*34);for(let s=0;s<16;s++){let o=2.41*s+n*.72+i*3.1,a=(n*(.204+.027*(s%3))+s*.1741)%1,l=.47+.819*R(a*Z)+i*.63,c=(.012+.027*i)*R(a*Z);St.position.set(R(o)*l,.898+a*2.7,O(o)*l),St.rotation.set(o,a*7,o*.41),St.scale.set(c,c*2.29,c),St.updateMatrix(),e.dust.setMatrixAt(s,St.matrix)}e.dust.instanceMatrix.needsUpdate=!0}}function Zu(){for(let n of Dl){let e=ct(n);if(d[n.key]||e>3.37||oe(d.y-n.y)>2.02||e<1.17)continue;let t=1.32/e;if(vn(d.x,d.z,me(n.x,d.x,t),me(n.z,d.z,t),.035,d.y+1.062))return n}return null}function lg(n){if(!d[n.key])if(d[n.key]=!0,d[n.key+"At"]=Se,Mi(n.x,n.y+.178,n.z,4.27,n.tint),Xt(n.x,n.y+2.28,n.z,n.tint,72,1.14),n.moon){for(let[e,t]of[554,831,1108,1662].entries())nt("sine",t*1.04,t,.102,1.74,e*.082,.011);wt("Frost Fan   \xB7   X throws three stars",2.52),d.castCD=0}else Tn(82,.68),Tn(62,.64,.207),nt("sine",209,73,.118,1.32,.207),wt("Sunfire   \xB7   E ignites your dash",2.52),d.dashCD=0}function rM(){let n=Uu();if(d.frost){n.volley=new Set;for(let e of Ae){let t=null,i=10;for(let s of pt){if(!s.hp||s===n.target)continue;let o=e*tn(n.spin,Gt(d,s)),a=ct(s),l=oe(.244-o)*2+a*.042;o>.063&&o<.535&&a<=19&&l<i&&vn(d.x,d.z,s.x,s.z,.082,Ce(d.y,s.y)+1.2)&&(t=s,i=l)}let r=Uu(null,!0);r.target=t,r.volley=n.volley,r.spin=t?Gt(d,t):n.spin+e*.233,r.pitch=t?fn(t.y+t.air+1.18-r.y,ct(d,t)):n.pitch,nt("sine",712+e*72,1437+e*139,.043,.249,.048)}}}function sM(){let n=d.dashX,e=d.dashZ;if(d.trailAt<=Se){d.trailAt=Se+.023;for(let t of Ae){let i=d.x-t*.592*e+n*.682,r=d.z+t*.592*n+e*.682;Xt(i,d.y+.384,r,16737809,5,.765)}}for(let t of pt)!t.hp||d.fireHits&1<<t.j||oe(d.y-t.y-t.air)>1.73||ct(t)>1.951||vn(d.x,d.z,t.x,t.z,.06,Ce(d.y,t.y)+1.086)&&(d.fireHits|=1<<t.j,ha(t,31,19,5.75),Mi(t.x,t.y+.19,t.z,1.83,16745517),Xt(t.x,t.y+1.173,t.z,16733454,33,1.199),Tn(98,.42))}var yu=[];function oM(n){let e=new Gn,t=Ne(e),i=Ne(e),r=n?2930431:16732422,s=n?12057599:16762693,o=Rn(s,1.37),a=Rn(r,.846),l=Pe(n?5739703:11218977,.22,.71,{emissive:n?74569:5251082}),c=(x,y,g)=>w(R(x)*y,O(x)*y,g),u=[],f=[];function h(x,y,g,m){let v=$e(m);for(let _ of[x,y,g])u.push(_.x,_.y,_.z),f.push(v.r,v.g,v.b)}for(let x=0;x<6;x++){let y=Ue*x/6,g=c(y,.062,0),m=c(y+.55,.099,0),v=c(y+.199,.151,0),_=c(y+.06,.243,0),b=c(y-.2,.117,0);for(let S of Ae){let T=c(y,.118,S*.037);h(g,b,T,r),h(T,b,_,s),h(_,T,v,r),h(m,g,T,n?1268633:12067846),h(v,m,T,n?5414609:16677922)}ye(t,o,b,_,.008,.001,5),tt(t,ce,g.x,g.y,0,.019,.019,.037);let E=.567+x%3*.07;ye(i,a,c(y,.107,.04),c(y-.183,.061,E),.008,47e-5,5)}let p=new Mt;return p.setAttribute("position",new Ge(u,3)),p.setAttribute("color",new Ge(f,3)),p.computeVertexNormals(),Le(t,p,new en({vertexColors:!0,side:mt})),ye(t,l,w(0,0,-.045),w(0,0,.045),.077,.077,12),Jt(t,ce,0,0,.041,.067,.007),Jt(t,ce,0,0,-.041,.067,.007),Le(t,new br(.056),o,0,0,.037),Le(t,new br(.056),o,0,0,-.037),ye(i,o,w(0,0,.09),w(0,0,.753),.019,.001,6),Un(t,r,0,0,.028,1.06,.431),Un(t,r,0,0,-.028,1.06,.431),yt(t),yt(i),e.traverse(x=>{x.castShadow=x.receiveShadow=!1}),e}function aM(n){let e=n?1:0,t=yu[e]??(yu[e]={proto:oM(n),free:[]}),i=t.free.pop()||t.proto.clone(!0);return i.userData.kit=e,ke.add(i),i}function lM(n){let e=n.o;e.position.set(n.x,n.y,n.z),e.rotation.set(n.pitch,-n.spin,0,"YXZ");let t=e.children[0],i=e.children[1];t.rotation.set(.16*R(Se*5.2),.132*O(Se*4.68),Se*10.4+n.spin*.5),i.rotation.z=-Se*4.21,i.scale.z=Y(0,.097,Se-n.birth),i.visible=i.scale.z>.005}var On=new Ua,gs=new Vn(69,16/9,.018,8),Du=$d(0),Fr=Du.sword,vi=Ne(On),ti=Ne(On),Bn=Ne(On);ke.remove(Du.root,Du.trail);vi.add(Fr);Fr.scale.set(.707,.918,.934);Fr.position.x=.034;for(let n of Fr.children)n.isSprite&&(n.material.opacity=.126,n.scale.multiplyScalar(.45));var L0=Pe(12047087,.23,.47),Sn=Pe(1384761,.65,.13),qn=Pe(556418,.66,.059),Yn=Pe(1518395,.93,.01),Ju=Rn(4909306,2.1);Dr(Sn,1);Dr(qn,1);Dr(Yn,1);var cM=Rn(10479086,1.235);Fr.traverse(n=>{n.material===eo&&(n.material=L0),n.material===qi&&(n.material=cM)});var bs=Ne(vi);ye(bs,Yn,w(-.302,0,0),w(-.018,0,0),.032,.029,20);ye(bs,ge,w(-.309,0,0),w(-.289,0,0),.035,.035,16);ye(bs,Xn,w(-.315,0,0),w(-.309,0,0),.027,.031,16);for(let n=0;n<24;n++){let e=-.009-n*.011,t=.7854*n;for(let i of Ae){let r=t+i*.7854;ye(bs,qn,w(e,.033*O(t),.033*R(t)),w(e-.011,.033*O(r),.033*R(r)),.0023,.0021,5)}}for(let n of Ae){for(let e=0;e<5;e++){let t=Z*(e/5+.5),i=Jt(bs,ce,.092,.074*O(t)*n,.074*R(t)*n,.018,.0027);i.rotation.y=1.57}for(let e=0;e<13;e++){let t=.038-.024*e;for(let i of Ae)ye(bs,e%5?qn:ce,w(t+.013*i,.022,.024*n),w(t-.013*i,-.022,.024*n),.00228,.00222,6)}}for(let n=0;n<36;n++){let e=n/36*Ue;ye(bs,ge,w(.075,.104*O(e),.104*R(e)),w(.094,.104*O(e),.104*R(e)),.004,.003,6)}yt(bs);var cg=Pe(16777215,.5,.317,{vertexColors:!0});Dr(cg,1);function _m(n){let e=[];for(let t of[...n.children]){if(!t.isMesh)continue;t.updateMatrix();let i=t.geometry.clone();i.index||i.setIndex(Array.from({length:i.attributes.position.count},(o,a)=>a));let r=t.material.color,s=new Float32Array(i.attributes.position.count*3);for(let o=0;o<s.length;o+=3)s[o]=r.r,s[o+1]=r.g,s[o+2]=r.b;i.setAttribute("color",new on(s,3)),e.push(i.applyMatrix4(t.matrix)),n.remove(t)}e.length&&Le(n,os(e),cg)}function Ku(n,e,t,i,r){let s=Ne(n,e,t,i);ye(s,ge,w(0,0,-.006),w(0,0,.001),r,r*.964,8),ye(s,Xn,w(),w(0,0,.002),r*.884,r*.869,8),Jt(s,ce,0,0,.003,r*.703,r*.033);for(let a=0;a<8;a++){let l=Ue*a/8,c=Le(s,new ln(1),a%2?qn:ce,R(l)*r*.49,O(l)*r*.49,.004);c.scale.set(.096*r,.215*r,.045*r),c.rotation.z=-l}let o=ht(s,Ju,0,0,.006,r*.349,r*.349,.005,.002);return o.rotation.z=Z*.25,yt(s),s}function uM(){let n=Ne(vi);tt(n,Sn,-.063,-.017,.041,.092,.057,.051);let e=[.113,.037,-.014,-.115];for(let i=0;i<4;i++){let r=.008-.039*i,s=[.0196,.0204,.0194,.0175][i],o=.003*R(i),a=w(r,-.004,.064),l=w(r+.001,.05+o,.042),c=w(r-.001,.051+o,-.014),u=w(r-.004,.009,-.046);ye(n,Yn,a,l,s*1.17,s,14),ye(n,Sn,l,c,s,s*.96,14),ye(n,Yn,c,u,s*.99,s*.85,14);for(let f of[l,c,u])tt(n,Sn,...f.toArray(),s,s*1.081,s);ht(n,Wn,r,.033+o,.063,s*1.766,.054,.019,.007).rotation.x=-.406,ht(n,Wn,r,.066+o,.014,s*1.79,.018,.052,.007).rotation.z=e[i],ht(n,i===0?qn:Xn,r,.075+o,.014,s*1.55,.006,.029,.003).rotation.z=e[i];for(let f of Ae)tt(n,ce,r+.009*f,.0563+o,.066,.0027,.0027,.003),Nt(n,ge,[w(r+s*.836*f,.013,.081),w(r+s*.862*f,.043+o,.067),w(r+s*.737*f,.061+o,.047),w(r+s*.739*f,.069,.015)],.00169,7);for(let f=0;f<3;f++)ht(n,f===0?ge:Yn,r,.075+o,-.007+f*.005,s*1.724,.0038,.0021,72e-5);ht(n,ce,r,.026+o,.078,s*.971,.005,.004,.001).rotation.x=-.352}Nt(n,Sn,[w(.001,-.017,.034),w(.018,-.049,.011),w(.003,-.046,-.034),w(-.048,-.018,-.051)],.0265),tt(n,Sn,-.046,-.018,-.051,.028,.023,.023),ht(n,Wn,-.002,-.059,-.022,.045,.02,.061,.008).rotation.x=-.15,ht(n,ge,-.004,-.068,-.018,.036,.004,.009,.002);let t=ht(n,Xn,-.075,-.014,.083,.119,.078,.018,.018);t.rotation.z=-.143;for(let i=0;i<3;i++){let r=-.114+i*.038;ht(n,Wn,r,-.021,.096,.033,.072,.013,.006).rotation.y=(i-1)*.071;for(let s of Ae)tt(n,ce,r,.001+s*.017,.102,.0037,.0037,.0037)}for(let i of Ae){let r=Nt(n,ge,[w(-.142,i*.026,.084),w(-.084,i*.031-.008,.105),w(-.018,i*.023-.013,.09)],.0024,9)}Ku(n,-.075,-.019,.105,.0301),yt(n)}uM();var fM=Ku(vi,-.314,0,0,.0266);fM.rotation.y=-Z/2;var $u=[],Ri=Ne(ti,.046,-.017,-.011);function hM(){let n=Ne(ti);ht(n,Yn,0,.006,-.005,.142,.135,.071,.032),tt(n,Sn,0,-.03,-.015,.071,.075,.039),tt(n,Sn,.042,-.011,-.029,.038,.061,.031);for(let e of Ae)Nt(n,qn,[w(.064*e,.057,.016),w(.065*e,.009,.016),w(.052*e,-.066,.015)],.0072,9),Nt(n,ge,[w(.069*e,.049,.022),w(.062*e,-.021,.027),w(.052*e,-.06,.023)],.0021,9);ht(n,Wn,0,.004,.032,.118,.123,.021,.015);for(let e=-1;e<2;e++){ht(n,Xn,e*.037,.002,.048,.036,.102,.009,.005).rotation.y=e*.081;for(let t of Ae)tt(n,ce,.037*e,.042*t,.052,.0033,.0033,.0033)}Ku(n,0,0,.057,.039);for(let e=0;e<4;e++){let t=(e-1.5)*.035,i=.063-.009*oe(e-1.8),r=Ne(ti,t,i,0),s=r,o=ht(n,Wn,t,i-.008,.021,.031,.034,.027,.009);o.rotation.x=.233;let a=[];for(let l=0;l<3;l++){let c=[.061,.042,.034][l]*[.788,.953,1.067,.981][e],u=[.0176,.0166,.0145][l]*(e===0?.917:1);tt(s,Sn,0,.002,0,u*1.071,u*1.053,u),ye(s,Yn,w(0,0,0),w(0,c,0),u,u*.92,12),l===2&&tt(s,Sn,0,c,0,u*.926,u*1.14,u*.926);let f=ht(s,l===2?Xn:Wn,0,c*.513,u*.857,u*1.572,c*.689,u*.582,u*.362);for(let h of Ae)ye(s,ge,w(u*.717*h,c*.207,u*.995),w(u*.706*h,c*.821,u*1.016),.00121,92e-5,6);if(l!==2&&(ye(s,Sn,w(0,c*.787,0),w(0,c*.896,0),u*1.073,u*1.08,14),ye(s,l===1?ce:qn,w(0,c*.812,0),w(0,c*.896,0),u*1.112,u*1.105,14)),l===0){let h=ht(s,ge,0,c*.483,u*1.142,.011,.011,.003,.001);h.rotation.z=Z*.25}l===2&&ht(s,qn,0,c*.385,u*1.119,u*1.291,.004,.003,.001),_m(s),a.push(s),l<2&&(s=Ne(s,0,c,0))}$u.push(a)}ye(Ri,Sn,w(),w(.055,.032,-.026),.027,.023,12),tt(Ri,Yn,.055,.032,-.026,.024,.024,.024),ye(Ri,Sn,w(.055,.032,-.026),w(.053,.081,-.048),.023,.018,12),tt(Ri,Sn,.053,.081,-.048,.018,.021,.019),ht(Ri,Wn,.059,.053,-.017,.031,.047,.013,.006).rotation.x=-.476,ye(Ri,ge,w(.057,.048,-.033),w(.057,.052,-.035),.023,.023,14),_m(Ri),yt(n)}hM();function dM(n,e,t,i,r,s){let o=.019*R(2.51*n);for(let a=0;a<4;a++){let[l,c,u]=$u[a],f=a>1,h=f?.084+o:.856-.091*a;h=me(h,.825+.047*a,i),h=me(h,.035+.087*(a%3),t),h=me(h,.842+.041*(3-a),r),e&&(h=me(h,f?.024:.968,e)),l.rotation.set(-h*1.105+.074*t,-.031*(a-1.5),-(a-1.5)*(.043+.235*t+.082*s)*(1-.68*i),"ZXY"),c.rotation.x=-h*1.503-.021,u.rotation.x=-h*.935-.029-.05*s}Ri.rotation.set(-.164-.74*r-.59*i,.196+.94*i+.431*e-.231*t,.442*i-.143*t+.27*r)}function bm(n){let e=Ne(On);ye(e,Yn,w(0,0,0),w(0,-.904,0),.064,.171,16);for(let t=0;t<14;t++){let i=.078+t*.0046,r=-.038-t*.036;ye(e,t<3?qn:Wn,w(0,r+.024,0),w(0,r-.021,0),i-.005,i,14),ye(e,t===1?Ju:t%3?ge:Sn,w(0,r-.015,0),w(0,r-.024,0),i+.002,i+.004,14)}for(let t of Ae)for(let i=0;i<5;i++){let r=-.148-i*.05;ht(e,Xn,.012*t,r,t*(.092+.007*i),.128,.057,.017,.009).rotation.z=.117;for(let s of Ae)tt(e,ce,.043*s,r,t*(.104+.007*i),.006,.006,.005);ht(e,i%2?qn:ge,0,r+.02,t*(.103+.007*i),.074,.006,.008,.002)}for(let t=0;t<12;t++){let i=t*Ue/12;for(let r=0;r<2;r++){let s=i-.232+r*.465;ye(e,t%3?qn:ge,w(.072*O(i),-.032,.072*R(i)),w(.087*O(s),-.118,.087*R(s)),.0025,.0023,6)}tt(e,ce,.082*O(i),-.068,.082*R(i),.0032,.0032,.0032)}return yt(e),e}var ug=[bm(-1),bm(1)];function pM(){let n=ht(Bn,Xn,0,.019,-.064,.179,.376,.064,.03);ht(Bn,ge,0,.024,-.042,.174,.365,.039,.017),ht(Bn,Sn,0,-.001,.009,.166,.28,.141,.04),tt(Bn,Yn,.032,.144,-.011,.052,.064,.066),tt(Bn,Sn,-.048,.144,-.011,.034,.058,.063),ht(Bn,Wn,0,.078,.051,.157,.088,.058,.019).rotation.x=-.154;for(let i of Ae){Nt(Bn,ge,[w(.082*i,-.11,.056),w(.079*i,.027,.077),w(.071*i,.117,.066)],.0046,9);for(let r=0;r<5;r++){let s=i*.051,o=.09-r*.033;tt(Bn,ce,s,o,.083,.009,.009,.009),ye(Bn,qn,w(s,o,.089),w(-s,o-.031,.088),.006,.006,8)}}Ku(Bn,0,-.096,.089,.039);let e=w(0,-.116,.038),t=w(.043,-.66,.301);ye(Bn,Yn,e,t,.081,.133);for(let i=0;i<7;i++){let r=e.clone().lerp(t,i*.102),s=e.clone().lerp(t,i*.102+.11),o=.088+i*.004;if(ye(Bn,i<2?qn:Wn,r,s,o,o+.005),ye(Bn,ge,r,r.clone().lerp(s,.123),o+.004,o+.006),i>1)for(let a of Ae)tt(Bn,ce,r.x+.041*a,r.y+.011,r.z+o-.007,.006,.006,.006)}yt(Bn)}pM();var pn=Ne(On);function mM(){let n=ht(pn,Xn,0,.026,-.112,.16,.343,.049,.022);n.rotation.x=-.11,tt(pn,Sn,-.019,.133,-.047,.062,.1,.081),tt(pn,Sn,.047,.128,-.048,.043,.088,.082);for(let r of Ae)Nt(pn,ce,[w(.079*r,.115,.014),w(.058*r,.171,.025),w(.014*r,.177,.024)],.004,6),Nt(pn,qn,[w(.071*r,.096,.019),w(.046*r,.133,.035),w(.014*r,.139,.039)],.006,6);ht(pn,Sn,0,.021,-.012,.165,.213,.144,.036).rotation.x=-.4,ht(pn,ce,0,.132,.037,.026,.027,.008,.003).rotation.z=.785;for(let r of Ae){ht(pn,qn,r*.061,.104,.026,.008,.158,.036,.006).rotation.x=.17;for(let s=0;s<5;s++){let o=r*.051,a=.136-s*.026,l=.029+s*.007;tt(pn,ge,o,a,l,.009,.009,.006),ye(pn,Yn,w(o,a,l),w(-o,a-.024,l+.009),.004,.003,6)}}let e=w(0,-.074,.042),t=w(.046,-.104,.608);ye(pn,Yn,e,t,.078,.113,16);for(let r=0;r<9;r++){let s=e.clone().lerp(t,r*.106),o=e.clone().lerp(t,(r+1)*.106),a=.084+r*.004;if(ye(pn,r<2?qn:Wn,s,o,a,a+.006,14),ye(pn,r%3?ge:Xn,s,s.clone().lerp(o,.083),a+.004,a+.008,14),!(r<2)){ht(pn,Xn,s.x,s.y+a,s.z,.139,.029,.054,.007).rotation.x=-.02;for(let l of Ae)tt(pn,ce,s.x+.054*l,s.y+a+.015,s.z,.006,.003,.006)}}tt(pn,Wn,t.x,t.y,t.z,.122,.127,.131),tt(pn,Xn,t.x,t.y+.05,t.z,.113,.11,.136);let i=Jt(pn,ge,t.x,t.y+.142,t.z,.066,.005);i.rotation.x=Z/2,ht(pn,qn,t.x,t.y+.156,t.z,.039,.013,.039,.004).rotation.y=.785,yt(pn),pn.visible=!1}mM();function gM(n,e,t){let i=ae(e,t);if(pn.visible=i>.021,!pn.visible)return;let r=t>e?n.springSide:1;pn.position.set(r*(.139+.054*t),-1.11+e*.445+t*.489,-.86-.199*i),pn.rotation.set(-.37+.27*i,.168*r,-r*(.33+.028*i))}var vu=new Za(5823999,.48,1.66);On.add(new ja(13823487,12544072,1.76),vu);for(let[n,e,t,i,r]of[[-1,2,-2,16487739,4.7],[1,1,1,11324159,1.97],[-1,1,1,16708061,1.45]]){let s=new Vs(i,r);s.position.set(n,e,t),On.add(s)}var xM=w(0,-1,0),fg=w(1,0,0),Mm=w(),Ew=w(),ia=w(),fl=w(),i0={idle:[.304,-.193,-.516,.082,.369,-.947],highR:[.427,.042,-.497,.568,.698,-.731],highL:[-.074,.039,-.603,-1.28,.729,-1.24],edgeR:[.395,-.093,-.551,.946,.007,-.514],edgeL:[-.089,-.11,-.592,-1.293,.091,-1.567],lowR:[.408,-.277,-.536,.853,-.115,-1.29],lowL:[-.094,-.252,-.589,-1.13,-.253,-1.79],flare:[.279,.012,-.683,-.778,1.315,-.584],sky:[.207,.093,-.538,-.167,1.328,-.523],ground:[.144,-.294,-.66,-.479,-.652,-1.25],coil:[.284,-.18,-.446,-.195,.116,-1.553],thrust:[.113,-.098,-.788,-.202,.095,-1.608],rake:[.168,-.075,-.704,-.241,.103,-1.222],back:[.107,-.108,-.706,-.091,.218,-.865],split:[.149,-.038,-.672,-.214,.059,-.921],lift:[.104,-.172,-.638,-.119,.276,-1.137],point:[.137,-.132,-.663,-.183,.175,-1.42],pinch:[.291,-.117,-.667,-.942,.613,-.842],block:[.229,-.118,-.528,-2.16,.816,-1.162]},hg={1:[["highR","rake","lowL"]],2:[["sky","split","ground"]],3:[["lowR","lift","highL"]],4:[["edgeL","back","edgeR"]],5:[["edgeR","rake","edgeL"],["lowL","back","highR"]],6:[["coil","thrust","pinch"]],8:[["coil","thrust","point"]],9:[["lowL","lift","sky"],["highR","split","ground"]],10:[["sky","split","ground"],["lowR","lift","highL"]],11:[["coil","thrust","coil"],["coil","rake","edgeL"]],12:[["highR","rake","lowL"],["lowL","back","highR"],["sky","split","ground"]],13:[["highL","split","lowR"]],14:[["lowL","lift","highR"]],15:[["highR","split","ground"]],17:[["edgeR","rake","edgeL"],["lowL","back","highR"],["highR","rake","lowL"],["sky","split","ground"]],20:[["block","back","highR"]],21:[["highR","rake","lowL"],["lowL","split","highR"]],23:[["lowR","lift","flare"]],25:[["highR","rake","lowL"],["lowL","lift","highR"]]};function yM(n){let e=[],t=hg[n.kind];if(!t)return[];function i(r,s){e.push([r,i0[s]])}i(0,"idle");for(let r=0;r<t.length;r++){let[s,o,a]=t[r],l=n.times[r];if(!Number.isFinite(l))return[];let c=n.times[r-1]??0,u=n.times[r+1]??1,f=t[r+1]?.[0],h=r?.351:n.kind===11?.619:n.kind===20?.584:.491,p=f===void 0?.467:a===f?.482:.351;(r===0||s!==t[r-1][2])&&i(l-Ce((l-c)*h,.122/n.duration),s),i(l,o),i(l+Ce((u-l)*p,.127/n.duration),a)}return i(1,"idle"),e}function dg(n,e){if(!n)return null;let t=n.route??(n.route=yM(n));if(!t.length)return null;let i=0;for(;i<t.length-2&&e>t[i+1][0];)i++;let r=t[i],s=t[i+1],o=t[i-1],a=t[i+2],l=s[0]-r[0],c=Ee((e-r[0])/l),u=c*c*(3-2*c),f=(h,p)=>h*p<=0?0:2*h*p/(h+p);return r[1].map((h,p)=>{let x=s[1][p],y=(x-h)/l,g=o?f((h-o[1][p])/(r[0]-o[0]),y):0,m=a?f(y,(a[1][p]-x)/(a[0]-s[0])):0;return me(h,x,u)+l*c*(1-c)*((1-c)*g-c*m)})}function pg(n){return Y(0,.141,n)*(1-Y(.784,1,n))}function Ll(){let n=d.attack;if(!n)return;let e=Ee(n.age/n.duration),t=dg(n,e);t&&(d.residual=t,d.residualAt=Se,d.residualAmount=pg(e))}function vM(n,e){let t=n.attack,i=t?Ee(t.age/t.duration):0,r=n.guard,s=n.run,o=n.stride,a=t?.kind,l=dg(t,i),c=l?pg(i):0;!l&&n.residual&&e-n.residualAt<.123&&(l=n.residual,c=(1-Y(0,.123,e-n.residualAt))*n.residualAmount);let u=a===16?R(Z*Y(0,.911,i)):0,f=a===18?Y(.02,.349,i)*(1-Y(.45,1,i)):0,h=n.pull?Y(0,.098,n.pull.age)*(1-Y(.71,.996,n.pull.age/n.pull.duration)):0,p=n.ride?Y(0,.842,n.ride.age)*(n.ride.drop?1-Y(0,.484,n.ride.drop.age):1):0,x=ae(f,h),y=1-ae(r,u,x,c),g=R(Z*Ee(n.spring/.362))*(n.springSide===0?0:1),m=n.slidePose*y,v=g*y,_=n.lateral*y,b=n.weight*y,E=n.dashPulse*y,S=n.dip*.053+s*.043+u*.109+x*.047-.017*b;gM(n,n.slidePose*(1-u),g*(1-u));let T=R(Z*Ee(n.clash/.192))*(n.trueClash?1:.59),C=n.moving*.017,A=w(.304+.041*s+.024*R(o)*n.moving-n.swayX*.081,-.193+.006*R(2.44*e)+C*O(2*o)-S+n.swayY*.055,-.516+.022*O(o)*s);A.x+=.062*p,A.y-=.087*p,A.x+=.058*m-.043*_-.022*v,A.y+=.078*m+.023*v-.049*E,A.z+=-.043*m+.041*E+.032*b;let M=.082+.092*R(o)*s-.214*m-.16*_-.113*v,D=.369-.202*s+.029*O(o)*n.moving-.212*m+.083*b+.132*E,z=-.947-.327*m+.219*_+.161*b;if(l){let j=i0.idle,H=!t||!hg[a]?c:1;A.lerp(w(...j.slice(0,3)),c),A.x+=H*(l[0]-j[0]),A.y+=H*(l[1]-j[1]),A.z+=H*(l[2]-j[2]),M=me(M,j[3],c)+(l[3]-j[3])*H,D=me(D,j[4],c)+(l[4]-j[4])*H,z=me(z,j[5],c)+(l[5]-j[5])*H}let P=i0.block,I=ae(r,T*.69)*(1-c);A.lerp(w(P[0]+.043*T,P[1]-.026*T,P[2]+.06*T),I),M=me(M,P[3]+.28*T,I),D=me(D,P[4]+.45*T,I),z=me(z,P[5]+.34*T,I);let U=n.guide*(1-c);M=me(M,n.guideX*.797-.147,U),D=me(D,.251-n.guideY*.787,U),A.x+=U*n.guideX*.062,A.y-=U*n.guideY*.055,vi.position.copy(A),Mm.set(M,D,-1).normalize(),vi.quaternion.setFromUnitVectors(fg,Mm),vi.rotateX(z);let F=ae(0,c,E*.692,s*.632)*(1-x),B=ti.position.set(-.315-.019*R(o)*n.moving+n.swayX*.046,-.205+.021*R(o)*n.moving-.024*n.dip-.103*u,-.481-.047*O(o)*s);B.x-=.056*p,B.y-=.046*p,B.x+=.054*_+.032*b-.087*m-.035*E-.079*F,B.y+=.044*b-.057*v+.041*m+.04*E-.061*F,B.z+=.021*E-.022*b-.03*m+.021*F,B.lerp(w(-.244,-.208,-.595),I),B.lerp(w(-.236,-.116,-.654),x),B.lerp(w(-.227,-.174,-.532),U),ti.rotation.set(-.531+.081*O(o)*n.moving-.36*x+.155*I,-.287-.137*I+.165*x,-.269-.059*R(e*2)-.586*x+.126*s-.308*m-.199*_-.211*v+.23*I),dM(e,U,f+h*.24,F,I,h),cS(e,a,i),vu.position.copy(B).add(w(.016,.16,-.094));let X=mn.stage==="ready"&&!n.ride;vu.color.set(X?16749357:5823999),vu.intensity=X?.021+.187*x:.097+.852*x+.181*I+.176*U;for(let j=0;j<2;j++){let H=ug[j],J=Ae[j];H.position.copy(j?vi.localToWorld(w(-.062,-.037,.044)):ti.localToWorld(w(0,-.061,.002)));let V=w((.359+.042*I)*J,-.471,-.026).sub(H.position);H.scale.y=.886+.201*Ee((V.length()-.407)*1.872),H.quaternion.setFromUnitVectors(xM,V.normalize())}Bn.visible=u>.013,Bn.position.set(.17-.18*u,-.723+.631*u,-.411-.523*u),Bn.rotation.set(-.53+.66*u,.157,.27),vi.localToWorld(ia.set(1.34,.154,0)),vi.localToWorld(fl.set(.094,0,0)),_M(e,t),bM(e),MM(e,t),wM(e),AM(e),gs.aspect=ft.aspect,gs.fov=ae(68,2*Math.atan(.662/ft.aspect)*180/Z)+n.run*3,gs.updateProjectionMatrix()}var hl=Ne(vi);ye(hl,Xn,w(.053,0,0),w(.071,0,0),.093,.096,36);for(let n of[.045,.094,.1])Jt(hl,ce,.055,0,0,n,.0021).rotation.y=Z/2;for(let n=0;n<20;n++){let e=n*Z/10,t=Le(hl,new ln(1),n%5?ge:Ju,.05,.069*R(e),.069*O(e));t.scale.set(.002,.006,.02),t.rotation.x=-e,tt(hl,ce,.046,.106*R(e),.106*O(e),.004,.003,.003)}yt(hl);var Hs=Du.trail,yi=[];On.add(Hs);function _M(n,e){if(!e||e.kind===18||e.kind===16||n<(yi[0]?.t??0)){yi.length=0,Hs.visible=!1;return}yi[0]?.stroke!==e&&(yi.length=0);let t=yi[0];for((!t||t.t<n)&&yi.unshift({t:n,stroke:e,b:fl.clone().lerp(ia,.28),tip:ia.clone()});yi.length>2&&n-yi.at(-2).t>.094;)yi.pop();let i=Hs.geometry.attributes.position,r=0,s=0;for(let o=0;o<16;o++){let a=n-o*.0061;for(;s<yi.length-1&&yi[s+1].t>a;)s++;let l=yi[s],c=yi[s+1]||l,u=Ee((l.t-a)/(l.t-c.t||1)),f=l.b.clone().lerp(c.b,u),h=l.tip.clone().lerp(c.tip,u);i.setXYZ(o*2,f.x,f.y,f.z),i.setXYZ(o*2+1,h.x,h.y,h.z),r=ae(r,ia.distanceTo(h))}i.needsUpdate=!0,Hs.material.opacity=Y(.094,.66,r)*(e.kind===17?.461:e.kind===20?.527:e.kind===21?.402:e.kind===25?.414:.283),Hs.visible=Hs.material.opacity>.006}var $a=(()=>{let n=[],e=[],t=[];for(let o=0;o<=60;o++){let a=o/60,l=.133*a*a;for(let u=0;u<=1;u++)n.push(.14+a*1.57,l-.037,0),e.push(a,u);if(o===0)continue;let c=o*2;t.push(c-2,c-1,c,c,c-1,c+1)}let i=new Mt;i.setAttribute("position",new Ge(n,3)),i.setAttribute("uv",new Ge(e,2)),i.setIndex(t);let r=new yn({transparent:!0,depthWrite:!1,side:mt,blending:In,uniforms:{clock:{value:0},heat:{value:0}},vertexShader:`
    varying vec2 st;
    uniform float clock,heat;
    void main(){
      st=uv;
      vec3 p=position;
      float q=uv.x*24.+clock*23.;
      float amp=.12+.048*sin(q)+.025*sin(2.12*q+clock*5.)+.024*sin(q*3.39);
      p.y-=(uv.y-.18)*amp*heat*(.44+.56*sin(3.14*uv.x));
      p.z+=uv.y*.048*sin(q*.44);
      p.x-=uv.y*.117*heat;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec2 st;
    uniform float clock,heat;
    void main(){
      float f=pow(1.-st.y,1.51);
      vec3 tint=mix(vec3(1.,.092,.006),vec3(1.,.823,.326),f*f);
      float wave=sin(st.x*30.+clock*17.);
      gl_FragColor=vec4(tint,heat*f*(.893+.094*wave));
    }`}),s=Le(Fr,i,r);return s.frustumCulled=!1,s.castShadow=!1,{o:s,shader:r,halo:Un(vi,16736281,.106,0,.028,.893,.73)}})();function bM(n){let e=d.flame?Ee(d.dashPulse*1.36):0;$a.o.visible=$a.halo.visible=e>.017,$a.shader.uniforms.heat.value=e,$a.shader.uniforms.clock.value=n,$a.halo.material.opacity=e*.534,L0.emissive.setRGB(1.41*e,.139*e,.0082*e)}var mg={value:0},gg={value:0},ru=Un(Fr,6876415,.27,.005,.033,.28,.66),r0=Ne(Fr);for(let n of Ae){let e=.0216*n;for(let t=0;t<5;t++){let i=.389+t*.092,r=.133*((i-.14)/1.57)**2+.013,s=ht(r0,t===0?Ju:ce,i,r,e,.014,.014,.0021,52e-5);s.rotation.z=.7854;for(let o of Ae)ye(r0,ge,w(i+o*.008,r,e),w(i+o*.028,r,e),.0014,68e-5,5)}}yt(r0);L0.onBeforeCompile=n=>{n.uniforms.charged=mg,n.uniforms.steelTime=gg,n.vertexShader=`varying vec3 alongBlade;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   alongBlade=position;
 `),n.fragmentShader=`varying vec3 alongBlade; uniform float charged; uniform float steelTime;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float reach=alongBlade.x;
   float local=(reach-.14)/1.57;
   float edge=alongBlade.y-.133*local*local;
   float wave=.002*sin(reach*42.)+.00134*sin(reach*73.);
   float tide=smoothstep(-.02,-.014,edge+wave);
   float polish=dot(normalize(vViewPosition),vec3(.521,.439,.739));
   float seam=smoothstep(.002,.0031,abs(edge+.016+wave));
   diffuseColor.rgb*=mix(vec3(.82,.94,1.08),vec3(.37,.547,.72),tide);
   diffuseColor.rgb*=.934+.047*cos(edge*838.+wave*80.);
   diffuseColor.rgb+=vec3(.22,.42,.55)*(1.-seam);
   float band=reach-(.922+.566*sin(steelTime*.734)+.46*polish);
   float glint=exp(-92.*band*band);
 `).replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=(.56*glint+.066)*vec3(.76,.831,.97);
   totalEmissiveRadiance+=charged*vec3(.092,1.77,1.8)*(.471+.321*sin(reach*9.-steelTime*26.));
 `)};function MM(n,e){let t=n-d.returnAt,r=nf()?(1-Y(.67,.914,t))*(.844+.146*R(t*12)):0;if(e?.kind===20&&(r=ae(r,1-Y(.23,.506,e.age))),t<.156&&t>=0&&(r=ae(r,R(Z*t/.156))),(e?.kind===21||e?.kind===23||e?.kind===25)&&(r=ae(r,.881*R(Z*Ee(e.age/e.duration)))),d.ride?.drop?.strike&&(r=ae(r,Y(.016,.874,d.ride.drop.age/d.ride.drop.length))),r=ae(r,1-Y(.061,.477,n-d.starAt)),mg.value=r,gg.value=n,ru.visible=r>.01,ru.visible){let s=.197+1.553*Y(0,.42,t);ru.position.set(s,.133*((s-.14)/1.57)**2,.007),ru.material.opacity=r*.71}}var s0=(()=>{let n=Ne(),e=[];for(let t of Ae){let i=Ne(n),r=[],s=[],o=[];for(let u=0;u<56;u++){let f=u/55,h=(2*f-1)*1.023;for(let x=0;x<=1;x++){let y=1.697-x*(.006+.156*R(Z*f));r.push(y*R(h),y*O(h)-1.598,-.422*(1-O(h))),s.push(f,x)}let p=u*2;u>0&&o.push(p-2,p-1,p,p-1,p,p+1)}let a=new Mt;a.setAttribute("position",new Ge(r,3)),a.setAttribute("uv",new Ge(s,2)),a.setIndex(o);let l=new yn({transparent:!0,blending:In,depthWrite:!1,side:mt,uniforms:{beat:{value:0}},vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,fragmentShader:`
    varying vec2 st;uniform float beat;
    void main(){
      float a=sin(3.14159265*st.x);
      float drawn=1.-smoothstep(beat*4.6-.15,beat*4.6+.19,st.x);
      float fade=1.-smoothstep(.172,1.,beat);
      vec3 color=mix(vec3(.97,1.,1.),vec3(.02,.746,1.),smoothstep(.0,.32,st.y));
      gl_FragColor=vec4(color,drawn*fade*pow(1.-st.y,1.76)*sqrt(max(0.,a)));
    }`}),c=Le(i,a,l);c.castShadow=!1,c.receiveShadow=!1,e.push({side:t,paint:l,root:i})}return n.visible=!1,{o:n,halves:e}})();function SM(n){let e=Gt(d,n);d.lastReturn=Se,s0.o.position.set(n.x-.447*R(e),n.y+1.277+n.air,n.z+.447*O(e)),s0.o.rotation.y=-e,Xt(n.x,n.y+1.34,n.z,8777470,19,.78),st(2130,341,.367,.237,.571,.024),nt("sine",826,415,.076,.187)}function wM(n){let e=n-d.lastReturn,{o:t,halves:i}=s0;if(t.visible=e>=0&&e<.438,!!t.visible)for(let{side:r,paint:s,root:o}of i){let a=(e-(r<0?.069:0))/.36;o.visible=a>0&&a<1,o.visible&&(s.uniforms.beat.value=a,o.rotation.z=r*(.56+.06*a),o.scale.setScalar(.864+.571*(1-(1-a)**2)),o.position.y=a*.164)}}var Qu=[0,1].map(n=>{let e=[],t=[],i=[];for(let a=0;a<=96;a++){let l=a/96,c=n?-1:1,u=l*Z,f=R(u),h=c*1.436*f,p=.493*R(u*2),x=c*1.436*O(u),y=.986*O(u*2),g=Bt(x,y);for(let v=0;v<=1;v++){let _=(v-.39)*(.093+.257*f);e.push(h-_*y/g,p+_*x/g,-.31+.616*f+.138*c*O(u)),t.push(l,v)}let m=a*2;a&&i.push(m-2,m-1,m,m-1,m,m+1)}let r=new Mt;r.setAttribute("position",new Ge(e,3)),r.setAttribute("uv",new Ge(t,2)),r.setIndex(i);let s=new yn({transparent:!0,blending:In,depthWrite:!1,side:mt,uniforms:{phase:{value:0},tint:{value:n?w(1,.423,.064):w(.034,.88,1)}},vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    varying vec2 st;uniform vec3 tint;uniform float phase;
    void main(){
      float t=st.x,y=st.y;
      float lead=phase*5.25;
      float tip=1.-smoothstep(lead-.07,lead+.054,t);
      float tail=1.-smoothstep(.48,1.,phase-.04*t);
      float falloff=smoothstep(.0,.14,min(t,1.-t));
      float size=sin(t*3.14159265);
      float edge=y-.3-.081*sin(8.*t+phase*6.)*size;
      float rib=1.-smoothstep(.005,.046,abs(edge));
      float silk=1.-smoothstep(.0,.029,abs(edge-.208-.095*cos(t*17.+phase*6.)));
      float thread=1.-smoothstep(.0,.012,abs(y-.78-.127*sin(t*12.-phase*7.)));
      float sheen=pow(max(0.,1.-abs(edge)*2.87),2.);
      float spark=1.-smoothstep(.006,.061,abs(t-lead+.06));
      vec3 rgb=tint*(sheen*.81+.72*silk+.56*thread)+vec3(.94,1.,1.)*(rib*.79+spark*sheen*1.22);
      gl_FragColor=vec4(rgb,tip*tail*falloff);
    }`}),o=Le(ke,r,s);return o.castShadow=o.receiveShadow=o.visible=!1,{o,paint:s,at:-10,span:n?.617:.919}});function TM(n){let e=Qu[n];e.at=Se;let t=n?2.217:2.41;e.o.position.set(d.x+R(d.yaw)*t,d.y+1.292-.27*d.duck,d.z-O(d.yaw)*t),e.o.rotation.set(0,-d.yaw,.176,"YXZ"),nt("sine",n?658:439,n?822:555,.055,.26),st(1817,324,.277,.147,n?-.61:.61)}function AM(n){for(let{o:e,paint:t,at:i,span:r}of Qu){let s=(n-i)/r;e.visible=s>=0&&s<1,e.visible&&(t.uniforms.phase.value=s,e.scale.setScalar(.916+.131*Y(.02,1,s)),e.rotation.z=.23-.153*s)}}var It={light:0,goal:0,base:0,start:-1,span:0,chime:0,memory:[],folds:[],plan:[],total:0};function EM(){let n=[],e=[],t=[],r=(o,a,l)=>{let c=n.length/3;for(let u=0;u<12;u++){let f=u*Ue/12;if(n.push(o*R(f),a,o*O(f)),e.push(l),!c)continue;let h=(u+1)%12;t.push(c+u-12,c+h-12,c+u,c+u,c+h-12,c+h)}};for(let[o,a,l]of[[.01,-.875,-2],[.083,-.864,-2],[.031,-.609,-2],[.031,-.587,-1],[.24,-.574,-1],[.255,-.519,-1],[.289,-.502,-3],[.289,-.483,.315],[.397,-.336,.701],[.436,-.199,1.083],[.45,.033,1.421],[.434,.24,1.371],[.374,.384,.959],[.282,.476,.488],[.28,.478,-3],[.316,.511,-3],[.31,.524,-1],[.258,.537,-1],[.259,.584,-1],[.005,.594,-1]])r(o,a,l);let s=new Mt;return s.setAttribute("position",new Ge(n,3)),s.setAttribute("paper",new Ge(e,1)),s.setIndex(t),s}function CM(n){let e=EM(),t=new yn({side:mt,vertexShader:`
    attribute float paper;
    varying vec3 dye,local;
    varying float stripe,dist;
    void main(){
     vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);
     local=position;dye=instanceColor;stripe=paper;dist=-mv.z;
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 dye,local;
    varying float stripe,dist;
    void main(){
     float a=atan(local.x,local.z);
     float h=local.y;
     vec3 light;
     if(stripe<0.){
       light=stripe< -2.5?vec3(.621,.266,.037):stripe< -1.5?vec3(.387,.029,.006):vec3(.029,.013,.01);
     }else{
       float width=clamp(.839*fwidth(h),.002,.145);
       float cote=cos(a*12.);
       float rib=smoothstep(.966-width*.566,1.,cote);
       float pleat=cos(113.*h);
       vec3 core=pow(dye,vec3(1.052))*1.12+vec3(.052,.031,.011);
       light=mix(dye*.319,core,clamp(stripe*.715,0.,1.))*stripe*1.46;
       light*=1.+.085*pleat*(1.-smoothstep(.004,.052,width));
       light*=1.-rib*.866*(1.-smoothstep(.044,.144,width));
       // Lacquer blossom repeated around the four faces.
       vec2 q=vec2(asin(sin(2.*a))*.222,h+.012);
       float r=length(q);
       float petal=.124+.037*cos(atan(q.x,q.y)*5.);
       float crest=(1.-smoothstep(petal-width,petal+width,r))*smoothstep(.025,.038+width,r);
       float outline=1.-smoothstep(.006,.006+width,abs(r-.183));
       light=mix(light,vec3(.187,.04,.008),.8*max(crest,outline)*(1.-smoothstep(.026,.085,width)));
     }
     light=mix(light,vec3(.692,.286,.167),smoothstep(27.,98.,dist)*.424);
     gl_FragColor=vec4(light,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),i=new an(e,t,n),r=new an(new Dn(1,1),new yn({transparent:!0,blending:In,depthWrite:!1,vertexShader:`
    varying vec2 U;varying vec3 tint;
    void main(){
     vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
     float d=length(instanceMatrix[0].xyz);
     center.xy+=position.xy*d*3.86;
     tint=instanceColor;U=uv-.5;
     gl_Position=projectionMatrix*center;
    }`,fragmentShader:`
    varying vec2 U;varying vec3 tint;
    void main(){
     float radius=dot(U,U);
     float a=exp(-19.*radius)*(1.-smoothstep(.139,.246,radius));
     gl_FragColor=vec4(tint*.647,a*.29);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),n);return i.frustumCulled=r.frustumCulled=!1,i.count=r.count=0,i.setColorAt(0,$e(16748860)),r.instanceColor=i.instanceColor,r.instanceMatrix=i.instanceMatrix,i.instanceMatrix.setUsage(ss),i.instanceColor.setUsage(ss),ke.add(i,r),{body:i,aura:r}}function RM(){let n=Ne(ke,0,4.876,-47.843),e=Pe(1514280,.456,.361,{normalMap:zi,normalScale:new ve(.143,.126)});ht(n,e,0,.026,-.036,11.38,3.54,.102);for(let c of[-1.76,-1.685,1.654,1.753])ht(n,ge,0,c,.057,11.428,.034,.064),ht(n,Xn,0,c-.036,.064,11.462,.061,.084);let t=Pe(4400179,.547,.41),i=document.createElement("canvas"),r=i.getContext("2d");i.width=1536,i.height=1536;let s=[],o=11;for(let c=0;c<o;c++){let b=function(T,C,A,M){r.save(),r.translate(0,T),r.strokeStyle=_,r.lineWidth=2.3;for(let D of[C,C*.861,C*.25])r.beginPath(),r.arc(0,0,D,0,Ue),r.stroke();r.fillStyle="#"+h.getHexString();for(let D=0;D<A;D++)r.rotate(Ue/A),r.beginPath(),r.moveTo(0,-C*.274),r.lineTo(-C*.145,-C*.44),r.lineTo(0,-C*(D%2&&M?.565:.792)),r.lineTo(C*.145,-C*.44),r.closePath(),r.stroke(),D%2===0&&r.fill();r.restore()},u=pt[c],f=(c===10?0:(c%2?1:-1)*(5-kt(c/2)))*.998,h=$e(Er[u.id][3]),p=Er[u.id][0].toUpperCase(),x=Er[u.id][4].toUpperCase(),y=$e(16751444).lerp(h,.33),g=c%6*256,m=kt(c/6)*768;r.save(),r.translate(g+128,m+384);let v=r.createLinearGradient(-115,-369,105,369);v.addColorStop(0,"#2c2437"),v.addColorStop(.4,"#0e111c"),v.addColorStop(1,"#302037"),r.fillStyle=v,r.fillRect(-128,-384,256,768),r.lineWidth=1.96,r.strokeStyle="#c48d54";for(let T of[14,22])r.strokeRect(-128+T,-384+T,256-2*T,768-2*T);r.fillStyle="#ffdc9d",r.font="bold 34px Georgia",r.textAlign="center",r.fillText(p,0,142,195),r.fillStyle="#efd09b",r.font="600 17px Segoe UI",r.fillText(x,0,182,177);let _="#"+y.getHexString();b(-249,77,5+c%6,c%3);for(let T=0;T<7;T++){r.fillStyle=T===3?_:"#96724b",r.save(),r.translate(0,218+T*17),r.rotate(.7854);let C=T===3?7:3;r.fillRect(-C,-C,C*2,C*2),r.restore()}r.restore();let E=new Dn(.831,2.77),S=E.attributes.uv;for(let T=0;T<S.count;T++)S.setXY(T,(g+3+250*S.getX(T))/1536,1-(m+4+760*(1-S.getY(T)))/1536);E.translate(f,.046,.128),s.push(E);for(let T of Ae){ht(n,ce,f+T*.434,.03,.079,.03,2.791,.108),ht(n,t,f,1.429*T+.03,.101,.932,.086,.092),ht(n,ge,f,1.476*T+.03,.1,.821,.021,.111);for(let C of Ae)ht(n,ce,f+T*.358,C*1.428+.03,.163,.057,.057,.039).rotation.z=Z*.25}ye(n,ce,w(f,.394,.133),w(f,.194,.218),.009,.008,7),It.memory.push({x:f,e:u,c:h,bright:y})}yt(n);let a=new ns(i);a.colorSpace=Pn,a.anisotropy=4;let l=Le(n,os(s),new en({map:a}));l.castShadow=!1,n.traverse(c=>c.castShadow=!1);for(let c of Ae){let u=Ne(ke,c*5.31,7.472,-42.98);Al(c*5.31,-42.98,1.721,4.87,7.33);for(let f=0;f<4;f++){let h=-3.652+f*2.42;for(let p of Ae){ht(u,Xn,p*1.171,.037,h,.246,.197,2.56),ht(u,ge,p*1.171,-.051,h,.272,.048,2.565);let x=ht(u,Wt,p*.946,.148,h,.55,.211,.68);x.rotation.y=Z/4}ht(u,Wt,0,.157,h,3.421,.209,.264),ht(u,ce,0,.043,h,3.36,.051,.241)}yt(u),u.traverse(f=>f.castShadow=!1)}}function PM(n){let e=new Map;n.root.traverse(r=>{r.isMesh&&(e.has(r.parent)||e.set(r.parent,[]),e.get(r.parent).push(r))});let t=[],i=0;for(let[r,s]of e){let o=i*2.399963,a=.5+.5*R(i*7.28),l={joint:r,plates:s,offset:.12*a,angle:o,wind:.34+.57*(.5+.5*R(2.84*i)),radial:w(O(o),0,R(o)),spin:w(.47+R(o),.33*O(o),1).normalize()};t.push(l),i++}return t}var Sm=new _t,Ud=new Hn,su=w(),wm=w(),Nd=w();function IM(){for(let n of pt)if(!(!n.memorial||n.dead<.268||n.dead>1.17||!n.f.actor.visible))for(let e of n.shell){let t=Ee((n.dead-.268-e.offset)/.774);if(!t)continue;let i=Y(0,1,t),r=ae(.002,1-Y(.084,.851,t));wm.setScalar(r),Nd.setFromMatrixPosition(e.joint.matrixWorld),Ud.setFromAxisAngle(e.spin,(1.67+e.wind)*i),su.copy(Nd).multiplyScalar(-r).applyQuaternion(Ud).add(Nd),su.addScaledVector(e.radial,(.398+e.wind*.22)*R(Z*i)),su.y+=.33*i-e.wind*i*.45,Sm.compose(su,Ud,wm);for(let s of e.plates)s.matrixWorld.premultiply(Sm)}}function DM(){let n=8721;function e(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}for(let t=0;t<164;t++){let i,r,s,o,a,l;if(t<54)i=(t%2?1:-1)*(2.302+e()*4.42),r=-[.17,10.81,23.784][t%3]-e()*[4.64,7.552,1.56][t%3],s=.094,o=19+e()*9,a=.218+e()*.334,l=.616+e()*.91;else{let u=Ue*(t-54)/110+e()*.053,f=24+e()*34;i=R(u)*f,r=O(u)*f-11.56,s=4.213+e()*6,o=25+e()*29,a=.321+e()*.714,l=.678+e()*1.27}let c=LM(t,e());It.plan.push({i:t,x:i,z:r,base:s,limit:o,size:a,speed:l,tone:c,delay:1.04+e()*6.85,turn:Ue*e()})}for(let t of pt)t.shell=PM(t.f);It.kit=CM(200),It.shreds=new an(Rl,new en({color:16777215,side:mt}),286),It.shreds.setColorAt(0,$e(16752450)),It.shreds.count=0,It.shreds.frustumCulled=!1,ke.add(It.shreds);for(let t=0;t<26;t++){let i=2.39996*t;It.folds.push({u:e(),x:R(i),z:O(i),y:e()*1.69,w:e()*.079+.042,r:e()*.385+.185})}RM()}function LM(n,e){return $e([15419673,16751154,14297105,16756798,16737305][n%5]).multiplyScalar(.714+e*.619)}function zM(){Object.assign(It,{light:0,goal:0,base:0,start:-1,span:0,chime:0,total:0}),Vu.value=0;for(let n of pt)n.memorial=!1}function xg(n,e){It.base=It.light,It.goal=n,It.start=Se,It.span=e}function UM(){Nn=Se||.001,xg(1,8.7);for(let n of Rr)n.player||(n.life=0);tf=!0,ml=Se,d.hp=200,d.focus=100,d.endurance=100,Mi(d.x,d.y+.113,d.z,9.85,16762727),wt("Eleven blades at rest",3.282);for(let n of[82.41,123.47,165.81,246.94])nt("sine",n*1.019,n,.086,3.8,0,.043)}var Fd=[[0,329.63,-.421],[.64,440,.17],[1.37,493.88,-.11],[2,659.26,.36],[3.65,739.99,-.48],[4.12,659.26,.311],[4.813,554.36,.259],[5.66,493.88,-.197],[6.58,329.63,.377],[7.94,440,-.224],[8.22,659.26,.14]];function NM(){if(!Nn)return;let n=Se-Nn;for(It.light=me(It.base,It.goal,Y(0,It.span,Se-It.start)),Vu.value=It.light;It.chime<Fd.length&&n>=Fd[It.chime][0];){let[e,t,i]=Fd[It.chime++];e===3.65&&wt("Dawn over the Glass Sea",3.14),e===8.22&&(d.bellCD=0,wt("The last bell can turn the sky",3.4)),ll(t*.5,2.7,.087,i,.012),nt("sine",t*1.002,t,.068,1.74,0,.024),nt("sine",t*2.012,t*2,.021,1.26,.013,.028)}}var FM=ke.fog.color.clone(),kM=$e(15773581),BM=hi.color.clone(),OM=$e(16763798),VM=sl.color.clone(),GM=$e(12967418),HM=$e(16740904),WM=$e(16759648),Jo=$e(16777215);function kd(n,e,t,i,r,s,o=0){if(i<.007)return;let a=It.total++;St.position.set(n,e,t),St.rotation.set(.068*R(r*1.145),r,o),St.scale.set(i,i*1.119,i),St.updateMatrix(),It.kit.body.setMatrixAt(a,St.matrix),It.kit.body.setColorAt(a,s)}function XM(n){f4();let{kit:e,light:t,shreds:i}=It;ke.fog.color.copy(FM).lerp(kM,t),ke.fog.density=.0147+.00217*t,hi.color.copy(BM).lerp(OM,t),hi.intensity=3.85+1.163*t,sl.color.copy(VM).lerp(GM,t),sl.intensity=1.82-.113*t,It.total=0;let r=0;for(let s of It.memory){let{x:o,e:a,c:l,bright:c}=s;if(!a.memorial)continue;let u=a.dead;if(Jo.copy(c).lerp(l,.758),kd(o,4.933,-47.631,.249*Y(.457,1.212,u),.026*R(n*2.6+a.j),Jo,.029*O(n*1.477+a.j)),u>5.33)continue;let f=Y(.4,5.25,u),h=a.y+a.air*(1-Y(0,.633,u)),p=ar(a.x,a.z,.642),x=h+1.092+6.6*f,y=1-Y(Ce(p-.66,h+5.98),Ce(p-.199,h+7.61),x),g=Y(.318,.993,u)*y,m=Y(.563,1.726,Bt(a.x-d.x+.274*R(4*f+a.j)*f,a.z-d.z+.368*f,x-1.6-d.y+.658*d.duck));if(Jo.copy(l).lerp(HM,.39),kd(a.x+.274*R(4*f+a.j)*f,x,a.z+.368*f,.575*g*m,n*.68+a.j,Jo,.124*R(n*1.99+a.j)),!(u>2.42))for(let v of It.folds){let _=(u-.168-v.u*.427)/(1.31+v.u*.482);if(_<=0||_>=1)continue;let b=Y(0,1,_)*4.84,E=R(b),S=O(b),T=(.24+v.r*R(Z*_))*(1-.832*_*_),C=h+.273+v.y*(1-_)+1.825*_,A=v.w*Y(0,.141,_)*(1-Y(.71,1,_));St.position.set(a.x+(v.x*S+v.z*E)*T,C,a.z+(v.z*S-v.x*E)*T),St.rotation.set(3.71*_+v.x,7.145*_+v.y,_+v.z),St.scale.setScalar(A),St.updateMatrix(),i.setMatrixAt(r,St.matrix),Jo.copy(WM).lerp(l,.51-.446*v.x).multiplyScalar(1.241+v.u),i.setColorAt(r++,Jo)}}if(i.visible=!!r||!window.ready,i.count=r,r&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0),Nn)for(let s of It.plan){if(Li&&s.i>87)break;let o=n-Nn-s.delay;if(o<0)continue;let a=o*s.speed/s.limit%1,l=s.turn+o*.526,c=s.size*Y(0,.045,a)*(1-Y(.78,1,a)),u=s.x+R(l)*.441+a*a*1.259,f=s.z+O(l*.719)*.4,h=s.base+a*s.limit+.095*R(l*.43),p=Bt(u-d.x,f-d.z,h-d.y-1.62),x=Y(.602,1.941,p);s.i>=54&&h<11&&(x*=Y(4,13,p)),kd(u,h,f,c*x,l*.431,s.tone,.124*R(l*.865))}e.body.count=e.aura.count=It.total,e.body.visible=e.aura.visible=It.total>0||!window.ready,It.total&&(e.body.instanceMatrix.needsUpdate=!0,e.body.instanceColor.needsUpdate=!0)}function oi(n,e,t,i,r,s={}){return{wind:n,end:e,reach:t,travel:i,hits:r,...s}}var o0={1:oi(.625,.59,2.77,.57,[[.212,19,"down"]],{lean:.37}),2:oi(.668,.79,2.79,1.959,[[.409,21,"back"]],{air:.681,spin:-1,start:4.29}),3:oi(.906,.81,2.957,.72,[[.351,29,"hammer"]],{slam:1,lean:.614}),4:oi(.512,1.088,2.67,.67,[[.183,11,"jab"],[.47,11,"jab"],[.789,13,"jab"]],{lean:.214}),5:oi(.743,.626,2.791,1.74,[[.286,19,"jab"]],{back:.874}),6:oi(.697,1.272,2.847,1.117,[[.271,15,"back"],[.849,15,"high"]],{spin:1}),7:oi(.924,.844,3.019,1.851,[[.442,29,"hammer"]],{air:.742,slam:1,lean:.47,start:4.16}),8:oi(.739,1.19,2.747,.84,[[.263,13,"low"],[.809,16,"rise"]]),9:oi(.549,.693,2.848,1.896,[[.247,25,"jab"]],{start:4.09,flash:!0}),10:oi(.692,.754,3.041,1.061,[[.359,22,"jab"]],{spin:1,start:3.251}),11:oi(.731,1.177,2.698,1.42,[[.298,14,"back"],[.825,15,"down"]],{air:.71,start:3.784}),kick:oi(.495,.73,2.39,.562,[[.338,14,"foot"]],{label:"Iron heel"}),cut:oi(.621,.575,2.689,.61,[[.207,19,"back"]],{label:"Crosscut"}),sweep:oi(.668,.727,2.749,.72,[[.324,18,"high"]],{label:"High wheel",spin:1}),cast:oi(.856,.55,0,0,[[.18,0,"star"]],{label:"Star cast"})};function qM(n,e,t){return t?"cast":!n.pattern||n.pattern%2===0||e>2.91||n.kind==="cast"?n.id:n.pattern%6===1&&e<2.573?"kick":n.pattern%6===3?"sweep":"cut"}function yg(n,e){let t=o0[e];n.art=t,n.kind=e,n.state="wind",n.age=0,n.pattern++,n.beat=0,n.cue=0,n.launched=!1,n.swing=!1,n.duration=t.wind*(n.role==="champion"&&n.phase===2?.788:1),n.duration*=wn.duelist?.911:1;let i=t.hits[t.hits.length-1][0];pl=n.duration+i+(wn.duelist?.142:.265),st(242,670,.216,n.duration,.22,.094),nt("triangle",123+n.id*6,151+n.id*7,.063,.21),t.air&&nt("sine",222,491,.076,.31),t.slam&&Tn(79,.352)}function YM(n,e,t){let i=n.art,r=n.age/n.duration,s=n.duration-n.age;r<.68&&(n.face+=tn(n.face,t)*(1-cn(-11*e)));let o=0;if(i.back&&r<.67&&(o=-i.back*R(Z*r/.67)*Z/(1.34*n.duration)),i.air&&!n.launched&&s<=i.air-i.hits[0][0]-(i.slam?0:.103)){n.launched=!0;let a=s+i.hits[0][0]+(i.slam?0:.103);n.vy=8.5*a,n.y<.01&&or(n.x,n.z,.65),st(315,1386,.312,.238,.137)}return s<=0&&(n.state="attack",n.age=0),o}function jM(n,e,t,i){let r=n.art,s=n.age,o=r.hits[n.beat],[a,l,c]=o||[9,0,""],u=0;if(o&&c!=="star"){let f=n.beat?Ce(.194,(a-r.hits[n.beat-1][0])*.65):a,h=Ee(1+(s-a)/f),p=r.travel*(n.beat?.255:1),x=(c==="foot"?1.72:c==="jab"?2.52:c==="hammer"?2.215:2.312)*n.size;u=Ce(p*Z*.5*R(Z*h)/f,ae(0,(e-x)*13.2)),n.cue===n.beat&&s>=a-.102&&(r.flash&&(st(2101,131,.321,.28,.563),Xt(n.x,n.y+.348,n.z,n.f.light,18,.511)),n.cue++,c==="foot"?st(781,125,.396,.226):Xu(n.f,{strong:!!r.slam,type:c==="jab"?6:c==="rise"?3:1,reverse:c==="back"}))}if(o&&s>=a)if(n.beat++,n.swing=!0,c==="star")Uu(n);else{r.slam&&(Tn(52,.67),n.y<.01&&or(n.x,n.z,1.631),Xt(n.x+R(n.face)*.72,n.y+.19,n.z-O(n.face)*.72,n.f.light,18,.776));let f=d.y-n.y-n.air,h=c==="high"&&d.duck>.75||c==="low"&&f>.57,p=c==="jab"?.538:c==="hammer"?.737:c==="foot"?.763:1.092;!nS(n)&&!h&&i&&oe(tn(n.face,t))<p&&e<r.reach&&oe(f)<1.513&&J0(n,l)}return s>=r.end&&n.state==="attack"&&(n.tired18=Se+(n.role==="champion"?.24:.736),n.turn18*=-1,n.state="recover",n.age=0,n.wait=(r.slam?.818:n.id===9?.302:.528)*(wn.duelist?.757:1)),u}function ZM(n,e,t){let i=n.art,r=n.state==="wind",s=r?n.age-n.duration:n.age;if(e.pierce=e.plunge=e.chamber=e.drive=0,!i||!r&&n.state!=="attack")return 0;let o=0;for(;o<i.hits.length-1&&s>(i.hits[o][0]+i.hits[o+1][0])*.5;)o++;let[a,,l]=i.hits[o],c=s-a,u=i.hits.at(-1)[0],f=r?Y(0,.847,n.age/n.duration):1-Y(u+.063,i.end,s),h=R(Z*Y(-.202,.202,c)),p=Y(-.177,.177,c),x=o%2===0?1:-1,y=i.hits[0][2],g=Y(-.164,-.032,c)*(1-Y(.061,.191,c)),m=1-Y(0,.16,s),v=.54+R(t*3+n.j)*.072;if(e.spin=e.flip=0,e.arc=v,e.twist=.01,e.sweep=0,e.crouch=0,e.lean=.043,e.lunge=0,e.poke=0,e.coil=0,e.attack=r?null:{type:l==="foot"?16:l==="star"?18:1,age:s,d:i.end},l==="star"||l==="foot")return e.arc=me(v,1.15,f),e.coil=.296*m*f,e.sweep=f*.981,e.twist=-.417*m*f,e.crouch=.263*m*f,0;let _=l==="jab"?-.078:l==="hammer"?1.94:l==="down"?1.704:l==="low"?-.286:l==="rise"?-.618:.375,b=l==="jab"?.143:l==="rise"?1.247:l==="low"?-.14:l==="high"?.265:l==="hammer"?-.927:-.621,E=l==="low"?-.372:l==="high"?.286:l==="hammer"?-.187:.013,S=me(_,b,p);l==="down"||l==="hammer"||l==="rise"?S=c<0?me(_,E,Y(-.195,.044,c)/Y(-.195,.044,0)):me(E,b,(Y(-.064,.176,c)-Y(-.064,.176,0))/(1-Y(-.064,.176,0))):S=me(S,E,g);let T=x*(p*2-1),C=T*(l==="back"||l==="low"||l==="high"?2.532:.741);if(l==="rise"&&(C=me(2.532,-1.318,p)),l==="jab"&&(e.pierce=f,e.plunge=Y(-.145,-.013,c)*(1-Y(.024,.139,c)),e.chamber=f*(1-e.plunge)*.651,e.drive=e.plunge*.342,T=-x*(.583-.832*e.plunge),C=0),i.hits.length>1){let A=o===0?1:o,M=(i.hits[A-1][0]+i.hits[A][0])*.5;if(oe(s-M)<.081&&i.hits.length===2){let D=Y(M-.081,M+.081,s);S=me(y==="low"?-.14:-.621,y==="low"?-.618:i.hits[1][2]==="high"?.375:1.704,D),C=me(2.532,i.hits[1][2]==="down"?.741:2.532,D)}i.hits.length===3&&(T=-.53*O(Z*(s-i.hits[0][0])/.303)*(1-1.42*e.plunge),S=.005+.136*R(s*10.51)*(1-e.plunge))}if(l==="jab"&&(S=me(S,-.146-.199*ae(0,n.size-1),Y(0,.633,f))),y==="back"&&i.air&&o===0&&(S-=.161*g),e.arc=me(v,S,f),e.sweep=C*f,e.twist=me(.01,T*(i.slam?.324:.612),f),e.lunge=h*(i.slam?.793:.647),e.coil=(i.slam?.482:.287)*(1-h)*f,e.poke=g*.761,e.lean=.043+(i.lean||.23)*h,e.crouch=(i.slam?.371:l==="low"?.571:.214)*f*(1-(l==="low"?.35:.915)*h),y==="low"&&(e.crouch=f*(.557-.493*Y(i.hits[0][0]+.12,u+.01,s))),i.flash&&(e.crouch+=f*(1-h)*.41,e.twist+=f*(1-h)*.542,e.lean+=h*.267),i.spin){let A=0;for(let[M]of i.hits)A+=Y(M-.538,M-.016,s);e.spin=Ue*i.spin*A,e.sweep*=1-.571*oe(R(e.spin*.5))}if(i.air){let A=i.hits[0][0]+(i.slam?0:.103);e.land=r?0:ae(0,s-A),e.crouch+=.142*Y(A-.022,A+.072,s)*(1-Y(A+.072,A+.236,s))}return g}function vg(n){let e=n.f.trail;e.geometry=e.geometry.clone(),e.geometry.attributes.position.setUsage(ss),e.frustumCulled=!1,e.visible=!1,e.castShadow=!1;let t=[];for(let i=0;i<16;i++)t.push(0,i/15,1,i/15);return e.geometry.setAttribute("ribbonUv",new Ge(t,2)),e.material=new yn({transparent:!0,blending:In,side:mt,depthWrite:!1,uniforms:{strength:{value:0},inkColor:{value:$e(n.f.light)}},vertexShader:`
    attribute vec2 ribbonUv;
    varying vec2 at;
    varying float viewDepth;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mv;
      at=ribbonUv;viewDepth=-mv.z;
    }`,fragmentShader:`
    uniform vec3 inkColor;
    uniform float strength;
    varying vec2 at;
    varying float viewDepth;
    void main(){
      float r=at.x,t=at.y;
      float w=clamp(fwidth(r),.001,.13);
      float rim=1.-smoothstep(.006,.014+w,abs(r-.923+.11*t*t));
      float line=1.-smoothstep(.002,.008+w,abs(r-.852+.067*t));
      float edge=pow(smoothstep(.35,.913,r),2.)*(1.-smoothstep(.901,.997,r));
      float vein=max(rim*.82,line*.451);
      float alpha=(.046*r+.51*edge+vein)*strength;
      alpha*=pow(max(.0,1.-t),1.688)*smoothstep(.274,.981,viewDepth);
      gl_FragColor=vec4(inkColor*1.41+vec3(.43,.58,.59)*vein,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),ke.add(e),{trail:e,pt:Array.from({length:16},()=>({a:w(),b:w(),at:-2})),last:-2,count:0,stamp:-1}}var Ko=w(),Gs=w();function _g(n,e){let t=n.ribbon,i=t.trail;if(!window.ready&&!n.j){i.geometry.setDrawRange(0,0),i.visible=!0;return}if(n.state!=="attack"||!n.art||n.kind==="kick"||n.kind==="cast"||n.dead||!n.cameraVisible||ct(n)>12.5){t.count=0;return}let r=n.f.sword;Ko.set(.631,.01,0).applyMatrix4(r.matrixWorld),Gs.set(1.838,.179,0).applyMatrix4(r.matrixWorld);let s=Gs.distanceTo(ft.position);e*=Y(.422,1.14,s);let o=n.age;(t.stamp!==n.pattern||o<=t.last||o-t.last>.125)&&(t.count=0),t.last=o,t.stamp=n.pattern;let a=t.pt.pop();if(a.a.copy(Ko),a.b.copy(Gs),a.at=o,t.pt.unshift(a),t.count=Ce(16,t.count+1),t.count<2||e<=.02)return;let l=i.geometry.attributes.position,c=ae(t.pt[t.count-1].at,o-.12),u=0;for(let f=0;f<16;f++){let h=me(o,c,f/15);for(;u<t.count-2&&t.pt[u+1].at>h;)u++;let p=t.pt[u],x=t.pt[u+1],y=Ee((p.at-h)/ae(1e-4,p.at-x.at));Ko.lerpVectors(p.a,x.a,y),Gs.lerpVectors(p.b,x.b,y),l.setXYZ(f*2,Ko.x,Ko.y,Ko.z),l.setXYZ(f*2+1,Gs.x,Gs.y,Gs.z)}l.needsUpdate=!0,i.geometry.setDrawRange(0,1/0),i.visible=!0,i.material.uniforms.strength.value=e*Y(.02,.076,o-c)}function JM(n,e,t){if(!un.has("Tab")){rt.save();for(let i of pt){if(!i.hp||!i.art||i.state!=="attack"&&i.state!=="wind")continue;let r=i.state==="wind"?i.age-i.duration:i.age,s=i.art.hits[i.beat];if(!s)continue;let o=s[0]-r,a=An(i),l="#"+$e(i.f.light).getHexString(),c=o<.236;if(oe(a)>1.026&&ct(i)<13){let g=n*.5+Ce(.295*e,.417*n)*R(a),m=e*.5-.251*e*O(a);rt.save(),rt.translate(g,m),rt.rotate(a),rt.fillStyle=c?"#ffeb9c":"#f59432",rt.shadowColor="#220e05",rt.shadowBlur=6;let v=ae(6,e*.011);rt.beginPath(),rt.moveTo(0,-v),rt.lineTo(v,v),rt.lineTo(0,.34*v),rt.lineTo(-v,v),rt.closePath(),rt.fill(),rt.restore()}if(i!==t||e<432)continue;let u=n<=620&&e>=n?ae(100,e*.1345):e*.104,f=Ee(e/825,.8,1.51),h=n/2,p=u+ae(39,42*f);rt.save(),rt.translate(h,p),rt.scale(f,f),rt.fillStyle="rgba(16,12,23,.845)",rt.beginPath(),rt.moveTo(-101,4),rt.lineTo(-93,-10),rt.lineTo(93,-10),rt.lineTo(101,4),rt.lineTo(90,16),rt.lineTo(-90,16),rt.closePath(),rt.fill(),rt.textAlign="center",rt.textBaseline="middle",rt.fillStyle=c?"#fff5b4":"#fff5dd",rt.font="bold 12px Georgia";let x=i.art.label||Er[i.id][4];rt.fillText(x.toUpperCase(),0,.5,148);let y=1-Ee(o/.83);rt.fillStyle=c?"#fff4c2":l,rt.fillRect(-87,11,87*y,1.8),rt.fillRect(87*(1-y),11,87*y,1.8);for(let g=0;g<i.art.hits.length;g++)rt.save(),rt.translate(11*(g-(i.art.hits.length-1)/2),11.7),rt.rotate(.7854),rt.fillStyle=g<i.beat?"#835b41":g===i.beat?"#ffe9a9":l,rt.fillRect(-2.844,-2.844,5.688,5.688),rt.restore();rt.restore()}rt.restore()}}var bg=["vx","arc","twist","reel","lunge","bend","lean","coil","guard","sweep","poke","crouch","plunge","pierce","drive","chamber","opened","flinch"];function Mg(n){if(!n.hp||!n.cameraVisible||!n.art||n.state!=="wind"&&n.state!=="attack")return;let e=n.f;if(!e.feet||typeof e.arc!="number"||Se-n.drawn>.102)return;let t={spin:tn(0,e.spin),attack:e.attack,feet:e.feet,at:Se};for(let i of bg)t[i]=e[i]||0;n.releasePose=t}function KM(n,e){e.unwind=1;let t=n.releasePose;if(!t)return;let i=1-Y(0,n.stun?.146:.173,Se-t.at);if(i<=0){n.releasePose=null;return}for(let r of bg)e[r]=me(e[r]||0,t[r],i);e.spin+=tn(e.spin,t.spin)*i;for(let r=0;r<2;r++){let s=e.feet[r],o=t.feet[r];s.x=me(s.x,o.x,i),s.y=me(s.y,o.y,i),s.z=me(s.z,o.z,i)}t.attack&&(e.attack=t.attack,e.unwind=i)}function $M(n,e,t,i){let r=n.x-e,s=n.z-t,o=Bt(r,s),a=R(n.face),l=O(n.face),c=Ce(4.08,o/ae(1e-4,i)),u=(1-Y(.012,.316,n.air))*(n.stagger>.07?.27:1),f=u*Ee(c/2.26)/ae(1e-6,o);n.gaitX=xt(n.gaitX,f*(a*r-l*s),22,i),n.gaitZ=xt(n.gaitZ,f*(l*r+a*s),22,i),n.walk=xt(n.walk,u*c,19,i);let h=O(n.step);if(n.step+=Ce(o,4.766*i)*2.744*u,n.air<.061&&n.walk>.678&&h*O(n.step)<=0&&Se-n.lastFoot>.154){n.lastFoot=Se;let p=R(n.step)>0?.146:-.146,x=n.y<0;x&&or(n.x+p*l,n.z+p*a,.796),QM(n,x)}}function QM(n,e){if(!dt||Cr||Se<.35||ct(n)>8.95||d.attack?.kind===17)return;let t=ct(n),i=dt.currentTime,r=dt.createGain(),s=dt.createBufferSource(),o=dt.createStereoPanner(),a=dt.createBiquadFilter(),l=R(An(n)),c=(1-Y(1.59,8.95,t))*(n.role==="heavy"?.131:.092)*Ee(.616+n.walk*.16);o.pan.setValueAtTime(l*.927,i);let u=e?.166:.098;a.type="lowpass",a.frequency.setValueAtTime((e?2220:681)*(1-.041*t),i),a.frequency.exponentialRampToValueAtTime(e?597:182,i+u),r.gain.setValueAtTime(1e-5,i),r.gain.linearRampToValueAtTime(ae(14e-5,c),i+.0087),r.gain.exponentialRampToValueAtTime(1e-5,i+u),s.buffer=la,s.connect(a),a.connect(r),r.connect(o),o.connect(Yi),s.start(i,(n.j*.1709+Se*.413)%1.57),s.stop(i+u+.001)}var nr=null,dl=null,us=null;function eS(){let n=V0(0);y0(n,0),N0(n,0),Object.assign(n,{step:.128,vx:0,x:0,y:0,reel:0,fall:0,arc:1.074,lunge:0,win:0,guard:.86,land:0,lean:.187,bend:.083,coil:.26,twist:.295,sweep:.92,poke:.014,attack:null,crouch:.17,spin:0,flash:0,range:4,crumple:0,tumble:0,dash:0,flip:0,feet:[{x:-.426,y:0},{x:.401,y:0}]});let e=[];al(n,1.628),n.root.updateMatrixWorld(!0),n.root.traverseVisible(s=>{if(s.isMesh){let o=gl.get(s.geometry)||s.geometry,a=o.clone().applyMatrix4(s.matrixWorld);a.index||a.setIndex(Array.from({length:a.attributes.position.count},(f,h)=>h)),a.attributes.uv&&a.deleteAttribute("uv");let l=a.attributes.position.count,c=new Float32Array(l*3),u=s.material.color||$e(4558002);for(let f=0;f<l;f++)u.toArray(c,3*f);a.setAttribute("dye",new on(c,3)),e.push({o:s,g:a,src:o})}}),Object.assign(n,{twist:-.34,arc:.57,sweep:-.246,guard:0,lunge:.124,bend:.044,crouch:.016,coil:.065,lean:.005}),al(n,2.38),n.root.updateMatrixWorld(!0);for(let{src:s,o,g:a}of e)a.setAttribute("withdraw",s.attributes.position.clone().applyMatrix4(o.matrixWorld));let t=os(e.map(s=>s.g));ke.remove(n.root);let i=new yn({transparent:!0,depthWrite:!0,uniforms:{release:{value:0}},vertexShader:`
    uniform float release;
    attribute vec3 dye,withdraw;
    varying vec3 wax,N,V,rest;
    void main(){
      vec3 q=mix(position,withdraw,smoothstep(.04,.71,release));
      float u=smoothstep(.34,.99,release);
      rest=position;wax=dye;
      float flutter=sin(14.*q.y+release*5.31);
      q+=vec3(.039*flutter,.32+.039*flutter,.088*cos(q.x*4.+q.y*2.+7.*release))*u;
      vec4 mv=modelViewMatrix*vec4(q,1.);
      N=normalMatrix*normal;V=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform float release;
    varying vec3 wax,N,V,rest;
    void main(){
     float k=rest.y+.105*sin(rest.x*11.+rest.z*4.)+.042*sin(dot(rest,vec3(3.,16.,7.)));
     float threshold=-.38+3.46*smoothstep(.29,1.,release);
     float delta=k-threshold;
     if(delta<0.) discard;
     float rho=dot(normalize(N),normalize(V));
     float rim=pow(1.-abs(rho),2.15);
     float band=1.-smoothstep(.0,.122,delta);
     float plate=dot(wax,vec3(.355,.651,.214));
     vec3 silver=vec3(.092,.623,.724);
     vec3 deep=vec3(.007,.063,.151);
     vec3 dye=mix(deep,silver,clamp(plate*1.29+.229*N.y+.088,.0,1.));
     dye+=vec3(.058,.414,.426)*(.87+.525*sin(k*9.-release*6.28))*rim;
     dye+=vec3(.683,1.92,1.56)*(band+pow(rim,2.)*.377);
     dye+=vec3(1.,.945,.589)*smoothstep(.332,1.54,wax.r);
     float a=(.793+.198*rim+.287*band)*smoothstep(.0,.087,release)*(1.-smoothstep(.682,.978,release));
     gl_FragColor=vec4(dye,a);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),r=Le(ke,t,i);return r.frustumCulled=!1,r.visible=!1,r.castShadow=r.receiveShadow=!1,r.renderOrder=21,r}function tS(n,e){if(dl=null,!d.ground||d.hold)return;let t=.259;for(let i of pt){if(!i.hp||!i.art||i.kind==="cast"||i.state!=="wind"&&i.state!=="attack")continue;let r=i.art.hits[i.beat];if(!r)continue;let s=r[0]-i.age+(i.state==="wind"?i.duration:0);s>=t||s<.054||ct(i)>i.art.reach+.664||oe(An(i))>1.084||oe(tn(i.face,Gt(i,d)))>.524||oe(n*O(i.face)+e*R(i.face))<.762||vn(i.x,i.z,d.x,d.z,.125,Ce(i.y,d.y)+1.2)&&(t=s,dl={e:i,x:d.x,y:d.y,z:d.z,at:Se,beat:i.beat,pattern:i.pattern,yaw:Gt(d,i)})}}function nS(n){let e=dl;if(!e||n!==e.e||n.pattern!==e.pattern||n.beat!==e.beat+1||Se-e.at>.317)return!1;dl=null;let t=(d.x-e.x)*O(n.face)+(d.z-e.z)*R(n.face);return oe(t)<.743||ct(n,e)>n.art.reach+.214||oe(n.y+n.air-e.y)>1.513||!vn(n.x,n.z,e.x,e.z,.112,Ce(e.y,n.y)+1.066)?!1:(us={...e,at:Se},d.focus=Ce(100,d.focus+18),d.endurance=Ce(100,d.endurance+12),Xt(e.x,e.y+1.114,e.z,7267839,31,.776),e.y<.021?or(e.x,e.z,1.169):Mi(e.x,e.y+.049,e.z,1.279,7269887),wt(d.focus>=100?"Mirror step   \xB7   Eclipse ready":"Mirror step   \xB7   +18 power",.92),ll(739.99,.65,.133,t>0?-.44:.44,.017),st(2231,511,.437,.393,t>0?-.44:.44),!0)}function iS(n){if(!nr)return;let e=nr.geometry,t=us?n-us.at:2;if(!window.ready){e.setDrawRange(0,0),nr.visible=!0;return}nr.visible=t>=0&&t<1.084,nr.visible&&(e.setDrawRange(0,1/0),nr.position.set(us.x,us.y,us.z),nr.rotation.y=Z/2-us.yaw,nr.material.uniforms.release.value=t/1.084)}function Lu(n,e=13.42,t=.418){if(!n?.hp||n.state==="rift"||oe(An(n))>t)return!1;let i=ct(n);if(i>e||i<1.6||oe(n.y+n.air-d.y)>3.22)return!1;let r=fn(n.y+n.air+1.328-d.y-1.6,i);return oe(r-d.pitch)<.663&&vn(d.x,d.z,n.x,n.z,.238,Ce(d.y,n.y)+1.085)}function Sg(){if(Cn&&Lu(qt))return qt;let n=1/0,e=null;for(let t of pt){if(!Lu(t))continue;let i=oe(An(t))+ct(t)*.024;i<n&&(n=i,e=t)}return e}function z0(){if(Ot!=="play"||d.pull||d.ride||d.snare||d.dash||d.slide||d.wave||d.attack||d.drawing)return;if(d.hookCD>0){wt("Dragon Hook   \xB7   "+Math.ceil(d.hookCD)+"s",.426);return}if(d.endurance<23){wt("Recover stamina",.442);return}let n=Sg();if(!n){wt("Face a rival with a clear path",.83);return}let e=ct(n),t=.216+e*.018;d.snare={e:n,age:0,landAt:t,end:t+.447+Ce(9,e)*.0123,choice:0,caught:!1,anchor:!1,rattle:0,wet:0},d.endurance-=23,d.hookCD=4.64,d.hookSeen=!0,d.hold=!1,d.parry=d.guide=d.jumpBuffer=d.comboT=0,d.queue=null,d.hookEnd=-9,bn.length=0,st(354,2894,.237,.302,-.46,.092),nt("triangle",331,896,.059,.209,.02),so(.471)}function pa(){d.snare&&(d.hookEnd=Se,d.snare=null)}function rS(n,e){if(e.anchor=n.state==="guard"||n.role==="champion"||n.role==="heavy",e.caught=!0,e.anchor)n.alert=12,Xt(n.x,n.y+1.298,n.z,16761952,16,.537),rl(!0);else{if(ha(n,14,22,0),n.hp<=0){pa();return}n.stagger=e.end-e.age+.14,n.wait=.152,n.vy=2.411,n.driftX=n.driftZ=0}let t=e.anchor?d:n;e.limit=ae(0,ct(n)-2.117),t.vx=t.vz=0,nt("sine",318,97,.167,.241),Tn(104,.314),st(1637,247,.232,.419,-.28,.071)}function Bd(){d.snare&&(pa(),wt("Chain released",.39),st(2111,453,.144,.184,-.42))}function sS(n){let e=n.e;if(pa(),!e.hp||ct(e)>3.46||oe(An(e))>.988||!vn(d.x,d.z,e.x,e.z,.167,Ce(d.y,e.y)+1)){wt("Out of reach",.489);return}if(n.choice===2){if(ps(d.x,d.z)-d.y<1.03||ar(e.x,e.z,.428)-e.y-e.size*2.236<1.012){wt("Low ceiling",.432);return}d.ground=!1,d.grace=0,d.jumpBuffer=0,d.jumps=1,d.vy=8.73,d.bounced=!1,d.immune=ae(d.immune,.164),d.dip=.392,sr(23),st(258,2333,.28,.491,-.54),Tn(77,.556);return}if(n.choice===1){sr(21);return}nt("triangle",532,296,.067,.175)}function oS(n){let e=d.snare;if(!e)return;let t=e.e;if(e.age+=n,!t.hp||t.state==="rift"||oe(An(t))>1.317||ct(t)>15.52||oe(d.y-t.y)>3.214||!vn(d.x,d.z,t.x,t.z,.176,Ce(d.y,t.y)+1.026)){Bd();return}if(e.age>.097&&e.age<e.end-.102&&(e.rattle-=n,e.rattle<=0)){e.rattle=.058+.011*R(e.age*36);let l=1+.13*O(e.age*48);nt("sine",1490*l,1347*l,.026,.067,0,.001),nt("sine",2323*l,1843*l,.011,.036,.014,.001),st(3416,1186,.056,.055,-.45,.006)}if(!e.caught&&e.age>=e.landAt){if(ct(t)<1.041){Bd();return}if(rS(t,e),!d.snare)return}if(!e.caught)return;let i=Ee((e.age-e.landAt)/(e.end-e.landAt)),r=Y(.046,.839,i),s=e.anchor?d:t,o=ct(t);!e.anchor&&t.stagger>0&&(t.face+=tn(t.face,Gt(t,d))*(1-cn(-8*n)));let a=Ce(ae(0,o-1.981),ae(0,o-2.117-e.limit*(1-r)));if(a>2e-4){let l=s.x,c=s.z,u=Ce(a,n*34)/ae(.01,o)*(e.anchor?1:-1);ra(s,(t.x-d.x)*u,(t.z-d.z)*u,e.anchor?.362:.437);let f=Bt(s.x-l,s.z-c);if(f<.048*Ce(a,n*34)){Bd();return}e.anchor&&d.ground?d.y=El(d.x,d.z,d.y):e.anchor||(t.y=Tt(t.x,t.z)),e.wet-=f,e.wet<0&&(e.wet=.792,s.y<0?or(s.x,s.z,.74):s===t&&t.air<.22&&Xt(t.x,t.y+.08,t.z,16764270,3,.373))}i>=1&&sS(e)}function aS(n,e){let t=d.snare;if(!t||t.e!==n||!t.caught||t.anchor)return;let i=(t.age-t.landAt)/(t.end-t.landAt),r=Y(0,.27,i)*(1-Y(.69,1,i));e.lean+=.399*r,e.twist+=.478*r,e.bend-=.267*r,e.reel=me(e.reel,-.119,r),e.crouch+=.127*r,e.sweep+=1.366*r,e.arc=me(e.arc,-.676,r),e.feet[0].x-=.371*r,e.feet[1].y+=.19*r}function lS(){let n=Ne(ti),e=Pe(14986321,.31,.52),t=Pe(747377,.35,.419),i=Pe(12638699,.234,.562),r=Pe(3426149,.271,.461),s=Rn(7733241,2.11);ye(n,Sn,w(-.212,0,0),w(.27,0,0),.024,.019,20),ye(n,t,w(-.172,0,0),w(.199,0,0),.026,.022,20);for(let b=0;b<16;b++){let E=b*.0213-.15;ye(n,Yn,w(E-.008,0,0),w(E+.008,0,0),.027,.027,14).rotateX(.275),b%4===0&&ye(n,e,w(E+.008,0,0),w(E+.011,0,0),.0272,.0272,16)}for(let b of Ae)for(let E=0;E<9;E++){let S=E*.0359-.128,T=ht(n,e,S,0,.0271*b,.011,.011,.002,.001);T.rotation.z=Z*.25}Jt(n,e,-.219,0,0,.037,.008),Jt(n,r,-.219,0,0,.025,.004);for(let b of[-.186,.182,.199,.221])ye(n,e,w(b,0,0),w(b+.013,0,0),.033,.035,16);ls(n,i,[[.212,.033],[.271,.077],[.32,.075],[.377,.028],[.39,-.044],[.375,-.107],[.326,-.19],[.24,-.26],[.108,-.317],[-.021,-.327],[.036,-.311],[.119,-.265],[.174,-.218],[.204,-.16],[.212,-.087]],.011),ls(n,r,[[.22,.025],[.281,.072],[.325,.061],[.368,.019],[.379,-.04],[.356,-.114],[.312,-.182],[.245,-.247],[.121,-.305],[.036,-.318],[.156,-.268],[.224,-.205],[.257,-.141],[.246,-.076]],.018);for(let b of Ae){let E=.014*b,S=ls(n,t,[[.294,-.026],[.342,-.037],[.331,-.109],[.293,-.164],[.219,-.225],[.279,-.148]],.002);S.position.z=E;let T=[w(.237,.039,E),w(.321,.052,E),w(.363,-.026,E),w(.324,-.138,E),w(.25,-.221,E),w(.153,-.287,E),w(.045,-.315,E)];Nt(n,e,T,.0034,31),Nt(n,s,[w(.268,-.092,E),w(.274,-.151,E),w(.217,-.227,E),w(.133,-.281,E)],.0021,21);for(let z=0;z<7;z++){let P=z/7,I=Le(n,new ln,z%3?e:s,.329-.082*P*P,-.055-P*.15,E*1.35);I.scale.set(.008,.015,.003),I.rotation.z=-P}let C=ls(n,e,[[.189,-.023],[.249,-.063],[.32,-.055],[.35,-.021],[.32,-.023],[.367,.017],[.348,.033],[.313,.027],[.279,.054],[.192,.031]],.014);C.position.z=b*.018;let A=ls(n,Yn,[[.204,.001],[.268,-.036],[.298,-.028],[.279,-.013],[.319,.008],[.263,.033]],.01);A.position.z=b*.033;let M=ls(n,e,[[.26,.017],[.218,.08],[.1,.112],[.184,.062],[.174,.043],[.121,.066],[.186,.006]],.012);M.position.z=b*.029,Nt(n,ge,[w(.279,.021,.046*b),w(.233,.049,.043*b),w(.192,.075,.039*b),w(.119,.105,.032*b)],.0046,13);let D=tt(n,s,.275,.001,.043*b,.026,.008,.004);D.rotation.z=-.233,tt(n,r,.279,.001,.047*b,.003,.008,.0029),tt(n,e,.34,.016,.03*b,.007,.007,.005);for(let z=0;z<3;z++){let P=z*.019,I=ls(n,z===1?t:e,[[.156-P,-.051],[.213-P,.014],[.237-P,.024],[.221-P,-.017]],.006);I.position.z=b*(.033+z*.002)}}tt(n,s,.325,-.021,0,.026,.025,.026),yt(n),n.traverse(b=>{b.castShadow=b.receiveShadow=!1}),n.position.set(.007,.088,-.054),n.rotation.set(.099,.197,-.217);let l=n.clone();ke.add(l);let c=Ne(ti,.069,.021,.054);ye(c,Yn,w(0,0,-.041),w(0,0,.006),.032,.029,16),ye(c,e,w(0,0,-.031),w(0,0,-.022),.035,.035,16),ye(c,t,w(0,0,-.021),w(0,0,-.008),.027,.031,20),ye(c,Yn,w(0,0,0),w(0,0,.009),.023,.022,20);let u=[];for(let b=0;b<5;b++){let E=Ue*b/5,S=Le(c,new ln,s,.014*R(E),.014*O(E),.011);S.scale.set(.0045,.0073,.0033),S.rotation.z=-E,S.userData.dynamic=!0,u.push(S)}Jt(c,ge,0,0,.011,.025,.0036),Jt(c,t,0,0,.003,.018,.006),Jt(c,e,0,0,.01,.006,.0016);for(let b=0;b<4;b++){let E=Ue*b/4;tt(c,e,.027*R(E),.027*O(E),.011,.0056,.0056,.0047)}yt(c);let f=new Wi(.026,.0085,6,16),h=f.attributes.position;for(let b=0;b<h.count;b++){let E=h.getX(b);h.setX(b,E+Ee(E*92,-1,1)*.025)}f.computeVertexNormals();let p=Pe(16777215,.246,.446,{emissive:594459}),x=new an(f,p,197);x.castShadow=x.receiveShadow=!1,x.frustumCulled=!1,x.count=0;for(let b=0;b<197;b++)x.setColorAt(b,$e([16763006,5862543,9228011,14851389,9152959,6321561][b%6]));let y=new an(new is(.012,.012,1,7,1,!0).rotateZ(-Z/2),new en({color:16777215}),197);y.frustumCulled=y.castShadow=y.receiveShadow=!1,y.count=0;let g=Un(ke,6879743,0,0,0,.367,.437),m=[$e(9566975),$e(16762983),$e(9956095)],v=$e(0);ke.add(x,y);let _=Un(l,4453887,.305,.011,0,.598,.498);return n.visible=x.visible=l.visible=!1,{root:n,fly:l,links:x,anchor:c,chargedStones:u,spark:_,bead:y,filament:g,colors:m,thread:v,stamp:new nn}}var ca=lS();function cS(n,e,t){let{root:i}=ca,r=d.snare,s=e===21||e===23,o=Se-d.hookEnd,a=d.hookEnd>=0?1-Y(0,.203,o):0,c=r?Y(0,.118,r.age):a,u=0,f=s?1-Y(.718,1,t):0;i.visible=!1,s&&(c=f);let h=1-d.hookCD/4.64;for(let S=0;S<5;S++)ca.chargedStones[S].visible=h>=(S+1)/5;if(c<=.001)return;let p=r?Y(.13,.74,r.age/r.end):1,x=r?Y(.098,.242,r.age)*(1-Y(.52,.891,r.age/r.end)):0,y=r?Y(.056,.234,r.age):1,g=me(-.356,-.168,y)-.149*p,m=me(-.126,-.037,y)-.155*p,v=me(-.547,-.739,y)+.173*p,_=-.369+.263*p,b=-.296+.474*p,E=-.17-.33*x+.163*p;if(s)if(e===21){let S=Y(0,.281,t),T=Y(.325,.591,t),C=Y(.569,.832,t);g+=-.079*S+.341*T-.271*C,m+=-.068*S+.269*T-.162*C,v+=-.056*S-.134*T+.176*C,_+=-.419*S+.13*T,b+=.179*S+.553*T-.677*C,E+=-.913*S+1.236*T-.677*C,u=-.067*S+.253*T-.237*C}else{let S=Y(.035,.41,t),T=Y(.427,.813,t);g+=.062*S-.173*T,m+=.176*S-.193*T,v+=-.174*S+.192*T,_+=.211*S,b+=.596*S-.673*T,E+=-.54*S+.43*T}ti.position.lerp(w(g,m,v),c),ti.rotation.set(me(ti.rotation.x,_,c),me(ti.rotation.y,b,c),me(ti.rotation.z,E,c));for(let S=0;S<4;S++){let[T,C,A]=$u[S];T.rotation.x=me(T.rotation.x,-1.046+x*.96,c),T.rotation.z=me(T.rotation.z,(1.5-S)*(.018+.189*x),c),C.rotation.x=me(C.rotation.x,-1.32+x*1.17,c),A.rotation.x=me(A.rotation.x,-.74+.606*x,c)}Ri.rotation.x=me(Ri.rotation.x,-.985+.817*x,c),Ri.rotation.z=me(Ri.rotation.z,.316*(1-x),c),i.visible=!r||r.age<.139,i.rotation.set(Z-.301,.039+u,-.158+u),i.scale.setScalar(ae(.001,c))}var uS=(()=>{let n=[],e=[],t=[],i=[];for(let a=0;a<16;a++)n.push(0,0,0,0,0,0),e.push(a/15,0,a/15,1),a&&t.push(2*a-2,2*a-1,2*a,2*a-1,2*a+1,2*a);let r=new Mt;r.setAttribute("position",new Ge(n,3)),r.setAttribute("uv",new Ge(e,2)),r.setIndex(t);let s=new yn({side:mt,transparent:!0,blending:In,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st; void main(){float a=pow(1.-st.x,1.46);gl_FragColor=vec4(mix(vec3(.972,.38,.093),vec3(1.,.956,.642),st.y),a*(.169+.65*pow(st.y,5.)));}"}),o=Le(On,r,s);return o.visible=!1,o.frustumCulled=!1,function(a,l){if(o.visible=!1,l?.kind!==21&&l?.kind!==23){i.length=0;return}if(i[0]?.a!==l&&(i.length=0),a!==i[0]?.t){let f=ca.root.localToWorld(w(.238,-.043,0)),h=ca.root.localToWorld(w(.108,-.317,0));i.unshift({t:a,a:l,base:f,end:h})}for(;i.length>2&&a-i.at(-2).t>.094;)i.pop();if(i.length<2||a-i[1].t>.098)return;let c=l.age/l.duration;if(l.kind===21?c<.366||c>.741:c<.178||c>.583)return;let u=0;for(let f=0;f<16;f++){let h=a-f*.006;for(;u<i.length-1&&i[u+1].t>h;)u++;let p=i[u],x=i[u+1]||p,y=Ee((p.t-h)/(p.t-x.t||1)),g=p.base.clone().lerp(x.base,y),m=p.end.clone().lerp(x.end,y);r.attributes.position.setXYZ(f*2,g.x,g.y,g.z),r.attributes.position.setXYZ(f*2+1,m.x,m.y,m.z)}r.attributes.position.needsUpdate=!0,o.visible=!0}})();function fS(n){let{root:e,fly:t,links:i,anchor:r,spark:s,stamp:o,filament:a,bead:l,colors:c,thread:u}=ca;pS(),uS(n,d.attack);let f=d.snare;if(t.visible=i.visible=l.visible=a.visible=!1,!f||f.age<.139)return;ft.updateMatrixWorld();let h=Math.tan(ft.fov*Z/360)/Math.tan(gs.fov*Z/360);function p(j){let H=j.localToWorld(w());return H.x*=h,H.y*=h,H.applyMatrix4(ft.matrixWorld)}let x=Lr?af.sword.localToWorld(w(-.14,.02,0)):p(e),y=Lr?x.clone():p(r),g=f.e,m=Gt(d,g),v=w(g.x-.296*R(m),g.y+1.231*g.size+g.air,g.z+.296*O(m)),_=Y(.139,f.landAt,f.age),b=Y(f.end-.148,f.end,f.age),E=_*(1-b),S=R(Z*_)*(.889+.0371*ct(g));t.visible=!0,t.position.copy(x).lerp(v,E),t.position.x-=O(m)*S*.468,t.position.z-=R(m)*S*.468,t.position.y+=S*.453+.244*R(b*Z),t.scale.setScalar(1+.211*E);let T=ft.quaternion.clone().multiply(e.getWorldQuaternion(new Hn)),C=ft.quaternion.clone().multiply(new Hn().setFromAxisAngle(w(0,1,0),-.27));C.multiply(new Hn().setFromAxisAngle(w(0,0,1),.681)),t.quaternion.copy(T).slerp(C,Y(0,.81,E)),t.rotateZ(-Ue*(_-b)),s.material.opacity=.338+.287*Y(.811,1,E);let A=t.localToWorld(w(-.219,0,0)),M=A.clone().sub(y),D=M.length();if(D<.071||E<.039)return;let z=Ce(i.instanceMatrix.count,ae(1,Math.round(D/.092)));i.count=l.count=z,i.visible=l.visible=a.visible=!0;let P=c[f.choice||+f.anchor],I=1-Y(-.042,.382,f.age-f.landAt);a.material.color.copy(P),a.material.opacity=.517*E,s.material.color.copy(P);let U=kt(I*(z-1)),F=Ce(.286,.048*D)*(.4+.6*(1-Y(0,.127,f.age-f.landAt))),B=o,X=y;for(let j=0;j<z;j++){let H=(j+1)/z,J=R(Z*H),ie=y.clone().lerp(A,H);ie.y-=F*J*(.789+.392*R(H*8.112+n*22)),ie.x+=J*O(m)*(.116*S+.023*R(17*H+n*24)),ie.z+=J*R(m)*(.116*S+.023*R(17*H+n*24));let V=ie.clone().sub(X),W=V.length();B.position.copy(X).lerp(ie,.5),B.scale.set(W/.092,1,1),B.quaternion.setFromUnitVectors(fg,V.normalize()),B.rotateX(.148+n*2+.147*H+Z*.5*(j%2)),B.updateMatrix(),i.setMatrixAt(j,B.matrix),j===U&&a.position.copy(B.position);let K=1-Y(.01,.111,oe(H-I)),le=(.707+K*.793)*Y(0,.177,E);B.scale.set(W*1.076,le,le),B.updateMatrix(),l.setMatrixAt(j,B.matrix),u.copy(P).multiplyScalar(.726+K*2.7+.177*R(9*H+24*n)),l.setColorAt(j,u),X=ie}i.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0}function hS(n){n.liftMark=Se,n.liftEffect||(n.liftEffect=dS()),n.liftEffect.o.visible=!0,Xt(n.x,n.y+.19,n.z,7141630,29,.924),st(313,2151,.213,.447,-.271),nt("sine",529,994,.089,.336,.009,.12)}function dS(){let n=Ne(),e=[],t=[],i=[];for(let o=0;o<=41;o++){let a=o/41,l=1-a,c=3.01*a;for(let u of[0,1]){let f=.76+.461*l+.104*O(Z*a)+u*.021;e.push(f*O(c),a*2.39-.197*u*R(Z*a),f*R(c)),t.push(a,u)}o&&i.push(2*o-2,2*o-1,2*o,2*o-1,2*o,2*o+1)}let r=new Mt;r.setAttribute("position",new Ge(e,3)),r.setAttribute("uv",new Ge(t,2)),r.setIndex(i);let s=new yn({transparent:!0,blending:In,side:mt,depthWrite:!1,uniforms:{beat:{value:0}},vertexShader:"varying vec2 st; void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 st;
    uniform float beat;
    void main(){
       float rim=1.-smoothstep(.0,.21,st.y);
       float head=1.-smoothstep(beat*3.1-.04,beat*3.1+.138,st.x);
       float tail=smoothstep(-.86+beat*1.96,-.671+beat*1.96,st.x);
       vec3 ink=mix(vec3(.038,.623,.889),vec3(.9,1.,1.),rim);
       gl_FragColor=vec4(ink,(.33*(1.-st.y)+.69*rim)*head*tail);
    }`});for(let o=0;o<2;o++){let a=Le(n,r,s);a.rotation.y=Z*o,a.castShadow=a.receiveShadow=!1}return{o:n,m:s}}function pS(){for(let n of pt){if(!n.liftEffect)continue;let e=(Se-n.liftMark)/.519,{o:t,m:i}=n.liftEffect;t.visible=e>=0&&e<1,t.visible&&(i.uniforms.beat.value=e,t.position.set(n.x,n.y+.286+n.air*.963,n.z),t.rotation.y=e*3.182-n.face,t.scale.setScalar(.81+.347*e))}}var U0=[[1321278,882300,4897993,13142371,.009,.042,0,8],[4855061,12003859,12675883,12813145,.019,.121,0,8],[1645627,6640268,9997282,14852473,.002,.013,1,6],[4401184,11364894,15505217,9985605,.044,.142,2,9],[4593969,13977445,10507818,14063476,.007,-.048,3,5],[601646,5080889,7449186,10051909,.006,.007,4,7],[2429751,6763663,11829746,12876376,.019,.062,5,6],[3480347,12403992,14850354,11364942,.044,.162,2,10],[1322824,3636374,3911623,15907478,.008,-.064,4,5],[1183510,10100498,16738351,10378823,.059,.175,6,11],[796967,2122821,6013591,10906694,.033,.078,3,7],[1450561,3626642,4422325,13209195,.009,.055,1,9]],as=Pe(1052441,.483,.141),wr=Pe(13144914,.356,.446),Qo=Pe(16767628,.263,.485),Od=Pe(16770748,.353,.152,{side:mt}),fi=Pe(1513256,.711,.142),Vd=new Map;function Tm(n){if(!Vd.has(n)){let e=Pe(n,.367,.431);Dr(e,2),Vd.set(n,e)}return Vd.get(n)}function qs(n,e,t,i,r){let s=[],o=[],a=[];for(let c=0;c<=i;c++)for(let u=0;u<=t;u++){let f=u/t,h=c/i,[p,x=f,y=h]=r(f,h);if(s.push(p.x,p.y,p.z),o.push(x,y),u*c){let g=c*(t+1)+u;a.push(g-t-2,g-t-1,g-1,g-t-1,g,g-1)}}let l=new Mt;return l.setAttribute("position",new Ge(s,3)),l.setAttribute("uv",new Ge(o,2)),l.setIndex(a),l.computeVertexNormals(),Le(n,l,e)}function mS(n){let e=U0[n],t=Pe(16777215,.45,.031),i={value:new Dt(0,0,0,0)},r={value:$e(e[2])},s={value:$e(e[3])};return t.userData.look=i,t.customProgramCacheKey=()=>"iris-our-island-3",t.onBeforeCompile=o=>{Object.assign(o.uniforms,{gaze:i,irisTint:r,skinBase:s}),o.vertexShader=`varying vec2 eyeArc;
`+o.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     eyeArc=uv;
   `),o.fragmentShader=`varying vec2 eyeArc; uniform vec4 gaze; uniform vec3 irisTint,skinBase;
`+o.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float side=sign(eyeArc.x);
     float u=abs(eyeArc.x)-1.;
     float x=u*2.-1.,y=eyeArc.y*2.-1.;
     float aa=clamp(fwidth(x)*.63,.011,.197);
     float blink=clamp(gaze.z,0.,1.);
     float angry=gaze.w;
     float arc=sqrt(max(0.,1.-x*x));
     float crease=.084*x+.083*angry*x-.093;
     float upper=crease+(.526-.18*angry)*arc;
     float lower=crease-.311*arc;
     upper=mix(upper,lower,blink);
     float gap=min(y-lower,upper-y);
     float inside=smoothstep(-aa,aa,gap)*smoothstep(.0,.17,arc)*(1.-blink);
     vec2 q=vec2((x+.181-side*gaze.x)*1.79,y+.034-gaze.y);
     float r=length(q)*.697;
     float phase=atan(q.y,q.x);
     float groove=.82+.129*sin(18.*phase+27.*r)+.06*sin(31.*phase+53.*r);
     vec3 ringTint=irisTint*groove*(.6+.95*smoothstep(.03,.286,r));
     vec3 ink=vec3(.007,.004,.008);
     vec3 iris=mix(ink,ringTint,smoothstep(.154,.187,r)*(1.-smoothstep(.291,.381,r)));
     vec3 white=mix(vec3(.264,.164,.142),vec3(.68,.57,.53),smoothstep(.0,.187,gap));
     vec3 bead=mix(iris,white,smoothstep(.432-aa,.432+aa,r));
     vec2 glint=q*.734-vec2(-.124*side,.143);
     float spec=(1.-smoothstep(.044,.109+aa*.37,length(glint)))+.487*(1.-smoothstep(.021,.055,length(q-vec2(.153*side,-.17))));
     bead+=spec*vec3(1.,.959,.86);
     float liner=max(.97*(1.-smoothstep(.071,.17+aa,abs(y-upper))),.61*(1.-smoothstep(.013,.083+aa,abs(y-lower))));
     float creaseMask=1.-smoothstep(.017,.048+.55*aa,abs(y+.626-.266*x));
     float creaseTaper=smoothstep(.12,.42,x)*(1.-smoothstep(.72,.93,x));
     liner+=.81*creaseMask*creaseTaper;
     float taper=smoothstep(.006,.21,arc);
     vec3 eyelid=mix(skinBase*.49,skinBase,smoothstep(.0,.61,abs(gap)+max(0.,abs(x)-1.)));
     eyelid=mix(eyelid,ink,liner*taper);
     diffuseColor.rgb=mix(eyelid,bead,inside);
   `).replace("#include <emissivemap_fragment>",`
     #include <emissivemap_fragment>
     totalEmissiveRadiance+=inside*(spec*vec3(.97,.87,.79)+.39*iris+.04*bead);
   `)},t}function gS(n,e,t,i,r,s){let{rod:o,box:a,ball:l,tube:c,ring:u,bladeShape:f}=s,h=s===vs,p=Ne(),x=[],y=U0[n],g=Tm(y[0]),m=Tm(y[1]),v=y[7],_=y[6],b=y[4],E=y[5],S=n===8||n===2||n===11?eo:Qo,T=Pe(y[3],.798,.027),C=Ne(p),A=Ne(p);l(A,T,.019,.126,0,.197,.231,.177);function M(P,I,U=0){let F=oe(P),B=1.437*P,X=me(-.093+.059*F*F,.098+.041*cn(-48*P*P)-.015*R(Z*F)+.023*F*F,I),j=.963+.061*I,H=.187*R(B)*j*(.876+.124*Y(0,.453,I)),ie=(.235+(.036+.012*R(Z*I))*cn(-14*P*P)+.013*R(Z*I)-.031*(1-I)**2)*O(B)+.016+U;return w(ie,X,H)}let D=(P,I,U,F=-1,B=1,X=.0036)=>c(C,P,Array.from({length:15},(j,H)=>M(me(F,B,H/14),I,X)),U,21);qs(A,g,h?42:19,h?11:5,(P,I)=>[M(1-2*P,I)]),D(S,.988,.0058),D(m,.909,.0071),D(wr,.046,.0063),D(S,.13,.0027,-.681,.681),((P,I,U,F,B,X,j)=>{o(P,as,w(I-.008,U,F),w(I+.006,U,F),B,B,12),u(P,S,I+.006,U,F,B*.91,B*.086).rotation.y=Z/2;for(let H=0;H<X;H++){let J=H*Ue/X,ie=Le(P,new ln,H%2?S:j,I+.007,U+B*.534*O(J),F+B*.534*R(J));ie.scale.set(.0028,B*.277,B*.119),ie.rotation.x=J}l(P,i,I+.009,U,F,.004,B*.222,B*.222)})(C,.225,.232,0,.041,v,m);for(let P of Ae){let I=(H,J,ie=.006)=>M(H*P,J,ie),U=(H,J,ie,V=.006)=>c(C,H,J.map(([W,K])=>I(W,K,V)),ie,h?14:7),F=P;qs(A,r,h?29:14,h?15:7,(H,J)=>{let ie=.188*(F>0?1-H:H),V=(ie-.021)/.131,W=.059+J*.185,K=W+.014*V,le=(W-.133)/.082+.5,te=.0092*(1-Y(.003,.084,oe(K-.14)))*Y(0,.046,ie),we=.017*(1-Y(0,.042,ie)),de=.223-.072*V**2+te+we-.066*Y(1,1.279,V)-.057*Y(.178,.247,K);return[w(de,K,ie*F),F*(1+V),le]});let B=Ne(p,.216,.164,F*.083),X=[w(.008,-.004,-.055*F),w(.006,.006,-.022*F),w(-.007,.016,.013*F),w(-.029,.025,.048*F),w(-.061,.021,.076*F)];c(B,as,X,.0107,14),c(B,as,X.map((H,J)=>H.clone().add(w(0,.01-.0019*J,0))),.0076,14);for(let H of[0,4])l(B,as,...X[H].toArray(),.011,.0107,.009);o(B,as,X[4],w(-.074,.019,F*.084),.009,7e-4,9),yt(B),x.push(B);for(let H=0;H<3;H++){let J=.071*H;U(H===1?t:S,[[.616,.749-J],[.737,.801-J],[.895,.763-J],[1.032,.711-J]],.0033,.006)}U(wr,[[.24,.037],[.348,.136],[.397,.354],[.479,.615],[.534,.876]],.0057),U(as,[[.067,.914],[.17,.749],[.231,.486],[.187,.216]],.0077,.009),U(S,[[.037,.918],[.123,.737],[.184,.511],[.157,.23]],.0034,.013);let j=I(.407,.769,.012);l(C,Qo,j.x,j.y,j.z,.008,.009,.009);for(let H=0;H<4;H++){let J=.28+H*.117;U(as,[[-.004,J],[.068,J+.026],[.146,J+.018],[.236,J+.069]],.008,.007),U(H%2?wr:m,[[-.004,J-.041],[.082,J-.012],[.183,J],[.236,J+.026]],.0031,.013)}if(_===0||_===2||_===6)for(let H=0;H<3;H++){let J=H*.157;U(H===1?m:S,[[.236,.32+J],[.362,.347+J],[.548,.523+J],[.73,.53+J]],.0053,.011)}else if(_===1||_===4||_===5)for(let H=0;H<4;H++){let J=H*.117;U(H%2?S:m,[[.237,.211+J],[.392,.196+J],[.618,.334+J],[.819,.642+J*.83]],H%2?.0039:.009,.01)}else{for(let H=0;H<5;H++){let J=H*Ue/5,ie=I(.51,.55,.013),V=I(.51+.197*O(J),.55+.243*R(J),.017),W=ie.clone().lerp(V,.61);W.x+=.016,o(C,H%2?S:m,ie,W,.004,.012,8),o(C,H%2?S:m,W,V,.012,.001,8)}l(C,Qo,...I(.51,.55,.029).toArray(),.011,.012,.012)}if(b>.022){let H=I(.316,.19,.021),J=H.clone().add(w(.029,.059,.007*P)),ie=J.clone().add(w(-.004,b,.016*P));o(C,Od,H,J,.018,.012,12),o(C,Od,J,ie,.012,.001,12),l(C,Qo,H.x,H.y,H.z,.019,.018,.02)}if(_===3||_===4||_===1){let H=[w(-.072,.137,.188*F),w(-.096,.037,.217*F),w(-.129,-.095,.242*F)];c(C,wr,H,.0041);for(let J=0;J<4;J++){let ie=H[1].clone().lerp(H[2],.068+J*.23);l(C,J===1?i:m,...ie.toArray(),.009,.012,.009)}}for(let H=0;H<3;H++){let J=H*.011;c(C,H===0?as:fi,[w(-.08,.301,.145*F),w(.052,.287,.179*F),w(.114-J,.178+J,(.16+J)*F)],.009,11)}}if(n===1){let U=function(B,X){let j=.029+X*.36;return w(-.077+.064*X+j*O(B),.491-.28*X+.021*O(B)*X**2,j*R(B))},P=Ne(p),I=h?68:32,F=Pe(16767643,.694,.208);qs(P,Od,I,6,(B,X)=>[U(B*Ue,X)]);for(let B=0;B<(h?40:22);B++){let X=Ue*B/(h?40:22),j=[0,.38,.76,1].map(H=>U(X,H).add(w(0,.003,0)));c(P,B%5?F:wr,j,B%5?.0022:.0036,6)}for(let B=1;B<=6;B++){let X=B/6,j=.029+.36*X,H=Array.from({length:41},(J,ie)=>U(ie*Ue/40,X).add(w(0,.003,0)));c(P,B===6?wr:B===5?t:F,H,B===6?.006:B===5?.004:.0016,h?52:26)}o(P,t,w(-.076,.465,0),w(-.076,.503,0),.067,.049,20),o(P,Qo,w(-.076,.5,0),w(-.076,.514,0),.042,.038,20),yt(P)}return o(C,S,w(.285,.084,0),w(.23,.144,0),.014,.003),yt(A),yt(C),{root:p,brows:x}}function Am(n,e){let t=e(vs),i=e(Sl),r=[];i.root.traverse(o=>{o.isMesh&&r.push(o.geometry)});let s=0;if(t.root.traverse(o=>{if(!o.isMesh)return;let a=r[s++];if(!a)throw Error("Missing low detail inlay");gl.set(o.geometry,a)}),s!==r.length)throw Error("Mismatched inlays");return ke.remove(i.root),n.add(t.root),t}function N0(n,e){let{main:t,sash:i,edge:r}=n.style,s=mS(e),o=Am(n.head,a=>gS(e,t,i,r,s,a));n.faceKit={...o,look:s.userData.look},n.gloves=Am(n.root,a=>yS(t,i,a)).hands}function xS(n,e,t){let{look:i,brows:r}=e.faceKit,s=tn(n.face,Gt(n,d)),o=(1-Y(.061,.48,n.dead))*(1-Ee(oe(e.flinch)*.63+e.opened*.54)),a=fn(d.y+1.6-n.y-n.air-1.942*n.size,ae(1.7,ct(n))),l=Ee(.09+e.coil*1.16+e.lunge*.83+n.deflection*.59+oe(e.flinch)*.45),c=(t+n.id*.47)%(3.4+.086*n.id),u=R(Z*Ee(c/.137))**2,f=ae(u,Y(.073,.172,n.dead),.62*Ee(n.hurt*6));i.value.set(R(s)*.31*o,Ee(a,-.36,.41)*.38*o,f,l);for(let h=0;h<2;h++){let p=r[h];p.rotation.x=Ae[h]*(U0[n.id][5]-.096*l),p.position.y=.164-.009*l-.005*f+.007*e.opened}e.head.rotation.y-=Ee(s,-.6,.6)*.47*o,e.head.rotation.z+=Ee(a,-.36,.31)*.4*o}function yS(n,e,t){let{rod:i,box:r,ball:s}=t,o=Ne(),a={};for(let l of Ae){let c=Ne(o),u=Ne(c,0,.039,.043*l),f=Ne(u,0,.012,-.073*l),h=Ne(f,0,-.061,-.017*l),p=Ne(c,.034,-.025,.046*l);a[l]={h:c,row:u,last:f,tip:h,thumb:p},r(c,fi,0,-.007,.048*l,.142,.118,.049,.016),s(c,fi,-.029,-.039,.051*l,.07,.061,.061),r(c,n,0,-.006,.074*l,.104,.083,.012,.007),r(c,wr,0,.028,.08*l,.114,.008,.01,.004),r(c,wr,0,-.036,.08*l,.114,.007,.01,.004),r(c,Qo,.009,-.005,.082*l,.041,.041,.008,.004).rotation.z=Z/4,r(c,e,.009,-.005,.087*l,.028,.028,.007,.003).rotation.z=Z/4;for(let x=0;x<4;x++){let y=(x-1.5)*.034,g=x?.0157:.0145,m=w(y,0,0),v=w(y,.012,-.073*l);s(u,fi,y,0,0,g*1.14,g*1.19,g*1.27),i(u,fi,m,v,g*1.09,g,9),r(u,n,y,.022,-.032*l,.029,.012,.043,.005).rotation.x=.155*l,i(u,wr,w(y,.002,-.013*l),w(y,.003,-.02*l),g*1.15,g*1.15,9),s(f,fi,y,0,0,g*1.09,g*1.09,g*1.09),i(f,fi,w(y,0,0),w(y,-.061,-.017*l),g,g*.98,9),r(f,n,y,-.025,-.022*l,.027,.039,.009,.004).rotation.x=.28*l,s(h,fi,y,0,0,g,g,g),i(h,fi,w(y,0,0),w(y,-.033,.013*l),g,g*.95,8),s(h,fi,y,-.033,.013*l,g*.928,g*.936,g*.951)}i(p,fi,w(),w(.018,-.029,-.049*l),.036,.025),s(p,fi,.018,-.029,-.049*l,.024,.024,.026),i(p,fi,w(.018,-.029,-.049*l),w(-.026,-.036,-.104*l),.025,.021),s(p,fi,-.026,-.036,-.104*l,.021,.022,.021),r(p,n,.019,-.051,-.041*l,.044,.014,.04,.008);for(let x of[u,f,h,p,c])yt(x)}return{root:o,hands:a}}function vS(n,e,t,i,r,s,o){let{h:a,row:l,last:c,tip:u,thumb:f}=n.gloves[e],h=n.sword,p=w(e<0?-.029:-.204,0,0).applyQuaternion(h.quaternion).add(t);p.z+=.04*e,a.position.set((e<0?-.04:-.219)*h.scale.x,0,0).applyQuaternion(h.quaternion).add(t),r&&a.position.add(i).sub(p);let x=Ee(s+o*.34);a.rotation.set(me(h.rotation.x,me(.841,-.213,x),r),me(h.rotation.y,me(.375,-.517,x),r),me(h.rotation.z,me(-.871,-1.317,x),r));let y=Ee(r*(.865+.16*s+.145*o));l.rotation.x=1.36*e*y,c.rotation.x=1.28*e*y,u.rotation.x=.45*e*y,f.rotation.y=-e*.846*y,f.rotation.x=e*.326*y,i.set(-.029,-.039,.051*e).applyQuaternion(a.quaternion).add(a.position)}function _S(){let n=Ne(On),e=Ne(n,0,.053,-.073),t=Ne(n,0,-.004,.065),i=[],r=Pe(16756542,.278,.519,{emissive:6888195,side:mt}),s=Pe(5772845,.471,.263,{emissive:3737875,side:mt}),o=Pe(15546137,.33,.32,{emissive:8852481,side:mt}),a=Pe(16768426,.41,.31,{emissive:11945992,side:mt}),l=Pe(1314086,.18,.19),c=Rn(16767603,2.38),u=Rn(11403263,1.91),f=Pe(2657416,.151,.327,{emissive:674896}),h=Pe(14515745,.327,.411,{emissive:5772290,side:mt}),p=new Map,x=new Mr(1,24,16);function y(_,b,E,S,T,C,A,M){let D=Le(_,x,b,E,S,T);return D.scale.set(C,A,M),D}function g(_){if(p.has(_))return p.get(_);let b=_.clone();return b.onBeforeCompile=E=>{E.vertexShader=`varying vec2 engraving;
`+E.vertexShader.replace("#include <project_vertex>",`
         engraving=uv;
         #include <project_vertex>
       `),E.fragmentShader=`varying vec2 engraving;
`+E.fragmentShader.replace("#include <color_fragment>",`
         #include <color_fragment>
         float u=engraving.x,b=abs(engraving.y*2.-1.);
         float row=21.*(u-.113*b*b+.021*sin(u*13.+b*1.7));
         float grain=cos(row*6.2831853)*(1.-smoothstep(.127,.441,fwidth(row)));
         float trim=smoothstep(.854,.959,b);
         diffuseColor.rgb*=.79+.29*u+.133*grain;
         diffuseColor.rgb+=vec3(.195,.072,.012)*trim;
         diffuseColor.rgb+=vec3(.091,.027,.002)*(1.-smoothstep(0.,.157,b));
       `)},p.set(_,b),b}function m(_,b,E,S,T,C,A,M,D,z,P,I=1){let U=Bt(C,M)||1,F=(B,X)=>{let j=R(Z*B),H=j**.746*(1.17-.432*B),J=X*D*H;return w(E+C*B+J*M/U,S+A*B+z*j+(1-oe(X))*.33*D*H,T+M*B+P*j-J*C/U)};if(qs(_,g(b),10,2,(B,X)=>[F(B,X*2-1)]),I){let B=[.025,.253,.57,.833,.96].map(X=>F(X,0));Nt(_,I===2?c:r,B,I===2?.0011:86e-5,7),qs(_,I===2?a:r,4,2,(X,j)=>{let H=F(.724+.276*X,2*j-1);return H.y+=49e-5,[H]})}}y(n,s,0,.002,0,.052,.059,.104).rotation.x=.211,y(n,o,0,.006,-.025,.05,.058,.081).rotation.x=.346,y(n,a,0,-.006,-.063,.041,.046,.054).rotation.x=.354,y(n,r,0,.034,-.062,.048,.036,.051).rotation.x=.304;for(let _=0;_<4;_++)for(let b=-2;b<=2;b++){let T=function(A,M,D){let z=E+(M-.5)*.753*(1.09-.451*A),P=S-A*.768+.228*(M*2-1)**2*A,I=R(P)*(.046+D),U=-O(P)*O(z)*(.054+D);return w(R(z)*O(P)*(.041+D),-.006+O(.354)*I-R(.354)*U,-.063+R(.354)*I+O(.354)*U)},E=(b+.24*(_%2-.5))*.562,S=.883-.483*_,C=(3-_)*89e-5;qs(n,a,4,6,(A,M)=>[T(A,M,.0024+.0014*A+C)]),qs(n,_===1?o:h,1,6,(A,M)=>[T(.892+.108*A,M,.0041+C)])}Nt(n,h,Array.from({length:11},(_,b)=>{let E=(b/10-.5)*3.087;return w(.047*R(E),.024+.016*oe(R(E)),-.062-.054*O(E))}),.0032,13),y(n,f,0,.026,-.118,.0067,.0093,.004),e.scale.setScalar(1.088),y(e,o,0,0,0,.044,.042,.053),y(e,a,0,-.015,-.024,.034,.024,.035),ye(e,r,w(0,.002,-.04),w(0,-.005,-.087),.019,.001,8),ye(e,s,w(0,-.009,-.047),w(0,-.006,-.086),.009,9e-4,7);for(let _ of Ae){y(e,s,_*.032,.004,-.024,.011,.021,.027).rotation.x=-.481,y(e,r,_*.036,.006,-.031,.01,.015,.017),y(e,f,_*.039,.006,-.033,.009,.013,.014),y(e,l,_*.041,.006,-.034,.008,.01,.01),y(e,u,_*.048,.01,-.036,.0021,.0032,.0033),Nt(e,r,[w(_*.018,.011,-.049),w(_*.039,.022,-.025),w(_*.044,.027,-.006),w(_*.049,.032,.018)],.0037,7);for(let S=0;S<3;S++)m(e,S===0?a:S===1?o:s,_*(.009+.009*S),.031-.009*S,-.015,_*(.011+.012*S),.057-.024*S,.144-.014*S,.014,.003,-.021,1),m(n,S%2?s:o,_*.026,-.002-S*.01,-.043,.032*_,-.044,.088-.003*S,.013,.009,-.017,0);for(let S=0;S<3;S++){let T=_*(.008+S*.007);m(t,[o,s,o][S],T,.013-S*.004,0,_*(.029+S*.038),-.063-.006*S,.327-.065*S,.019,.045+.006*S,.011,S===0?2:1)}Nt(n,r,[w(.022*_,-.03,.012),w(.026*_,-.056,.04),w(.022*_,-.081,-.001)],.0052,6);for(let S of[-1,0,1])Nt(n,r,[w(.022*_,-.077,.003),w(.022*_+S*.009,-.081,-.013),w(.022*_+S*.013,-.089,-.026)],.0024,4);let b=Ne(n,_*.031,.018,-.042),E=Ne(b,.102*_,.005,-.03);i.push({s:_,shoulder:b,wrist:E}),y(b,s,_*.055,.002,.006,.066,.021,.047).rotation.y=_*.218;for(let S=0;S<4;S++){let T=.018+.024*S,C=Array.from({length:11},(A,M)=>{let D=.27+M*.281,z=bi(1-((T-.055)/.066)**2);return w(_*T,.002+O(D)*(.001+.021*z),.006-(T-.055)*.216-R(D)*(.002+.047*z))});Nt(b,h,C,.00156,9)}for(let S=0;S<5;S++){let T=.018+.0195*S,C=.003-.003*S;m(b,S%2?s:o,_*T,C,.002,_*.032,-.044,.084-.004*S,.016,-.007,-.009,1),m(b,S%2?o:r,_*T,C+.013,-.012,_*.017,-.036,.068-.003*S,.014,-.011,-.014,0)}for(let S=0;S<3;S++){let T=.036+.027*S;y(b,h,T*_,-.013,-.016,.009,.009,.009),y(b,f,T*_,-.018,-.019,.005,.005,.005)}for(let S=0;S<6;S++){let T=S/5;m(b,S%2?s:o,_*.014*T,.011,.01,_*(.029+.097*T),-.023,.152-.047*T,.021,.013,-.018,1),m(b,S%2?o:r,_*.031*T,.017,-.021*T,_*(.019+.077*T),-.004,.103-.047*T,.016,.012,-.015,0)}for(let S=0;S<8;S++){let T=S/7;m(E,S%2?s:o,-_*.01,-.014*T,.068*T-.013,_*(.217-.174*Di(T,1.46)),.075-.127*T,.055+.158*R(1.42*T),.023,.005+.023*T,-.024,S%3===0?2:1),m(E,S%2?o:r,-_*.026,.002-.005*T,-.003+.066*T,_*(.166-.123*T),.055-.073*T,.04+.076*T,.018,.02,-.029,0),m(E,S%2?a:o,-_*.039,.015,.031*T,_*(.121-.099*T),.032-.041*T,.012+.08*T,.015,.011,-.015,0)}Nt(b,r,[w(0,.026,-.014),w(.049*_,.021,-.039),w(.11*_,.019,-.046)],.0042,8),Nt(E,r,[w(-.009*_,.014,-.02),w(.079*_,.033,-.027),w(.137*_,.043,-.004)],.0032,8),yt(b),yt(E)}m(e,o,0,.039,-.013,0,.064,.148,.014,.012,-.023,2),m(t,r,0,.017,0,0,-.038,.226,.025,.048,.003,2);for(let _ of[n,e,t])yt(_);let v=Un(n,16736797,0,0,.039,.434,.414);return n.traverse(_=>{_.castShadow=_.receiveShadow=!1}),n.visible=!1,{body:n,head:e,tail:t,wings:i,bloom:v}}var F0=_S(),mn={pos:w(),velocity:w(),wake:[]},ef=(()=>{let n=new on(new Float32Array(648),3).setUsage(ss),e=new on(new Float32Array(n.array.length),3),t=new Mt,i=[];for(let s=0;s<3;s++)for(let o=0;o<36;o++){let a=(s*36+o)*2,l=$e(s===1?16755511:16729873).multiplyScalar(Di(1-o/35,1.61)*(s===1?3.13:2.08));for(let c=0;c<2;c++)e.setXYZ(a+c,l.r,l.g,l.b);o>0&&i.push(a-2,a-1,a,a-1,a+1,a)}t.setAttribute("position",n),t.setAttribute("color",e),t.setIndex(i);let r=Le(ke,t,new en({transparent:!0,side:mt,depthWrite:!1,vertexColors:!0,blending:In}));return r.castShadow=r.receiveShadow=r.visible=r.frustumCulled=!1,r})();function wg(){Object.assign(mn,{stage:"off",at:-10,last:-45,lamp:null,target:null,limit:0}),mn.wake.length=0,Ir.value.set(0,0,9,0),ef.visible=F0.body.visible=!1}function k0(){if(d.ride||d.snare||mn.stage!=="off"||Bt(d.x,d.z+45.37)<4)return null;let n=null,e=2.24;for(let t of Tl){let{x:i,y:r,z:s}=t.position,o=d.x-i,a=d.z-s;if(oe(o)>e||oe(a)>e||oe(r-d.y)>1.24)continue;let l=Bt(o,a);if(l>=e||l<.44||oe(An(t.position))>1.17)continue;let c=(t.scale.x*.281+.126)/l;vn(d.x,d.z,i+o*c,s+a*c,.031,Ce(d.y,r)+.91)&&(e=l,n=t)}return n}function bS(n){if(mn.stage!=="off")return;Object.assign(mn,{stage:"rise",lamp:n,at:Se});let{x:e,y:t,z:i}=n.position;Ir.value.set(e,i,0,0),Mi(e,t+.93*n.scale.x,i,.94,16761662),Xt(e,t+1.16*n.scale.x,i,16749340,19,.49);for(let[r,s,o]of[[782,1397,0],[1318,1567,.136],[1760,1318,.276],[1567,1975,.438]])nt("sine",r,s,.057,.168,o,.021),nt("triangle",r*.5,s*.5,.032,.212,o+.031,.021);st(412,1996,.186,.524,-.223),wt("Firecrest awakens",.87)}function a0(n=null){let{x:e,y:t,z:i}=mn.pos;if(mn.stage="cool",mn.target=null,Xt(e,t,i,16737057,n?43:23,n?1.19:.76),Mi(e,t,i,n?2.36:.78,16742183),Tn(n?77:126,n?.542:.256),st(1393,239,.27,.39),nt("sine",806,306,.05,.39),!!n){ha(n,68,24,4.27);for(let r of pt)r!==n&&r.hp&&ct(r,mn.pos)<2.36&&oe(t-r.y-r.air-1.11)<1.44&&vn(e,i,r.x,r.z,.037,Ce(t,r.y+1.08))&&ha(r,29,24,2.5)}}function Tg(n,e,t){let i=to(n,t,.075,e-.071);return oe(i.x-n)+oe(i.z-t)>.002||e-.071<Tt(n,t)||e+.082>ar(n,t,.074)}function MS(){let n=mn,e=oo(.491,23);e&&oe(fn(e.y+e.air+1.23-d.y-1.681+.681*d.duck,ae(.2,ct(e)))-d.pitch)>.65&&(e=null),n.stage="flight",n.target=e,n.last=Se,n.limit=1.745,n.wake.length=0;let t=d.pitch,i=d.yaw,r=O(t),s=R(t),o=w(R(i)*r,s,-O(i)*r),a=w(O(i),0,R(i)),l=a.clone().cross(o);n.velocity.copy(o).multiplyScalar(15.91);let c=w(d.x,d.y+1.681-.681*d.duck-.143*d.dip,d.z),u=o.multiplyScalar(.827).addScaledVector(a,-.146).addScaledVector(l,.118);n.pos.copy(c);for(let f=1;f<=9;f++){let h=c.clone().addScaledVector(u,f/9);if(Tg(h.x,h.y,h.z)){a0();return}n.pos.copy(h)}Xt(n.pos.x,n.pos.y,n.pos.z,16750104,8,.35),st(279,2764,.274,.463,-.333),nt("triangle",532,1386,.064,.27),nt("sine",1064,2772,.043,.271)}function SS(n){let e=mn;if(e.stage==="off")return;let t=Se-e.at;if(Ir.value.z=t,Ir.value.w=Y(.07,.513,t)*(1-Y(9.37,11,Se-e.last)*(e.stage==="cool"?1:0)),e.stage==="cool"){Se-e.last>=11&&wg();return}if(e.stage==="rise"&&t>=.867&&(e.stage="ready",d.castCD=0,nt("sine",1568,1175,.039,.337,.019,.047),wt(ei?"Tap Send   \xB7   Firecrest":"X   \xB7   Send Firecrest",1.64)),e.stage!=="flight")return;e.limit-=n;let i=e.target,r=e.pos,s=Se-e.last,o=i?.hp?w(i.x,i.y+i.air+1.23,i.z):null;if(o){let a=o.sub(r),l=a.length(),c=Ee((l-1.4)/6)*R(Z*Ee(s/.411));a.y+=1.38*c;let u=.071*c;a.x+=a.z*u,a.z-=a.x*u,e.velocity.lerp(a.normalize().multiplyScalar(15.91),Y(.143,0,s)*.437+1-cn(-19*n)),e.velocity.setLength(15.91)}if(e.wake.unshift(r.clone()),e.wake.length>35&&e.wake.pop(),r.addScaledVector(e.velocity,n),Tg(r.x,r.y,r.z)||e.limit<=0){a0();return}for(let a of pt)if(a.hp&&ct(a,r)<.61*a.size&&oe(r.y-a.y-a.air-1.121)<1.008*a.size&&vn(r.x,r.z,a.x,a.z,.028,Ce(r.y,a.y+1.18))){a0(a);return}(e.wake.length%4===0||s>.28&&kt(120*s)%4===1)&&Xt(r.x,r.y,r.z,16749598,1,.428)}function wS(n){let e=mn,t=ef.geometry.attributes.position,i=e.velocity.clone().cross(Pi).normalize();for(let r=0;r<3;r++)for(let s=0;s<36;s++){let o=s&&e.wake[Ce(s,e.wake.length)-1]||e.pos,a=1-s/36,l=a*(r===1?.036:.019),c=n*18-s*.242+r*Ue/3,u=a*.126*Y(.02,.146,n-e.last)*Y(0,7,s),f=(r*36+s)*2,h=s>=e.wake.length?0:R(c)*u,p=s>=e.wake.length?0:O(c)*u;for(let x of Ae){let y=x*l*Y(0,3,s)*(1-Y(e.wake.length-3,e.wake.length,s)),g=h+.62*y;t.setXYZ(f+(x+1)/2,o.x+g*i.x,o.y+p+y,o.z+g*i.z)}}t.needsUpdate=!0}function TS(n){let e=mn,{body:t,head:i,tail:r,wings:s,bloom:o}=F0,a=e.stage==="flight";if(mu.value.w=0,ef.visible=a,t.visible=a||!d.ride&&(e.stage==="rise"||e.stage==="ready"),!t.visible)return;let l=e.stage==="rise",c=a||l;t.parent!==(c?ke:On)&&(c?ke:On).add(t);let u=n-e.at,f=d.attack?.bird?Y(.023,.186,d.attack.age):0,h=l?Y(.529,.873,u):a?0:1-f,p=n*24.13+R(7.7*n)*.4,x=R(p)*(.724-.638*h);i.rotation.y=-.091+.181*R(n*4.85)+.295*h,i.rotation.x=.18+.115*R(3.1*n),r.rotation.set(.086+.161*O(p)*(.93-.57*h),.159*R(n*5.33),.176*R(7*n));for(let{s:P,shoulder:I,wrist:U}of s)I.rotation.set(.112+.117*O(p),-P*(.138+.913*h),P*(.264+.189*h+x),"YZX"),U.rotation.set(.071,-P*(.055+.421*h),P*(.413*R(p-.95)*(1-h)-.137-.47*h),"YZX");if(o.material.opacity=.133+.051*R(9*n)+(1-h)*.228,a){let P=e.velocity;t.scale.setScalar(me(.649,1.97,Y(0,.25,n-e.last))),t.position.copy(e.pos),t.rotation.set(fn(P.y,Bt(P.x,P.z)),-fn(P.x,-P.z),.395*R(16*(n-e.last)),"YXZ"),mu.value.set(e.pos.x,e.pos.y,e.pos.z,1.583),wS(n);return}let y=ti.localToWorld(w(.019,.192,-.043));y.y+=.075+.005*R(4*n),y.z-=.046,y.x-=.047,y.x=me(y.x,-.146,f),y.y=me(y.y,.118,f),y.z=me(y.z,-.827,f);let g=Y(.46,.867,u),m=me(-1.83,-2.023,g)+.102*R(3*n),v=me(m,0,f),_=new Hn().setFromEuler(new xi(.086+.063*R(n*2.7),v,.061*R(3*n),"YXZ")),b=.591+.054*f;if(!l){t.position.copy(y),t.quaternion.copy(_),t.scale.setScalar(b);return}ft.updateMatrixWorld();let E=Math.tan(ft.fov*Z/360)/Math.tan(gs.fov*Z/360);y.x*=E,y.y*=E,y.applyMatrix4(ft.matrixWorld);let S=e.lamp.scale.x,T=e.lamp.position,C=Y(.057,.867,u),A=w(T.x,T.y+1.174*S,T.z),M=fn(d.x-T.x,d.z-T.z),D=.291*R(Z*C);t.position.copy(A).lerp(y,C),t.position.x+=O(M)*D,t.position.z-=R(M)*D,t.position.y+=R(Z*C)*.211+.29*S*Y(0,.222,u)*(1-C);let z=t.position.clone().applyMatrix4(ft.matrixWorldInverse);z.z<-.28&&(z.y-=ae(0,z.y+.533*z.z*Math.tan(ft.fov*Z/360))*Y(0,.28,C)*(1-Y(.67,1,C)),t.position.copy(z.applyMatrix4(ft.matrixWorld))),mu.value.set(t.position.x,t.position.y,t.position.z,1.512*R(Z*C)),t.quaternion.setFromEuler(new xi(.614*(1-C),M+Z,.416*R(C*Ue),"YXZ")).slerp(_.premultiply(ft.quaternion),Y(.384,1,C)),t.scale.setScalar(.016+Y(0,.247,u)*me(1.15,b*E,Y(.293,1,C)))}function Gd(n,e){let t=new en({side:mt,toneMapped:!0}),i=new an(Rl,t,e);i.frustumCulled=!1,i.visible=!1,i.castShadow=i.receiveShadow=!1,i.instanceMatrix.setUsage(ss);for(let r=0;r<e;r++)i.setColorAt(r,$e(16742178));return n.add(i),i}function Qa(n,e){let t=new on(new Float32Array((e+1)*6),3).setUsage(ss),i=new Mt,r=[];for(let a=0;a<e;a++)r.push(2*a,2*a+1,2*a+2,2*a+2,2*a+1,2*a+3);i.setIndex(r),i.setAttribute("position",t);let s=new en({side:mt,transparent:!0,opacity:.71,color:16752418,depthWrite:!1,blending:In}),o=Le(n,i,s);return o.visible=o.frustumCulled=o.castShadow=o.receiveShadow=!1,o.renderOrder=12,{o,n:e,pts:t}}var Ii={at:-9,gone:-9,blossom:!1,launched:w(),burst:w(),origin:w(),distance:[],flight:Gd(ke,84),steel:Gd(On,17),fall:Gd(ke,191),threads:[Qa(On,42),Qa(On,42)],waves:[Qa(ke,110),Qa(ke,110),Qa(ke,110)]};function AS(n){let e=n?[16770771,16742765,16760277,16768906,16762812]:[16732684,14424584,16750631,15282446,16767603];for(let t of[Ii.flight,Ii.steel,Ii.fall]){for(let i=0;i<t.count;i++){let r=$e(e[i%e.length]).multiplyScalar(i%7===1?2.135:.83+.396*R(4.21*i));t.setColorAt(i,r)}t.instanceColor.needsUpdate=!0}for(let[t,i]of[...Ii.threads,...Ii.waves].entries())i.o.material.color.set(t%2?16760403:n?16748207:16730898)}function Ag(){return!(d.ride||d.bounced||d.pull||d.drawing||d.hold||d.snare||d.endurance<13||d.wave||d.attack?.kind===17||d.groveCD)}function B0(){if(!d.ground||!Ag())return null;for(let n of qu)if(ct(n)<n.r+1.123&&d.y<Tt(n.x,n.z)+1.4)return n;return null}function ES(n,e){let t=Ii;t.at=Se,t.gone=-10,t.blossom=n.x<-10,t.origin.set(d.x-e.x*.361,d.y+.131,d.z-e.z*.361),t.launched.set(e.x,0,e.z),AS(t.blossom),d.ground=!1,d.grace=0,d.jumps=1,d.vy=7.962,d.petals=!0,d.groveCD=4.75,d.immune=ae(d.immune,.248),st(637,4361,.284,.461,d.springSide*.42),nt("sine",371,988,.066,.318,0,.027),nt("triangle",593,1318,.043,.436,.089,.061),nt("sine",1318,1567,.041,.309,.259,.041),wt("Petal vault",.442)}function CS(){let n=Ii;n.gone=Se,n.burst.set(d.x,ae(.014,d.y+.06),d.z);let e=4.662;for(let t=0;t<110;t++){let i=t/110*Ue,r=R(i),s=O(i),o=e;for(let a of li){if(a.top<n.burst.y+.21)continue;let l=a.x-d.x,c=a.z-d.z,u=l*r+c*s;if(u<=0||u>o+a.r)continue;let f=l*s-c*r,h=a.r*a.r-f*f;h>=0&&(o=Ce(o,ae(.062,u-bi(h))))}n.distance[t]=o}d.y<0&&or(d.x,d.z,1.81),so(1.44),Tn(59,.599),st(1161,121,.373,.459,.199),nt("sine",1175,415,.058,.347,.019),nt("triangle",164,49,.105,.484,.038),Nu({kind:15,index:0,damage:101,range:e,cone:Z,bloom:!0})}var el=new nn;function l0(n,e,t,i,r,s,o,a,l){el.position.set(t,i,r),el.scale.setScalar(s),el.rotation.set(o,a,l),el.updateMatrix(),n.setMatrixAt(e,el.matrix)}function RS(n,e){let{threads:t,steel:i}=Ii,r=ia.clone().sub(fl),s=r.clone().normalize(),o=s.clone().cross(w(0,0,1));o.lengthSq()<1e-4&&o.set(1,0,0),o.normalize();let a=s.clone().cross(o),l=Y(0,.153,e)*(1-.59*d.guard),c=e*9.671;function u(f,h,p){let x=R(Z*f),y=fl.clone().addScaledVector(r,f);return y.y+=.037*x,y.addScaledVector(o,h*O(p)),y.addScaledVector(a,h*R(p)),y}for(let f=0;f<t.length;f++){let h=t[f];h.o.visible=!0,h.o.material.opacity=.718*l;for(let p=0;p<=h.n;p++){let x=p/h.n,y=12.4*x-c+f*Z,g=.064*l*R(Z*x);for(let m of[0,1]){let v=u(x,.006+g*(m?1.073:.987),y+.168*m);h.pts.setXYZ(2*p+m,v.x,v.y,v.z)}}h.pts.needsUpdate=!0}for(let f=0;f<i.count;f++){let h=(f*.61803399+n*.593)%1,p=c+h*7.75+f*1.72,x=R(h*Z),y=u(h,.052+.054*x,p);l0(i,f,y.x,y.y,y.z,.049*x*l,p*.927,p*.682,c+f)}i.instanceMatrix.needsUpdate=!0}function PS(n){let e=Ii,t=n-e.at,i=n-e.gone;if(e.steel.visible=!!(d.petals&&!d.ride),e.steel.visible)RS(n,t);else for(let s of e.threads)s.o.visible=!1;if(e.flight.visible=t>=0&&t<1.014,e.flight.visible){for(let s=0;s<e.flight.count;s++){let o=s*2.399+t*(2.95+.42*O(s)),a=Ee(t*(1+.35*R(s)**2)),l=.137+(1.33+.882*R(3.43*s))*a,c=e.origin;l0(e.flight,s,c.x+l*R(o)+a*e.launched.x*1.17,c.y+a*(3.74+1.811*O(11.624*s))-a*a*3.097,c.z+l*O(o)+a*e.launched.z*1.17,(.084+.043*R(s))*R(Z*bi(a)),o*2.173,t*9.133+s,o)}e.flight.instanceMatrix.needsUpdate=!0}e.fall.visible=i>=0&&i<1.139;for(let s of e.waves)s.o.visible=e.fall.visible&&i<.649;if(!e.fall.visible)return;let r=e.burst;for(let s=0;s<e.fall.count;s++){let o=R(s*3.16221),a=Ee(i*(.88+.264*O(s*2.73)**2)),l=s*2.399+R(a*Z)*.74,c=e.distance[kt(l%Ue*110/Ue)]*(.89+.152*o)*(1-(1-a)**3),u=r.y+.02+a*(5.32+2.626*O(1.273*s))*(1-a);l0(e.fall,s,r.x+c*R(l),u,r.z+c*O(l),(.114+.056*o)*R(Z*bi(a)),s+a*9.5,2*l+a*5.31,l)}if(e.fall.instanceMatrix.needsUpdate=!0,!(i>.649))for(let[s,o]of e.waves.entries()){let a=Ee((i-.036*s)*2.28),l=R(Z*a);o.o.material.opacity=l*(.651-s*.093);for(let c=0;c<=o.n;c++){let u=Ue*c/o.n,f=R(u*8-a*5+s*.7),h=e.distance[c%110]*(.97-.087*s+.02*f)*(1-(1-a)**3),p=r.y+.05+(.316+s*.313+f*.141)*l;for(let x of[0,1]){let y=x*l*(.094+.061*f);o.pts.setXYZ(2*c+x,r.x+(h+y)*R(u),p+y,r.z+(h+y)*O(u))}}o.pts.needsUpdate=!0}}var Hd=1/120,un=new Set,pt=[],Rr=[],rr=[],d={},bn=[];var Se=0,Ot="menu",pl=0,lr=0,Eg="",Ys=0,Nn=0,ua=0,js=0,O0=0,fa=0,IS=0,Zs=0,Ms=0,qt=null,Cn=!1,zu=0,ml=0,tf=!1,Js=new Set,wn={sens:.00182,motion:1,difficulty:1,duelist:!1},DS=[[1,-.38,6.85,"duel"],[2,-5.43,-4.64,"vault"],[4,6.25,-8.32,"rush"],[5,18.75,-1.69,"ember"],[8,-18.54,-8.44,"frost"],[7,-18.2,-22.41,"heavy"],[6,15.92,-21.38,"vault"],[10,-3.422,-19.09,"frost"],[11,2.61,-26.44,"ember"],[3,-1.54,-32.82,"heavy"],[9,0,-41.37,"champion"]],LS=()=>({guardStamp:-10,bufferedGuard:null,targetAt:-1,petals:!1,groveCD:0,snare:null,hookCD:0,hookEnd:-9,hookSeen:!1,starAt:-9,ride:null,tideCD:0,returnAt:-9,lastReturn:-9,counterMark:null,guide:0,guideX:0,guideY:0,clash:0,trueClash:!1,residual:null,residualAt:-3,residualAmount:0,flame:!1,frost:!1,flameAt:-10,frostAt:-10,fireHits:0,trailAt:0,bounced:!1,spring:0,springSide:0,slideLatch:!1,skid:0,slidePose:0,dashPulse:0,lateral:0,weight:0,pull:null,pullCD:0,padX:0,padY:0,padRun:!1,x:0,z:13.6,y:.22,yaw:0,pitch:.065,vx:0,vz:0,vy:0,ground:!0,takeoff:0,jumps:0,grace:.102,jumpBuffer:0,moveX:0,moveZ:-1,dashX:0,dashZ:-1,dash:0,dashCD:0,slide:0,slideCD:0,duck:0,dip:0,attack:null,queue:null,guard:0,hold:!1,parry:0,parryCD:0,drawing:!1,traceX:0,traceY:0,swayX:0,swayY:0,stepAt:0,stride:0,moving:0,run:0,hp:200,focus:0,endurance:100,immune:0,combo:0,comboT:0,castCD:0,lastDmg:-9,impact:0,wave:!1,bellCD:0,hitStop:0}),gl=new WeakMap,Wd=new Map,Xd=new Map;function V0(n){if(!Wd.has(n)){let a=$d(n),l=$d(n,Sl),c=[];l.root.traverse(f=>{f.isMesh&&c.push(f.geometry)});let u=0;a.root.traverse(f=>{f.isMesh&&gl.set(f.geometry,c[u++])}),ke.remove(a.root,a.trail,l.root,l.trail),a.crown=a.head.userData.crown,delete a.head.userData.crown,Wd.set(n,a)}let e=Wd.get(n),t=e.root.clone(!0),i=new Map,r=[];e.root.traverse(a=>r.push(a));let s=0;t.traverse(a=>{i.set(r[s++],a),a.isSprite&&(a.material=a.material.clone())});let o={id:n,root:t,light:e.light,lamp:e.lamp.clone(),trail:e.trail.clone()};o.trail.material=e.trail.material.clone();for(let a of["waist","torso","head","hip","sword"])o[a]=i.get(e[a]);o.head.userData.crown=i.get(e.crown);for(let a of["arms","legs"])o[a]=e[a].map(l=>l.map(c=>i.get(c)||c));o.lines=e.lines.map(a=>i.get(a));for(let a of o.lines)a.geometry=a.geometry.clone();return ke.add(t),o}var Em=new WeakSet;function Cg(n){if(Em.has(n))return;Em.add(n);let e=n.onBeforeCompile.bind(n),t=n.customProgramCacheKey()+"-single-joint";n.customProgramCacheKey=()=>t,n.onBeforeCompile=(i,r)=>{e(i,r),i.vertexShader=i.vertexShader.replace("#include <skinbase_vertex>",`
     #ifdef USE_SKINNING
      mat4 poseMatrix=getBoneMatrix(skinIndex.x);
     #endif
    `).replace("#include <skinnormal_vertex>",`
     #ifdef USE_SKINNING
      mat3 frame=mat3(poseMatrix);
      objectNormal=frame*(objectNormal/vec3(dot(frame[0],frame[0]),dot(frame[1],frame[1]),dot(frame[2],frame[2])));
     #endif
    `).replace("#include <skinning_vertex>",`
     #ifdef USE_SKINNING
      transformed=(poseMatrix*vec4(transformed,1.)).xyz;
     #endif
    `)}}function Rg(n){let e=new Map,t=[],i=new _t;n.root.traverseVisible(s=>{!s.isMesh||n.lines.includes(s)||(e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(s))}),n.actor=Ne(),n.actor.add(n.root);let r=[];n.details=[];for(let[s,o]of e){if(o.length<2){let u=o[0],f=gl.get(u.geometry);f&&n.details.push([u,u.geometry,f]);continue}let a=t.length;t.push(...o);let l=u=>{let f=o.map(p=>u&&gl.get(p.geometry)||p.geometry),h=(u?"S":"L")+a+":"+o.map(p=>p.geometry.id).join("-");if(!Xd.has(h)){let p=os(f),x=p.attributes.position.count,y=new Uint16Array(x*4),g=new Uint8Array(x*4),m=0;o.forEach((v,_)=>{for(let b=0;b<f[_].attributes.position.count;b++)y[m]=a+_,g[m]=255,m+=4}),p.setAttribute("skinIndex",new Bo(y,4)),p.setAttribute("skinWeight",new wc(g,4,!0)),Xd.set(h,p)}return Xd.get(h)};for(let u of o)u.visible=!1;Cg(s);let c=new zc(l(!1),s);n.details.push([c,c.geometry,l(!0)]),c.receiveShadow=!0,c.frustumCulled=!1,c.matrixAutoUpdate=!1,r.push(c),n.actor.add(c)}if(r.length){let s=new Uc(t,t.map(()=>i));for(let o of r)o.bind(s,i)}n.actor.matrixAutoUpdate=!1}var zS=()=>DS.map(([n,e,t,i],r)=>{let s=V0(n%2);y0(s,n),N0(s,n),s.twin={visible:!1},s.trail.visible=!1,s.root.traverse(c=>{c.isSprite&&(c.visible=!1),c.isMesh&&(c.castShadow=!1)}),Rg(s);let o=Le(ke,new Dn(1.81,1.22),new en({map:Ur,color:1051927,transparent:!0,opacity:.88,depthWrite:!1}));o.rotation.x=-Z/2,o.castShadow=!1;let a=Un(ke,Er[n][3],0,0,0,1.33,.81);return{j:r,id:n,f:s,heel:o,orb:a,ox:e,oz:t,role:i,strength:i==="champion"?365:i==="heavy"?172:i==="duel"?97:120,reach:i==="heavy"?2.7:2.41,pace:Er[n][5],size:i==="champion"?1.142:i==="heavy"?1.078:.983}});function xl(){window.resetHero17?.(),window.resetHunt18?.(),H0(),zM(),dl=us=null,wg(),Ii.at=Ii.gone=-10;for(let n of Qu)n.at=-10;for(let n of aa)n.at=-9,n.thru=0,n.amp=0;Object.assign(d,LS());for(let n of ms)n.z=2;bn.length=0,un.clear(),Cn=!1,qt=null,Se=0,ml=0,tf=!1,pl=ua=Zs=Nn=js=O0=fa=IS=lr=Ms=zu=Ys=0;for(let n of Rr)Lg(n);for(let n of xs)ke.remove(n.o),n.o.geometry.dispose(),n.o.material.dispose();xs.length=Rr.length=rr.length=0,_u=0;for(let n of pt){let e=to(n.ox,n.oz,.46);n.ribbon||(n.ribbon=vg(n)),n.ribbon.count=0,n.ribbon.last=-2,n.ribbon.stamp=-1,n.ribbon.trail.visible=!1,Object.assign(n,{liftMark:-10,art:null,releasePose:null,gaitX:0,gaitZ:0,walk:0,lastFoot:-1,drawn:-3,pace:Er[n.id][5],reach:n.role==="heavy"?2.7:2.41,beat:0,cue:0,guardCD:0,pressure:0,damagedAt:-9,x:e.x,z:e.z,y:Tt(e.x,e.z),face:Math.PI,step:n.j*.89,air:0,vy:0,vx:0,vz:0,driftX:0,driftZ:0,hp:n.strength,dead:0,resist:0,phase:1,stagger:0,answer:0,deflection:0,staggerPose:0,swat:0,charge:0,state:"idle",age:0,kind:"cut",recovery:.6,wait:.75+.137*(n.j%3),pattern:0,attackN:0,alert:0,hurt:0,parry:0,previous:-1,repeat:0,swing:!1,angry:!1,seen:0,forced:0,wander:n.j,stun:0}),n.f.root.visible=!0,n.heel.visible=!0,n.orb.visible=!1}for(let n of oa)n.z=10}var ct=(n,e=d)=>Bt(n.x-e.x,n.z-e.z),Gt=(n,e)=>fn(e.x-n.x,n.z-e.z),tn=(n,e)=>fn(R(e-n),O(e-n)),An=n=>tn(d.yaw,Gt(d,n)),xt=(n,e,t,i)=>me(n,e,1-cn(-t*i));function ra(n,e,t,i){let r=ae(1,Math.ceil(Bt(e,t)/.16));for(let s=0;s<r;s++){let o=to(n.x+e/r,n.z+t/r,i,n.y);if(n===d&&(!d.ground||n.y>Tt(n.x,n.z)+.043)){let a=v4(n.x,n.z,o.x,o.z,n.y);if((a.x!==o.x||a.z!==o.z)&&(o=to(a.x,a.z,i,n.y)),n.y>ps(o.x,o.z)+.014)continue}n.x=o.x,n.z=o.z}}var Ks=61,US=73,G0=Ks*US,sa=new Uint8Array(G0),fs=new Int32Array(G0),qd=new Int32Array(G0),yl=(n,e)=>Ee(Math.round(n)+30,0,60)+Ks*Ee(Math.round(e)+51,0,72);for(let n=-49;n<20;n++)for(let e=-28;e<=28;e++){let t=to(e,n,.573);Bt(t.x-e,t.z-n)<.001&&(sa[yl(e,n)]=1)}var _u=0;function Pg(){let n=yl(d.x,d.z),e=0,t=1;if(!sa[n]){let i=99;for(let r=-2;r<=2;r++)for(let s=-2;s<=2;s++){let o=yl(d.x+s,d.z+r);sa[o]&&s*s+r*r<i&&(n=o,i=s*s+r*r)}}for(fs.fill(1e5),qd[0]=n,fs[n]=0;e<t;){let i=qd[e++];for(let r of[i-1,i+1,i-Ks,i+Ks])!sa[r]||fs[r]<=fs[i]+1||(fs[r]=fs[i]+1,qd[t++]=r)}}function Ig(n){let e=yl(n.x,n.z),t=1e7,i=Gt(n,d);for(let r=-3;r<=3;r++)for(let s=-3;s<=3;s++){let o=e+s+Ks*r,a=o%Ks-30,l=kt(o/Ks)-51;if(!sa[o])continue;let c=fs[o]+.38*Bt(a-n.x,l-n.z);c<t&&vn(n.x,n.z,a,l,.41,n.y+.16)&&(i=fn(a-n.x,n.z-l),t=c)}return i}function wt(n,e=.89){Eg=n,Ys=e}var ta={1:["Crosscut",.354,[.42],34,2.88,1.118],2:["Stone splitter",.523,[.49],59,3.126,.817],3:["Rising tide",.481,[.438],44,2.853,.891],4:["Right sweep",.38,[.419],36,3.042,1.273],6:["Left thrust",.423,[.42],39,3.632,.715],5:["Night wheel",.777,[.227,.701],39,3.787,Z],8:["Flash point",.541,[.416],55,4.32,.725],9:["Heaven split",.691,[.217,.711],37,3.11,.98],10:["Tidal return",.667,[.228,.696],39,3.11,.848],11:["Viper fang",.571,[.196,.689],33,3.63,.917],12:["Three moons",.861,[.143,.461,.838],31,3.413,1.224],13:["Bell breaker",.674,[.473],84,3.322,1.121],14:["Sky vault",.769,[.393],63,3.732,1.26],15:["Comet fall",.58,[.511],68,3.521,Z],16:["Iron heel",.47,[.461],27,2.586,.911],17:["Eclipse sever",1.44,[.137,.355,.606,.868],62,6.2,Z],18:["Cold star",.465,[.4],50,16,.47],20:["Mirror draw",.533,[.319],48,3.83,.924],21:["Twin fangs",.726,[.237,.548],44,3.316,1.176],23:["Cloud split",.474,[.299],48,3.47,1.185],25:["Twin currents",.843,[.232,.662],49,3.612,1.171]};function nf(){let n=d.counterMark;return!!(d.ground&&n?.hp&&n.stun>.186&&ct(n)<=3.761&&oe(n.y+n.air-d.y)<2.57&&oe(An(n))<.868&&vn(d.x,d.z,n.x,n.z,.056,Ce(d.y,n.y)+1.2))}function sr(n=1){if(Ot!=="play")return;if(d.ride){Il(!0);return}if(d.snare){d.snare.choice=1;return}if(d.pull){if(d.pull.age<.161)return;d.pull=null,d.vy=Ce(-.3,d.vy)}if(d.attack){d.attack.age>d.attack.duration*.24&&d.attack.kind!==17&&(d.queue={k:n,until:Se+.43});return}if(n===17&&d.focus<99){wt("Charge the eclipse with hits");return}if(n===18&&mn.stage==="rise"){wt("Firecrest awakens",.436);return}if(n===18&&d.castCD>0){wt("Cold star recharging",.41);return}let e=[4,6,9,14].includes(n)?-1:1;n===1&&nf()&&(n=20,d.comboT=0,nt("sine",594,1061,.059,.213,.008),nt("triangle",465,628,.049,.309,.047)),n===1&&(!d.ground&&(d.vy<.94||d.petals)?n=15:(d.comboT||(d.combo=0),n=[1,4,2][d.combo++%3],e=n===4?-1:1,d.comboT=.86));let[t,i,r,s,o,a]=ta[n];n===14&&d.jumps<2&&(d.vy=5.28,d.jumps=d.ground?1:2,d.ground=!1,d.grace=0),n===15&&(d.vy=d.petals?-9.87:-12,d.wave=!0),n===18&&(d.castCD=2.54),n===17&&(d.focus=0,d.immune=1.493,Ms=.251,Tn(88,.714),ll(228,.972,.19,0)),(n===5||n===12||n===13)&&Tn(127,.48);let l=n===18&&mn.stage==="ready";if((n>4||n===3)&&wt(l?"Firecrest":d.petals&&n===15?"Thousand petals":t,Ce(i+.15,1.28)),d.attack={kind:n,name:t,bird:l,age:0,duration:i,times:r,damage:s,range:o,cone:a,index:0,dir:e},Lr&&!Cn&&n!==18&&n!==17){let c=oo(.643,Ce(3.43,o+.21));c&&(d.attack.turnIn18=c)}if(n===15){let c=ae(0,d.y-El(d.x,d.z,d.y)),u=(d.vy+bi(d.vy*d.vy+38.84*c))/19.42;d.attack.times=[Ee((u+.005)/i,.172,.661)]}d.drawing=!1,d.hold=!1,d.parry=0,n!==16&&Xu({id:0},{type:n,strong:s>47})}function H0(){Js.clear(),d.hold=!1,d.bufferedGuard=null,d.guardStamp=-10}function W0(n){Js.has(n)||(Js.add(n),!(Js.size>1||d.ride)&&(d.drawing=!1,bn.length=0,d.guardStamp=Se,d.bufferedGuard=d.attack,q0()))}function X0(n){Js.delete(n)&&!Js.size&&H0()}function NS(){!Js.size||d.hold||d.snare||d.pull||d.drawing||d.wave||d.attack&&d.bufferedGuard!==d.attack||q0(Se-d.guardStamp)}function q0(n=0){d.ride||Ot!=="play"||d.drawing||d.attack?.kind===17||d.wave||d.attack&&d.attack.age<d.attack.duration*.457||(pa(),Ll(),d.attack=null,d.queue=null,d.parryCD<=0&&n<.247&&(d.parry=.247-n,d.parryCD=.424-n),d.guardStamp=-10,d.bufferedGuard=null,d.hold=!0,st(542,231,.117,.164,.241))}function Y0(){Ot==="play"&&(d.ride?Il(!1):d.snare?d.snare.choice=2:d.jumpBuffer=.139)}function j0(){if(d.ride||Ot!=="play"||d.dashCD||d.attack?.kind===17||d.endurance<12)return;pa(),d.slide=d.spring=0;let[n,e]=Dg();n||e||(n=R(d.yaw),e=-O(d.yaw)),tS(n,e),d.pull=null,d.wave=!1,so(.76),d.dashX=n,d.dashZ=e,d.dash=.193,d.dashCD=.545,d.immune=ae(d.immune,.201),d.endurance-=12,d.fireHits=0,d.flame&&(d.trailAt=Se,Mi(d.x,d.y+.248,d.z,1.77,16738337),st(1981,121,.38,.45,-.46)),Ll(),d.attack=null,d.queue=null,st(848,107,.523,.317,.55)}function oo(n=1.274,e=24){let t=1e6,i=null;for(let r of pt){if(!r.hp)continue;let s=ct(r),o=oe(An(r)),a=s*.113+o*3.35;s<=e&&o<=n&&a<t&&vn(d.x,d.z,r.x,r.z,.04,Ce(d.y,r.y)+1.2)&&(t=a,i=r)}return i}function rf(){if(!d.ride){if(Cn){Cn=!1;return}qt=oo(Z,32),Cn=!!qt,qt||wt("No fighter in sight",.543)}}function Z0(n){if(d.ride||d.drawing||d.snare||!n||Se-d.targetAt<.151)return;if(d.targetAt=Se,!Cn||!qt?.hp){qt=oo(Z*.591,28),Cn=!!qt,qt||wt("No fighter in sight",.55);return}let e=pt.filter(t=>t===qt||t.hp>0&&ct(t)<=28&&vn(d.x,d.z,t.x,t.z,.04,Ce(d.y,t.y)+1.2));e.length<2||(e.sort((t,i)=>Gt(d,t)-Gt(d,i)||t.j-i.j),qt=e[(e.indexOf(qt)+(n>0?1:-1)+e.length)%e.length],nt("sine",439,659,.045,.112))}function Dg(){let n=+un.has("KeyD")-un.has("KeyA")+(d.padX||0),e=+un.has("KeyW")-un.has("KeyS")+(d.padY||0),t=ae(1,Bt(n,e));return[(n*O(d.yaw)+e*R(d.yaw))/t,(n*R(d.yaw)-e*O(d.yaw))/t]}var FS=w(),kS=new ln(1,0),Tr=new an(kS,new en({color:16777215}),470);Tr.frustumCulled=!1;Tr.count=0;ke.add(Tr);function Xt(n,e,t,i,r,s=1){for(let o=0;o<r;o++){let a=Fe(0,Ue),l=Fe(.31,3.9)*s;rr.push({x:n,y:e,z:t,spin:a,dx:l*R(a),dz:l*O(a),dy:Fe(.216,4.9)*s,age:0,life:Fe(.186,.713),w:Fe(.011,.046)*s,h:Fe(.053,.184)*s,c:$e(o%4?i:16773324).multiplyScalar(2.28)})}rr.length>470&&rr.splice(0,rr.length-470)}function BS(n){rp.emit(n),n.state="dead",n.dead=.001,n.memorial=!0,fa++,d.hp=Ce(200,d.hp+19),d.focus=Ce(100,d.focus+9),Xt(n.x,n.y+1,n.z,n.f.light,68,1.466),Tn(63,.77),nt("sine",228,138,.12,.33),qt===n&&(qt=null,Cn=!1),wt(n.f.name+"   \xB7   Fallen",1.033),fa===pt.length&&UM()}function ha(n,e,t,i=1){if(n.role==="champion"&&!n.armed18&&n.hp>0){n.deflection=.73,wt("Meet Taro at the bell",.89),Xt(n.x,n.y+1.49,n.z,16500851,11,.485);return}if(n.hp<=0)return;if(n.state==="rift"&&n.age<1.69){Xt(n.x,n.y+1.41,n.z,16737595,7,.35);return}let r=[2,13,15,16,17,21,23].includes(t);if(["heavy","champion"].includes(n.role)&&n.state==="wind"&&n.kind!=="cast"&&n.age>n.duration*.37&&!r){Xt(n.x,n.y+1.48,n.z,16765028,12,.54),n.parry=.1,rl(!0),wt("Armored   \xB7   Parry",.387);return}if(t===18&&n.role==="champion"&&n.state==="idle"&&n.hp===n.strength&&(n.alert=15,n.state="guard",n.age=0,n.face=Gt(n,d)),!r&&n.state==="guard"&&n.stagger<=0&&oe(tn(n.face,Gt(n,d)))<1.38){rl(!0),Xt(n.x,n.y+1.462,n.z,16759383,16),wt("Guarded   \xB7   Kick",.529),n.wait=.22,n.parry=.132;return}Mg(n);let a=n.stun>0;n.repeat=!r&&n.previous===t&&Se-n.seen<1.6?n.repeat+1:0,n.previous=t,n.pressure=Se-n.damagedAt<1.064?n.pressure+1:1,n.damagedAt=Se,n.hp=ae(0,n.hp-Math.round(e*(a?1.52:1))),n.hurt=.174,n.alert=15,n.seen=Se,n.stun=0,n.stagger=r?.51:.247,n.state="recover",n.age=0,n.wait=r?.364:.181,wn.duelist&&n.pressure>=2&&!r&&!a&&n.guardCD<=0&&n.air<.184&&(n.stagger=.105,n.wait=.091,n.repeat=2),n.role==="champion"&&!r&&!a&&n.resist<=0&&n.hp<n.strength*.86&&(n.resist=3.65,n.repeat=2,n.stagger=.103,n.wait=.097);let l=Gt(d,n);n.driftX=R(l)*i,n.driftZ=-O(l)*i,(t===3||t===14||t===15)&&(n.vy=4.75),t===23&&(n.vy=6.126,hS(n),Mi(n.x,n.y+.133,n.z,1.73,7925247)),t===21&&d.attack?.index===1&&(Xt(n.x,n.y+1.141,n.z,7994111,25,1.163),Tn(77,.39)),t!==17&&(d.focus=Ce(100,d.focus+(r?16:12))),d.hitStop=.043,d.impact=.158,ua++,O0++,js=1.72,lr=ae(lr,r?.196:.104),Xt(n.x-.237*R(l),n.y+1.331+n.air,n.z+.237*O(l),t===17||t===20?4190207:16752424,r?38:17),t===16?Vm(!0):rl(!1,r),t===20&&a&&SM(n),n.hp?a?wt(t===20?"Mirror draw":"Countercut"):Cn||(qt=n):BS(n),n.role==="champion"&&n.hp>0&&n.phase===1&&n.hp<=n.strength*.55&&(n.phase=2,n.state="rift",n.age=0,n.stun=n.stagger=n.vy=n.air=n.driftX=n.driftZ=0,n.reach=2.78,n.pace=1.18,wt("Rift   \xB7   Jump or guard",1.45),nt("sine",81,248,.26,1.04,0,.63),Tn(53,.52),Mi(n.x,n.y+.08,n.z,1.53,16756276))}function J0(n,e,t=!1){if(d.ride||d.immune>0||d.hp<=0)return!1;let i=An(n);if(oe(i)<1.746&&(d.parry>0||d.hold&&d.endurance>9)){let r=d.parry>0;return d.trueClash=r,d.clash=.192,r?(d.focus=Ce(100,d.focus+22),d.immune=.171,d.parry=0,d.endurance=Ce(100,d.endurance+17),d.returnAt=Se,t||(Mg(n),d.counterMark=n,n.stun=1.091,n.stagger=.742,n.state="recover",n.wait=.5,n.age=0),Ms=.14,wt(t?"Return to sender":"Perfect parry   \xB7   Cut now",.811),nt("sine",1297,978,.098,.252)):(d.endurance=ae(0,d.endurance-18),wt("Blocked",.359)),Xt(d.x+.821*R(d.yaw),d.y+1.58,d.z-.821*O(d.yaw),r?6421759:16758326,22,.563),rl(!0),d.impact=.09,r}return pa(),d.hp=ae(0,d.hp-Math.round(wn.difficulty*e)),d.immune=.461,d.lastDmg=Se,lr=.27,Zs=.423,zu=i,ua=0,Cn||(qt=n),Vm(!0),st(146,48,.493,.351,.591),d.hp||(Ot="dead",ma()),!1}function Lg(n){ke.remove(n.o),yu[n.o.userData.kit].free.push(n.o)}function Uu(n=null,e=!1){let t=!n,i=t?d:n,r=t?d.yaw:Gt(i,d),s=ct(n||d),o=t||n.role==="frost",a=aM(o),l=o?4775679:16733219,c=t?oo(.307,19):d,u={owner:n,player:t,birth:Se,life:2.81,x:i.x,y:i.y+1.367,z:i.z,spin:r,pitch:t?d.pitch:0,o:a,c:l,target:c};return c&&(u.spin=Gt(i,c),u.pitch=fn(c.y+1.18-u.y,ct(i,c))),Rr.push(u),e||st(731,1891,.411,.283,.23),u}function Nu(n){if(n.kind===25&&TM(n.index),n.kind===18){n.bird?MS():rM();return}let e=Zu();e&&oe(An(e))<Ce(n.cone,.764)&&ct(e)<n.range+.46&&n.kind!==16&&lg(e),d.y-Tt(d.x,d.z)<1.76&&($m.value.z>.323||n.kind===15)&&so(n.kind===17||n.kind===15?1.32:n.damage>40?.872:.637),n.index>0&&Xu({id:0},{type:n.kind,strong:n.damage>45,reverse:n.index%2===1}),(n.kind===5||n.kind===17||n.kind===15&&!n.bloom)&&Mi(d.x,d.y+.41,d.z,n.range,n.kind===15?16760425:6418175);let t=0;for(let i of pt)i.hp&&(ct(i)>n.range||oe(An(i))>n.cone||oe(i.y+i.air-d.y)>2.57||vn(d.x,d.z,i.x,i.z,.044,Ce(d.y,i.y)+1.065)&&(ha(i,n.damage,n.kind,n.bloom?7.47:n.kind===25?n.index?6.6:.26:n.kind===21?n.index?9:.618:n.kind===23?.687:n.kind===16?13:n.kind===13?7.46:n.kind===20?8.23:n.kind===17?1.21:2.54),t++));!t&&n.kind===16&&st(297,98,.37,.196)}var xs=[],Ws=Ne();for(let n=0;n<3;n++){let e=Le(Ws,new Xa(n?.985:.919,1,112),new en({color:n===1?16768908:16730145,transparent:!0,opacity:.93,depthWrite:!1,side:mt,blending:In}));e.rotation.x=-Z/2,e.castShadow=!1,e.position.y=n*.123}Ws.visible=!1;function OS(n,e,t){let i=n.age;if(i<.941){if(n.face+=tn(n.face,Gt(n,d))*.105,Fe()<.38){let s=Fe(0,Ue);Xt(n.x+O(s),n.y+.1,n.z+R(s),16744737,1,.71)}return}i<.954&&(Tn(46,.91),st(91,844,.653,.644));let r=.6+11*(i-.94);i<=1.664&&e<r+.31&&e>r-.66&&t&&d.y<n.y+.68&&n.swing!==2&&(n.swing=2,J0(n,29,!0)),i>=1.8&&(n.state="recover",n.wait=.263,n.age=0,n.swing=!1)}function Mi(n,e,t,i,r){let s=new en({transparent:!0,opacity:.692,depthWrite:!1,color:r,side:mt,blending:In}),o=Le(ke,new Xa(.963,1,80),s,n,e,t);o.rotation.x=-Z/2,o.castShadow=!1,xs.push({o,age:0,radius:i})}function K0(){if(Ot!=="play")return;if(d.ride){Il(!1);return}if(d.snare)return;let n=I0();if(n){K4(n);return}let e=Zu();if(e){lg(e);return}let t=k0();if(t){bS(t);return}if(!(d.bellCD>0)&&Bt(d.x,d.z+45.37)<4){d.bellCD=15,tf=!0,ml=Se,d.focus=100,d.hp=Ce(200,d.hp+61),Mi(0,3,-45,10,16762743),Nn||wt("Sanctuary   \xB7   Eclipse charged",1.5),Nn&&Se-Nn>=8.22&&(d.bellCD=7,xg(It.goal<.5?1:0,6.52),wt(It.goal?"Dawn returns":"The eclipse returns",2.073));for(let i of[96,145,204,372])nt("sine",i*1.008,i,.184,3.8,.001,.025)}}function VS(n,e){if(d.ground||d.bounced||d.wave||d.hold||d.pull||d.attack?.kind===17||d.endurance<13)return;let t=1.061,i=null;for(let r of li){if(r.kind==="lamp"||r.top<d.y+.68||r.r>3.32)continue;let s=d.x-r.x,o=d.z-r.z;if(oe(s)>r.r+.94||oe(o)>r.r+.94)continue;let a=Bt(s,o),l=a-r.r;if(l>.91||a<.002)continue;s/=a,o/=a;let c=-(n*s+e*o);if(c<.17)continue;let u=l+(1-c)*.26;u<t&&(t=u,i={x:s,z:o,approach:c,source:r})}return i}function Cm(n,e,t){let i=n.source?.kind==="maple"&&Ag(),r=e+n.x*(n.approach+1.12),s=t+n.z*(n.approach+1.12),o=11.6/ae(.001,Bt(r,s));d.vx=r*o,d.vz=s*o,d.vy=6.01,d.jumpBuffer=d.grace=d.dash=d.slide=0,d.spring=.362,d.springSide=-n.x*O(d.yaw)-n.z*R(d.yaw)>=0?1:-1,d.bounced=!0,d.immune=ae(d.immune,.142),d.endurance-=13,Ll(),d.attack=null,d.queue=null,d.drawing=!1,Xt(d.x-n.x*.38,d.y+.28,d.z-n.z*.38,16765829,19,.342),i&&ES(n.source,n),so(i?1.31:.66),nt("sine",148,57,.23,.162),st(661,228,.235,.284,.41*d.springSide),i||wt("Wall spring",.532)}function GS(){let n=d.pull;d.pull=null,d.jumpBuffer=0,d.spring=.211,d.springSide=0,d.vx=n.dx*11.83,d.vz=n.dz*11.83,d.vy=5.24,d.jumps=2,d.grace=0,d.immune=ae(d.immune,.144),nt("sine",639,1433,.092,.146),st(305,812,.312,.202),wt("Silk vault",.51)}function bu(n,e,t,i){let r=Tt(e.x,e.z)+Ce(1.04,2.38*e.size-1.98);return me(n,r,i)+R(Z*i)*Ce(1.41,.551+t*.069)}function zg(n,e){let t=n.x-d.x,i=n.z-d.z,r=t/e,s=i/e;for(let o of li){let a=r*(o.x-d.x)+s*(o.z-d.z),l=o.r+.408;if(a<-l||a>e+l)continue;let c=(o.x-d.x)*s-(o.z-d.z)*r;if(oe(c)>=l)continue;let u=bi(ae(0,l*l-c*c));if(a+u<0||a-u>e)continue;if(o.kind!=="lamp")return!1;let f=bu(d.y,n,e,Ee((a-u-.18)/e)),h=bu(d.y,n,e,Ee((a+u+.18)/e));if(Ce(f,h)<o.top+.075)return!1}for(let o=1,a=Math.ceil(e/.256);o<=a;o++){let l=o/a;if(bu(d.y,n,e,l)>ps(d.x+t*l,d.z+i*l))return!1}return!0}function Ug(){let n=.74,e=null;for(let t of Yu){let i=ct(t),r=tn(d.yaw,Gt(d,t)),s=fn(t.y-d.y-1.6,i);if(i<3.95||i>19.6||oe(r)>.436)continue;let o=oe(r)+.42*oe(d.pitch-s)+.014*i;o<n&&zg(t,i)&&(e=t,n=o)}return e}function $0(){if(d.ride||d.snare||Ot!=="play"||d.pull||d.attack?.kind===17||d.wave)return;if(d.pullCD||d.endurance<16){wt("Silk recharging",.41);return}let n=Ug();if(!n){wt("Face a gate with a clear path");return}let e=ct(n),t=Gt(d,n);d.petals=!1,d.pull={gate:n,age:0,duration:.122+e/23.1,d:e,x:d.x,z:d.z,y:d.y,dx:R(t),dz:-O(t)},Ll(),d.attack=d.queue=null,d.drawing=d.hold=!1,d.endurance-=16,d.pullCD=1.09+e/21,d.ground=!1,d.grace=0,d.dash=d.slide=d.vy=d.spring=0,d.jumps=1,d.immune=.242,d.jumpBuffer=0,d.dip=0,st(404,1584,.44,.47),nt("triangle",643,872,.063,.151)}function HS(n){let e=d.pull,t=e.gate;e.age+=n;let i=Ee((e.age-.059)/(e.duration-.059)),r=i*i*(2-i),s=e.x+(t.x-e.x)*r,o=e.z+(t.z-e.z)*r,a=Tt(s,o),l=bu(e.y,t,e.d,r);ra(d,s-d.x,o-d.z,.362),d.y=Ce(ps(d.x,d.z),ae(a+.032,l)),d.vx=e.dx*11.74,d.vz=e.dz*11.74,d.moving=0,d.run=.821,d.vy=-2.51,(i>=1||Bt(d.x-s,d.z-o)>.158)&&(d.pull=null,nt("sine",811,331,.083,.237),st(594,116,.244,.49))}var WS=new en({color:10484223,transparent:!0,opacity:.91,depthWrite:!1}),Fu=Ne();for(let n=0;n<15;n++){let e=Le(Fu,new is(.009,.009,1,6),n%4?WS:ce);e.castShadow=!1}Fu.visible=!1;function XS(){let n=d.pull;if(Fu.visible=!!n,!n)return;ft.updateMatrixWorld();let e=n.gate,t=ti.localToWorld(w(.024,.199,-.043)),i=Math.tan(ft.fov*Z/360)/Math.tan(gs.fov*Z/360);t.x*=i,t.y*=i,t.applyMatrix4(ft.matrixWorld),Lr&&(t=af.sword.localToWorld(w(-.12,.018,0)));let r=w(e.x,e.y,e.z),s=Y(0,.086,n.age)*(1-Y(.76,.966,n.age/n.duration)),o=t.clone();for(let a=0;a<15;a++){let l=(a+1)/15,c=t.clone().lerp(r,l*s);c.y-=.12*R(Z*l)*s,c.x+=.052*R(6*Z*l+n.age*13)*R(Z*l)*s;let u=Fu.children[a],f=c.clone().sub(o);u.position.copy(o).lerp(c,.5),u.scale.y=f.length(),u.quaternion.setFromUnitVectors(Pi,f.normalize()),o=c}}function qS(n){for(let m of["groveCD","hookCD","tideCD","clash","spring","dash","dashCD","slide","slideCD","castCD","parry","parryCD","immune","jumpBuffer","pullCD","comboT","impact","bellCD"])d[m]=ae(0,d[m]-n);if(d.endurance=Ce(100,d.endurance+n*(d.hold?5:d.run>.3?12:19.2)),Nn&&(d.tideCD=0),d.ride){Q4(n);return}if(Se-d.lastDmg>10&&(d.hp=Ce(200,d.hp+n*1.41)),qt&&(!qt.hp||ct(qt)>32)&&(qt=null,Cn=!1),qt&&Cn&&(d.yaw+=tn(d.yaw,Gt(d,qt))*(1-cn(-12*n)),d.pitch=xt(d.pitch,fn(qt.y+qt.air-d.y-.235,ae(1,ct(qt))),8,n)),d.snare&&oS(n),NS(),d.guard=xt(d.guard,d.hold?1:0,26,n),d.guide=xt(d.guide,d.drawing?1:0,d.drawing?28:41,n),d.guideX=xt(d.guideX,d.traceX,36,n),d.guideY=xt(d.guideY,d.traceY,36,n),!Cn&&d.attack?.turnIn18?.hp){let m=d.attack,v=An(m.turnIn18);oe(v)<.73&&m.age<m.duration*m.times[0]&&(d.yaw+=v*(1-cn(-11*n)))}let[e,t]=Dg(),i=Bt(e,t),r=un.has("KeyC")||un.has("ControlLeft"),s=(un.has("ShiftLeft")||un.has("ShiftRight")||d.padRun)&&i>.2&&!d.hold;r||(d.slideLatch=!1),s&&r&&!d.snare&&!d.pull&&d.ground&&!d.slideLatch&&!d.slideCD&&d.endurance>12&&(d.slideLatch=!0,so(.883),d.skid=0,d.y<0?st(1637,412,.338,.45,.06,.052):st(716,301,.287,.342,.36,.077),d.slide=.51,d.slideCD=1.04,d.endurance-=12,d.immune=.214,d.moveX=e,d.moveZ=t,st(450,132,.36,.53,-.42)),d.duck=xt(d.duck,d.slide?1.18:r?1:0,15,n),d.slidePose=xt(d.slidePose,d.slide?Y(0,.134,d.slide):0,23,n);let o=d.dash?R(Z*Ee(d.dash/.193)):0;d.dashPulse=xt(d.dashPulse,o,39,n);let a=O(d.yaw)*(d.dash?d.dashX:e)+R(d.yaw)*(d.dash?d.dashZ:t);if(d.lateral=xt(d.lateral,a*(d.dash?1:.4),17,n),d.weight=xt(d.weight,d.ground?0:Ee(d.vy/7,-1,1),12,n),d.pull)if(d.jumpBuffer&&d.pull.age>=.134)GS();else{HS(n);return}let l=d.snare?2.173:d.hold?2.91:r?2.712:s?8.053:4.78;if(d.run=xt(d.run,s&&!d.slide?1:0,8,n),d.jumpBuffer&&d.spring<=0){let m=(un.has("ShiftLeft")||un.has("ShiftRight")||d.padRun)&&B0();if(m){let v=ae(.001,ct(m)),_=(d.x-m.x)/v,b=(d.z-m.z)/v,E=-e*_-t*b;Cm({x:_,z:b,approach:E,source:m},e,t)}else if(s){let v=VS(e,t);v&&Cm(v,e,t)}}if(d.jumpBuffer&&(d.ground||d.grace>0||d.jumps<2)){let m=!(d.ground||d.grace>0);d.jumps=m?2:1,d.jumpBuffer=0,d.grace=0,d.ground=!1,d.slide=0,d.vy=m?6.882:7.13,m&&(d.wave=!1,Mi(d.x,d.y+.1,d.z,1.66,6879231),Xt(d.x,d.y,d.z,5238509,16,.516),nt("sine",228,501,.092,.218)),st(356,832,.267,.233)}let c=d.ground?i>0?12.4:16.5:d.spring?1.36:6.14;d.vx=xt(d.vx,e*l,c,n),d.vz=xt(d.vz,t*l,c,n);let u=d.vx,f=d.vz;d.slide&&(u=d.moveX*(6+d.slide*9),f=d.moveZ*(6+d.slide*9)),d.dash&&(u=d.dashX*18,f=d.dashZ*18);let h=d.attack;if(h){if(h.age+=n,h.kind!==17&&h.kind!==18&&h.kind!==16&&(h.kind!==15||!d.ground)&&h.age<h.duration*.4){let m=h.kind===21?.715:h.kind===23?.334:h.kind===8?11.05:h.kind===14?7.04:h.kind===6?5.16:h.kind===20?3.892:1.75;u+=m*R(d.yaw),f-=m*O(d.yaw)}for(;h.kind!==15&&h.index<h.times.length&&h.age>=h.times[h.index]*h.duration;)Nu(h),h.index++;h.age>=h.duration&&(d.attack=null,d.queue&&Se<d.queue.until&&sr(d.queue.k),d.queue=null)}let p=d.x,x=d.z;ra(d,u*n,f*n,.362);let y=Bt(d.x-p,d.z-x),g=El(d.x,d.z,d.y);if(d.moving=xt(d.moving,d.ground&&!d.slide?Ee(y/n*.29):0,8,n),d.stride+=y*1.88*(d.ground&&!d.slide&&!d.dash?1:.08),d.ground&&d.y-g>.455&&(d.ground=!1,d.jumps=1),d.ground)d.y=g,d.grace=.106;else{d.grace=ae(0,d.grace-n),d.vy-=19.42*n,d.y+=d.vy*n;let m=ps(d.x,d.z);d.y>m&&(d.y=m,d.vy>1.3&&(d.dip=ae(d.dip,.24),nt("sine",148,59,.083,.086)),d.vy=Ce(0,d.vy)),d.y<=g&&(d.dip=Ee(-d.vy*.12),d.vy=0,d.y=g,d.ground=!0,d.jumps=0,d.bounced=!1,d.spring=0,d.wave&&(d.petals?CS():(Nu({kind:15,index:0,damage:68,range:3.52,cone:Z}),Tn(88,.53)),d.wave=!1),d.petals=!1,nt("sine",141,49,.229,.146),d.stepAt=0)}if(d.ground&&d.slide&&y>.007&&(d.skid-=y,d.skid<=0)){d.skid=.35;let m=d.x+.713*d.moveX,v=d.z+.713*d.moveZ;d.y<0?(or(m,v,.728),d.slide>.153&&st(1672,804,.13,.115,R(d.stride)*.3)):d.slide>.113&&(Xt(m+.217*d.moveZ,d.y+.043,v-.217*d.moveX,16758114,2,.225),st(1367,596,.07,.092,.17,.004))}if(d.ground&&!d.slide&&!d.dash){if(Lr){let m=Y(2.38,7.88,y/n),v=zl,_=y*me(2.713,1.746,m),b=(E,S)=>kt((E+1.332-.415*S)/Z);d.stepAt=y>1e-4&&y<.36&&b(v.phase+_,xt(v.sprint,m,10,n))>b(v.phase,v.sprint)?0:1}else d.stepAt-=y;if(d.stepAt<=0){let m=d.y<0;m&&(or(d.x,d.z,1.09),st(1368,323,.467,.36,.361)),nt("sine",m?176:129,42,.152,.135),st(m?677:931,173,.224,.108,R(d.stride)*.35,.007),d.stepAt=s?1.799:1.282}}d.dip*=cn(-10*n),d.swayX*=cn(-10*n),d.swayY*=cn(-10*n)}function YS(n,e){let t=ct(n),i=Gt(n,d),r=vn(n.x,n.z,d.x,d.z,.125,Ce(d.y,n.y)+1.2),s=0,o=0,a=n.face;if(n.hp===0){n.dead+=e;return}if(lw(n,e))return;n.answer=xt(n.answer,n.stun>0?Y(0,.35,n.stun):0,n.stun>0?18:12,e),n.deflection=xt(n.deflection,n.state==="guard"?1:n.parry>0?.79:0,26,e);let l=[3,4,9,13,14,20].includes(n.previous)?1:-1;n.staggerPose=xt(n.staggerPose,n.hurt>0?Y(0,.137,n.hurt):0,n.hurt>.117?37:16,e),n.swat=xt(n.swat,n.staggerPose*l,26,e);for(let v of["guardCD","resist","stagger","wait","hurt","stun","parry","alert","forced"])n[v]=ae(0,n[v]-e);n.age+=e,(n.air>0||n.vy)&&(n.vy-=17*e,n.air=ae(0,n.air+n.vy*e),n.air||(n.vy=0));let c=n.role==="frost"||n.role==="ember",u=n.role==="champion",f=n.role==="heavy";if(n.armed18&&(n.alert=12),n.state==="rift")OS(n,t,r);else if(n.stagger)n.state="recover",n.age=0;else if(n.state==="wind"){let v=YM(n,e,i);s=R(n.face)*v,o=-O(n.face)*v}else if(n.state==="attack"){n.art||(n.art=o0.cut,n.beat=0,n.cue=0);let v=jM(n,t,i,r);s=R(n.face)*v,o=-O(n.face)*v}else if(n.state==="recover"&&(n.wait>0||n.stun>0))n.face+=tn(n.face,i)*(1-cn(-4.2*e));else if(n.state==="guard"&&n.age<.697){if(n.face+=tn(n.face,i)*(1-cn(-7*e)),wn.duelist&&n.age<.521&&t<4.2){let v=(n.j+n.pattern)%2?-1:1,_=2.492*R(Z*n.age/.521)*v;s=O(i)*_,o=R(i)*_}}else if(n.alert&&(!d.ride||d.y<3.36)){let v=vn(n.x,n.z,d.x,d.z,.43,Ce(d.y,n.y)+.231);!v&&n.forced<=0&&(n.route=Ig(n),n.forced=.124);let _=v?i:n.route??i;a=t<4.96&&r?i:_,n.face+=tn(n.face,a)*(1-cn(-9*e));let b=(c||u)&&r&&t>4.31&&t<(u?9.32:8.92)&&n.rank18<2,E=b?7.29:2.281;n.state==="guard"&&(n.wait=.074,n.state="chase",n.age=0);let S=n.pattern>0&&n.attackN!==n.pattern&&(u?n.pattern%2===0:n.pattern%3===2);if(n.state==="recover"&&t<3.89&&!n.stun&&(S||n.repeat>0&&n.previous!==17)){n.attackN=n.pattern,n.repeat=n.pressure=0,n.state="guard",n.age=0,n.guardCD=2.277;return}n.state="chase";let T=qM(n,t,b),C=o0[T].start||E+.483;cw(n,t,i,b)&&(t<C||b)&&oe(tn(n.face,i))<.612&&!n.wait&&pl<=0&&r?yg(n,T):[s,o]=uw(n,v,t,_,E,i,r,e)}else{let v=Se*.613+n.j*2.801,_=n.ox+1.79*R(v)-n.x,b=n.oz+.696*R(v*1.37)-n.z,E=Ce(.895,Bt(_,b));a=fn(_,-b),n.face+=tn(n.face,t<13&&r?i:a)*(1-cn(-4.336*e)),s=R(a)*E,o=-O(a)*E,n.state="idle"}for(let v of pt){if(n===v||!v.hp)continue;let _=ct(n,v);if(_>1.526)continue;let b=5.52*(1.526-_)/ae(.01,_);s+=(n.x-v.x)*b,o+=(n.z-v.z)*b}let h=n.state==="chase"?9.18:n.state==="attack"?21:13;n.vx=xt(n.vx,s,h,e),n.vz=xt(n.vz,o,h,e);let p=n.x,x=n.z,y=(n.vx+n.driftX)*e,g=(n.vz+n.driftZ)*e;if(ra(n,y,g,.437),n.driftX*=cn(-6.48*e),n.driftZ*=cn(-6.48*e),t=ct(n),!d.ride&&t<1.129&&oe(d.y-n.y-n.air)<1.63){let v=Gt(d,n),_=ae(.002,1.129-t);ra(n,R(v)*_*.624,-O(v)*_*.624,.437),ra(d,-R(v)*_*.399,O(v)*_*.399,.362)}n.y=Tt(n.x,n.z);let m=ae(0,ar(n.x,n.z,.419)-n.y-n.size*2.236);n.air>m&&(n.air=m,n.vy=Ce(0,n.vy)),$M(n,p,x,e)}function Ng(n){Se+=n,aw(),NM();for(let r of ms)r.z=Ce(3,r.z+n);for(let r of oa)r.z=Ce(r.z+n,3);Zs=ae(0,Zs-n),Ys=ae(0,Ys-n),js=ae(0,js-n),Ms=ae(0,Ms-n),js||(ua=0),lr*=cn(-12*n),_u-=n,_u<0&&(Pg(),_u=.286);let e=d.x,t=d.z;qS(n),sw(n,e,t),Xb((d.x-e)/n,(d.z-t)/n),SS(n),d.dash&&d.flame&&sM();let i=d.attack?.kind===17?.17:1;pl=ae(0,pl-n*i);for(let r of pt)if(YS(r,n*(r.dead?ae(.433,i):i)),Ot==="dead")break;for(let r=Rr.length-1;r>=0;r--){let s=Rr[r],o=(s.player?21:8.83*i)*n;s.life-=n,Nn&&!s.player&&(s.life=0),s.x+=R(s.spin)*O(s.pitch)*o,s.z-=O(s.spin)*O(s.pitch)*o,s.y+=R(s.pitch)*o;let a=to(s.x,s.z,.078,s.y);if((s.y<Tt(s.x,s.z)||Bt(s.x-a.x,s.z-a.z)>.002)&&(s.life=0),s.life>0)if(s.player){for(let l of pt)if(l.hp&&oe(s.y-l.y-l.air-1.09)<1.001&&ct(s,l)<.631){if(s.volley?.has(l)){s.life=0;break}s.volley?.add(l),ha(l,s.owner?98:51,18,4.36),l.state==="recover"&&(l.stagger=.594),s.life=0;break}}else d.attack?.kind===25&&ct(s)<1.96&&oe(s.y-d.y-1.23)<1.05&&oe(An(s))<1.244&&d.attack.times.some(l=>oe(l*d.attack.duration-d.attack.age)<.091)&&vn(d.x,d.z,s.x,s.z,.038,s.y)?(s.player=!0,s.birth=Se,s.life=1.741,s.spin=Gt(s,s.owner),s.pitch=fn(s.owner.y+1.22-s.y,ct(s,s.owner)),Xt(s.x,s.y,s.z,s.c,19,.83),nt("triangle",599,1255,.084,.269),d.focus=Ce(d.focus+12,100),wt("Twin currents   \xB7   Return",.817)):ct(s)<.68&&oe(s.y-d.y-1)<1.016&&(J0(s.owner,18,!0)?(s.player=!0,s.birth=Se,s.life=1.741,s.spin=Gt(s,s.owner),s.pitch=fn(s.owner.y+1.22-s.y,ct(s,s.owner))):s.life=0);s.life<=0?(Xt(s.x,s.y,s.z,s.c,16),Lg(s),Rr.splice(r,1)):Fe()<.43&&Xt(s.x,s.y,s.z,s.c,1,.41)}for(let r=rr.length-1;r>=0;r--){let s=rr[r];s.age+=n,s.x+=s.dx*n,s.dy-=12.8*n,s.y+=s.dy*n,s.z+=s.dz*n,s.age>s.life&&rr.splice(r,1)}for(let r=xs.length-1;r>=0;r--){let s=xs[r];s.age+=n,s.age>.38&&(ke.remove(s.o),s.o.geometry.dispose(),s.o.material.dispose(),xs.splice(r,1))}}function Fg(n,e,t){let i=n.f,r=ct(n);if(i.trail.visible=!1,n.heel.visible=n.orb.visible=!1,i.actor.visible=!1,n.casts=n.cameraVisible=n.reflected=!1,n.dead>=1.12||(lu.center.set(n.x,n.y+1.079+n.air,n.z),lu.radius=n.size*(n.state==="attack"?3.74:3.26),n.cameraVisible=Hg.intersectsSphere(lu),n.reflected=t&&r<=(Li?11:23)&&Wg.intersectsSphere(lu),n.casts=!Li&&r<16.62,!n.cameraVisible&&!n.reflected&&!n.casts))return;i.actor.visible=!0,i.root.visible=!0;let s=r>(i.far?15:16.5);if(s!==i.far){i.far=s;for(let[S,T,C]of i.details)S.geometry=s?C:T}let o=n.state==="rift"?Y(0,.82,n.age)*(1-Y(.87,1.056,n.age)):n.state==="wind"?Y(0,n.duration,n.age):0,a=n.state==="attack",l=a?Ee(n.age/(n.art?.end||.58)):0,c=a?R(Z*l):0,u=Ee(n.stagger*2),f=n.deflection,h=o+(a?1-Y(0,.29,l):0),p=Y(.08,.528,l)*(1-Y(.67,1,l)),x=Y(.008,.916,n.dead),y=n.walk;Object.assign(i,{step:n.step,vx:y,x:0,y:n.air,reel:u,fall:.716*Y(0,.446,n.dead),arc:.54+R(e*3+n.j)*.072+1.53*h-1.341*p+f*.799,lunge:c*.83,win:0,guard:f,land:0,lean:.18*c+y*.048,bend:.27*u,coil:h*.493,twist:.76*c-.623*h+f*.32,sweep:h*.62-p*.91,poke:c*.77,attack:null,crouch:0,spin:0,flash:n.hurt,range:r,crumple:u*.23,tumble:0,dash:0,flip:0});let g=ZM(n,i,e);i.feet=Ae.map(S=>fw(n,S)),n.state==="rift"&&(i.bend=.711*Y(.813,1,n.age)*(1-Y(1.34,1.71,n.age)),i.arc=o*2.08-.697*i.bend,i.crouch=i.bend,i.y=R(Z*Ee(n.age/.941))*.513);let m=1-Y(.071,.45,n.dead),v=n.answer*m,_=n.swat*m,b=n.staggerPose*m;if(i.opened=v,i.flinch=_,i.arc=me(i.arc,.167,v)+_*.487-f*.379,i.sweep+=v*2.39+f*2.31+_*1.257,i.twist+=v*.637+_*.713,i.bend+=b*.286+v*.19,i.crouch+=v*.169+b*.104,i.reel=me(i.reel,.453,v),i.lean-=v*.139,i.feet[0].x-=v*.142,i.feet[1].y+=b*.087,aS(n,i),n.dead){let S=Y(.048,.437,n.dead);i.arc=me(i.arc,-.442,S),i.sweep=me(i.sweep,2.447,S),i.twist=me(i.twist,.342,S),i.reel*=1-S,i.lean=.19*S,i.crouch=.135*S,i.bend=.233*S,i.vx*=1-S,i.y*=1-Y(.001,.593,n.dead),i.flash*=1-Y(0,.144,n.dead)}KM(n,i),n.drawn=Se,jg(n,i,n.state==="attack"),Wm(n,i),al(i,e),xS(n,i,e),i.root.rotation.y+=Z/2-n.face,i.root.position.z=n.z-i.root.position.x*O(n.face),i.root.position.x=n.x+i.root.position.x*R(n.face),i.root.position.y+=n.y-.049*x,i.root.rotation.z-=.104*x,i.root.scale.setScalar(n.size*(1-.941*Y(.819,1.128,n.dead)));let E=n.z<-30&&n.z>-38;n.heel.scale.y=E?.419:1,n.heel.visible=!0,n.heel.position.set(n.x,E?b0(n.z)+.027:ae(.014,n.y+.024),n.z),n.heel.material.opacity=(1-x)*.862*(1-Ee(n.air)*.687),i.root.updateMatrixWorld(!0),_g(n,g),!n.dead&&(o>.05||c>.1||n.hurt)&&(n.orb.visible=!0,i.sword.localToWorld(n.orb.position.set(1.54,.106,0)),n.orb.material.color.set(n.kind==="cast"?n.role==="frost"?6015743:16738838:n.f.light),n.orb.material.opacity=Y(.53,1.29,n.orb.position.distanceTo(ft.position))*.73*(o+.457*c+g*.436+n.hurt*3),n.orb.scale.setScalar(.657+o*.691+.41*c))}function jS(){iS(Se);let n=pt[pt.length-1];if(Ws.visible=n.state==="rift",Ws.visible){let e=n.age;Ws.position.set(n.x,n.y+.074,n.z),Ws.scale.setScalar(1);for(let[t,i]of Ws.children.entries()){let r=e<.94?.6+(1-e/.94)*(.963+t*.321):.6+(e-.94)*11;i.scale.setScalar(r),i.material.opacity=(e<.94?.43:.931)*(1-Y(1.48,1.71,e))}}for(let[e,t]of rr.entries()){St.position.set(t.x,t.y,t.z),St.quaternion.setFromUnitVectors(Pi,FS.set(t.dx,t.dy,t.dz).normalize()),St.rotateY(t.spin+t.age*3.5);let i=1-t.age/t.life;St.scale.set(t.w*i*.666,t.h*i*.68,t.w*i*.666),St.updateMatrix(),Tr.setMatrixAt(e,St.matrix),Tr.setColorAt(e,t.c)}Tr.count=rr.length,Tr.instanceMatrix.needsUpdate=!0,Tr.instanceColor&&(Tr.instanceColor.needsUpdate=!0);for(let e of Rr)lM(e);for(let e of xs)e.o.scale.setScalar(e.radius*(1-(1-e.age/.38)**2)),e.o.material.opacity=.66*(1-e.age/.38);Pu.rotation.x=tf?R((Se-ml)*5)*.216*cn(-(Se-ml)*.83):0}pt.push(...zS());nr=eS();DM();xl();function ZS(n,e){let t=rt,i=Ce(e*.72/86,n*.428/69),r=69*i,s=86*i,o=n<760?n*.017:n*.033,a=e*.461-s*.5;t.save(),t.translate(o,a);let l=P=>r*.5+P*i,c=P=>(P+58.45)*i,u=ae(10,Ce(17,i*1.93)),f="#dfbe7f",h="#89faff",p="#ffb274",x="#fff2d6";function y(P){let I=i*1.968,U=r-P,F=s-P;t.beginPath(),t.moveTo(P+I,P),t.lineTo(U-I,P),t.lineTo(U,P+I),t.lineTo(U,F-I),t.lineTo(U-I,F),t.lineTo(P+I,F),t.lineTo(P,F-I),t.lineTo(P,P+I),t.closePath()}y(0),t.shadowColor="#03040a88",t.shadowBlur=14;let g=t.createLinearGradient(0,0,0,s);g.addColorStop(0,"rgba(8,15,28,.97)"),g.addColorStop(.7,"rgba(6,21,32,.95)"),g.addColorStop(1,"rgba(6,12,25,.94)"),t.fillStyle=g,t.fill(),t.shadowBlur=0,t.strokeStyle=f,t.lineWidth=1.1,t.stroke(),y(.7*i),t.strokeStyle="#c795592f",t.stroke();let m=(P,I,U,F,B,X=1)=>{t.strokeStyle=B,t.lineWidth=X,t.beginPath(),t.moveTo(P,I),t.lineTo(U,F),t.stroke()},v=(P,I,U,F,B)=>{t.fillStyle=B,t.fillRect(l(P),c(I),(U-P)*i,(F-I)*i)},_=(P,I,U,F)=>{t.fillStyle=F,t.beginPath(),t.arc(P,I,U,0,Ue),t.fill()},b=(P,I,U,F,B=u,X="center",j=!1)=>{t.textAlign=X,t.textBaseline="middle",t.font="600 "+B+"px "+(j?"Georgia":'"Segoe UI",sans-serif'),t.fillStyle=F,t.fillText(P,I,U)};b("THE  GLASS  SEA",r*.5,i*4.76,x,u*1.14,"center",!0),b("N",r-i*5,i*4.78,f,u*.89),m(i*4.99,i*6.4,i*4.99,i*3.1,f,i*.224),m(i*4.14,i*4.4,i*4.99,i*3.1,f,i*.224),m(i*5.84,i*4.4,i*4.99,i*3.1,f,i*.224),m(3.21*i,8*i,r-3.21*i,8*i,"#a97d474f"),t.save(),t.beginPath(),t.rect(l(-29.1),c(-47.81),58.2*i,67.91*i),t.clip(),v(-29.1,-48,29.1,21,"#2c3037"),v(-6,-47.81,6,-37,"#66412d"),v(-4,-37,4,-28,"#413933");for(let P=0;P<13;P++)v(-4.2,-37+P*.579,4.2,-36.79+P*.579,"#87745666");v(-9.7,-26,9.7,1.8,"#143944"),t.strokeStyle="#7ed6d936",t.lineWidth=.134*i;for(let P=0;P<15;P++)for(let I=0;I<4;I++){let U=l(-7.3+4.82*I)+R(P*.45)*i*.48,F=c(-23.562+P*1.706);for(let B of[.88,1.51,2.117])t.beginPath(),t.arc(U,F,B*i,Z*1.192,Z*1.808),t.stroke()}v(-1.51,-26,1.51,-10,"#534638"),v(-11,-10.06,11,-5.94,"#534638"),v(-11,-23.26,11,-19.74,"#534638");for(let P of li){if(P.x<-33||P.x>33||P.z>25||P.z<-51||P.kind==="relic")continue;let I=l(P.x),U=c(P.z);if(P.kind==="lamp"){let F=mn.lamp&&mn.lamp.position.x===P.x&&mn.lamp.position.z===P.z;_(I,U,i*.379,F?"#675957":"#ef9b47"),F||_(I,U,i*.191,"#ffecb4")}else if(P.r<.76)_(I,U,P.r*i,"#844232");else{let F=P.x*.37+P.z,B=P.r*i;t.save(),t.translate(I,U),t.rotate(F);for(let X of[1,.68]){t.beginPath();for(let j=0;j<12;j++){let H=Ue*j/12,J=B*X*(1+R(F*1.6+j*8.859)*.091);t.lineTo(J*O(H),J*R(H))}t.closePath(),t.fillStyle=X===1?"#18202b":"#1b2431",t.fill(),t.strokeStyle=X===1?"#88785c95":"#7a746540",t.lineWidth=.17*i,t.stroke()}t.restore()}}for(let P of Yu){t.save(),t.translate(l(P.x),c(P.z)),t.rotate(-P.angle);let I=P.size*i*2.08;m(-I,0,I,0,"#d2653a",i*.375);for(let U of Ae)m(U*I,-i*.48,U*I,i*.48,f,i*.39);t.restore()}let E=l(d.x),S=c(d.z);t.save(),t.translate(E,S),t.rotate(d.yaw);let T=t.createLinearGradient(0,0,0,-13*i);T.addColorStop(0,"#9bfff798"),T.addColorStop(1,"#68eade00"),t.fillStyle=T,t.beginPath(),t.moveTo(0,0),t.lineTo(i*13,-i*13),t.lineTo(-i*13,-i*13),t.fill(),t.restore(),t.restore();let C="#0c1522",A=[[E-i*2,S-i*2,E+i*2,S+i*2]],M=[];for(let P of Dl)M.push({x:l(P.x),y:c(P.z),name:P.title,col:P.moon?h:p,active:d[P.key],kind:"relic"});M.push({x:l(0),y:c(-45.37),name:"Bell",col:f,active:d.bellCD>0,kind:"relic"});for(let P of Pl)M.push({x:l(P.x),y:c(P.z),name:"Koi",col:h,active:!1,kind:"relic"});let D=pt.filter(P=>P.hp).sort((P,I)=>ct(P)-ct(I));for(let P of D)M.push({x:l(P.x),y:c(P.z),name:P.f.name,col:P===qt&&Cn?"#ffd491":"#ff785f",kind:"foe"});for(let{x:P,y:I}of M)A.push([P-i*.83,I-i*.83,P+i*.83,I+i*.83]);for(let P of M){let{x:I,y:U,name:F,col:B,active:X,kind:j}=P,H=j==="relic",J=u*(H?.992:.957),ie=X?"\u2713 "+F:F;t.font="600 "+J+'px "Segoe UI",sans-serif';let V=t.measureText(ie).width+8,W=i*1.264,K;for(let le of[0,1,-1,2,-2,3,-3]){for(let te of[I>r*.5?-1:1,I>r*.5?1:-1]){let we=I+te*W-(te===-1?V:0),de=we+V,Re=U+le*u*1.293,Ve=Re-J*.59,he=Re+J*.59;if(!(we<i*1.593||de>r-1.593*i||Ve<i*8.15||he>s-i*6.491)&&!A.some(_e=>we<_e[2]&&de>_e[0]&&Ve<_e[3]&&he>_e[1])){A.push([we,Ve,de,he]),K={left:we,right:de,m:Re,t:Ve,b:he,side:te};break}}if(K)break}if(K){let{left:le,right:te,t:we,b:de,m:Re,side:Ve}=K;oe(Re-U)>1&&m(I,U,Ve===1?le:te,Re,B+"bb"),t.fillStyle="#08111dd1",t.fillRect(le,we,V,de-we),b(ie,(le+te)*.5,Re-.58,X?"#dac28c":H?B:x,J)}t.save(),t.translate(I,U),H?(t.rotate(.7854),t.fillStyle=C,t.fillRect(-i,-i,2*i,2*i),t.strokeStyle=B,t.lineWidth=1.5,t.strokeRect(-.67*i,-.67*i,1.34*i,1.34*i),X||_(0,0,.341*i,B)):(_(0,0,.887*i,C),_(0,0,.617*i,B)),t.restore()}t.save(),t.translate(E,S),t.rotate(d.yaw),t.fillStyle=h,t.strokeStyle="#07161d",t.lineWidth=1.41,t.beginPath(),t.moveTo(0,-i*1.926),t.lineTo(i*1.29,i*1.43),t.lineTo(0,i*.72),t.lineTo(-i*1.29,i*1.43),t.closePath(),t.fill(),t.stroke(),t.restore(),m(3.21*i,s-6.02*i,r-3.21*i,s-6.02*i,"#a97d474f");let z=D[0];b(z?"Closest   /   "+z.f.name+"   \xB7   "+Math.ceil(ct(z))+" m":"All eleven defeated",r*.5,s-3.586*i,x,u),t.restore()}var sf=(()=>{let n=Oe("manual"),e=Oe("pad"),t=e.getContext("2d"),i=Oe("result"),r="halflight.shrinefall.forms.1",s=[...n.querySelectorAll("nav button")],o=(I,U)=>Array.from({length:I+1},(F,B)=>U(B*Ue/I)),a=[[12,"Triangle","Cut three times before your rival recovers.",[[0,-.8],[.87,.69],[-.87,.69],[0,-.8]]],[5,"Circle","Cut through a crowd, even behind you.",o(64,I=>[.776*R(I),-.776*O(I)])],[13,"Square","Break a raised guard with one heavy blow.",[[-.67,-.67],[.67,-.67],[.67,.67],[-.67,.67],[-.67,-.67]]],[14,"Half moon","Rise into the air and carry a rival with you.",o(36,I=>[.35-.832*R(I*.5),-.832*O(I*.5)])],[8,"Zigzag","Lunge across a gap with a thrust.",[[-.7,-.66],[.7,-.66],[-.7,.66],[.7,.66]]],[25,"Infinity","Catch incoming stars with either sweep.",o(96,I=>[1.23*R(I),.606*R(2*I)])]],l=[],c=new Set;try{let I=JSON.parse(localStorage.getItem(r)||"[]");for(let[U]of a)I.includes(U)&&c.add(U)}catch{}let u="forms",f=0,h=null,p=[],x=-5e3,y=0,g=-1,m=0,v=0,_=0,b="Trace the "+(ei?"shape with one finger.":"shape in one continuous stroke."),E=matchMedia("(prefers-reduced-motion: reduce)");function S(){p=[],h=null,x=-5e3,y=performance.now(),i.textContent=b,i.className=""}function T(){Oe("learned").textContent=c.size+" / "+a.length+" mastered",l.forEach((I,U)=>I.classList.toggle("done",c.has(a[U][0])))}function C(I){S(),f=I;let[U,F,B]=a[I],[X,,j,H]=ta[U];Oe("technique").textContent=X,Oe("powerStats").textContent=F+"    \xB7    "+(j.length===1?"":j.length+" \xD7 ")+H+" damage",Oe("effect").textContent=B,l.forEach((J,ie)=>J.setAttribute("aria-pressed",String(I===ie)))}for(let[I,U,F,B]of a){let X=document.createElement("button");X.title=U+" \xB7 "+ta[I][0],X.setAttribute("aria-label",X.title);let j=document.createElementNS("http://www.w3.org/2000/svg","svg");j.setAttribute("viewBox","-1.42 -1.05 2.84 2.1"),j.setAttribute("aria-hidden","true");let H=document.createElementNS(j.namespaceURI,"polyline");for(let[ie,V]of Object.entries({points:B.map(W=>W.join(",")).join(" "),fill:"none",stroke:"currentColor","stroke-width":.114,"stroke-linecap":"round","stroke-linejoin":"round"}))H.setAttribute(ie,V);j.appendChild(H),X.appendChild(j),Oe("stamps").appendChild(X);let J=l.length;X.onclick=()=>C(J),l.push(X)}function A(I){u=I,S();for(let U of s){let F=U.getAttribute("aria-controls");Oe(F).hidden=I!==F,U.setAttribute("aria-pressed",String(I===F))}n.scrollTop=0,cancelAnimationFrame(m),!n.hidden&&u==="forms"&&(m=requestAnimationFrame(P))}function M(){cancelAnimationFrame(m),S(),n.hidden=!0}function D(){if(!n.hidden){M();return}n.hidden=!1,A(u)}for(let I of s)I.onclick=()=>A(I.getAttribute("aria-controls"));C(0),T(),A("forms");function z(I){let U=e.getBoundingClientRect(),F=I.clientX-U.left,B=I.clientY-U.top,X=p.at(-1);(!X||Bt(X[0]-F,X[1]-B)>=.89)&&p.push([F,B]),p.length>700&&(p=p.filter((j,H)=>!(H%2)))}e.onpointerdown=I=>{I.button!==0||h!==null||(e.setPointerCapture(I.pointerId),I.preventDefault(),p=[],h=I.pointerId,z(I),i.className="",i.textContent="Release to test your stroke")},e.onpointermove=I=>{h===I.pointerId&&z(I)},e.onlostpointercapture=e.onpointercancel=I=>{h===I.pointerId&&S()},e.onpointerup=I=>{if(h!==I.pointerId)return;z(I),h=null,x=performance.now();let U=v0(p,26);if(i.className="miss",U===a[f][0]){c.add(U),T();try{localStorage.setItem(r,JSON.stringify([...c]))}catch{}i.className="good",i.textContent="\u2713  "+ta[U][0]+(c.size===a.length?"   \xB7   All six mastered":"   \xB7   Stroke mastered")}else i.textContent="You drew "+ta[U][0]+"   \xB7   Try again"};function P(I){if(n.hidden||u!=="forms"||Oe("home").hidden||(m=requestAnimationFrame(P),h===null&&I-g<24))return;g=I;let U=e.clientWidth,F=e.clientHeight,B=Ce(devicePixelRatio||1,2);if(U<1||F<1)return;(e.width!==Math.round(U*B)||e.height!==Math.round(F*B))&&(v&&_&&(p=p.map(([K,le])=>[K*U/v,le*F/_])),e.width=Math.round(U*B),e.height=Math.round(F*B),v=U,_=F);let X=U*.5,j=F*.5,H=Ce(U*.339,F*.483);t.setTransform(B,0,0,B,0,0),t.clearRect(0,0,U,F),t.save(),t.translate(X,j),t.lineWidth=1,t.strokeStyle="#dac58724";for(let K of[.92,1.02])t.beginPath(),t.arc(0,0,K*H,0,Ue),t.stroke();t.fillStyle="#ffdc9580";for(let K=0;K<60;K++){t.rotate(Z/30);let le=K%5===4;t.fillRect(-.54,.932*H,1.08,(le?.073:.021)*H)}t.strokeStyle="#dcc28870",t.beginPath();for(let K of Ae)for(let le of Ae)t.moveTo(K*(X-9),le*(j-29)),t.lineTo(K*(X-9),le*(j-9)),t.lineTo(K*(X-29),le*(j-9));t.stroke();let J=a[f][3],ie=J.map(([K,le])=>[K*H,le*H]),V=I-x,W=h===null&&(p.length===0||V>1180);t.lineWidth=ae(1.7,H*.018),t.lineJoin="round",t.lineCap="round",t.strokeStyle=W?"#f4d293a4":"#f4d29367",t.setLineDash([4,7]),t.beginPath();for(let K of ie)t.lineTo(...K);if(t.stroke(),t.setLineDash([]),t.fillStyle="#ffdc95",t.beginPath(),t.arc(...ie[0],ae(3.7,H*.032),0,Ue),t.fill(),W){let K=E.matches?1:Ee(((I-y)%2640-230)/1890),le=(ie.length-1)*K,te=Ce(ie.length-2,kt(le)),we=ie[te],de=ie[te+1],Re=[me(we[0],de[0],le-te),me(we[1],de[1],le-te)];t.shadowColor="#ffc775",t.shadowBlur=10,t.strokeStyle="#ffdb96",t.beginPath();for(let Ve=0;Ve<=te;Ve++)t.lineTo(...ie[Ve]);t.lineTo(...Re),t.stroke(),t.fillStyle="#fff7d3",t.beginPath(),t.arc(...Re,ae(3.4,H*.028),0,Ue),t.fill()}t.restore(),p.length>0&&(h!==null||V<1180)&&(t.globalAlpha=h!==null?1:1-Y(812,1180,V),kg(t,p,0,0,h===null&&i.className==="miss"),t.globalAlpha=1)}return{toggle:D,closeGuide:M}})();function kg(n,e,t,i,r=!1){let s=e.at(-1);n.save(),n.translate(t,i),n.lineJoin=n.lineCap="round",n.beginPath();for(let o of e)n.lineTo(...o);n.strokeStyle="#091728ac",n.lineWidth=4.8,n.stroke(),n.strokeStyle=r?"#ffbf90":"#9dfff1",n.lineWidth=2.33,n.shadowColor=r?"#ff5533":"#46fdf3",n.shadowBlur=6,n.stroke(),n.fillStyle="#ffffe4",n.beginPath(),n.arc(...s,3.8,0,Ue),n.fill(),n.restore()}var JS=zt.domElement,nl=Oe("marks"),rt=nl.getContext("2d"),ku=0,Mu=0,Bg=0,Bu=!1,Rm=0,Pm=0;var Su=!1,Ou=!1,$s=.22,Yd=0,vl={},KS=null,Og="halflight.shrinefall.1";function Q0(){wn.sens=Number(Oe("sensitivity").value)*.001,wn.motion=Oe("still").checked?.177:1,wn.difficulty=Oe("casual").checked?.55:1,wn.duelist=Oe("duelist").checked,(Li!==Oe("light").checked||cu!==Oe("native").checked)&&(Li=Oe("light").checked,cu=Oe("native").checked,p0()),Cr=!Oe("audio").checked,Yi&&Yi.gain.setTargetAtTime(Cr?0:.52,dt.currentTime,.017);try{localStorage.setItem(Og,JSON.stringify([wn.sens,wn.motion,wn.difficulty,Li,Cr,cu,wn.duelist]))}catch{}}try{let[n,e,t,i,r,s,o]=JSON.parse(localStorage.getItem(Og)||"[]");Oe("sensitivity").value=n?1e3*n:1.82,Oe("still").checked=e<1,Oe("casual").checked=t<1,Oe("audio").checked=!r,Oe("light").checked=i??Li,Oe("native").checked=!!s,Oe("duelist").checked=!!o}catch{}Q0();for(let n of document.querySelectorAll("input"))n.oninput=Q0;function $S(){if(!dt||dt.state!=="running")return;if(!Sr&&Qd){Sr=dt.createBufferSource(),Sr.buffer=Qd,Sr.loop=!0,Zo=dt.createGain(),Zo.gain.value=.028,Sr.connect(Zo),Zo.connect(Yi),Sr.start();let e=dt.createBufferSource(),t=dt.createBiquadFilter(),i=dt.createGain();e.buffer=la,e.loop=!0,t.type="lowpass",t.frequency.value=291,i.gain.value=.221,e.connect(t),t.connect(i),i.connect(Yi),e.start()}let n=pt.some(e=>e.hp&&e.alert&&ct(e)<8.6);if(dt.currentTime>Rm&&(Rm=dt.currentTime+.19,Zo&&Zo.gain.setTargetAtTime(Nn?.35:n?.64:.413,dt.currentTime,.512),dt.currentTime>Pm)){let e=_i([97.99,130.81,146.83,195.99]);(!n||!Sr)&&(ll(e,2.4,.046,-.46),ll(e*1.5,2.7,.062,.36,.076)),Sr||Tn(e*.61,n?.381:.141),Pm=dt.currentTime+(Sr?6.76:1.03)}}function QS(){dt?.state==="running"&&dt.suspend().catch(()=>{})}function of(){if(window.ready){if(Ot==="dead"&&(xl(),$s=d.y),Ot==="menu"&&(d.yaw=0,d.pitch=.066),Ot="play",ku=performance.now(),Mu=0,KS=null,sf.closeGuide(),Oe("home").hidden=!0,Oe("frame").hidden=!1,Oe("touch").hidden=!ei,!ei){Su=!1;try{JS.requestPointerLock()?.catch(()=>{Su=!0,wt("Move to look   \xB7   Click to cut")})}catch{Su=!0}}s4(),dt.state==="suspended"&&dt.resume().catch(()=>{}),Se<.01&&(nt("triangle",281,627,.081,.271),st(710,1491,.352,.289,.48))}}function ma(){Ot==="play"&&(Ot="pause"),un.clear(),H0(),bn.length=0,vl={},d.drawing=!1,d.padX=d.padY=0,d.padRun=!1,Oe("touch").hidden=!0,Oe("frame").hidden=!0,Oe("home").hidden=!1,document.pointerLockElement&&document.exitPointerLock();let n=Ot==="dead";Oe("title").textContent=n?"Fallen":Nn?"Dawn returns":"Shrinefall",Oe("mission").textContent=n?fa+" of "+pt.length+" rivals defeated. The bell still waits.":Nn?"All eleven blades are at rest. Walk the island or start again.":"The Glass Sea waits for you.",Oe("go").textContent=n?"Rise again":"Resume",Oe("retry").hidden=n,rt.clearRect(0,0,innerWidth,innerHeight),QS()}Oe("go").onclick=of;Oe("help").onclick=sf.toggle;Oe("retry").onclick=()=>{xl(),d.padX=d.padY=0,$s=d.y,of()};Oe("close").onclick=sf.closeGuide;document.addEventListener("pointerlockchange",()=>{let n=!!document.pointerLockElement;Ou&&!n&&Ot==="play"&&ma(),Ou=n});addEventListener("blur",()=>{Ot==="play"&&ma()});addEventListener("visibilitychange",()=>{document.hidden&&Ot==="play"&&ma()});window.oncontextmenu=n=>n.preventDefault();addEventListener("keydown",n=>{if(n.repeat)return;let e=n.code;if(e==="KeyY"&&Ot==="play"){Lr=!Lr;return}if(Ot!=="play"){if(!Oe("manual").hidden){e==="Escape"&&sf.closeGuide();return}e==="Enter"&&n.target.tagName!=="BUTTON"&&of();return}if(["Tab","Space","ControlLeft","ShiftLeft","KeyF"].includes(e)&&n.preventDefault(),un.add(e),e==="Escape"||e==="KeyP"){ma();return}e==="KeyM"&&(Oe("audio").checked=!Oe("audio").checked,Q0(),wt(Cr?"Sound off":"Sound on")),e==="KeyH"&&(Bu=!Bu),e==="KeyF"&&rf(),(e==="BracketLeft"||e==="BracketRight")&&Z0(e==="BracketRight"?1:-1),e==="KeyE"&&j0(),e==="KeyB"&&K0(),e==="KeyG"&&$0(),e==="KeyT"&&z0(),e==="Space"&&Y0();let t={KeyR:16,KeyQ:17,KeyX:18,KeyJ:1,Digit1:5,Digit2:12,Digit3:13,Digit4:14,KeyV:2,KeyZ:3}[e];t&&sr(t),e==="KeyK"&&W0("key")});addEventListener("keyup",n=>{un.delete(n.code),n.code==="KeyK"&&X0("key")});function ep(){if(d.snare){d.snare.choice=1;return}if(d.ride){Il(!0);return}if(d.hold){nf()&&sr(1);return}bn.length=0,d.traced=null,d.brushTime=Se,d.brushDist=0,d.drawing=!0,d.traceX=d.traceY=0,bn.push([0,0])}function tp(n,e){let t=bn[bn.length-1],i=t[0]+n,r=t[1]+e;if(bn.push([i,r]),d.brushDist+=Bt(n,e),d.brushDist>42&&Se-d.brushTime>.105){let s=Ee(-r/192,-1,1),o=Ee(d.brushDist/121);st(797+214*s,421+171*s,.049+.066*o,.154,Ee(.006*i,-.69,.69),.045,0,1.56),d.brushDist=0,d.brushTime=Se}if(bn.length>512){for(let s=1;s<=256;s++)bn[s]=bn[s*2];bn.length=257}d.traceX=Ee(i/121,-1,1),d.traceY=Ee(r/121,-1,1)}function Vg(){let n=bn.at(-1);return d.traced!==n&&(d.chosen=v0(bn,26),d.traced=n),d.chosen}function np(){if(!d.drawing)return;let n=Vg();d.drawing=!1,bn.length=0,sr(n)}function ip(n,e){oe(n)>700||oe(e)>600||(d.yaw+=n*wn.sens,d.pitch=Ee(d.pitch-e*wn.sens,-1.34,1.34),d.swayX=Ee(d.swayX+n*.004,-1,1),d.swayY=Ee(d.swayY+e*.004,-1,1))}addEventListener("wheel",n=>{Ot!=="play"||ei||!Cn||!n.deltaY||n.ctrlKey||(n.preventDefault(),Z0(n.deltaY))},{passive:!1});addEventListener("mousemove",n=>{Ot!=="play"||ei||(d.drawing?tp(n.movementX,n.movementY):(Ou||Su)&&ip(n.movementX,n.movementY))});addEventListener("mousedown",n=>{Ot!=="play"||ei||(n.button===0&&ep(),n.button===2&&W0("mouse"),n.button===1&&rf())});addEventListener("mouseup",n=>{Ot!=="play"||ei||(n.button===0&&np(),n.button===2&&X0("mouse"))});addEventListener("pointerdown",n=>{if(Ot!=="play"||n.pointerType!=="touch")return;let e=n.target.dataset.a,t=vl[n.pointerId]={a:e||(n.clientX<innerWidth*.42?"walk":"look"),x:n.clientX,y:n.clientY};e==="hook"&&z0(),e==="pull"&&$0(),e==="ice"&&sr(18),e==="focus"&&rf(),e==="bell"&&K0(),e==="cut"&&ep(),e==="kick"&&sr(16),e==="power"&&sr(17),e==="guard"&&W0(n.pointerId),e==="jump"&&Y0(),e==="dash"&&j0(),e==="pause"&&ma()});addEventListener("pointermove",n=>{let e=vl[n.pointerId];if(!e)return;let t=n.clientX-e.x,i=n.clientY-e.y;e.a==="walk"?(d.padX=Ee(t/36,-1,1),d.padY=Ee(-i/36,-1,1),d.padRun=Bt(t,i)>59):(e.a==="look"&&ip(t*2.612,i*2.612),e.a==="cut"&&d.drawing&&tp(t,i),e.x=n.clientX,e.y=n.clientY)});function Gg(n){let e=vl[n.pointerId];e&&(e.a==="walk"&&(d.padX=d.padY=0,d.padRun=!1),e.a==="guard"&&X0(n.pointerId),e.a==="cut"&&(n.type==="pointercancel"?(d.drawing=!1,bn.length=0):np()),delete vl[n.pointerId])}addEventListener("pointerup",Gg);addEventListener("pointercancel",Gg);var jd=null,tl=0,$o=-2;function ew(){let n=innerWidth,e=innerHeight,t=n/2,i=e/2;if((nl.width!==n||nl.height!==e)&&(nl.width=n,nl.height=e),rt.clearRect(0,0,n,e),Oe("hud").hidden=Bu,Oe("mist").style.opacity=Zs*1.47+Ee(1-d.hp/49)*.394,Oe("impact").style.opacity=Ms*2.41,Ot!=="play"||Bu)return;if(d.drawing&&bn.length>1&&kg(rt,bn,t,i),d.impact>0){rt.strokeStyle="#fff3c9",rt.lineWidth=2;for(let m of Ae)for(let v of Ae)rt.beginPath(),rt.moveTo(t+5*m,i+5*v),rt.lineTo(t+m*12,i+v*12),rt.stroke()}Zs>0&&(rt.beginPath(),rt.arc(t,i,e*.138,zu-Z*.58,zu-Z*.42),rt.strokeStyle="rgba(255,98,57,"+Ee(Zs*5)+")",rt.lineWidth=4,rt.stroke()),un.has("Tab")&&ZS(n,e);let r=d.ride?"Above the Glass Sea":d.z<-37?"Hall of the Last Bell":d.z<-29?"The Ascent":d.x<-10?"Ashen Orchard":d.x>10?"Lantern Vale":d.z<2?"The Glass Sea":"Sunset Approach";Oe("district").textContent=r,Oe("vital").textContent=Math.ceil(d.hp),Oe("health").style.transform="scaleX("+Ee(d.hp/200)+")",Oe("stamina").style.transform="scaleX("+Ee(d.endurance/100)+")",Oe("score").textContent=String(fa).padStart(2,"0")+" / "+pt.length,Oe("charge").style.background="conic-gradient(#93fff6 "+d.focus+"%, #836745 0%)",Oe("stored").textContent=d.focus>=100?"Ready":Math.floor(d.focus)+"%";let s=d.drawing&&bn.length>4&&!un.has("Tab")?ta[Vg()][0]:"";Oe("notice").classList.toggle("preview",!!s),Oe("notice").textContent=s||(Ys?Eg:js&&ua>=2?ua+"   \xD7   chain":""),Oe("notice").style.opacity=s?1:Ee(Ys?Ys*6:js*5);let o=I0(),a=d.ride,l=Zu(),c=k0(),u=!!c||!!o||!!a||!!l||Bt(d.x,d.z+45.37)<4&&d.bellCD<=0;Oe("bellButton").hidden=!u,Oe("bellButton").textContent=a?"Land":o?"Ride":l?"Bind":c?"Wake":"Ring",ei&&(document.querySelector('[data-a="ice"]').textContent=mn.stage==="ready"?"Send":"Ice");let f=Oe("interact");if(f.classList.toggle("aloft",!!a),f.classList.toggle("starLock",!!a?.aim?.target),f.hidden=ei||!u||un.has("Tab"),a){let m=a.aim?.target?.f.name;f.hidden=f.hidden||!!a.drop||a.age<1.964,f.textContent="Click   \xB7   Starfall"+(m?" on "+m:"")+"     /     Space   \xB7   Land",Oe("target").hidden=!0}else o?f.textContent=d.tideCD?"Kohaku   \xB7   "+Math.ceil(d.tideCD)+"s":"B   \xB7   Ride the cloud koi":c&&!l?f.textContent="B   \xB7   Wake Firecrest":u&&(f.textContent=l?"B   \xB7   "+l.title+"   /   "+(l.moon?"Frost Fan":"Sunfire"):Nn&&Se-Nn>=8.22?It.goal?"B   \xB7   Call the eclipse":"B   \xB7   Call the dawn":"B   \xB7   Ring the bell");Oe("moonPower").hidden=!d.frost,Oe("dawnPower").hidden=!d.flame;let h=mn.stage==="ready",p=mn.stage==="cool",x=Oe("birdPower");if(x.hidden=!!a||!h&&!p,x.classList.toggle("cooling",p),!x.hidden){let m=p?"Lanterns  \xB7  "+Math.ceil(11-Se+mn.last)+"s":ei?"\u2727 Firecrest":"X  \xB7  Firecrest";x.textContent!==m&&(x.textContent=m)}if(a)return;let y=d.snare;y&&!ei&&!un.has("Tab")&&(f.hidden=!1,f.textContent=y.choice===1?"Twin fangs":y.choice===2?"Cloud split":"Click   \xB7   Twin fangs     /     Space   \xB7   Cloud split"),mn.stage==="off"&&!d.hookSeen&&!ei&&!un.has("Tab")&&!u&&!d.attack&&!d.drawing&&!d.hold&&!d.pull&&Se>1.17&&Se<9.36&&Lu(pt[0])&&ct(pt[0])>3.74&&(f.hidden=!1,f.textContent="T   \xB7   Dragon Hook"),!ei&&!un.has("Tab")&&!u&&!y&&!d.attack&&!d.pull&&(d.petals?(f.hidden=!1,f.textContent="Click   \xB7   Thousand petals"):B0()&&(f.hidden=!1,f.textContent="Shift + Space   \xB7   Petal vault"));let g=Cn&&qt?qt:oo(.912,12);if(JM(n,e,g),Oe("target").hidden=!g,g||(jd=null),g){(g!==jd||tl<g.hp||$o>Se)&&(jd=g,tl=g.hp,$o=Se),g.hp<tl&&g.damagedAt>$o&&($o=g.damagedAt);let m=me(tl,g.hp,Y(.073,.435,Se-$o));Se-$o>.435&&(tl=g.hp),Oe("wound").style.transform="scaleX("+Ee(m/g.strength)+")",Oe("target").classList.toggle("lockedName",Cn),Oe("enemyHealth").textContent=Math.ceil(g.hp),Oe("enemyName").textContent=g.f.name+(g.state==="wind"?"   \u2726":g.state==="guard"?"   \u25C8":""),Oe("enemyBar").style.transform="scaleX("+Ee(g.hp/g.strength)+")"}}zt.info.autoReset=!1;var Cw=performance.now(),Im=0,ou=1/0,au=1/0;ft.layers.enable(1);zt.shadowMap.autoUpdate=!1;function tw(){oe(d.x-ou)<4&&oe(d.z-au)<4||(ou=Math.round(d.x/5)*5,au=Math.round(d.z/5)*5,hi.position.set(ou-21,27,au-37),hi.target.position.set(ou,0,au-3.1),zt.shadowMap.needsUpdate=!0)}var Hg=new es,Wg=new es,lu=new Hi,nw=new _t;ke.matrixAutoUpdate=!1;ke.matrixWorldAutoUpdate=!1;function iw(n){zt.info.reset(),ft.updateMatrixWorld();let e=ft.getWorldDirection(w());Hg.setFromProjectionMatrix(nw.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse));let t=!Li||Bg%2===0||Ot==="lab";t&&(ai.copy(ft),ai.layers.set(0),ai.layers.enable(3),ai.position.y*=-1,ai.up.set(0,-1,0),ai.lookAt(ai.position.x+e.x,ai.position.y-e.y,ai.position.z+e.z),ai.updateMatrixWorld(),Tu.multiplyMatrices(ai.projectionMatrix,ai.matrixWorldInverse),Wg.setFromProjectionMatrix(Tu));for(let i of pt)Fg(i,n,t);if(ke.updateMatrixWorld(),IM(),p4(),wl.paint(),t){ys.visible=!1,hs.visible=!1,Xs.position.copy(ai.position),Xs.updateMatrixWorld(),zt.setRenderTarget(Ml);for(let i of pt)if(i.f.actor.visible=i.reflected,i.reflected&&!i.f.far)for(let[r,,s]of i.f.details)r.geometry=s;for(let i of e0)i.geometry=Qm;zt.render(ke,ai);for(let i of pt)if(i.reflected&&!i.f.far)for(let[r,s]of i.f.details)r.geometry=s;for(let i of e0)i.geometry=Rl;ys.visible=!0,hs.visible=!0,zt.setRenderTarget(null),zt.shadowMap.autoUpdate=!1}for(let i of pt)i.f.actor.visible=i.cameraVisible;Xs.position.copy(ft.position),Xs.updateMatrixWorld(),zt.render(ke,ft),zt.autoClear=!1,zt.clearDepth(),Lr||zt.render(On,gs),zt.autoClear=!0}function _l(n,e=.016){let t=wn.motion;$s=d.ground?xt($s,d.y,18,e):d.y;let i=d.yaw,r=d.moving*R(d.stride*2)*.026;ft.position.set(d.x,$s+1.681-.681*d.duck+t*(r+.009*O(n*2.7)-.143*d.dip),d.z),d.ride||(ft.position.y=Ce(ft.position.y,ar(d.x,d.z)-.145)),ft.rotation.set(d.pitch+t*(lr*.023*R(n*49)+.0017*O(d.stride*2)*d.moving),-i,t*(-d.swayX*.057-.036*d.slidePose-.027*d.lateral-.026*d.springSide*R(Z*Ee(d.spring/.362))+.017*lr*R(n*31)+.002*R(d.stride)*d.moving),"YXZ"),ft.fov=ae(68,Math.atan(.826/ft.aspect)*360/Z)+t*(d.run*5.7+7.86*d.dashPulse+3.12*d.slidePose+2.55*R(Z*Ee(d.spring/.362))-6*d.guard),ow(n,e),ft.updateProjectionMatrix(),ys.material.uniforms.actors.value.set(d.x,d.z),tw(),Nm.value=(d.attack?.kind===17?.86:.011)+Ms,jS(),vM(d,n),TS(n),PS(n),XS(),fS(n),Z4(n),iM(n),XM(n),J4(n),rp.render(),iw(n),ew(),Bg++}ke.add(hi.target);function Xg(n){let e=Ee((n-ku)/1e3,0,.104);if(ku=n,Yd+=e,Ot==="play"){for(Mu+=e;Mu>=Hd;)Ot==="play"&&Ng(Hd),Mu-=Hd;_l(Se,e),$S()}else if(Ot==="menu"&&n-Im>38){let t=Yd*.241;d.yaw=-.103+.038*R(t),d.pitch=.086+.007*R(t*1.67);for(let i of pt)i.face=Gt(i,d)+.091*R(t);_l(Yd,e),Im=n}requestAnimationFrame(Xg)}function rw(){return{mode:Ot,sim:Se,defeated:fa,hits:O0,hp:d.hp,focus:d.focus,foes:pt.map(n=>[n.f.name,n.hp,n.state,+ct(n).toFixed(2)]),pos:[d.x,d.y,d.z,d.yaw,d.pitch],lock:Ou,draws:zt.info.render.calls,tris:zt.info.render.triangles}}Ss.has("test")&&Object.assign(window,{details:rw,lab:{p:d,mobs:pt,get playerRig(){return af},bodyState:()=>zl,treeShrines:qu,mapleEdge:B0,mapleArt:Ii,plantLayers:S0,firecrest:F0,phoenix:mn,nearLantern:k0,markerLamps:Tl,callingEmber:Ir,flareRibbon:ef,lintelMusic:aa,chimeBrass:Eu,chimeTongues:Cu,chimeNotes:ol,talon:ca,hookTarget:Sg,castFang:z0,canHook:Lu,koiPier:Pl,shoal:rg,nearPier:I0,crownClearance:R0,leaveCarp:Il,fromSky:D0,openSky:sg,tideLandings:P0,vigil:It,memorialInlay:na,treadSurface:b0,stepImage:nr,animateEnemy:Fg,readyForm:yg,controls:wn,win:()=>Nn,grip:vi,blade:Fr,left:ti,bracers:ug,tipRay:ia,guardRay:fl,bladeWake:Hs,mudra:$u,canReturnCut:nf,beginDraw:ep,shrines:Dl,nearRelic:Zu,perches:Yu,overhead:ar,walkingHeight:El,walls:li,clearPull:zg,silkTarget:Ug,silkPull:$0,reachable:sa,advanceGrid:Pg,pathCost:fs,cell:yl,aimTo:Gt,steer:Ig,bolts:Rr,ripples:xs,lockTarget:rf,cycleTarget:Z0,activeTarget:()=>Cn?qt:null,currentWakes:Qu,drawPoint:tp,orbShot:Uu,releaseDraw:np,look:ip,dash:j0,jump:Y0,keys:un,draw:_l,step:Ng,readStroke:v0,land:Tt,keep:to,straight:vn,activate:of,requestStrike:sr,guardOn:q0,ringBell:K0,selectTarget:oo,restart:xl,pose:al,R:zt,scene:ke,view:On,eye:ft,sim:()=>Se},testFrame(n=0,e=13.6,t=0,i=.064){Ot="lab",xl(),Oe("home").hidden=!0,Oe("frame").hidden=!0,Object.assign(d,{x:n,z:e,yaw:t,pitch:i,y:Tt(n,e)}),$s=d.y;for(let r of pt)r.face=Gt(r,d);return _l(1),[zt.info.render.triangles,zt.info.render.calls]}});Promise.all(f0).then(async()=>{for(let n of pt)n.face=Gt(n,d);ei&&(Oe("mission").textContent="Drag left to run and right to look. Tap Cut or draw a move."),zt.compile(ke,ft),zt.compile(On,gs),zt.setRenderTarget(Ml);try{zt.compile(ke,ai)}finally{zt.setRenderTarget(null)}_l(.01),window.ready=!0,Oe("load").hidden=!0,ku=performance.now(),requestAnimationFrame(Xg)}).catch(n=>{console.error(n),Oe("load").textContent="Unable to open the island. Reload the local file."});function Dm(n,e,t){let i=380+t*553%1150;st(1944,488,.115,.096,Ee(e*.304,-.71,.71),.003,n,1.34),nt("sine",i*1.03,i,.048,.119,n,.002),nt("sine",i*1.3,i*1.26,.019,.083,n+.226,.002)}var rp=(()=>{let n=new Yo(1,1,1,1,.065),e=new an(n,new Ho({roughness:.37,metalness:.37}),220),t=new an(new Dn(1,1),new en({map:Ur,color:1248033,transparent:!0,opacity:.91,depthWrite:!1}),220),i=new an(new Yo(1.015,.095,1.015,1,.034),new Ho({color:16761434,emissive:6041607,metalness:.54,roughness:.24}),220);for(let y of[e,t,i])y.frustumCulled=!1,y.count=0,ke.add(y);e.setColorAt(0,$e(15658737));let r=new nn,s=new Hn,o=new Hn,a=new Hn,l=w(0,1,0),c=w(),u=[],f=116;function h(){return f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296}function p(y){let g=window.filmClock??Se,m=Gt(d,y),v=[14759457,6969539,14762617,550500][y.j]??12528916,_=y.role==="champion",b=_?1.13:1,E=_?91:65;for(let S=0;S<E;S++){let T=(S+h())/E,C=(.102+.103*h())*b,A=S*2.399963+h()*.56,M=h()*.33*(T>.46&&T<.81?1.27:.88),D=y.x+O(A)*M,z=y.z+R(A)*M,P=y.y+.24+T*1.72*b+.12*y.air,I=(.42+h()*1.97)*b,U=O(A)*I+.41*R(m),F=R(A)*I-.41*O(m),B=.247+.144*(1-T)+h()*.059,X=1.09+1.69*h(),j=h(),H=j<.17?16763760:j<.26?16773088:j<.65?v:j<.82?3152689:1582651,J=g+B,ie=.06,V=10.6,W=(de,Re)=>ae(.056,Tt(de,Re)),K=y.y;for(let de=0;de<3;de++)ie=(X+bi(ae(.15,X*X+2*V*(P-K-.5*C))))/V,K=W(D+U*ie,z+F*ie);let le=(V*ie-X)*(.226+.191*h()),te=2*le/V,we=.364*te;u.push({x:D,y:P,z,dx:U,dz:F,vy:X,s:C,gravity:V,v1:le,d0:ie,d1:te,d2:we,start:J,c:H,stripe:S%4===0,spin:(h()-.5)*16,axis:w(h()-.5,h()-.5,h()-.5).normalize(),yaw:h()*Ue,life:_?4.7:3.34+h()*.79}),S%6===0&&typeof Dm=="function"&&Dm(B+ie,U,S)}console.log("BREAK",y.f.name,Math.round(g*60),E)}function x(){let y=window.filmClock??Se;u=u.filter(v=>v.start+v.life>y);let g=0,m=0;for(let v of u){let _=y-v.start;if(_<0||g>=220)continue;let{d0:b,d1:E,d2:S,gravity:T}=v,C=ae(0,_-b),A=ae(0,C-E),M=Ce(_,b)+.46*Ce(E,C)+.23*Ce(S,A),D=v.x+v.dx*M,z=v.z+v.dz*M,P=ae(.056,Tt(D,z)),I=_<b?ae(0,v.y+_*(v.vy-.5*T*_)-P-.5*v.s):C<E?C*(v.v1-.5*T*C):A<S?A*(.364*v.v1-.5*T*A):0,U=v.s*Y(0,.087,_)*(1-Y(v.life-.54,v.life,_));o.setFromAxisAngle(v.axis,.4+v.spin*(Ce(_,b)+.36*C)),a.setFromAxisAngle(l,v.yaw),s.copy(o).slerp(a,Y(b-.026,b+.161,_)),c.set(-v.dz,0,v.dx).normalize(),s.premultiply(o.setFromAxisAngle(c,3.8*I*Y(b,b+.03,_))),r.position.set(D,P+U*.507+I,z),r.scale.setScalar(U),r.quaternion.copy(s),r.updateMatrix(),e.setMatrixAt(g,r.matrix),e.setColorAt(g,$e(v.c)),v.stripe&&i.setMatrixAt(m++,r.matrix),r.rotation.set(-Z*.5,0,0),r.position.y=P+.006,r.scale.setScalar(U*3.1*(1-Y(.13,1.27,I))),r.updateMatrix(),t.setMatrixAt(g++,r.matrix)}e.count=t.count=g,i.count=m;for(let v of[e,t,i])v.visible=!!v.count||!window.ready,v.instanceMatrix.needsUpdate=!0;e.instanceColor.needsUpdate=!0}return{emit:p,render:x,clear:()=>{u=[]}}})(),Lr=!0,af=V0(0),qg=(()=>{let n=af;y0(n,0),N0(n,0),n.twin={visible:!1},n.trail.visible=!1,n.player17=!0,n.root.traverse(t=>{t.isSprite&&(t.visible=!1),t.isMesh&&(t.castShadow=!1)}),Rg(n);for(let[t]of n.details)t.layers.enable(2);let e={j:19,id:0,f:n,walk:0,air:0,stagger:0,hurt:0,phase:1,answer:0,dead:0,size:1,cameraVisible:!0};return e.ribbon=vg(e),e.heel=Le(ke,new Dn(1.81,1.22),new en({map:Ur,color:1051927,transparent:!0,opacity:.88,depthWrite:!1})),e.heel.rotation.x=-Z/2,e.heel.castShadow=!1,e})(),zl;window.resetHero17=()=>{zl={phase:0,x:0,z:0,lift:0,ride:0,weight:0,tread:0,turn:0,side:0,raise:0,land:0,wasAir:!1,cam:0,yaw:NaN,tilt:0,height:0,sprint:0},qg.ribbon.count=0,rp.clear()};window.resetHero17();function sw(n,e,t){let i=zl,r=d.ride,s=!d.ground&&!r,o=d.x-e,a=d.z-t,l=Bt(o,a),c=R(d.yaw),u=O(d.yaw),f=!s&&!r&&!d.slide&&!d.pull&&!d.dash&&l<.36,h=f?l/n:0,p=Y(2.38,7.88,h),x=ae(1e-5,l);i.weight=xt(i.weight,Y(.03,2.42,h),17,n),f&&h>.02&&(i.x=xt(i.x,(o*c-a*u)/x,17,n),i.z=xt(i.z,(a*c+o*u)/x,17,n),i.phase+=l*me(2.713,1.746,p)),i.wasAir&&d.ground&&(i.land=.25),i.land=ae(0,i.land-n),i.wasAir=s,i.sprint=xt(i.sprint,p,10,n),i.lift=xt(i.lift,s||r?.drop?1:0,14,n),i.ride=xt(i.ride,r&&!r.drop?Y(.02,.85,r.age):0,8,n);let y=.197-d.pitch*.818+(r?.073:0);Number.isFinite(i.yaw)||(i.yaw=d.yaw,i.height=d.y,i.tilt=y),i.yaw+=tn(i.yaw,d.yaw)*(1-cn(-n*(r?15:22))),i.height=xt(i.height,d.y,r?.drop?24:r?13:d.ground?17:10,n),i.tilt=xt(i.tilt,y,16,n);let g=0;if(!r&&!window.filmLens)for(let m of pt){if(!m.hp)continue;let v=ct(m);if(v>5.85)continue;let _=1-Y(3.21,5.85,v);g=ae(g,_*(1-Y(.44,.906,oe(An(m)))))}i.side=xt(i.side,g,5.8,n),i.turn=xt(i.turn,Ee(tn(i.yaw,d.yaw)*1.77,-.32,.32),9,n)}function ow(n,e){let t=qg,i=t.f,r=zl;if((!Number.isFinite(r.yaw)||Ot==="menu"||Ot==="lab")&&(r.yaw=d.yaw,r.height=d.y,r.tilt=.197-d.pitch*.818,r.cam=0),i.actor.visible=Lr&&!window.worldOnly17,t.heel.visible=i.trail.visible=!1,!i.actor.visible)return;let s=d.attack,o=s?.kind,a=s?Ee(s.age/s.duration):0,l=0,c=0,u=0,f=0,h=0,p=0;if(s){let H=s.times.length;for(let J=0;J<H;J++){let ie=s.times[J],V=J?(s.times[J-1]+ie)*.5:0,W=J+1<H?(s.times[J+1]+ie)*.5:1,K=Y(V,me(V,ie,.73),a)*(1-Y(me(V,ie,.69),ie,a)),le=Y(me(V,ie,.58),ie,a)*(1-Y(me(ie,W,.19),W,a)),te=Y(me(V,ie,.86),me(ie,W,.31),a)*(1-Y(me(ie,W,.33),W,a));l+=K,c+=le,u+=te;let we=(J%2===0?1:-1)*([1,4,13,15,17].includes(o)?1:-1);h+=we*(.66*K-.63*te)+([13,15].includes(o)?.59*K:0),f+=we*(.77*K-.84*te)}(o===17||o===12)&&(p=2*Z*Y(.02,.89,a)*(o===12?1:-1))}let x=d.guard||0,y=r.phase,g=r.weight,m=r.sprint,v=r.lift,_=r.ride,b=Y(0,.14,d.dashPulse||0);Object.assign(t,{x:d.x,y:d.y,z:d.z,face:d.yaw,air:v,walk:g,state:s?"attack":"idle",art:s,kind:"cut",age:s?.age||0,pattern:s});let E=ae(u*.69,c),S=R(Z*a);if(Object.assign(i,{step:y,vx:g*3.23,x:0,y:.73*v,reel:0,fall:0,arc:.437+.082*R(y)*g+.028*R(2.81*n)-.41*m+h*(1-.65*x)+.69*x+.42*v,lunge:.81*E,win:0,guard:x,land:r.land,lean:.19*E+.32*m+.102*g+.26*_,bend:.17*l+.2*b,coil:.47*l+.09*_,twist:-.27+.54*x-.63*f+.18*m,sweep:-.93+.49*x+1.57*f+.61*c,poke:.73*c,attack:s?{type:o===17?5:o,age:s.age,d:s.duration}:null,crouch:Ce(1,d.duck+.252*_+.083*g+.15*v+.23*b),spin:p,flash:.38*c,range:2,crumple:0,tumble:0,dash:d.dash,flip:0,opened:0,flinch:0}),i.feet=Ae.map(H=>{let J=ae(0,H*O(y)),ie=H*R(y)*(.401+.171*m);if(!window.filmLens){let V=tn(H>0?Z:0,y),W=1.332-.415*m,K=me(2.713,1.746,m),le=W/K,te=oe(V),we=Ee((te-W)/(Z-W)),de=2*(Z-W)/K;if(te<=W)ie=-V/K,J=0;else{let Re=V>0?we*.5:1-.5*we;ie=le*(2*Re*Re*(3-2*Re)-1)-de*Re*(1-Re)*(1-2*Re),J=R(Z*Re)}}return{x:me(H*(.289+.146*_+.064*x),ie*r.x+H*.046,g),y:g*J*J*(.202+.237*m),z:H*(.056+.031*_-.051*g)+ie*r.z*.72*g}}),jg(r,i,!!s),d.ride||Wm(t,i),al(i,n),i.root.rotation.y+=Z/2-t.face,i.root.position.z=t.z-i.root.position.x*O(t.face),i.root.position.x=t.x+i.root.position.x*R(t.face),i.root.position.y+=d.y-i.y+_*.003,i.torso.rotation.x+=r.turn*.49+(d.ride?.roll||0)*.316,i.root.updateMatrixWorld(!0),_g(t,ae(c,u,S*.39)),!d.ride){let H=El(d.x,d.z,d.y);t.heel.visible=H>=-.01,t.heel.scale.y=d.z<-30&&d.z>-38?.48:1,t.heel.position.set(d.x,H+.036,d.z),t.heel.material.opacity=.88/(1+oe(d.y-H))}let T=r.yaw,C=O(T),A=R(T),M=Ee(r.tilt,-.731,1.18),D=4.79+1.021*_+.319*m+.373*v+(window.filmLens?0:.32-1.446*r.side),z=1.41-.68*_+(window.filmLens?0:r.side*1.217),P=C*z-A*D*O(M),I=A*z+C*D*O(M),U=D*R(M),F=r.height+1.22-.45*d.duck,B=1;if(!window.filmLens){let H=P*P+I*I;if(U>0&&!d.ride)for(let ie=1;ie<=9;ie++){let V=ie/9,W=ar(d.x+P*V,d.z+I*V,.24);W<F+U*V+.14&&W>F+.09&&(B=Ce(B,ae(.12,(W-.17-F)/U)))}for(let ie of li){if(ie.top<Ce(F,F+U)-.14)continue;let V=ie.x-d.x,W=ie.z-d.z,K=V*P+W*I;if(K<=0)continue;let le=K*K-H*(V*V+W*W-(ie.r+.206)**2);if(le<=0)continue;let te=ae(.085,(K-bi(le))/H);te<B&&F+U*te<ie.top+.12&&(B=te)}r.cam=r.cam?Ce(B,xt(r.cam,B,6.51,e)):B,B=r.cam;let J=0;if(!d.ride)for(let ie of pt){if(!ie.hp||oe(d.y-ie.y)>2)continue;let V=ie.x-d.x,W=ie.z-d.z,K=(V*P+W*I)/H;if(K<.08||K>B+.09)continue;let le=Bt(V-P*K,W-I*K);J=ae(J,(1-Y(.19,1.32,le))*Y(.08,.31,K)*2.12)}r.raise=xt(r.raise,J,8.2,e)}ft.position.set(d.x+P*B,F+U*B+r.raise*B,d.z+I*B),ft.position.y=ae(ft.position.y,Tt(ft.position.x,ft.position.z)+.37);let X=T-Math.atan2(z,D*O(M)+me(4.982,1.702,r.side)),j=ft.rotation.z*.42-.039*(d.ride?.roll||0);if(ft.rotation.set(-fn(ft.position.y-F,ae(.25,D*B*O(M)))+.018+wn.motion*lr*.011*R(n*49),-X,j,"YXZ"),ft.fov=1.39*r.raise+ae(54.5,Math.atan(.635/ft.aspect)*360/Z)+m*3.18+_*6.04+(d.dashPulse||0)*3.35-x*2.7,!window.filmLens&&B<.67){let H=1-Y(.12,.67,B),J=ar(d.x,d.z,.47),ie=Ce(3.64,ae(.04,J-ft.position.y-.29));ft.position.y+=ie*H;let V=w(d.x+A*.38,F-.14,d.z-C*.38),W=ft.quaternion.clone();ft.lookAt(V),ft.quaternion.slerp(W,1-H),ft.fov+=H*12}}var c0=0;function Yg(){c0=0;for(let n of pt)n.rank18=10,n.turn18=n.j%2?1:-1,n.armed18=!1,n.tired18=-2,n.progress18=0,n.lastD18=0,n.patrol18=0,n.sway18=0,n.rejoin18=0,n.route=void 0,n.pose18=null}function aw(){if(Se<c0)return;c0=Se+.144;let n=[];for(let e of pt){if(!e.hp)continue;let t=ct(e),i=e.role==="champion";if(!e.armed18)if(i)!d.ride&&d.z<-36.34&&oe(d.x)<5.76&&t<6.12&&d.y>1.91&&(e.armed18=!0,e.wait=.39,wt("Taro   \xB7   Keeper of the last bell",1.25),Tn(66,.42));else{let a=[.33,.64,1.97,3.8,5.9,8.29,7.42,9.43,11.67,13.7][e.j]??.36;(Se>=a||Se>=.26&&t<7.2||e.hp<e.strength||e.alert>0)&&(e.armed18=!0)}if(!e.armed18)continue;let r=["wind","attack","rift"].includes(e.state),s=(i?-32:0)+(r?-13:0)+(e.rank18===0?-1.42:e.rank18===1?-.61:0),o=e.tired18>Se?2.21:0;n.push([e,t+s+o+Ce(1.63,oe(An(e))*.62)])}n.sort((e,t)=>e[1]-t[1]);for(let e=0;e<n.length;e++)n[e][0].rank18=e}function lw(n,e){return!(n.role==="champion")||n.armed18?!1:(n.state="idle",n.x=n.ox,n.z=n.oz,n.y=Tt(n.x,n.z),n.vx=n.vz=n.walk=n.air=n.alert=n.driftX=n.driftZ=0,n.age+=e,n.face+=tn(n.face,Gt(n,d))*(1-cn(-e*2.35)),!0)}function cw(n,e,t,i){return n.role==="champion"?!0:!(n.rank18>1&&e>2.42||n.tired18>Se&&e>1.7||oe(An(n))>(wn.duelist?1.97:1.381)&&e>1.52||i&&n.rank18>0&&e>6.48)}function uw(n,e,t,i,r,s,o,a){let l=n.rank18,c=l===0,u=n.role==="champion",f=R(i),h=-O(i),p=n.tired18>Se&&t<5,x=l<2||t<2.66,y=c?r:l===1?Ce(4.1,r+.93):4.52+Ce(5,l-2)*.764+.23*R(n.j+Se*.89);p&&(y=ae(y,3.39));let g=(u?3.5:3.98)*n.pace*(wn.duelist?1.111:1),m=me(2.12*n.pace,g,Y(3.21,6.83,t)),v=0;if(e&&o){let _=oe(An(n)),b=Y(.878,2.413,_);b>.09&&(y=me(y,x?2.84:y+.34,b));let E=t-y;if(m=Ee(E*1.596,-1.47,m),v=n.turn18*(l===0?.37:l===1?.79:.69)+R(Se*1.47+n.j*3.732)*.568,b>.09){let T=An(n)>=0?1:-1;v=me(v,T*(x?2.834:1.993),b)}v*=1-Y(5.1,8.61,t),!u&&l>1&&t>y&&E>1.9&&(m=ae(m,g*.72)),u&&t<2.78&&(v*=.68),p&&(v+=n.turn18*.82),x&&t<1.38&&(m=-1.52)}return e||(v=0,m*=.73+.27*O(tn(n.face,i))),e&&v&&!vn(n.x,n.z,n.x-h*v*.406,n.z+f*v*.406,.475,n.y+.45)&&(v*=.038),[m*f-v*h,m*h+v*f]}function fw(n,e){let t=Ee(n.walk/3.806),i=Y(.018,1.883,n.walk),r=tn(e>0?Z:0,n.step),s=1.293-.164*t,o=s/2.744,a=2*(Z-s)/2.744,l=Ee((oe(r)-s)/(Z-s)),c=r>0?.5*l:1-.5*l,u=oe(r)<s?-r/2.744:o*(2*c*c*(3-2*c)-1)-a*c*(1-c)*(1-2*c),f=R(Z*c);return{x:e*me(.29,.048,i)+u*n.gaitX,y:i*f*f*(.154+.159*t),z:e*(.059-.048*i)+u*n.gaitZ*.619}}function jg(n,e,t=!1){let i=n.pose18,r=i?Se-i.at:0;(!i||r<0||r>.256)&&(n.pose18={at:Se});let s=n.pose18,o=t||e.lunge>.248;for(let a of["arc","sweep","twist","lean","bend","lunge","poke","coil","crouch","guard","reel"]){let l=e[a];if(!Number.isFinite(l))continue;let c=s[a],u=o?57:a==="arc"||a==="sweep"?26:19;Number.isFinite(c)&&r>0&&(l=xt(c,l,u,r)),e[a]=s[a]=l}s.at=Se}window.resetHunt18=Yg;Yg();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

 }
 if(typeof PerformanceObserver!=='undefined'&&PerformanceObserver.supportedEntryTypes?.includes('paint')){
   paint=new PerformanceObserver(entries=>{
      if(entries.getEntriesByName('first-contentful-paint').length)boot()
   })
   paint.observe({type:'paint',buffered:true})
 }else requestAnimationFrame(()=>requestAnimationFrame(boot))
 setTimeout(boot,document.hidden?0:2800)
})();