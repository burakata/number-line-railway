(()=>{var Nh=0,Dc=1,Uh=2;var es=1,Fh=2,Ks=3,Ni=0,Bt=1,zt=2,ts=0,$s=1,mi=2,Nc=3,Uc=4,Oh=5;var ns=100,Bh=101,zh=102,kh=103,Hh=104,Gh=200,Vh=201,Wh=202,Xh=203,Fc=204,Oc=205,qh=206,Yh=207,Zh=208,Jh=209,Kh=210,$h=211,Qh=212,jh=213,ef=214,sa=0,ra=1,oa=2,Ps=3,aa=4,la=5,ca=6,ua=7,za=0,tf=1,nf=2,ni=0,Bc=1,zc=2,kc=3,Hc=4,Gc=5,Vc=6,Qs=7;var Wc=300,gi=301,Ui=302,jr=303,eo=304,Ls=1e3,Kn=1001,ha=1002,Tt=1003,ka=1004;var Xc=1005;var Wt=1006,sf=1007;var ii=1008;var on=1009,qc=1010,Yc=1011,js=1012,Ha=1013,Wn=1014,mn=1015,Sn=1016,Ga=1017,Va=1018,is=1020,Zc=35902,to=35899,Jc=1021,no=1022,Xn=1023,$n=1026,si=1027,Wa=1028,Xa=1029,Fi=1030,qa=1031;var Ya=1033,io=33776,so=33777,ro=33778,oo=33779,Za=35840,Ja=35841,Ka=35842,$a=35843,Qa=36196,ja=37492,el=37496,tl=37488,nl=37489,ao=37490,il=37491,sl=37808,rl=37809,ol=37810,al=37811,ll=37812,cl=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,vl=36494,yl=36495,Ml=36283,bl=36284,lo=36285,Sl=36286;var Tr=2300,fa=2301,na=2302,yc=2303,Mc=2400,bc=2401,Sc=2402;var rf=3200;var co=0,of=1,xi="",Yt="srgb",Ar="srgb-linear",Rr="linear",_t="srgb";var ia=7680;var af=519,lf=512,cf=513,uf=514,Kc=515,hf=516,ff=517,$c=518,Qc=519,jc=35044;var eu="300 es",Tn=2e3,Ds=2001;function cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(up.Float16Array=Float16Array);function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=Cr("canvas");return i.style.display="block",i}var Ju={},Ns=null;function Ir(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function pf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=pf(i);let e="THREE."+i.shift();if(Ns)Ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=pf(i);let e="THREE."+i.shift();if(Ns)Ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in Ju||(Ju[e]=!0,qe(...i))}function mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf={[sa]:sa,[oa]:ca,[aa]:aa,[Ps]:la,[ra]:ra,[ca]:oa,[ua]:ua,[la]:Ps},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,da=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function fp(i,e){return(i%e+e)%e}function Yl(i,e,t){return(1-t)*i+t*e}function El(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var j=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||a!==h||c!==d||u!==m){let g=a*h+c*d+u*m+f*y;g<0&&(h=-h,d=-d,m=-m,y=-y,g=-g);let p=1-l;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,l=Math.sin(l*x)/b,a=a*p+h*l,c=c*p+d*l,u=u*p+m*l,f=f*p+y*l}else{a=a*p+h*l,c=c*p+d*l,u=u*p+m*l,f=f*p+y*l;let x=1/Math.sqrt(a*a+c*c+u*u+f*f);a*=x,c*=x,u*=x,f*=x}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=l*m+u*f+a*d-c*h,e[t+1]=a*m+u*h+c*f-l*d,e[t+2]=c*m+u*d+l*h-a*f,e[t+3]=u*m-l*f-a*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),h=a(n/2),d=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],f=t[10],h=n+l+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(u-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),f=2*(r*n-o*t);return this.x=t+a*c+o*f-l*u,this.y=n+a*u+l*c-r*f,this.z=s+a*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new L,Ku=new Lt,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],x=s[1],b=s[4],_=s[7],E=s[2],S=s[5],v=s[8];return r[0]=o*y+l*x+a*E,r[3]=o*g+l*b+a*S,r[6]=o*p+l*_+a*v,r[1]=c*y+u*x+f*E,r[4]=c*g+u*b+f*S,r[7]=c*p+u*_+f*v,r[2]=h*y+d*x+m*E,r[5]=h*g+d*b+m*S,r[8]=h*p+d*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],f=u*o-l*c,h=l*a-u*r,d=c*r-o*a,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(l*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*a)*y,e[5]=(s*r-l*t)*y,e[6]=d*y,e[7]=(n*a-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new Je,$u=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:$u,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:$u,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var ft=dp();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Cr("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var mp=0,$l=new L,hn=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Wt,o=ii,l=Xn,a=on,c=i.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Oi(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Wc;hn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],u=a[4],f=a[8],h=a[1],d=a[5],m=a[9],y=a[2],g=a[6],p=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,E=(p+1)/2,S=(u+h)/4,v=(f+y)/4,M=(m+g)/4;return b>_&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,a,c,u,f,h,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,f,h,d,m,y,g)}set(e,t,n,s,r,o,l,a,c,u,f,h,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=l*u,y=l*f;t[0]=a*u,t[4]=-a*f,t[8]=c,t[1]=d+m*c,t[5]=h-y*c,t[9]=-l*a,t[2]=y-h*c,t[6]=m+d*c,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,d=a*f,m=c*u,y=c*f;t[0]=h+y*l,t[4]=m*l-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-l,t[2]=d*l-m,t[6]=y+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,d=a*f,m=c*u,y=c*f;t[0]=h-y*l,t[4]=-o*f,t[8]=m+d*l,t[1]=d+m*l,t[5]=o*u,t[9]=y-h*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=l*u,y=l*f;t[0]=a*u,t[4]=m*c-d,t[8]=h*c+y,t[1]=a*f,t[5]=y*c+h,t[9]=d*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,d=o*c,m=l*a,y=l*c;t[0]=a*u,t[4]=y-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*a,d=o*c,m=l*a,y=l*c;t[0]=a*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=l*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gp,e,xp)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Si.crossVectors(n,vn),Si.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Si.crossVectors(n,vn)),Si.normalize(),So.crossVectors(vn,Si),s[0]=Si.x,s[4]=So.x,s[8]=vn.x,s[1]=Si.y,s[5]=So.y,s[9]=vn.y,s[2]=Si.z,s[6]=So.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],x=n[3],b=n[7],_=n[11],E=n[15],S=s[0],v=s[4],M=s[8],R=s[12],T=s[1],I=s[5],D=s[9],N=s[13],F=s[2],z=s[6],W=s[10],k=s[14],$=s[3],X=s[7],te=s[11],pe=s[15];return r[0]=o*S+l*T+a*F+c*$,r[4]=o*v+l*I+a*z+c*X,r[8]=o*M+l*D+a*W+c*te,r[12]=o*R+l*N+a*k+c*pe,r[1]=u*S+f*T+h*F+d*$,r[5]=u*v+f*I+h*z+d*X,r[9]=u*M+f*D+h*W+d*te,r[13]=u*R+f*N+h*k+d*pe,r[2]=m*S+y*T+g*F+p*$,r[6]=m*v+y*I+g*z+p*X,r[10]=m*M+y*D+g*W+p*te,r[14]=m*R+y*N+g*k+p*pe,r[3]=x*S+b*T+_*F+E*$,r[7]=x*v+b*I+_*z+E*X,r[11]=x*M+b*D+_*W+E*te,r[15]=x*R+b*N+_*k+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],x=a*d-c*h,b=l*d-c*f,_=l*h-a*f,E=o*d-c*u,S=o*h-a*u,v=o*f-l*u;return t*(y*x-g*b+p*_)-n*(m*x-g*E+p*S)+s*(m*b-y*E+p*v)-r*(m*_-y*S+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],x=t*l-n*o,b=t*a-s*o,_=t*c-r*o,E=n*a-s*l,S=n*c-r*l,v=s*c-r*a,M=u*y-f*m,R=u*g-h*m,T=u*p-d*m,I=f*g-h*y,D=f*p-d*y,N=h*p-d*g,F=x*N-b*D+_*I+E*T-S*R+v*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(l*N-a*D+c*I)*z,e[1]=(s*D-n*N-r*I)*z,e[2]=(y*v-g*S+p*E)*z,e[3]=(h*S-f*v-d*E)*z,e[4]=(a*T-o*N-c*R)*z,e[5]=(t*N-s*T+r*R)*z,e[6]=(g*_-m*v-p*b)*z,e[7]=(u*v-h*_+d*b)*z,e[8]=(o*D-l*T+c*M)*z,e[9]=(n*T-t*D-r*M)*z,e[10]=(m*S-y*_+p*x)*z,e[11]=(f*_-u*S-d*x)*z,e[12]=(l*R-o*I-a*M)*z,e[13]=(t*I-n*R+s*M)*z,e[14]=(y*b-m*E-g*x)*z,e[15]=(u*E-f*b+h*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,f=l+l,h=r*c,d=r*u,m=r*f,y=o*u,g=o*f,p=l*f,x=a*c,b=a*u,_=a*f,E=n.x,S=n.y,v=n.z;return s[0]=(1-(y+p))*E,s[1]=(d+_)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(h+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+b)*v,s[9]=(g-x)*v,s[10]=(1-(h+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),l=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Un.copy(this);let c=1/o,u=1/l,f=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=Tn,a=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(a)m=r/(o-r),y=o*r/(o-r);else if(l===Tn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===Ds)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=Tn,a=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(a)m=1/(o-r),y=o/(o-r);else if(l===Tn)m=-2/(o-r),y=-(o+r)/(o-r);else if(l===Ds)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ds=new L,Un=new lt,gp=new L(0,0,0),xp=new L(1,1,1),Si=new L,So=new L,vn=new L,ju=new lt,eh=new Lt,nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,th=new L,ps=new Lt,li=new lt,Eo=new L,pr=new L,vp=new L,yp=new Lt,nh=new L(1,0,0),ih=new L(0,1,0),sh=new L(0,0,1),rh={type:"added"},Mp={type:"removed"},ms={type:"childadded",child:null},Ql={type:"childremoved",child:null},jl=!0,ec=!0,Xt=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new nn,n=new Lt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Je}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(sh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(pr,Eo,this.up):li.lookAt(Eo,pr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(li),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),ms.child=e,this.dispatchEvent(ms),ms.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let f=a[c];r(e.shapes,f)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=e}};Xt.DEFAULT_UP=new L(0,1,0);var st=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=fp(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tc(o,r,e+1/3),this.g=tc(o,r,e),this.b=tc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return ft.workingToColorSpace(tn.copy(this),e),Math.round(it(tn.r*255,0,255))*65536+Math.round(it(tn.g*255,0,255))*256+Math.round(it(tn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=u<=.5?f/(o+l):f/(2-o-l),o){case n:a=(s-r)/f+(s<r?6:0);break;case s:a=(r-n)/f+2;break;case r:a=(n-s)/f+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Yt){ft.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Gi),Fn.s===0&&(Fn.h=Gi.h),Gi.s===0&&(Gi.h=Fn.h);let n=Yl(Fn.h,Gi.h,t),s=Yl(Fn.s,Gi.s,t),r=Yl(Fn.l,Gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Te;Te.NAMES=vf;var Dr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jn=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new L,ci=new L,nc=new L,ui=new L,gs=new L,xs=new L,oh=new L,ic=new L,sc=new L,rc=new L,oc=new yt,ac=new yt,lc=new yt,Os=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ci.subVectors(n,t),nc.subVectors(e,t);let o=On.dot(On),l=On.dot(ci),a=On.dot(nc),c=ci.dot(ci),u=ci.dot(nc),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*a-l*u)*h,m=(o*u-l*a)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,ui)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ui.x),a.addScaledVector(o,ui.y),a.addScaledVector(l,ui.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ci.subVectors(e,t),On.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),On.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;gs.subVectors(s,n),xs.subVectors(r,n),ic.subVectors(e,n);let a=gs.dot(ic),c=xs.dot(ic);if(a<=0&&c<=0)return t.copy(n);sc.subVectors(e,s);let u=gs.dot(sc),f=xs.dot(sc);if(u>=0&&f<=u)return t.copy(s);let h=a*f-u*c;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(gs,o);rc.subVectors(e,r);let d=gs.dot(rc),m=xs.dot(rc);if(m>=0&&d<=m)return t.copy(r);let y=d*c-a*m;if(y<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(xs,l);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return oh.subVectors(r,s),l=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(oh,l);let p=1/(g+y+h);return o=y*p,l=h*p,t.copy(n).addScaledVector(gs,o).addScaledVector(xs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),To.subVectors(this.max,mr),_s.subVectors(e.a,mr),vs.subVectors(e.b,mr),ys.subVectors(e.c,mr),!cc(Sp,_s,vs,ys,To)))return!1;Ei.subVectors(vs,_s),wi.subVectors(ys,vs),Vi.subVectors(_s,ys);let t=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return cc(t,_s,vs,ys,To)?(Ao.crossVectors(Ei,wi),t=[Ao.x,Ao.y,Ao.z],cc(t,_s,vs,ys,To)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new L,new L,new L,new L,new L,new L,new L,new L],Bn=new L,wo=new ei,_s=new L,vs=new L,ys=new L,Ei=new L,wi=new L,Vi=new L,mr=new L,To=new L,Ao=new L,Wi=new L,Sp=[1,0,0,0,1,0,0,0,1];function cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let l=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),a=e.dot(Wi),c=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var Nt=new L,Ro=new j,Ep=0,vt=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_f(e,this.array)}};var Bs=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wp=new ei,gr=new L,uc=new L,kn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(uc)),this.expandByPoint(gr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tp=0,wn=new lt,hc=new Xt,Ms=new L,yn=new ei,xr=new ei,Zn=new L,Co=new L,Io=new L,dt=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?zs:Bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,yn.min),Io.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];xr.setFromBufferAttribute(l),this.morphTargetsRelative?(Co.addVectors(yn.min,xr.min),Io.addVectors(yn.max,xr.max),yn.expandByPoint(Co),yn.expandByPoint(Io)):(yn.expandByPoint(xr.min),yn.expandByPoint(xr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Zn.fromBufferAttribute(l,c),a&&(Ms.fromBufferAttribute(e,c),Zn.add(Ms)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new L,a[R]=new L;let u=new L,f=new L,h=new L,d=new j,m=new j,y=new j,g=new L,p=new L;function x(R,T,I){c[R]=c[T]=c[I]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),y.fromBufferAttribute(r,I),f.sub(u),h.sub(u),m.sub(d),y.sub(d);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(D),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(D),l[R].add(g),l[T].add(g),l[I].add(g),a[R].add(p),a[T].add(p),a[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,T=b.length;R<T;++R){let I=b[R],D=I.start,N=I.count;for(let F=D,z=Math.min(e.count,D+N);F<z;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new L,E=new L,S=new L,v=new L;function M(R){S.fromBufferAttribute(s,R),v.copy(S);let T=l[R];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),E.crossVectors(v,T);let D=E.dot(a[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,T=n.count;R<T;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,l=new L,a=new L,c=new L,u=new L,f=new L;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.add(u),a.add(u),c.add(u),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,f=l.normalized,h=new c.constructor(a.length*u),d=0,m=0;for(let y=0,g=a.length;y<g;y++){l.isInterleavedBufferAttribute?d=a[y]*l.data.stride+l.offset:d=a[y]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new vt(h,u,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);a.push(d)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ah(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new L,ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_f(e,this.data.array)}},fc=new L,Ap=new L,Rp=new Je,zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fc.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cp=0,Hn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=$s,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new j().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hs=class extends Hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,_r=new L,Ss=new L,Es=new L,ws=new j,vr=new j,yf=new lt,Po=new L,yr=new L,Lo=new L,lh=new j,dc=new j,ch=new j,Ur=class extends Xt{constructor(e=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new ks(n,3,0,!1)),bs.setAttribute("uv",new ks(n,2,3,!1))}this.geometry=bs,this.material=e,this.center=new j(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),yf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-Es.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Do(Po.set(-.5,-.5,0),Es,o,Ss,s,r),Do(yr.set(.5,-.5,0),Es,o,Ss,s,r),Do(Lo.set(.5,.5,0),Es,o,Ss,s,r),lh.set(0,0),dc.set(1,0),ch.set(1,1);let l=e.ray.intersectTriangle(Po,yr,Lo,!1,_r);if(l===null&&(Do(yr.set(-.5,.5,0),Es,o,Ss,s,r),dc.set(0,1),l=e.ray.intersectTriangle(Po,Lo,yr,!1,_r),l===null))return;let a=e.ray.origin.distanceTo(_r);a<e.near||a>e.far||t.push({distance:a,point:_r.clone(),uv:Os.getInterpolation(_r,Po,yr,Lo,lh,dc,ch,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Do(i,e,t,n,s,r){ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*ws.x-s*ws.y,vr.y=s*ws.x+r*ws.y):vr.copy(ws),i.copy(e),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(yf)}var fi=new L,pc=new L,No=new L,Uo=new L,Fr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pc.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(No),l=Uo.dot(this.direction),a=-Uo.dot(No),c=Uo.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*a-l,h=o*l-a,m=r*u,f>=0)if(h>=-m)if(h<=m){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*l)+h*(o*f+h+2*a)+c}else h=r,f=Math.max(0,-(o*h+l)),d=-f*f+h*(h+2*a)+c;else h=-r,f=Math.max(0,-(o*h+l)),d=-f*f+h*(h+2*a)+c;else h<=-m?(f=Math.max(0,-(-o*r+l)),h=f>0?-r:Math.min(Math.max(-r,-a),r),d=-f*f+h*(h+2*a)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-a),r),d=h*(h+2*a)+c):(f=Math.max(0,-(o*r+l)),h=f>0?r:Math.min(Math.max(-r,-a),r),d=-f*f+h*(h+2*a)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+l)),d=-f*f+h*(h+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pc).addScaledVector(No,h),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(l=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=n.x-o.x,x=n.y-o.y,b=n.z-o.z,_=Math.abs(a),E=Math.abs(c),S=Math.abs(u),v,M,R,T,I,D,N,F,z,W,k,$;if(_>=E&&_>=S?(R=a,D=f,z=m,$=p,a>=0?(v=c,M=u,T=h,I=d,N=y,F=g,W=x,k=b):(v=u,M=c,T=d,I=h,N=g,F=y,W=b,k=x)):E>=S?(R=c,D=h,z=y,$=x,c>=0?(v=u,M=a,T=d,I=f,N=g,F=m,W=b,k=p):(v=a,M=u,T=f,I=d,N=m,F=g,W=p,k=b)):(R=u,D=d,z=g,$=b,u>=0?(v=a,M=c,T=f,I=h,N=m,F=y,W=p,k=x):(v=c,M=a,T=h,I=f,N=y,F=m,W=x,k=p)),R===0)return null;let X=v/R,te=M/R,pe=1/R,le=T-X*D,Ve=I-te*D,Z=N-X*z,ge=F-te*z,Ie=W-X*$,ke=k-te*$,Me=Ie*ge-ke*Z,Oe=le*ke-Ve*Ie,mt=Z*Ve-ge*le;if(s){if(Me<0||Oe<0||mt<0)return null}else if((Me<0||Oe<0||mt<0)&&(Me>0||Oe>0||mt>0))return null;let Le=Me+Oe+mt;if(Le===0)return null;let $e=pe*(Me*D+Oe*z+mt*$);return(Le>0?$e<0:$e>0)?null:this.at($e/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uh=new lt,Xi=new Fr,Fo=new kn,hh=new L,Oo=new L,Bo=new L,zo=new L,fh=new L,dh=new L,ph=new L,ko=new j,Ho=new j,Go=new j,mc=new yt,Vo=new yt,mh=new L,Wo=new L,rt=class extends Xt{constructor(e=new dt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Vo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=a[c];f!==0&&(mc.fromBufferAttribute(o[c],t),l?Vo.addScaledVector(mc,f):Vo.addScaledVector(mc.sub(n),f))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Fo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Fo,hh)===null||Xi.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(uh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){let S=l.getX(_),v=l.getX(_+1),M=l.getX(_+2);s=Xo(this,p,e,n,c,u,f,S,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let x=l.getX(g),b=l.getX(g+1),_=l.getX(g+2);s=Xo(this,o,e,n,c,u,f,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=b;_<E;_+=3){let S=_,v=_+1,M=_+2;s=Xo(this,p,e,n,c,u,f,S,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let x=g,b=g+1,_=g+2;s=Xo(this,o,e,n,c,u,f,x,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,o,l){let a;if(e.side===Bt?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Ni,l),a===null)return null;Wo.copy(l),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Oo),i.getVertexAttribute("position",a,Bo),i.getVertexAttribute("position",c,zo);let u=Ip(i,e,t,n,Oo,Bo,zo,mh);if(u){let f=new L;Os.getBarycoord(mh,Oo,Bo,zo,f),s&&(i.getVertexAttribute("uv",l,ko),i.getVertexAttribute("uv",a,Ho),i.getVertexAttribute("uv",c,Go),u.uv=new j().addScaledVector(ko,f.x).addScaledVector(Ho,f.y).addScaledVector(Go,f.z)),r&&(i.getVertexAttribute("uv1",l,ko),i.getVertexAttribute("uv1",a,Ho),i.getVertexAttribute("uv1",c,Go),u.uv1=new j().addScaledVector(ko,f.x).addScaledVector(Ho,f.y).addScaledVector(Go,f.z)),o&&(i.getVertexAttribute("normal",l,fh),i.getVertexAttribute("normal",a,dh),i.getVertexAttribute("normal",c,ph),u.normal=new L().addScaledVector(fh,f.x).addScaledVector(dh,f.y).addScaledVector(ph,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:a,c,normal:new L,materialIndex:0};Os.getNormal(Oo,Bo,zo,h.normal),u.face=h,u.barycoord=f}return u}var Ai=class extends hn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Tt,u=Tt,f,h){super(null,o,l,a,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new lt,gh=new lt,qo=[],xh=new ei,Pp=new lt,Mr=new rt,br=new kn,Ri=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),xh.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),br.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),gh.multiplyMatrices(n,Ts),Mr.matrixWorld=gh,Mr.raycast(e,qo);for(let o=0,l=qo.length;o<l;o++){let a=qo[o];a.instanceId=r,a.object=this,t.push(a)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,Wa,mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new kn,Lp=new j(.5,.5),Yo=new L,Ci=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],x=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,p-m,E-x).normalize(),s[1].setComponents(c+o,d+u,p+m,E+x).normalize(),s[2].setComponents(c+l,d+f,p+y,E+b).normalize(),s[3].setComponents(c-l,d-f,p-y,E-b).normalize(),n)s[4].setComponents(a,h,g,_).normalize(),s[5].setComponents(c-a,d-h,p-g,E-_).normalize();else if(s[4].setComponents(c-a,d-h,p-g,E-_).normalize(),t===Tn)s[5].setComponents(c+a,d+h,p+g,E+_).normalize();else if(t===Ds)s[5].setComponents(a,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Lp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new lt,xa=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new lt,Ec=new Fr,Zo=new kn,Jo=new L,Or=class extends Xt{constructor(e=new dt,t=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;vh.copy(s).invert(),Ec.copy(e.ray).applyMatrix4(vh);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=h,y=d;m<y;m++){let g=c.getX(m);Jo.fromBufferAttribute(f,g),yh(Jo,g,a,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,y=d;m<y;m++)Jo.fromBufferAttribute(f,m),yh(Jo,m,a,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yh(i,e,t,n,s,r,o){let l=Ec.distanceSqToPoint(i);if(l<t){let a=new L;Ec.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Br=class extends hn{constructor(e=[],t=gi,n,s,r,o,l,a,c,u){super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ii=class extends hn{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends hn{constructor(e,t,n=Wn,s,r,o,l=Tt,a=Tt,c,u=$n,f=1){if(u!==$n&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends Vn{constructor(e,t=Wn,n=gi,s,r,o=Tt,l=Tt,a,c=$n){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2));function m(y,g,p,x,b,_,E,S,v,M,R){let T=_/v,I=E/M,D=_/2,N=E/2,F=S/2,z=v+1,W=M+1,k=0,$=0,X=new L;for(let te=0;te<W;te++){let pe=te*I-N;for(let le=0;le<z;le++){let Ve=le*T-D;X[y]=Ve*x,X[g]=pe*b,X[p]=F,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[p]=S>0?1:-1,u.push(X.x,X.y,X.z),f.push(le/v),f.push(1-te/M),k+=1}}for(let te=0;te<M;te++)for(let pe=0;pe<v;pe++){let le=h+pe+z*te,Ve=h+pe+z*(te+1),Z=h+(pe+1)+z*(te+1),ge=h+(pe+1)+z*te;a.push(le,Ve,ge),a.push(Ve,Z,ge),$+=6}l.addGroup(d,$,R),d+=$,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Gs=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,m=n*2+r,y=s+1,g=new L,p=new L;for(let x=0;x<=m;x++){let b=0,_=0,E=0,S=0;if(x<=n){let R=x/n,T=R*Math.PI/2;_=-u-e*Math.cos(T),E=e*Math.sin(T),S=-e*Math.cos(T),b=R*f}else if(x<=n+r){let R=(x-n)/r;_=-u+R*t,E=e,S=0,b=f+R*h}else{let R=(x-n-r)/n,T=R*Math.PI/2;_=u+e*Math.sin(T),E=e*Math.cos(T),S=e*Math.sin(T),b=f+h+R*f}let v=Math.max(0,Math.min(1,b/d)),M=0;x===0?M=-.5/s:x===m&&(M=.5/s);for(let R=0;R<=s;R++){let T=R/s,I=T*Math.PI*2,D=Math.sin(I),N=Math.cos(I);p.x=-E*N,p.y=_,p.z=E*D,l.push(p.x,p.y,p.z),g.set(-E*N,S,E*D),g.normalize(),a.push(g.x,g.y,g.z),c.push(T+M,v)}if(x>0){let R=(x-1)*y;for(let T=0;T<s;T++){let I=R+T,D=R+T+1,N=x*y+T,F=x*y+T+1;o.push(I,D,N),o.push(D,F,N)}}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Ut=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,y=[],g=n/2,p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function x(){let _=new L,E=new L,S=0,v=(t-e)/n;for(let M=0;M<=r;M++){let R=[],T=M/r,I=T*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,F=N*a+l,z=Math.sin(F),W=Math.cos(F);E.x=I*z,E.y=-T*n+g,E.z=I*W,f.push(E.x,E.y,E.z),_.set(z,v,W).normalize(),h.push(_.x,_.y,_.z),d.push(N,1-T),R.push(m++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let T=y[R][M],I=y[R+1][M],D=y[R+1][M+1],N=y[R][M+1];(e>0||R!==0)&&(u.push(T,I,N),S+=3),(t>0||R!==r-1)&&(u.push(I,D,N),S+=3)}c.addGroup(p,S,0),p+=S}function b(_){let E=m,S=new j,v=new L,M=0,R=_===!0?e:t,T=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let F=D/s*a+l,z=Math.cos(F),W=Math.sin(F);v.x=R*W,v.y=g*T,v.z=R*z,f.push(v.x,v.y,v.z),h.push(0,T,0),S.x=z*.5+.5,S.y=W*.5*T+.5,d.push(S.x,S.y),m++}for(let D=0;D<s;D++){let N=E+D,F=I+D;_===!0?u.push(F,F+1,N):u.push(F+1,F,N),M+=3}c.addGroup(p,M,_===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class i extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let b=new L,_=new L,E=new L;for(let S=0;S<t.length;S+=3)d(t[S+0],b),d(t[S+1],_),d(t[S+2],E),a(b,_,E,x)}function a(x,b,_,E){let S=E+1,v=[];for(let M=0;M<=S;M++){v[M]=[];let R=x.clone().lerp(_,M/S),T=b.clone().lerp(_,M/S),I=S-M;for(let D=0;D<=I;D++)D===0&&M===S?v[M][D]=R:v[M][D]=R.clone().lerp(T,D/I)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){let T=Math.floor(R/2);R%2===0?(h(v[M][T+1]),h(v[M+1][T]),h(v[M][T])):(h(v[M][T+1]),h(v[M+1][T+1]),h(v[M+1][T]))}}function c(x){let b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let x=new L;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let _=g(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;o.push(_,1-E)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let b=o[x+0],_=o[x+2],E=o[x+4],S=Math.max(b,_,E),v=Math.min(b,_,E);S>.9&&v<.1&&(b<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,b){let _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let x=new L,b=new L,_=new L,E=new L,S=new j,v=new j,M=new j;for(let R=0,T=0;R<r.length;R+=9,T+=6){x.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),S.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),E.copy(x).add(b).add(_).divideScalar(3);let I=g(E);y(S,T+0,x,I),y(v,T+2,b,I),y(M,T+4,_,I)}}function y(x,b,_,E){E<0&&x.x===1&&(o[b]=x.x-1),_.x===0&&_.z===0&&(o[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new j:new L);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],l=new L,a=new lt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new j){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,d=c-this.aY;a=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends Vs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,f){let h=(o-r)/c-(l-r)/(c+u)+(l-o)/u,d=(l-o)/u-(a-o)/(u+f)+(a-l)/f;h*=u,d*=u,s(o,l,h,d)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var Mh=new L,bh=new L,gc=new tu,xc=new tu,_c=new tu,Ws=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(bh.subVectors(s[0],s[1]).add(s[0]),c=bh);let f=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Mh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),gc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,y,g),xc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,y,g),_c.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),xc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),_c.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(gc.calc(a),xc.calc(a),_c.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function Dp(i,e){let t=1-i;return t*t*e}function Np(i,e){return 2*(1-i)*i*e}function Up(i,e){return i*i*e}function Er(i,e,t,n){return Dp(i,e)+Np(i,t)+Up(i,n)}function Fp(i,e){let t=1-i;return t*t*t*e}function Op(i,e){let t=1-i;return 3*t*t*i*e}function Bp(i,e){return 3*(1-i)*i*i*e}function zp(i,e){return i*i*i*e}function wr(i,e,t,n,s){return Fp(i,e)+Op(i,t)+Bp(i,n)+zp(i,s)}var Hr=class extends Mn{constructor(e=new j,t=new j,n=new j,s=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(wr(e,s.x,r.x,o.x,l.x),wr(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends Mn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(wr(e,s.x,r.x,o.x,l.x),wr(e,s.y,r.y,o.y,l.y),wr(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends Mn{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Mn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Mn{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Mn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(e,s.x,r.x,o.x),Er(e,s.y,r.y,o.y),Er(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Sh(l,a.x,c.x,u.x,f.x),Sh(l,a.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:Ws,CubicBezierCurve:Hr,CubicBezierCurve3:Ma,EllipseCurve:Vs,LineCurve:Gr,LineCurve3:ba,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Sa,SplineCurve:Wr}),Ea=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zi=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gr(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new j(e,t),new j(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Hr(this.currentPoint.clone(),new j(e,t),new j(n,s),new j(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new Vs(e,t,n,s,r,o,l,a);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jt=class extends Zi{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zi().fromJSON(s))}return this}};function kp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=Xp(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let u=l,f=a;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<l&&(l=d),m<a&&(a=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-l,f-a),c=c!==0?32767/c:0}return Xr(r,o,t,l,a,c,0),o}function Mf(i,e,t,n,s){let r;if(s===n0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Eh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Eh(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Yr(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||wt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Gp(i,n,s,r):Hp(i)){e.push(a.i,i.i,c.i),Yr(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=Vp(Ji(i),e),Xr(i,e,t,n,s,r,2)):o===2&&Wp(i,e,t,n,s,r):Xr(Ji(i),e,t,n,s,r,1);break}}}function Hp(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,u=Math.min(s,r,o),f=Math.min(l,a,c),h=Math.max(s,r,o),d=Math.max(l,a,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Sr(s,l,r,a,o,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(l,a,c),m=Math.min(u,f,h),y=Math.max(l,a,c),g=Math.max(u,f,h),p=Tc(d,m,e,t,n),x=Tc(y,g,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=x;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Sr(l,u,a,f,c,h,b.x,b.y)&&wt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Sr(l,u,a,f,c,h,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Sr(l,u,a,f,c,h,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Sr(l,u,a,f,c,h,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&Sf(n,t,t.next,s)&&qr(n,s)&&qr(s,n)&&(e.push(n.i,t.i,s.i),Yr(t),Yr(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function Wp(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&jp(o,l)){let a=Ef(o,l);o=Ji(o,o.next),a=Ji(a,a.next),Xr(o,e,t,n,s,r,0),Xr(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function Xp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=Mf(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(qp);for(let r=0;r<s.length;r++)t=Yp(s[r],t);return t}function qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yp(i,e){let t=Zp(i,e);if(!t)return e;let n=Ef(t,i);return Ji(n,n.next),Ji(t,t.next)}function Zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&bf(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);qr(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Jp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==l);return o}function Jp(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function Kp(i,e,t,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$p(s)}function $p(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bf(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function Sr(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&bf(i,e,t,n,s,r,o,l)}function jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(qr(i,e)&&qr(e,i)&&t0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Xs(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function Sf(i,e,t,n){let s=$o(wt(i,e,t)),r=$o(wt(i,e,n)),o=$o(wt(t,n,i)),l=$o(wt(t,n,e));return!!(s!==r&&o!==l||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||l===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ef(i,e){let t=Ac(i.i,i.x,i.y),n=Ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eh(i,e,t,n){let s=Ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rc=class{static triangulate(e,t,n=2){return kp(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wh(e),Th(n,e);let o=e.length;t.forEach(wh);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,Th(n,t[a]);let l=Rc.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rn=class i extends dt{constructor(e=new Jt([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:i0,b,_=!1,E,S,v,M;if(p){b=p.getSpacedPoints(u),_=!0,h=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,ee),S=new L,v=new L,M=new L}h||(g=0,d=0,m=0,y=0);let R=l.extractPoints(c),T=R.shape,I=R.holes;!Yi.isClockWise(T)&&(T=T.reverse());for(let ee=0,he=I.length;ee<he;ee++){let ce=I[ee];Yi.isClockWise(ce)&&(I[ee]=ce.reverse())}function N(ee){let ce=10000000000000001e-36,Ce=ee[0];for(let fe=1;fe<=ee.length;fe++){let Ze=fe%ee.length,Be=ee[Ze],tt=Be.x-Ce.x,at=Be.y-Ce.y,B=tt*tt+at*at,C=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ce.x),Math.abs(Ce.y)),ye=ce*C*C;if(B<=ye){ee.splice(Ze,1),fe--;continue}Ce=Be}}N(T),I.forEach(N);let F=I.length,z=T;for(let ee=0;ee<F;ee++){let he=I[ee];T=T.concat(he)}function W(ee,he,ce){return he||We("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,ce)}let k=T.length;function $(ee,he,ce){let Ce,fe,Ze,Be=ee.x-he.x,tt=ee.y-he.y,at=ce.x-ee.x,B=ce.y-ee.y,C=Be*Be+tt*tt,ye=Be*B-tt*at;if(Math.abs(ye)>Number.EPSILON){let De=Math.sqrt(C),Qe=Math.sqrt(at*at+B*B),ae=he.x-tt/De,xt=he.y+Be/De,ie=ce.x-B/Qe,Re=ce.y+at/Qe,P=((ie-ae)*B-(Re-xt)*at)/(Be*B-tt*at);Ce=ae+Be*P-ee.x,fe=xt+tt*P-ee.y;let w=Ce*Ce+fe*fe;if(w<=2)return new j(Ce,fe);Ze=Math.sqrt(w/2)}else{let De=!1;Be>Number.EPSILON?at>Number.EPSILON&&(De=!0):Be<-Number.EPSILON?at<-Number.EPSILON&&(De=!0):Math.sign(tt)===Math.sign(B)&&(De=!0),De?(Ce=-tt,fe=Be,Ze=Math.sqrt(C)):(Ce=Be,fe=tt,Ze=Math.sqrt(C/2))}return new j(Ce/Ze,fe/Ze)}let X=[];for(let ee=0,he=z.length,ce=he-1,Ce=ee+1;ee<he;ee++,ce++,Ce++)ce===he&&(ce=0),Ce===he&&(Ce=0),X[ee]=$(z[ee],z[ce],z[Ce]);let te=[],pe,le=X.concat();for(let ee=0,he=F;ee<he;ee++){let ce=I[ee];pe=[];for(let Ce=0,fe=ce.length,Ze=fe-1,Be=Ce+1;Ce<fe;Ce++,Ze++,Be++)Ze===fe&&(Ze=0),Be===fe&&(Be=0),pe[Ce]=$(ce[Ce],ce[Ze],ce[Be]);te.push(pe),le=le.concat(pe)}let Ve;if(g===0)Ve=Yi.triangulateShape(z,I);else{let ee=[],he=[];for(let ce=0;ce<g;ce++){let Ce=ce/g,fe=d*Math.cos(Ce*Math.PI/2),Ze=m*Math.sin(Ce*Math.PI/2)+y;for(let Be=0,tt=z.length;Be<tt;Be++){let at=W(z[Be],X[Be],Ze);Oe(at.x,at.y,-fe),Ce===0&&ee.push(at)}for(let Be=0,tt=F;Be<tt;Be++){let at=I[Be];pe=te[Be];let B=[];for(let C=0,ye=at.length;C<ye;C++){let De=W(at[C],pe[C],Ze);Oe(De.x,De.y,-fe),Ce===0&&B.push(De)}Ce===0&&he.push(B)}}Ve=Yi.triangulateShape(ee,he)}let Z=Ve.length,ge=m+y;for(let ee=0;ee<k;ee++){let he=h?W(T[ee],le[ee],ge):T[ee];_?(v.copy(E.normals[0]).multiplyScalar(he.x),S.copy(E.binormals[0]).multiplyScalar(he.y),M.copy(b[0]).add(v).add(S),Oe(M.x,M.y,M.z)):Oe(he.x,he.y,0)}for(let ee=1;ee<=u;ee++)for(let he=0;he<k;he++){let ce=h?W(T[he],le[he],ge):T[he];_?(v.copy(E.normals[ee]).multiplyScalar(ce.x),S.copy(E.binormals[ee]).multiplyScalar(ce.y),M.copy(b[ee]).add(v).add(S),Oe(M.x,M.y,M.z)):Oe(ce.x,ce.y,f/u*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,ce=d*Math.cos(he*Math.PI/2),Ce=m*Math.sin(he*Math.PI/2)+y;for(let fe=0,Ze=z.length;fe<Ze;fe++){let Be=W(z[fe],X[fe],Ce);Oe(Be.x,Be.y,f+ce)}for(let fe=0,Ze=I.length;fe<Ze;fe++){let Be=I[fe];pe=te[fe];for(let tt=0,at=Be.length;tt<at;tt++){let B=W(Be[tt],pe[tt],Ce);_?Oe(B.x,B.y+b[u-1].y,b[u-1].x+ce):Oe(B.x,B.y,f+ce)}}}Ie(),ke();function Ie(){let ee=s.length/3;if(h){let he=0,ce=k*he;for(let Ce=0;Ce<Z;Ce++){let fe=Ve[Ce];mt(fe[2]+ce,fe[1]+ce,fe[0]+ce)}he=u+g*2,ce=k*he;for(let Ce=0;Ce<Z;Ce++){let fe=Ve[Ce];mt(fe[0]+ce,fe[1]+ce,fe[2]+ce)}}else{for(let he=0;he<Z;he++){let ce=Ve[he];mt(ce[2],ce[1],ce[0])}for(let he=0;he<Z;he++){let ce=Ve[he];mt(ce[0]+k*u,ce[1]+k*u,ce[2]+k*u)}}n.addGroup(ee,s.length/3-ee,0)}function ke(){let ee=s.length/3,he=0;Me(z,he),he+=z.length;for(let ce=0,Ce=I.length;ce<Ce;ce++){let fe=I[ce];Me(fe,he),he+=fe.length}n.addGroup(ee,s.length/3-ee,1)}function Me(ee,he){let ce=ee.length;for(;--ce>=0;){let Ce=ce,fe=ce-1;fe<0&&(fe=ee.length-1);for(let Ze=0,Be=u+g*2;Ze<Be;Ze++){let tt=k*Ze,at=k*(Ze+1),B=he+Ce+tt,C=he+fe+tt,ye=he+fe+at,De=he+Ce+at;Le(B,C,ye,De)}}}function Oe(ee,he,ce){a.push(ee),a.push(he),a.push(ce)}function mt(ee,he,ce){$e(ee),$e(he),$e(ce);let Ce=s.length/3,fe=x.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);ut(fe[0]),ut(fe[1]),ut(fe[2])}function Le(ee,he,ce,Ce){$e(ee),$e(he),$e(Ce),$e(he),$e(ce),$e(Ce);let fe=s.length/3,Ze=x.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);ut(Ze[0]),ut(Ze[1]),ut(Ze[3]),ut(Ze[1]),ut(Ze[2]),ut(Ze[3])}function $e(ee){s.push(a[ee*3+0]),s.push(a[ee*3+1]),s.push(a[ee*3+2])}function ut(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wc[s.type]().fromJSON(s)),new i(n,e.options)}},i0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new j(r,o),new j(l,a),new j(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new j(o,1-a),new j(c,1-f),new j(h,1-m),new j(y,1-p)]:[new j(l,1-a),new j(u,1-f),new j(d,1-m),new j(g,1-p)]}};function s0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ti=class i extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ki=class i extends dt{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/t,f=new L,h=new j,d=new L,m=new L,y=new L,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),a.push(y.x,y.y,y.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),a.push(d.x,d.y,d.z),y.copy(m)}for(let x=0;x<=t;x++){let b=n+x*u*s,_=Math.sin(b),E=Math.cos(b);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*_,f.y=e[S].y,f.z=e[S].x*E,o.push(f.x,f.y,f.z),h.x=x/t,h.y=S/(e.length-1),l.push(h.x,h.y);let v=a[3*S+0]*_,M=a[3*S+1],R=a[3*S+0]*E;c.push(v,M,R)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let _=b+x*e.length,E=_,S=_+e.length,v=_+e.length+1,M=_+1;r.push(E,S,M),r.push(v,M,S)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(l,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,f=e/l,h=t/a,d=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let x=p*h-o;for(let b=0;b<c;b++){let _=b*f-r;m.push(_,-x,0),y.push(0,0,1),g.push(b/l),g.push(1-p/a)}}for(let p=0;p<a;p++)for(let x=0;x<l;x++){let b=x+c*p,_=x+c*(p+1),E=x+1+c*(p+1),S=x+1+c*p;d.push(b,_,S),d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pi=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],f=new L,h=new L,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let x=[],b=p/n,_=o+b*l,E=e*Math.cos(_),S=Math.sqrt(e*e-E*E),v=0;p===0&&o===0?v=.5/t:p===n&&a===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,T=s+R*r;f.x=-S*Math.cos(T),f.y=E,f.z=S*Math.sin(T),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(R+v,1-b),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=u[p][x+1],_=u[p][x],E=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&d.push(b,_,S),(p!==n-1||a<Math.PI)&&d.push(_,E,S)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],f=[],h=new L,d=new L,m=new L;for(let y=0;y<=n;y++){let g=o+y/n*l;for(let p=0;p<=s;p++){let x=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,b=(s+1)*(y-1)+g,_=(s+1)*y+g;a.push(p,x,_),a.push(x,b,_)}this.setIndex(a),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ah(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ah(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function Ah(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var wf={clone:ss,merge:an},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new j().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zr=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $i=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case bc:r=e,l=2*t-n;break;case Sc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case bc:o=e,a=2*n-t;break;case Sc:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-h*g+2*h*y-h*m,x=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,b=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let E=0;E!==l;++E)r[E]=p*o[u+E]+x*o[c+E]+b*o[a+E]+_*o[f+E];return r}},Ca=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==l;++h)r[h]=o[c+h]*f+o[a+h]*u;return r}},Ia=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==l;++g)r[g]=o[c+g]*y+o[a+g]*m;return r}let h=l*2,d=e-1;for(let m=0;m!==l;++m){let y=o[c+m],g=o[a+m],p=d*h+m*2,x=f[p],b=f[p+1],_=e*h+m*2,E=u[_],S=u[_+1],v=c0(n,t,x,E,s);r[m]=Tf(v,y,b,S,g)}return r}};function Tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function l0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function c0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Tf(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=l0(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Qo(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Qo(this.settings)&&(Rh(this.settings.inTangents,e),Rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Qo(this.settings)&&(Ch(this.settings.inTangents,e),Ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){We("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){We("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&hp(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)a=!0;else{let f=l*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[h+m]||y!==t[d+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let f=l*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=fa;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Tr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Lt.slerpFlat(r,0,o,c-l,o,c,a);return r}},Jr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends bn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Tr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new Fa,Oa=class{constructor(e){this.manager=e!==void 0?e:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vc=new lt,Ih=new L,Ph=new L,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ds||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new L,ea=new Lt,Jn=new L,Qi=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,ea,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,ea,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new L,Lh=new j,Dh=new j,Zt=class extends Qi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Dh),t.subVectors(Dh,Lh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ql*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cc=class extends $r{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qr=class extends Qi{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends $r{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Cs=1,Js=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Rs,Cs,e,t);l.layers=this.layers,this.add(l);let a=new Zt(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ba=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",u0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",h0="[^"+iu.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",su),d0=/(WCOD+)?/.source.replace("WCOD",h0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Pc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(s)||ta.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Pc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var Lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ru(i,e,t,n){let s=_0(n);switch(t){case Jc:return i*e;case Wa:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case qa:return i*e*2/s.components*s.byteLength;case no:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case ja:case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case ao:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case on:case qc:return{byteLength:1,components:1};case js:case Yc:case Sn:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case Wn:case Ha:case mn:return{byteLength:4,components:1};case Zc:case to:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E0(i){let e=new WeakMap;function t(a,c){let u=a.array,f=a.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),a.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let y=h[d],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,bm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Sm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Kg=`#define TOON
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
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:w0,alphahash_pars_fragment:T0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:I0,aomap_fragment:P0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:N0,begin_vertex:U0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:z0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:Z0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:$0,emissivemap_fragment:Q0,emissivemap_pars_fragment:j0,colorspace_fragment:em,colorspace_pars_fragment:tm,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:um,gradientmap_pars_fragment:hm,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:xm,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:Em,lights_fragment_end:wm,lightprobes_pars_fragment:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Im,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:km,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:ug,skinning_pars_vertex:hg,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:Eg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Ig,depth_frag:Pg,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:$g,points_vert:Qg,points_frag:jg,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},fo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:ts});r.uniforms.tEquirect.value=t;let o=new rt(s,r),l=t.minFilter;return t.minFilter===ii&&(t.minFilter=Wt),new Js(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new rt(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===gi||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(i,e,t){return new fo(i,{minFilter:ii,generateMipmaps:e,type:Sn,colorSpace:Ar,depthBuffer:t})}function nr(i,e,t){return new At({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Bt,blending:ts,depthTest:!1,depthWrite:!1})}function Rf(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cf(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sx=256,If=256,rx=512,lu=class{constructor(e){this._cubeMapGenerator=new Rl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(El(6/r),16),sx),l=Math.min(2*o,If),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Cl(o,!1,!1),n.texture.minFilter=Wt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ox());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===gi||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(El(s),If),rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ox(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},oi={basic:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:an([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:an([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:an([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Te(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:an([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:an([we.points,we.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:an([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:an([we.common,we.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:an([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:an([we.sprite,we.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:an([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:an([we.lights,we.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};oi.physical={uniforms:an([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Tl={r:0,b:0,g:0},ax=new lt,Kf=new Je;Kf.set(-1,0,0,0,1,0,0,0,1);function lx(i,e,t,n,s,r){let o=new Te(0),l=s===!0?0:1,a,c,u=null,f=0,h=null,d=new WeakMap,m=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===gi||v===Ui||v===jr||v===eo)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=e.get(S)}return S}function g(E){let S=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new lu(i)),v.renderTarget=m.fromTexture(S,M,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function p(E){let S=!1,v=y(E);v===null?b(o,l):v&&v.isColor&&(b(v,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,S){let v=y(S);v&&v.isCubeTexture?(c===void 0&&(c=new rt(new pn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:ss(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=ft.getTransfer(v.colorSpace)!==_t,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new rt(new Rn(2,2),new At({name:"BackgroundMaterial",uniforms:ss(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=ft.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function b(E,S){E.getRGB(Tl,nu(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,b(o,l)},render:p,addToRenderList:x,dispose:_}}function cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function l(I,D,N,F,z){let W=!1,k=f(I,F,N,D);r!==k&&(r=k,c(r.object)),W=d(I,F,N,z),W&&m(I,F,N,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(I,D,N,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,D,N,F){let z=F.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let k=I.isInstancedMesh===!0?I.id:0,$=W[k];$===void 0&&($={},W[k]=$);let X=$[N.id];X===void 0&&(X={},$[N.id]=X);let te=X[z];return te===void 0&&(te=h(a()),X[z]=te),te}function h(I){let D=[],N=[],F=[];for(let z=0;z<t;z++)D[z]=0,N[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,D,N,F){let z=r.attributes,W=D.attributes,k=0,$=N.getAttributes();for(let X in $)if($[X].location>=0){let pe=z[X],le=W[X];if(le===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(le=I.instanceColor)),pe===void 0||pe.attribute!==le||le&&pe.data!==le.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function m(I,D,N,F){let z={},W=D.attributes,k=0,$=N.getAttributes();for(let X in $)if($[X].location>=0){let pe=W[X];pe===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor));let le={};le.attribute=pe,pe&&pe.data&&(le.data=pe.data),z[X]=le,k++}r.attributes=z,r.attributesNum=k,r.index=F}function y(){let I=r.newAttributes;for(let D=0,N=I.length;D<N;D++)I[D]=0}function g(I){p(I,0)}function p(I,D){let N=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;N[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),z[I]!==D&&(i.vertexAttribDivisor(I,D),z[I]=D)}function x(){let I=r.newAttributes,D=r.enabledAttributes;for(let N=0,F=D.length;N<F;N++)D[N]!==I[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function b(I,D,N,F,z,W,k){k===!0?i.vertexAttribIPointer(I,D,N,z,W):i.vertexAttribPointer(I,D,N,F,z,W)}function _(I,D,N,F){y();let z=F.attributes,W=N.getAttributes(),k=D.defaultAttributeValues;for(let $ in W){let X=W[$];if(X.location>=0){let te=z[$];if(te===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let pe=te.normalized,le=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;let Z=Ve.buffer,ge=Ve.type,Ie=Ve.bytesPerElement,ke=ge===i.INT||ge===i.UNSIGNED_INT||te.gpuType===Ha;if(te.isInterleavedBufferAttribute){let Me=te.data,Oe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,mt=te.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Le=0;Le<X.locationSize;Le++)p(X.location+Le,Me.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Le=0;Le<X.locationSize;Le++)g(X.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Le=0;Le<X.locationSize;Le++)b(X.location+Le,le/X.locationSize,ge,pe,Oe*Ie,(mt+le/X.locationSize*Le)*Ie,ke)}else{if(te.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)p(X.location+Me,te.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Me=0;Me<X.locationSize;Me++)b(X.location+Me,le/X.locationSize,ge,pe,le*Ie,le/X.locationSize*Me*Ie,ke)}}else if(k!==void 0){let pe=k[$];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(X.location,pe);break;case 3:i.vertexAttrib3fv(X.location,pe);break;case 4:i.vertexAttrib4fv(X.location,pe);break;default:i.vertexAttrib1fv(X.location,pe)}}}}x()}function E(){R();for(let I in n){let D=n[I];for(let N in D){let F=D[N];for(let z in F){let W=F[z];for(let k in W)u(W[k].object),delete W[k];delete F[z]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let N in D){let F=D[N];for(let z in F){let W=F[z];for(let k in W)u(W[k].object),delete W[k];delete F[z]}}delete n[I.id]}function v(I){for(let D in n){let N=n[D];for(let F in N){let z=N[F];if(z[I.id]===void 0)continue;let W=z[I.id];for(let k in W)u(W[k].object),delete W[k];delete z[I.id]}}}function M(I){for(let D in n){let N=n[D],F=I.isInstancedMesh===!0?I.id:0,z=N[F];if(z!==void 0){for(let W in z){let k=z[W];for(let $ in k)u(k[$].object),delete k[$];delete z[W]}delete N[F],Object.keys(N).length===0&&delete n[D]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function ux(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let M=v===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==on&&v!==mn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:S}}function fx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,l=new Je,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,b=x*4,_=p.clippingState||null;a.value=_,_=u(m,h,b,d);for(let E=0;E!==b;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=a.value,m!==!0||g===null){let p=d+y*4,x=h.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==y;++b,_+=4)o.copy(f[b]).applyMatrix4(x,l),o.normal.toArray(g,_),g[_+3]=o.constant}a.value=g,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Pf=256,dx=3,px=20,$f=256,Qf=16,mx=3,gx=new L,xx=new Te,tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=gx}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,d=a.autoClearDepth,m=a.autoClearStencil,y=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(e.background=a.getClearColor(xx));let g=new Js(n,s,u);return g.position.copy(l),g.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pf,El(e))}_fromTexture(e,t){e.mapping===gi||e.mapping===Ui?this._setSize(e.image.length===0?Pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cl(e,!1,!1),n=Math.log2(e)-dx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=vx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-mx)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/($f*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function _x(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vx(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yx(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===jr||d===eo)if(e.has(h)){let m=e.get(h).texture;return l(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new fo(m.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),l(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===jr||d===eo,y=d===gi||d===Ui;if(m||y){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new tr(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let x=h.image;return m&&x&&x.height>0||y&&x&&a(x)?(n===null&&(n=new tr(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function l(h,d){return d===jr?h.mapping=gi:d===eo&&(h.mapping=Ui),h}function a(h){let d=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){a(m.target)}function a(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,b=g.count>=65535?zs:Bs,_=new b(Math.ceil(x/3)*6,1),E=_.array;if(y!==null){let v=y.array;p=y.version;for(let M=0,R=0;M<x;M+=3){let T=v[M+0],I=v[M+1],D=v[M+2];E[R++]=T,E[R++]=I,E[R++]=I,E[R++]=D,E[R++]=D,E[R++]=T}}else{p=g.version;for(let v=0,M=0;v<x;v+=3){let R=v+0,T=v+1,I=v+2;E[M++]=R,E[M++]=T,E[M++]=T,E[M++]=I,E[M++]=I,E[M++]=R}}_.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,_)}function h(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&a(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Ex(i,e,t){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=h[g];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new yt;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==f){let R=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let _=l.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*f),v=new Pr(S,_,E,f);v.type=mn,v.needsUpdate=!0;let M=b*4;for(let T=0;T<f;T++){let I=g[T],D=p[T],N=x[T],F=_*E*4*T;for(let z=0;z<I.count;z++){let W=z*M;d===!0&&(s.fromBufferAttribute(I,z),S[F+W+0]=s.x,S[F+W+1]=s.y,S[F+W+2]=s.z,S[F+W+3]=0),m===!0&&(s.fromBufferAttribute(D,z),S[F+W+4]=s.x,S[F+W+5]=s.y,S[F+W+6]=s.z,S[F+W+7]=0),y===!0&&(s.fromBufferAttribute(N,z),S[F+W+8]=s.x,S[F+W+9]=s.y,S[F+W+10]=s.z,S[F+W+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new j(_,E)},n.set(l,h),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var Rx={[Bc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Qs]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let o=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new dt;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new rt(u,f),d=new Qr(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,x=null,b=[],_=!1,E=performance.now();this.setSize=function(S,v){o.setSize(S,v),l!==null&&l.setSize(S,v),a!==null&&a.setSize(S,v);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let v=o.width,M=o.height;b.length>0&&l===null&&(l=new fn(v,M,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),a=new fn(v,M,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Vn(v,M),r===!0&&(c.format=si,c.type=is)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<b.length;T++){let I=b[T];I.setSize&&I.setSize(v,M),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,v){if(g||S.toneMapping===ni&&b.length===0)return!1;if(x=v,v!==null){let M=v.width,R=v.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return _===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=p,g=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let R=o,T=l;for(let I=0;I<b.length;I++){let D=b[I];D.enabled!==!1&&(D.render(S,T,R,M),D.needsSwap!==!1&&(R=T,T=T===l?a:l))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,f.defines={},ft.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");let I=Rx[y];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(x),S.render(h,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var jf=new hn,ed=new Vn(1,1),td=new zr(1),nd=new Pr,id=new ga,sd=new Br,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Ht(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Ht(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),Ht(t,n)}}function Ox(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Pl(i){return i.version===0&&(i.compareFunction=Qc,i.needsUpdate=!0),i}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pl(ed):r=jf,t.setTexture2D(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pl(td):r=sd,t.setTextureCube(e||r,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function e_(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t_(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function r_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function a_(i,e){i.uniform1uiv(this.addr,e)}function l_(i,e){i.uniform2uiv(this.addr,e)}function c_(i,e){i.uniform3uiv(this.addr,e)}function u_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pl(ed):o=jf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function f_(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||id,r[o])}function d_(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pl(td):o=sd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function p_(i,e,t){let n=this.cache,s=e.length,r=Il(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nd,r[o])}function m_(i){switch(i){case 5126:return Kx;case 35664:return $x;case 35665:return Qx;case 35666:return jx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function g_(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),o=ou.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Of(t,c===void 0?new cu(l,i,e):new uu(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new hu(l),Of(t,f)),t=f}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);g_(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,__=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var zf=new Je;function y_(i){ft._getMatrix(zf,ft.workingColorSpace,i);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),l)}else return r}function M_(i,e){let t=y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b_={[Bc]:"Linear",[zc]:"Reinhard",[kc]:"Cineon",[Hc]:"ACESFilmic",[Vc]:"AgX",[Qs]:"Neutral",[Gc]:"Custom"};function S_(i,e){let t=b_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new L;function E_(){ft.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function ho(i){return i!==""}function Hf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(R_,C_)}function C_(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fu(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(I_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var L_={[es]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function D_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N_={[Ui]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[za]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=U_(t),f=O_(t),h=w_(t),d=T_(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ho).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(y=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ot.tonemapping_pars_fragment:"",t.toneMapping!==ni?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=fu(o),o=Hf(o,t),o=Gf(o,t),l=fu(l),l=Hf(l,t),l=Gf(l,t),o=Vf(o),l=Vf(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+y+o,b=p+g+l,_=Bf(s,s.VERTEX_SHADER,x),E=Bf(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",F=I.trim(),z=D.trim(),W=N.trim(),k=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let X=kf(s,_,"vertex"),te=kf(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+X+`
`+te)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(z===""||W==="")&&($=!1);$&&(T.diagnostics={runnable:k,programLog:F,vertexShader:{log:z,prefix:y},fragmentShader:{log:W,prefix:g}})}s.deleteShader(_),s.deleteShader(E),v=new er(s,m),M=A_(s,m)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,x_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var z_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function k_(i){return i===Fi||i===ao||i===lo}function H_(i,e,t,n,s,r){let o=new Lr,l=new du,a=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return a.add(v),v===0?"uv":`uv${v}`}function m(v,M,R,T,I,D){let N=T.fog,F=I.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||z,W),$=h[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=te!==void 0?te.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let Ve,Z,ge,Ie;if($){let Ee=oi[$];Ve=Ee.vertexShader,Z=Ee.fragmentShader}else{Ve=v.vertexShader,Z=v.fragmentShader;let Ee=l.getVertexShaderStage(v),nt=l.getFragmentShaderStage(v);l.update(v,Ee,nt),ge=Ee.id,Ie=nt.id}let ke=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,mt=I.isBatchedMesh===!0,Le=!!v.map,$e=!!v.matcap,ut=!!k,ee=ut&&k.isPMREMTexture===!0,he=!!v.aoMap,ce=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,Ze=!!v.displacementMap,Be=!!v.emissiveMap,tt=!!v.metalnessMap,at=!!v.roughnessMap,B=v.anisotropy>0,C=v.clearcoat>0,ye=v.diffuseRoughness>0,De=v.dispersion>0,Qe=v.retroreflectivity>0,ae=v.iridescence>0,xt=v.sheen>0,ie=v.transmission>0,Re=B&&!!v.anisotropyMap,P=C&&!!v.clearcoatMap,w=C&&!!v.clearcoatNormalMap,H=C&&!!v.clearcoatRoughnessMap,se=ye&&!!v.diffuseRoughnessMap,Q=ae&&!!v.iridescenceMap,de=ae&&!!v.iridescenceThicknessMap,xe=xt&&!!v.sheenColorMap,J=xt&&!!v.sheenRoughnessMap,K=!!v.specularMap,me=!!v.specularColorMap,Pe=!!v.specularIntensityMap,U=ie&&!!v.transmissionMap,Y=ie&&!!v.thicknessMap,re=!!v.gradientMap,ue=!!v.alphaMap,be=v.alphaTest>0,Se=!!v.alphaHash,Xe=!!v.extensions,oe=ni;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(oe=i.toneMapping);let je=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:Z,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:Ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:mt,batchingColor:mt&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:$e,envMap:ut,envMapMode:ut&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?je.length-1:null,envMapSize:ee?je[0].width:null,aoMap:he,lightMap:ce,bumpMap:Ce,normalMap:fe,displacementMap:Ze,emissiveMap:Be,normalMapObjectSpace:fe&&v.normalMapType===of,normalMapTangentSpace:fe&&v.normalMapType===co,packedNormalMap:fe&&v.normalMapType===co&&k_(v.normalMap.format),metalnessMap:tt,roughnessMap:at,anisotropy:B,anisotropyMap:Re,clearcoat:C,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:ye,diffuseRoughnessMap:se,dispersion:De,retroreflection:Qe,iridescence:ae,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:xt,sheenColorMap:xe,sheenRoughnessMap:J,specularMap:K,specularColorMap:me,specularIntensityMap:Pe,transmission:ie,transmissionMap:U,thicknessMap:Y,gradientMap:re,opaque:v.transparent===!1&&v.blending===$s&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:be,alphaHash:Se,combine:v.combine,mapUv:Le&&d(v.map.channel),aoMapUv:he&&d(v.aoMap.channel),lightMapUv:ce&&d(v.lightMap.channel),bumpMapUv:Ce&&d(v.bumpMap.channel),normalMapUv:fe&&d(v.normalMap.channel),displacementMapUv:Ze&&d(v.displacementMap.channel),emissiveMapUv:Be&&d(v.emissiveMap.channel),metalnessMapUv:tt&&d(v.metalnessMap.channel),roughnessMapUv:at&&d(v.roughnessMap.channel),anisotropyMapUv:Re&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:me&&d(v.specularColorMap.channel),specularIntensityMapUv:Pe&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:Y&&d(v.thicknessMap.channel),alphaMapUv:ue&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(fe||B),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Le||ue),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zt,flipSided:v.side===Bt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=a.has(1),ze.vertexUv2s=a.has(2),ze.vertexUv3s=a.has(3),a.clear(),ze}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(M,v),p(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let M=h[v.type],R;if(M){let T=oi[M];R=wf.clone(T.uniforms)}else R=v.uniforms;return R}function b(v,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new B_(i,M,v,s),c.push(R),u.set(M,R)),R}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function l(h,d,m,y,g,p){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},i[e]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=m,x.materialVariant=o(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=g,x.group=p),e++,x}function a(h,d,m,y,g,p,x){x.reversedDepth===!0&&(g=-g);let b=l(h,d,m,y,g,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(h,d,m,y,g,p){let x=l(h,d,m,y,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,d){t.length>1&&t.sort(h||V_),n.length>1&&n.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:u}}function W_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qf,i.set(n,[o])):s>=r.length?(o=new qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Te};break;case"SpotLight":t={position:new L,direction:new L,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Y_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){let e=new X_,t=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new lt,o=new lt;function l(c){let u=0,f=0,h=0,d=0,m=0,y=0,g=0,p=0,x=0,b=0,_=0,E=0,S=0,v=0,M=0,R=0;c.sort(Z_);for(let I=0,D=c.length;I<D;I++){let N=c[I],F=N.color,z=N.intensity,W=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=F.r*z,f+=F.g*z,h+=F.b*z;else if(N.isSunLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,te=t.get(N);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=k;let pe=X.getViewportCount();for(let le=0;le<pe;le++)n.sunShadowMatrix[y+le]=X.getMatrix(le),n.sunShadowCascade[y+le]=X._cascadeData[le];y+=pe,m++}n.sun[d]=$,d++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,te=t.get(N);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=N.shadow.matrix,E++}n.directional[g]=$,g++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(F).multiplyScalar(z),$.distance=W,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;let X=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,X.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=X.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.spotShadow[x]=te,n.spotShadowMap[x]=k,v++}x++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(F).multiplyScalar(z),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=$,b++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let X=N.shadow,te=t.get(N);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=N.shadow.matrix,S++}n.point[p]=$,p++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(z),$.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[_]=$,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==b||T.hemiLength!==_||T.numSunShadows!==m||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,T.sunLength=d,T.directionalLength=g,T.pointLength=p,T.spotLength=x,T.rectAreaLength=b,T.hemiLength=_,T.numSunShadows=m,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=M,n.version=Y_++)}function a(c,u){let f=0,h=0,d=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let _=c[x];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:l,setupView:a,state:n}}function Yf(i){let e=new J_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function a(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function K_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Yf(i),e.set(s,[l])):r>=o.length?(l=new Yf(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ev=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Zf=new lt,uo=new L,au=new L;function tv(i,e,t){let n=new Ci,s=new j,r=new j,o=new yt,l=new Ta,a=new Aa,c={},u=t.maxTextureSize,f={[Ni]:Bt,[Bt]:Ni,[zt]:zt},h=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:$_,fragmentShader:Q_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let p=this.type;this.render=function(S,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Fh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ts),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==this.type;N&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=S.length;F<z;F++){let W=S[F],k=W.shadow;if(k===void 0){qe("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ks){if(W.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fn(s.x,s.y,{format:Fi,type:Sn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Vn(s.x,s.y,mn),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=$n,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt}else W.isPointLight?(k.map=new fo(s.x),k.map.depthTexture=new zr(s.x,Wn)):(k.map=new fn(s.x,s.y),k.map.depthTexture=new Vn(s.x,s.y,Wn)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=$n,this.type===es?(k.map.depthTexture.compareFunction=X?$c:Kc,k.map.depthTexture.minFilter=Wt,k.map.depthTexture.magFilter=Wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Tt,k.map.depthTexture.magFilter=Tt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let te=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let pe=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let le=0;le<te;le++){let Ve=k.getCamera(le);if(W.isPointLight){let Z=k.camera,ge=k.matrix,Ie=W.distance||Z.far;Ie!==Z.far&&(Z.far=Ie,Z.updateProjectionMatrix()),uo.setFromMatrixPosition(W.matrixWorld),Z.position.copy(uo),au.copy(Z.position),au.add(j_[le]),Z.up.copy(ev[le]),Z.lookAt(au),Z.updateMatrixWorld(),ge.makeTranslation(-uo.x,-uo.y,-uo.z),Zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zf,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,le),i.clear();else{le===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(le);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}n=k.getFrustum(le),_(v,M,Ve,W,pe,this.type)}k.isPointLightShadow!==!0&&this.type===Ks&&x(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,T,I)};function x(S,v){let M=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:Fi,type:Sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,M,h,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,M,d,y,null)}function b(S,v,M,R){let T=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=M.isPointLight===!0?a:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=T.uuid,N=v.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let z=F[N];z===void 0&&(z=T.clone(),F[N]=z,v.addEventListener("dispose",E)),T=z}if(T.visible=v.visible,T.wireframe=v.wireframe,R===Ks?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=M}return T}function _(S,v,M,R,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ks)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=e.update(S),z=S.material;if(Array.isArray(z)){let W=F.groups;for(let k=0,$=W.length;k<$;k++){let X=W[k],te=z[X.materialIndex];if(te&&te.visible){let pe=b(S,te,R,I);S.onBeforeShadow(i,S,v,M,F,pe,X),i.renderBufferDirect(M,null,F,pe,S,X),S.onAfterShadow(i,S,v,M,F,pe,X)}}}else if(z.visible){let W=b(S,z,R,I);S.onBeforeShadow(i,S,v,M,F,W,null),i.renderBufferDirect(M,null,F,W,S,null),S.onAfterShadow(i,S,v,M,F,W,null)}}let N=S.children;for(let F=0,z=N.length;F<z;F++)_(N[F],v,M,R,T,I)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let R=c[M],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function nv(i,e){function t(){let U=!1,Y=new yt,re=null,ue=new yt(0,0,0,0);return{setMask:function(be){re!==be&&!U&&(i.colorMask(be,be,be,be),re=be)},setLocked:function(be){U=be},setClear:function(be,Se,Xe,oe,je){je===!0&&(be*=oe,Se*=oe,Xe*=oe),Y.set(be,Se,Xe,oe),ue.equals(Y)===!1&&(i.clearColor(be,Se,Xe,oe),ue.copy(Y))},reset:function(){U=!1,re=null,ue.set(-1,0,0,0)}}}function n(){let U=!1,Y=!1,re=null,ue=null,be=null;return{setReversed:function(Se){if(Y!==Se){let Xe=e.get("EXT_clip_control");Se?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Y=Se;let oe=be;be=null,this.setClear(oe)}},getReversed:function(){return Y},setTest:function(Se){Se?Me(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Se){re!==Se&&!U&&(i.depthMask(Se),re=Se)},setFunc:function(Se){if(Y&&(Se=gf[Se]),ue!==Se){switch(Se){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Se}},setLocked:function(Se){U=Se},setClear:function(Se){be!==Se&&(be=Se,Y&&(Se=1-Se),i.clearDepth(Se))},reset:function(){U=!1,re=null,ue=null,be=null,Y=!1}}}function s(){let U=!1,Y=null,re=null,ue=null,be=null,Se=null,Xe=null,oe=null,je=null;return{setTest:function(ze){U||(ze?Me(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ze){Y!==ze&&!U&&(i.stencilMask(ze),Y=ze)},setFunc:function(ze,Ee,nt){(re!==ze||ue!==Ee||be!==nt)&&(i.stencilFunc(ze,Ee,nt),re=ze,ue=Ee,be=nt)},setOp:function(ze,Ee,nt){(Se!==ze||Xe!==Ee||oe!==nt)&&(i.stencilOp(ze,Ee,nt),Se=ze,Xe=Ee,oe=nt)},setLocked:function(ze){U=ze},setClear:function(ze){je!==ze&&(i.clearStencil(ze),je=ze)},reset:function(){U=!1,Y=null,re=null,ue=null,be=null,Se=null,Xe=null,oe=null,je=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],y=null,g=!1,p=null,x=null,b=null,_=null,E=null,S=null,v=null,M=new Te(0,0,0),R=0,T=!1,I=null,D=null,N=null,F=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=$>=2);let te=null,pe={},le=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Z=new yt().fromArray(le),ge=new yt().fromArray(Ve);function Ie(U,Y,re,ue){let be=new Uint8Array(4),Se=i.createTexture();i.bindTexture(U,Se),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<re;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Y+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Se}let ke={};ke[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Ps),fe(!1),Ze(Dc),Me(i.CULL_FACE),ce(ts);function Me(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Oe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function mt(U,Y){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Y&&h[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),h[i.DRAW_FRAMEBUFFER]=Y,h[i.READ_FRAMEBUFFER]=Y,!0):h[U]===Y?!1:(i.bindFramebuffer(U,Y),h[U]=Y,!0)}function Le(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function $e(U,Y){let re=m,ue=!1;if(U){re=d.get(Y),re===void 0&&(re=[],d.set(Y,re));let be=U.textures;if(re.length!==be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Xe=be.length;Se<Xe;Se++)re[Se]=i.COLOR_ATTACHMENT0+Se;re.length=be.length,ue=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ue=!0);ue&&i.drawBuffers(re)}function ut(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let ee={[ns]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};ee[kh]=i.MIN,ee[Hh]=i.MAX;let he={[Gh]:i.ZERO,[Vh]:i.ONE,[Wh]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(U,Y,re,ue,be,Se,Xe,oe,je,ze){if(U===ts){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(Me(i.BLEND),g=!0),U!==Oh){if(U!==p||ze!==T){if((x!==ns||E!==ns)&&(i.blendEquation(i.FUNC_ADD),x=ns,E=ns),ze)switch(U){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",U);break}else switch(U){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",U);break}b=null,_=null,S=null,v=null,M.set(0,0,0),R=0,p=U,T=ze}return}be=be||Y,Se=Se||re,Xe=Xe||ue,(Y!==x||be!==E)&&(i.blendEquationSeparate(ee[Y],ee[be]),x=Y,E=be),(re!==b||ue!==_||Se!==S||Xe!==v)&&(i.blendFuncSeparate(he[re],he[ue],he[Se],he[Xe]),b=re,_=ue,S=Se,v=Xe),(oe.equals(M)===!1||je!==R)&&(i.blendColor(oe.r,oe.g,oe.b,je),M.copy(oe),R=je),p=U,T=!1}function Ce(U,Y){U.side===zt?Oe(i.CULL_FACE):Me(i.CULL_FACE);let re=U.side===Bt;Y&&(re=!re),fe(re),U.blending===$s&&U.transparent===!1?ce(ts):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;l.setTest(ue),ue&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Ze(U){U!==Nh?(Me(i.CULL_FACE),U!==D&&(U===Dc?i.cullFace(i.BACK):U===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=U}function Be(U){U!==N&&(k&&i.lineWidth(U),N=U)}function tt(U,Y,re){U?(Me(i.POLYGON_OFFSET_FILL),(F!==Y||z!==re)&&(F=Y,z=re,o.getReversed()&&(Y=-Y,re=-re),i.polygonOffset(Y,re))):Oe(i.POLYGON_OFFSET_FILL)}function at(U){U?Me(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function B(U){U===void 0&&(U=i.TEXTURE0+W-1),te!==U&&(i.activeTexture(U),te=U)}function C(U,Y,re){re===void 0&&(te===null?re=i.TEXTURE0+W-1:re=te);let ue=pe[re];ue===void 0&&(ue={type:void 0,texture:void 0},pe[re]=ue),(ue.type!==U||ue.texture!==Y)&&(te!==re&&(i.activeTexture(re),te=re),i.bindTexture(U,Y||ke[U]),ue.type=U,ue.texture=Y)}function ye(){let U=pe[te];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function ae(){try{i.texSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function xt(){try{i.texSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){We("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){We("WebGLState:",U)}}function H(){try{i.texImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function Q(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function de(U,Y){f[U]!==Y&&(i.pixelStorei(U,Y),f[U]=Y)}function xe(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){ge.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function K(U,Y){let re=c.get(Y);re===void 0&&(re=new WeakMap,c.set(Y,re));let ue=re.get(U);ue===void 0&&(ue=i.getUniformBlockIndex(Y,U.name),i.uniformBlockBinding(Y,ue,ue),re.set(U,ue))}function me(U,Y,re){let be=c.get(Y).get(U);a[be]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,re),a[be]=re)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,pe={},h={},a={},d=new WeakMap,m=[],y=null,g=!1,p=null,x=null,b=null,_=null,E=null,S=null,v=null,M=new Te(0,0,0),R=0,T=!1,I=null,D=null,N=null,F=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Me,disable:Oe,bindFramebuffer:mt,getBoundFramebuffer:Le,drawBuffers:$e,useProgram:ut,setBlending:ce,setMaterial:Ce,setFlipSided:fe,setCullFace:Ze,setLineWidth:Be,setPolygonOffset:tt,setScissorTest:at,activeTexture:B,bindTexture:C,unbindTexture:ye,compressedTexImage2D:De,compressedTexImage3D:Qe,texImage2D:H,texImage3D:se,pixelStorei:de,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:me,texStorage2D:P,texStorage3D:w,texSubImage2D:ae,texSubImage3D:xt,compressedTexSubImage2D:ie,compressedTexSubImage3D:Re,scissor:xe,viewport:J,reset:Pe}}function iv(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new j,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return g?new OffscreenCanvas(P,w):Cr("canvas")}function x(P,w,H){let se=1,Q=Re(P);if((Q.width>H||Q.height>H)&&(se=H/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(se*Q.width),xe=Math.floor(se*Q.height);h===void 0&&(h=p(de,xe));let J=w?p(de,xe):h;return J.width=de,J.height=xe,J.getContext("2d").drawImage(P,0,0,de,xe),qe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+xe+")."),J}else return"data"in P&&qe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function b(P){return P.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,H,se,Q,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;se&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&xe&&(J=xe.R16_EXT),H===i.SHORT&&xe&&(J=xe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),w===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&xe&&(J=xe.RG16_EXT),H===i.SHORT&&xe&&(J=xe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&xe&&(J=xe.RGB16_EXT),H===i.SHORT&&xe&&(J=xe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let K=de?Rr:ft.getTransfer(Q);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===_t?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&xe&&(J=xe.RGBA16_EXT),H===i.SHORT&&xe&&(J=xe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,w){let H;return P?w===null||w===Wn||w===is?H=i.DEPTH24_STENCIL8:w===mn?H=i.DEPTH32F_STENCIL8:w===js&&(H=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wn||w===is?H=i.DEPTH_COMPONENT24:w===mn?H=i.DEPTH_COMPONENT32F:w===js&&(H=i.DEPTH_COMPONENT16),H}function M(P,w){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tt&&P.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),y.register(P,w,w)}function T(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function I(P){N(P.target)}function D(P){F(P.target)}function N(P){P.removeEventListener("dispose",I),T(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",D),T(P),$(P)}function z(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):N(w))}m.clear(),f.clear()}function W(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,se=d.get(H);if(se){let Q=se[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(P),Object.keys(se).length===0&&d.delete(H)}n.remove(P)}function k(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let H=P.source,se=d.get(H);delete se[w.__cacheKey],o.memory.textures--}function $(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&N(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let de=0;de<w.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=P.textures;for(let Q=0,de=se.length;Q<de;Q++){let xe=n.get(se[Q]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(se[Q])}n.remove(P)}let X=0;function te(){X=0}function pe(){return X}function le(P){X=P}function Ve(){let P=X;return P>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function Z(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ge(P,w){let H=n.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let se=P.image;if(se===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Ie(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ce(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function ke(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ce(H,P,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function Me(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Ce(H,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Oe={[Ls]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},mt={[Tt]:i.NEAREST,[ka]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Le={[lf]:i.NEVER,[Qc]:i.ALWAYS,[cf]:i.LESS,[Kc]:i.LEQUAL,[uf]:i.EQUAL,[$c]:i.GEQUAL,[hf]:i.GREATER,[ff]:i.NOTEQUAL};function $e(P,w){let H=w.magFilter,se=w.minFilter;if(w.type===mn&&w.format!==$n&&w.format!==si&&e.has("OES_texture_float_linear")===!1&&((H!==Tt||se!==Tt&&se!==ka)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Tt,se=se!==Tt&&se!==Wt&&w.mipmaps.length>0?ka:Tt),i.texParameteri(P,i.TEXTURE_WRAP_S,Oe[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Oe[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Oe[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,mt[H]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,mt[se]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tt||w.minFilter!==Xc&&w.minFilter!==ii||w.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ut(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),R(w));let se=w.source,Q=d.get(se);Q===void 0&&(Q={},d.set(se,Q));let de=Z(w);if(de!==P.__cacheKey){Q[de]===void 0&&(Q[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[de].usedTimes++;let xe=Q[P.__cacheKey];xe!==void 0&&(Q[P.__cacheKey].usedTimes--,xe.usedTimes===0&&k(w)),P.__cacheKey=de,P.__webglTexture=Q[de].texture}return H}function ee(P,w,H){return Math.floor(Math.floor(P/H)/w)}function he(P,w,H,se){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,se,w.data);else{de.sort((Pe,U)=>Pe.start-U.start);let xe=0;for(let Pe=1;Pe<de.length;Pe++){let U=de[xe],Y=de[Pe],re=U.start+U.count,ue=ee(Y.start,w.width,4),be=ee(U.start,w.width,4);Y.start<=re+1&&ue===be&&ee(Y.start+Y.count-1,w.width,4)===ue?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++xe,de[xe]=Y)}de.length=xe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Pe=0,U=de.length;Pe<U;Pe++){let Y=de[Pe],re=Math.floor(Y.start/4),ue=Math.ceil(Y.count/4),be=re%w.width,Se=Math.floor(re/w.width),Xe=ue,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,be,Se,Xe,oe,H,se,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ce(P,w,H){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);let Q=ut(P,w),de=w.source;t.bindTexture(se,P.__webglTexture,i.TEXTURE0+H);let xe=n.get(de);if(de.version!==xe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),je=w.colorSpace===xi?null:ft.getPrimaries(w.colorSpace),ze=w.colorSpace===xi||oe===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let K=x(w.image,!1,s.maxTextureSize);K=ie(w,K);let me=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),U=S(w.internalFormat,me,Pe,w.normalized,w.colorSpace,w.isVideoTexture);$e(se,w);let Y,re=w.mipmaps,ue=w.isVideoTexture!==!0,be=xe.__version===void 0||Q===!0,Se=de.dataReady,Xe=M(w,K);if(w.isDepthTexture)U=v(w.format===si,w.type),be&&(ue?t.texStorage2D(i.TEXTURE_2D,1,U,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,me,Pe,null));else if(w.isDataTexture)if(re.length>0){ue&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,U,re[0].width,re[0].height);for(let oe=0,je=re.length;oe<je;oe++)Y=re[oe],ue?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,oe,U,Y.width,Y.height,0,me,Pe,Y.data);w.generateMipmaps=!1}else ue?(be&&t.texStorage2D(i.TEXTURE_2D,Xe,U,K.width,K.height),Se&&he(w,K,me,Pe)):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,me,Pe,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,re[0].width,re[0].height,K.depth);for(let oe=0,je=re.length;oe<je;oe++)if(Y=re[oe],w.format!==Xn)if(me!==null)if(ue){if(Se)if(w.layerUpdates.size>0){let ze=ru(Y.width,Y.height,w.format,w.type);for(let Ee of w.layerUpdates){let nt=Y.data.subarray(Ee*ze/Y.data.BYTES_PER_ELEMENT,(Ee+1)*ze/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ee,Y.width,Y.height,1,me,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,K.depth,me,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,U,Y.width,Y.height,K.depth,0,Y.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,K.depth,me,Pe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,U,Y.width,Y.height,K.depth,0,me,Pe,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,U,re[0].width,re[0].height);for(let oe=0,je=re.length;oe<je;oe++)Y=re[oe],w.format!==Xn?me!==null?ue?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,U,Y.width,Y.height,0,Y.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,oe,U,Y.width,Y.height,0,me,Pe,Y.data)}else if(w.isDataArrayTexture)if(ue){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,U,K.width,K.height,K.depth),Se)if(w.layerUpdates.size>0){let oe=ru(K.width,K.height,w.format,w.type);for(let je of w.layerUpdates){let ze=K.data.subarray(je*oe/K.data.BYTES_PER_ELEMENT,(je+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,K.width,K.height,1,me,Pe,ze)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,Pe,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,me,Pe,K.data);else if(w.isData3DTexture)ue?(be&&t.texStorage3D(i.TEXTURE_3D,Xe,U,K.width,K.height,K.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,Pe,K.data)):t.texImage3D(i.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,me,Pe,K.data);else if(w.isFramebufferTexture){if(be)if(ue)t.texStorage2D(i.TEXTURE_2D,Xe,U,K.width,K.height);else{let oe=K.width,je=K.height;for(let ze=0;ze<Xe;ze++)t.texImage2D(i.TEXTURE_2D,ze,U,oe,je,0,me,Pe,null),oe>>=1,je>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==oe){oe.appendChild(K),f.add(w),oe.onpaint=nt=>{let Dt=nt.changedElements;for(let Dn of f)Dt.includes(Dn.image)&&(Dn.needsUpdate=!0)},oe.requestPaint();return}let je;try{je=oe.getElementImageDefaultSize(K)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;oe.requestPaint();return}let ze=Math.ceil(je.width),Ee=Math.ceil(je.height);if(ze===0||Ee===0)return;(be||P.__width!==ze||P.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ze,P.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:ze,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&be){let oe=Re(re[0]);t.texStorage2D(i.TEXTURE_2D,Xe,U,oe.width,oe.height)}for(let oe=0,je=re.length;oe<je;oe++)Y=re[oe],ue?Se&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me,Pe,Y):t.texImage2D(i.TEXTURE_2D,oe,U,me,Pe,Y);w.generateMipmaps=!1}else if(ue){if(be){let oe=Re(K);t.texStorage2D(i.TEXTURE_2D,Xe,U,oe.width,oe.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Pe,K)}else t.texImage2D(i.TEXTURE_2D,0,U,me,Pe,K);b(w)&&w.mipmapsAutoUpdate===!0&&_(se),xe.__version=de.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ce(P,w,H){if(w.image.length!==6)return;let se=ut(P,w),Q=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let de=n.get(Q);if(Q.version!==de.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let xe=ft.getPrimaries(ft.workingColorSpace),J=w.colorSpace===xi?null:ft.getPrimaries(w.colorSpace),K=w.colorSpace===xi||xe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let me=w.isCompressedTexture||w.image[0].isCompressedTexture,Pe=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Ee=0;Ee<6;Ee++)!me&&!Pe?U[Ee]=x(w.image[Ee],!0,s.maxCubemapSize):U[Ee]=Pe?w.image[Ee].image:w.image[Ee],U[Ee]=ie(w,U[Ee]);let Y=U[0],re=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),be=S(w.internalFormat,re,ue,w.normalized,w.colorSpace),Se=w.isVideoTexture!==!0,Xe=de.__version===void 0||se===!0,oe=Q.dataReady,je=M(w,Y);$e(i.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(be=v(w.format===si,w.type),Xe)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,Y.width,Y.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,Y.width,Y.height,0,re,ue,null)}else if(me){Se&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,be,Y.width,Y.height);for(let Ee=0;Ee<6;Ee++){ze=U[Ee].mipmaps;for(let nt=0;nt<ze.length;nt++){let Dt=ze[nt];w.format!==Xn?re!==null?Se?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Dt.width,Dt.height,re,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,be,Dt.width,Dt.height,0,Dt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Dt.width,Dt.height,re,ue,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,be,Dt.width,Dt.height,0,re,ue,Dt.data)}}}else{if(ze=w.mipmaps,Se&&Xe){ze.length>0&&je++;let Ee=Re(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,be,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,U[Ee].width,U[Ee].height,re,ue,U[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,U[Ee].width,U[Ee].height,0,re,ue,U[Ee].data);for(let nt=0;nt<ze.length;nt++){let Dn=ze[nt].image[Ee].image;Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Dn.width,Dn.height,re,ue,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,be,Dn.width,Dn.height,0,re,ue,Dn.data)}}else{Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,ue,U[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,re,ue,U[Ee]);for(let nt=0;nt<ze.length;nt++){let Dt=ze[nt];Se?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,re,ue,Dt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,be,re,ue,Dt.image[Ee])}}}b(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fe(P,w,H,se,Q,de){let xe=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=S(H.internalFormat,xe,J,H.normalized,H.colorSpace),me=n.get(w),Pe=n.get(H);if(Pe.__renderTarget=w,!me.__hasExternalTextures){let U=Math.max(1,w.width>>de),Y=Math.max(1,w.height>>de);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,K,U,Y,w.depth,0,xe,J,null):t.texImage2D(Q,de,K,U,Y,0,xe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ae(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Q,Pe.__webglTexture,0,Qe(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Q,Pe.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let se=w.depthTexture,Q=se&&se.isDepthTexture?se.type:null,de=v(w.stencilBuffer,Q),xe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(w),de,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(w),de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,P)}else{let se=w.textures;for(let Q=0;Q<se.length;Q++){let de=se[Q],xe=r.convert(de.format,de.colorSpace),J=r.convert(de.type),K=S(de.internalFormat,xe,J,de.normalized,de.colorSpace);ae(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(w),K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(w),K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(P,w,H){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let de=se?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),se?Me(w.depthTexture,0):ge(w.depthTexture,0);let xe=Q.__webglTexture,J=Qe(w),K=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,me=w.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===$n)ae(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,xe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,xe,0);else if(w.depthTexture.format===si)ae(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,K,xe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,K,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let se=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=se}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)Be(w.__webglFramebuffer[se],P,se);else P.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],P,0):Be(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),Ze(w.__webglDepthbuffer[se],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ze(w.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,w,H){let se=n.get(P);w!==void 0&&fe(se.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&tt(P)}function B(P){let w=P.texture,H=n.get(P),se=n.get(w);P.addEventListener("dispose",D),R(P);let Q=P.textures,de=P.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,o.memory.textures++),de){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(xe)for(let J=0,K=Q.length;J<K;J++){let me=n.get(Q[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ae(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let me=r.convert(K.format,K.colorSpace),Pe=r.convert(K.type),U=S(K.internalFormat,me,Pe,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),Y=Qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),$e(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)fe(H.__webglFramebuffer[J][K],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else fe(H.__webglFramebuffer[J],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let J=0,K=Q.length;J<K;J++){let me=Q[J],Pe=n.get(me),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Pe.__webglTexture),$e(U,me),fe(H.__webglFramebuffer,P,me,i.COLOR_ATTACHMENT0+J,U,0),b(me)&&_(U)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),$e(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)fe(H.__webglFramebuffer[K],P,w,i.COLOR_ATTACHMENT0,J,K);else fe(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,J,0);b(w)?_(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&tt(P)}function C(P){let w=P.textures;for(let H=0,se=w.length;H<se;H++){let Q=w[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let de=E(P),xe=n.get(Q).__webglTexture;t.bindTexture(de,xe),_(de),t.unbindTexture()}}}let ye=[];function De(P){if(P.samples>0){if(ae(P)===!1){let w=P.textures,H=P.width,se=P.height,Q=i.COLOR_BUFFER_BIT,de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(P),J=w.length>1;if(J)for(let me=0;me<w.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<w.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Pe=n.get(w[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,Q,i.NEAREST),a===!0&&(ye.length=0,ye.push(i.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ye.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<w.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Pe=n.get(w[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&a){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qe(P){return Math.min(s.maxSamples,P.samples)}function ae(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ie(P,w){let H=P.colorSpace,se=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ar&&H!==xi&&(ft.getTransfer(H)===_t?(se!==Xn||Q!==on)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",H)),w}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=pe,this.setTextureUnits=le,this.setTexture2D=ge,this.setTexture2DArray=Ie,this.setTexture3D=ke,this.setTextureCube=Me,this.rebindTextures=at,this.setupRenderTarget=B,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ae,this.dispose=z}function sv(i,e){function t(n,s=xi){let r,o=ft.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===to)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===no)return i.RGB;if(n===Xn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Ka||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===el||n===tl||n===nl||n===ao||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===ja)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ao)return r.COMPRESSED_RG11_EAC;if(n===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===lo||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,f=null,h=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new mu,p={},x=t.getContextAttributes(),b=null,_=null,E=[],S=[],v=new j,M=null,R=null,T=new Zt;T.viewport=new yt;let I=new Zt;I.viewport=new yt;let D=[T,I],N=new Ba,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=E[Z];return ge===void 0&&(ge=new Fs,E[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=E[Z];return ge===void 0&&(ge=new Fs,E[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=E[Z];return ge===void 0&&(ge=new Fs,E[Z]=ge),ge.getHandSpace()};function W(Z){let ge=S.indexOf(Z.inputSource);if(ge===-1)return;let Ie=E[ge];Ie!==void 0&&(Ie.update(Z.inputSource,Z.frame,c||o),Ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let ge=S[Z];ge!==null&&(S[Z]=null,E[Z].disconnect(ge))}F=null,z=null,g.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(b),d=null,h=null,f=null,s=null,_=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ke=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=x.stencil?si:$n,ke=x.stencil?is:Wn);let Oe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new fn(h.textureWidth,h.textureHeight,{format:Xn,type:on,depthTexture:new Vn(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let ge=0;ge<Z.removed.length;ge++){let Ie=Z.removed[ge],ke=S.indexOf(Ie);ke>=0&&(S[ke]=null,E[ke].disconnect(Ie))}for(let ge=0;ge<Z.added.length;ge++){let Ie=Z.added[ge],ke=S.indexOf(Ie);if(ke===-1){for(let Oe=0;Oe<E.length;Oe++)if(Oe>=S.length){S.push(Ie),ke=Oe;break}else if(S[Oe]===null){S[Oe]=Ie,ke=Oe;break}if(ke===-1)break}let Me=E[ke];Me&&Me.connect(Ie)}}function X(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,Ie=Z.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),N.near=I.near=T.near=ge,N.far=I.far=T.far=Ie,(F!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,z=N.far),N.layers.mask=Z.layers.mask|6,T.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ke=Z.parent,Me=N.cameras;X(N,ke);for(let Oe=0;Oe<Me.length;Oe++)X(Me[Oe],ke);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,N,ke)};function te(Z,ge,Ie){Ie===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(Ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=da*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return a},this.setFoveation=function(Z){a=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let pe=null;function le(Z,ge){if(u=ge.getViewerPose(c||o),m=ge,u!==null){let Ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ke=!1;Ie.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let Le=0;Le<Ie.length;Le++){let $e=Ie[Le],ut=null;if(d!==null)ut=d.getViewport($e);else{let he=f.getViewSubImage(h,$e);ut=he.viewport,Le===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let ee=D[Le];ee===void 0&&(ee=new Zt,ee.layers.enable(Le),ee.viewport=new yt,D[Le]=ee),ee.matrix.fromArray($e.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray($e.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ut.x,ut.y,ut.width,ut.height),Le===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push(ee)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Le=f.getDepthInformation(Ie[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,s.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<Ie.length;Le++){let $e=Ie[Le].camera;if($e){let ut=p[$e];ut||(ut=new kr,p[$e]=ut);let ee=f.getCameraImage($e);ut.sourceTexture=ee}}}}for(let Ie=0;Ie<E.length;Ie++){let ke=S[Ie],Me=E[Ie];ke!==null&&Me!==void 0&&Me.update(ke,ge,c||o)}pe&&pe(Z,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Ve=new Jf;Ve.setAnimationLoop(le),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}},av=new lt,rd=new Je;rd.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?a(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function a(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},r={};function o(x,b){let _=b.program;n.uniformBlockBinding(x,_,s[x.id])}function l(x,b){let _=s[x.id];_===void 0&&(m(x),_=a(x),s[x.id]=_,x.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(x,E);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function a(x){let b=i.createBuffer(),_=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],_=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=_.length;S<v;S++){let M=_[S];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)u(M[R],S,R,E);else u(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,_,E){if(h(x,b,_,E)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let T=v[R],I=y(T,!0);f(T,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,b,_){typeof x=="number"||typeof x=="boolean"?b[_]=x:x.isMatrix3?(b[_]=x.elements[0],b[_+1]=x.elements[1],b[_+2]=x.elements[2],b[_+3]=0,b[_+4]=x.elements[3],b[_+5]=x.elements[4],b[_+6]=x.elements[5],b[_+7]=0,b[_+8]=x.elements[6],b[_+9]=x.elements[7],b[_+10]=x.elements[8],b[_+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-_),_):x.toArray(b,_)}function h(x,b,_,E){let S=x.value,v=b+"_"+_;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let M=E[v],R=!1;for(let T=0;T<S.length;T++)d(S[T],M,T)===!0&&(R=!0);return R}return d(S,E,v)}function d(x,b,_){if(b[_]===void 0)return typeof x=="number"||typeof x=="boolean"?b[_]=x:ArrayBuffer.isView(x)?b[_]=x.slice():b[_]=x.clone(),!0;{let E=b[_];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let b=x.uniforms,_=0,E=16;for(let v=0,M=b.length;v<M;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let T=0,I=R.length;T<I;T++){let D=R[T],N=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[v])||Array.isArray(D.value),z=_;for(let k=0,$=N.length;k<$;k++){let X=N[k],te=y(X,F),pe=_%E,le=pe%te.boundary,Ve=pe+le;_+=le,Ve!==0&&E-Ve<te.storage&&(_+=E-Ve),k===0&&(z=_),_+=te.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let S=_%E;return S>0&&(_+=E-S),x.__size=_,x.__cache={},this}function y(x,b){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:l,dispose:p}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function hv(){return ri===null&&(ri=new Ai(uv,16,16,Fi,Sn),ri.name="DFG_LUT",ri.minFilter=Wt,ri.magFilter=Wt,ri.wrapS=Kn,ri.wrapT=Kn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var po=class{constructor(e={}){let{canvas:t=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=on}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([Ya,qa,Xa]),p=new Set([on,Wn,js,is,Ga,Va]),x=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,D=null,N=null,F=null,z=null;this._outputColorSpace=Yt;let W=0,k=0,$=null,X=-1,te=null,pe=new yt,le=new yt,Ve=null,Z=new Te(0),ge=0,Ie=t.width,ke=t.height,Me=1,Oe=null,mt=null,Le=new yt(0,0,Ie,ke),$e=new yt(0,0,Ie,ke),ut=!1,ee=new Ci,he=new xa,ce=!1,Ce=!1,fe=new lt,Ze=new L,Be=new yt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function B(){return $===null?Me:1}let C=n;function ye(A,O){return t.getContext(A,O)}let De,Qe,ae,xt,ie,Re,P,w,H,se,Q,de,xe,J,K,me,Pe,U,Y,re,ue,be,Se;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),C===null){let O="webgl2";if(C=ye(O,A),C===null)throw ye(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),We("WebGLRenderer: "+A.message),A}function Xe(){De=new bx(C),De.init(),ue=new sv(C,De),Qe=new hx(C,De,e,ue),ae=new nv(C,De),Qe.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),N=C.createFramebuffer(),F=C.createFramebuffer(),z=C.createFramebuffer(),xt=new wx(C),ie=new G_,Re=new iv(C,De,ae,ie,Qe,ue,xt),P=new Mx(T),w=new E0(C),be=new cx(C,w),H=new Sx(C,w,xt,be),se=new Ax(C,H,w,be,xt),U=new Tx(C,Qe,Re),K=new fx(ie),Q=new H_(T,P,De,Qe,be,K),de=new lv(T,ie),xe=new W_,J=new K_(De),Pe=new lx(T,P,ae,se,m,a),me=new tv(T,se,Qe),Se=new cv(C,xt,Qe,ae),Y=new ux(C,De,xt),re=new Ex(C,De,xt),xt.programs=Q.programs,T.capabilities=Qe,T.extensions=De,T.properties=ie,T.renderLists=xe,T.shadowMap=me,T.state=ae,T.info=xt}y!==on&&(R=new Cx(y,t.width,t.height,l,s,r));let oe=new gu(T,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=De.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=De.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){A===void 0||A===Me||(Me=A,this.setSize(Ie,ke,!1))},this.getSize=function(A){return A.set(Ie,ke)},this.setSize=function(A,O,q=!0){if(oe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=A,ke=O,t.width=Math.floor(A*Me),t.height=Math.floor(O*Me),q===!0&&(t.style.width=A+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Ie*Me,ke*Me).floor()},this.setDrawingBufferSize=function(A,O,q){Ie=A,ke=O,Me=q,t.width=Math.floor(A*q),t.height=Math.floor(O*q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===on){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,O,q,G){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,O,q,G),ae.viewport(pe.copy(Le).multiplyScalar(B()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,O,q,G){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,O,q,G),ae.scissor(le.copy($e).multiplyScalar(B()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(A){ae.setScissorTest(ut=A)},this.setOpaqueSort=function(A){Oe=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,q=!0){let G=0;if(A){let V=!1;if($!==null){let _e=$.texture.format;V=g.has(_e)}if(V){let _e=$.texture.type,Ne=p.has(_e),ve=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Ge=ve.r,Ye=ve.g,ht=ve.b;Ne?(x[0]=Ge,x[1]=Ye,x[2]=ht,x[3]=Ae,C.clearBufferuiv(C.COLOR,0,x)):(b[0]=Ge,b[1]=Ye,b[2]=ht,b[3]=Ae,C.clearBufferiv(C.COLOR,0,b))}else G|=C.COLOR_BUFFER_BIT}O&&(G|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Pe.dispose(),xe.dispose(),J.dispose(),Re.dispose(),ie.dispose(),P.dispose(),se.dispose(),H.dispose(),be.dispose(),Se.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",zu),oe.removeEventListener("sessionend",ku),zi.stop()};function je(A){A.preventDefault(),Ir("WebGLRenderer: Context Lost."),I=!0}function ze(){Ir("WebGLRenderer: Context Restored."),I=!1;let A=xt.autoReset,O=me.enabled,q=me.autoUpdate,G=me.needsUpdate,V=me.type;Xe(),xt.autoReset=A,me.enabled=O,me.autoUpdate=q,me.needsUpdate=G,me.type=V}function Ee(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let O=A.target;O.removeEventListener("dispose",nt),Dt(O)}function Dt(A){Dn(A),ie.remove(A)}function Dn(A){let O=ie.get(A).programs;O!==void 0&&(O.forEach(function(q){Q.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,G,V,_e){O===null&&(O=tt);let Ne=V.isMesh&&V.matrixWorld.determinantAffine()<0,ve=op(A,O,q,G,V);ae.setMaterial(G,Ne);let Ae=q.index,Ge=1;if(G.wireframe===!0){if(Ae=H.getWireframeAttribute(q),Ae===void 0)return;Ge=2}let Ye=q.drawRange,ht=q.attributes.position,Fe=Ye.start*Ge,ct=(Ye.start+Ye.count)*Ge;_e!==null&&(Fe=Math.max(Fe,_e.start*Ge),ct=Math.min(ct,(_e.start+_e.count)*Ge)),Ae!==null?(Fe=Math.max(Fe,0),ct=Math.min(ct,Ae.count)):ht!=null&&(Fe=Math.max(Fe,0),ct=Math.min(ct,ht.count));let Ct=ct-Fe;if(Ct<0||Ct===1/0)return;be.setup(V,G,ve,q,Ae);let bt,Mt=Y;if(Ae!==null&&(bt=w.get(Ae),Mt=re,Mt.setIndex(bt)),V.isMesh)G.wireframe===!0?(ae.setLineWidth(G.wireframeLinewidth*B()),Mt.setMode(C.LINES)):Mt.setMode(C.TRIANGLES);else if(V.isLine){let Qt=G.linewidth;Qt===void 0&&(Qt=1),ae.setLineWidth(Qt*B()),V.isLineSegments?Mt.setMode(C.LINES):V.isLineLoop?Mt.setMode(C.LINE_LOOP):Mt.setMode(C.LINE_STRIP)}else V.isPoints?Mt.setMode(C.POINTS):V.isSprite&&Mt.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Qt=V._multiDrawStarts,Ue=V._multiDrawCounts,cn=V._multiDrawCount,gt=Ae?w.get(Ae).bytesPerElement:1,ki=ie.get(G).currentProgram.getUniforms();for(let jt=0;jt<cn;jt++)ki.setValue(C,"_gl_DrawID",jt),Mt.render(Qt[jt]/gt,Ue[jt])}else if(V.isInstancedMesh)Mt.renderInstances(Fe,Ct,V.count);else if(q.isInstancedBufferGeometry){let Qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ue=Math.min(q.instanceCount,Qt);Mt.renderInstances(Fe,Ct,Ue)}else Mt.render(Fe,Ct)};function Bu(A,O,q,G){D!==null&&A.isNodeMaterial&&D.setObject(G,A),ce===!0&&K.setState(A,q,!1),A.transparent===!0&&A.side===zt&&A.forceSinglePass===!1?(A.side=Bt,A.needsUpdate=!0,dr(A,O,G),A.side=Ni,A.needsUpdate=!0,dr(A,O,G),A.side=zt):dr(A,O,G)}this.compile=function(A,O,q=null){q===null&&(q=A),D!==null&&D.renderStart(A,O,q),S=J.get(q),S.init(O),M.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ce),ce===!0&&K.setGlobalState(this.clippingPlanes,O),D!==null&&me.render(S.state.shadowsArray,q,O);let G=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){let ve=_e[Ne];Bu(ve,q,O,V),G.add(ve)}else Bu(_e,q,O,V),G.add(_e)}),S=M.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(A,O,q=null){let G=this.compile(A,O,q);return new Promise(V=>{function _e(){if(G.forEach(function(Ne){let Ae=ie.get(Ne).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Ne)}),G.size===0){V(A);return}setTimeout(_e,10)}De.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Wl=null;function sp(A){Wl&&Wl(A)}function zu(){zi.stop()}function ku(){zi.start()}let zi=new Jf;zi.setAnimationLoop(sp),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(A){Wl=A,oe.setAnimationLoop(A),A===null?zi.stop():zi.start()},oe.addEventListener("sessionstart",zu),oe.addEventListener("sessionend",ku),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,O);let q=oe.enabled===!0&&oe.isPresenting===!0,G=R!==null&&($===null||q)&&R.begin(T,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,O,$),S=J.get(A,M.length),S.init(O),S.state.textureUnits=Re.getTextureUnits(),M.push(S),fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?he.setFromArrayCamera(O):ee.setFromProjectionMatrix(fe,Tn,O.reversedDepth),Ce=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ce),E=xe.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&Xl(Ne,O,-1/0,T.sortObjects)}Xl(A,O,0,T.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Oe,mt),at=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,at&&Pe.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ce===!0&&K.beginShadows();let V=S.state.shadowsArray;if(me.render(V,A,O),ce===!0&&K.endShadows(),(G&&R.hasRenderPass())===!1){let Ne=E.opaque,ve=E.transmissive;if(S.setupLights(),O.isArrayCamera){let Ae=O.cameras;if(ve.length>0)for(let Ge=0,Ye=Ae.length;Ge<Ye;Ge++){let ht=Ae[Ge];Gu(Ne,ve,A,ht)}at&&Pe.render(A);for(let Ge=0,Ye=Ae.length;Ge<Ye;Ge++){let ht=Ae[Ge];Hu(E,A,ht,ht.viewport)}}else ve.length>0&&Gu(Ne,ve,A,O),at&&Pe.render(A),Hu(E,A,O)}$!==null&&k===0&&(Re.updateMultisampleRenderTarget($),Re.updateRenderTargetMipmap($)),G&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,O),be.resetDefaultState(),X=-1,te=null,M.pop(),M.length>0?(S=M[M.length-1],Re.setTextureUnits(S.state.textureUnits),ce===!0&&K.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,D!==null&&D.renderEnd()};function Xl(A,O,q,G){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ne=O.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(Ne)){G&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let ve=se.update(A),Ae=A.material;Ae.visible&&E.push(A,ve,Ae,q,Be.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ne=O.isArrayCamera?he:ee;if(!A.frustumCulled||A.intersectsFrustum(Ne)){let ve=se.update(A),Ae=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Be.copy(ve.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){let Ge=ve.groups;for(let Ye=0,ht=Ge.length;Ye<ht;Ye++){let Fe=Ge[Ye],ct=Ae[Fe.materialIndex];ct&&ct.visible&&E.push(A,ve,ct,q,Be.z,Fe,O)}}else Ae.visible&&E.push(A,ve,Ae,q,Be.z,null,O)}}}let _e=A.children;for(let Ne=0,ve=_e.length;Ne<ve;Ne++)Xl(_e[Ne],O,q,G)}function Hu(A,O,q,G){let{opaque:V,transmissive:_e,transparent:Ne}=A;S.setupLightsView(q),ce===!0&&K.setGlobalState(T.clippingPlanes,q),G&&ae.viewport(pe.copy(G)),V.length>0&&Mo(V,O,q),_e.length>0&&Mo(_e,O,q),Ne.length>0&&Mo(Ne,O,q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Gu(A,O,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Fe=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new fn(1,1,{generateMipmaps:!0,type:Fe?Sn:on,minFilter:ii,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let _e=S.state.transmissionRenderTarget[G.id],Ne=G.viewport||pe;_e.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let ve=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(_e),T.getClearColor(Z),ge=T.getClearAlpha(),ge<1&&T.setClearColor(16777215,.5),T.clear(),at&&Pe.render(q);let Ye=T.toneMapping;T.toneMapping=ni;let ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ce===!0&&K.setGlobalState(T.clippingPlanes,G),Mo(A,q,G),Re.updateMultisampleRenderTarget(_e),Re.updateRenderTargetMipmap(_e),De.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ct=0,Ct=O.length;ct<Ct;ct++){let bt=O[ct],{object:Mt,geometry:Qt,material:Ue,group:cn}=bt;if(Ue.side===zt&&Mt.layers.test(G.layers)){let gt=Ue.side;Ue.side=Bt,Ue.needsUpdate=!0,Vu(Mt,q,G,Qt,Ue,cn),Ue.side=gt,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Re.updateMultisampleRenderTarget(_e),Re.updateRenderTargetMipmap(_e))}T.setRenderTarget(ve,Ae,Ge),T.setClearColor(Z,ge),ht!==void 0&&(G.viewport=ht),T.toneMapping=Ye}function Mo(A,O,q){let G=O.isScene===!0?O.overrideMaterial:null;for(let V=0,_e=A.length;V<_e;V++){let Ne=A[V],{object:ve,geometry:Ae,group:Ge}=Ne,Ye=Ne.material;Ye.allowOverride===!0&&G!==null&&(Ye=G),ve.layers.test(q.layers)&&Vu(ve,O,q,Ae,Ye,Ge)}}function Vu(A,O,q,G,V,_e){D!==null&&V.isNodeMaterial&&D.setObject(A,V),A.onBeforeRender(T,O,q,G,V,_e),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(T,O,q,G,A,_e),V.transparent===!0&&V.side===zt&&V.forceSinglePass===!1?(V.side=Bt,V.needsUpdate=!0,T.renderBufferDirect(q,O,G,V,A,_e),V.side=Ni,V.needsUpdate=!0,T.renderBufferDirect(q,O,G,V,A,_e),V.side=zt):T.renderBufferDirect(q,O,G,V,A,_e),A.onAfterRender(T,O,q,G,V,_e)}function Wu(A){let O=0;for(let q of A)q.texture!==null&&O++;return O}function dr(A,O,q){O.isScene!==!0&&(O=tt);let G=ie.get(A),V=S.state.lights,_e=S.state.shadowsArray,Ne=V.state.version,ve=Q.getParameters(A,V.state,_e,O,q,S.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(ve),Ge=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=P.get(A.envMap||G.environment,Ye),G.envMapRotation=G.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",nt),Ge=new Map,G.programs=Ge,G.programVariants=new Map);let ht=Ge.get(Ae);if(ht!==void 0){if(G.currentProgram===ht&&G.lightsStateVersion===Ne)return qu(A,ve),ht}else ve.uniforms=Q.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,q,ve),A.onBeforeCompile(ve,T),ht=Q.acquireProgram(ve,Ae),Ge.set(Ae,ht),G.uniforms=ve.uniforms;let Fe=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=K.uniform),qu(A,ve),G.needsLights=lp(A),G.lightsStateVersion=Ne,G.needsLights&&(Fe.ambientLightColor.value=V.state.ambient,Fe.sunLights.value=V.state.sun,Fe.sunLightShadows.value=V.state.sunShadow,Fe.directionalLights.value=V.state.directional,Fe.directionalLightShadows.value=V.state.directionalShadow,Fe.spotLights.value=V.state.spot,Fe.spotLightShadows.value=V.state.spotShadow,Fe.rectAreaLights.value=V.state.rectArea,Fe.ltc_1.value=V.state.rectAreaLTC1,Fe.ltc_2.value=V.state.rectAreaLTC2,Fe.pointLights.value=V.state.point,Fe.pointLightShadows.value=V.state.pointShadow,Fe.hemisphereLights.value=V.state.hemi,Fe.sunShadowMatrix.value=V.state.sunShadowMatrix,Fe.sunShadowCascade.value=V.state.sunShadowCascade,Fe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Fe.spotLightMatrix.value=V.state.spotLightMatrix,Fe.spotLightMap.value=V.state.spotLightMap,Fe.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Wu(S.state.lightProbeGridArray),G.currentProgram=ht,G.uniformsList=null,ht}function rp(A,O,q,G,V){let _e=ie.get(A),Ne=_e.currentProgram.id+","+G+","+V,ve=_e.programVariants.get(Ne);return ve===void 0?(ve=dr(A,O,q),_e.programVariants.set(Ne,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=V),ve}function Xu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function qu(A,O){let q=ie.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function op(A,O,q,G,V){O.isScene!==!0&&(O=tt),Re.resetTextureUnits();let _e=O.fog,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,ve=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ft.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ge=P.get(G.envMap||Ne,Ae),Ye=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ht=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,Ct=!!q.morphAttributes.color,bt=ni;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(bt=T.toneMapping);let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qt=Mt!==void 0?Mt.length:0,Ue=ie.get(G),cn=S.state.lights;if(ce===!0&&(Ce===!0||A!==te)){let St=A===te&&G.id===X;K.setState(G,A,St)}let gt=!1,ki=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==cn.state.version||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==Ge||G.fog===!0&&Ue.fog!==_e||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==ht||Ue.morphTargets!==Fe||Ue.morphNormals!==ct||Ue.morphColors!==Ct||Ue.morphTargetsCount!==Qt||Ue.numLightProbeGrids!==Wu(S.state.lightProbeGridArray)?gt=!0:(Ue.outputColorSpace!==ve||Ue.toneMapping!==bt)&&(ki=!0):(gt=!0,Ue.__version=G.version);let jt=Ue.currentProgram;(gt===!0||ki===!0)&&(jt=ki===!0?rp(G,O,V,ve,bt):dr(G,O,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,jt,Ue));let bo=!1,bi=!1,Hi=!1,pt=jt.getUniforms(),Vt=Ue.uniforms;if(ae.useProgram(jt.program)&&(bo=!0,bi=!0,Hi=!0),G.id!==X&&(X=G.id,bi=!0),bo||te!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(C,"projectionMatrix",A.projectionMatrix),pt.setValue(C,"viewMatrix",A.matrixWorldInverse);let Ot=pt.map.cameraPosition;Ot!==void 0&&Ot.setValue(C,Ze.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&pt.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pt.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,bi=!0,Hi=!0)}if(Ue.needsLights&&(cn.state.sunShadowMap.length>0&&pt.setValue(C,"sunShadowMap",cn.state.sunShadowMap,Re),cn.state.directionalShadowMap.length>0&&pt.setValue(C,"directionalShadowMap",cn.state.directionalShadowMap,Re),cn.state.spotShadowMap.length>0&&pt.setValue(C,"spotShadowMap",cn.state.spotShadowMap,Re),cn.state.pointShadowMap.length>0&&pt.setValue(C,"pointShadowMap",cn.state.pointShadowMap,Re)),V.isSkinnedMesh){pt.setOptional(C,V,"bindMatrix"),pt.setOptional(C,V,"bindMatrixInverse");let St=V.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),pt.setValue(C,"boneTexture",St.boneTexture,Re))}V.isBatchedMesh&&(pt.setOptional(C,V,"batchingTexture"),pt.setValue(C,"batchingTexture",V._matricesTexture,Re),pt.setOptional(C,V,"batchingIdTexture"),pt.setValue(C,"batchingIdTexture",V._indirectTexture,Re),pt.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&pt.setValue(C,"batchingColorTexture",V._colorsTexture,Re));let Nn=q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&U.update(V,q,jt),(bi||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,pt.setValue(C,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=hv()),bi){if(pt.setValue(C,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&ap(Vt,Hi),_e&&G.fog===!0&&de.refreshFogUniforms(Vt,_e),de.refreshMaterialUniforms(Vt,G,Me,ke,S.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let St=_,Ot=0;for(let Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(St.textures[Ot]=Yn.texture,St.min[Ot]=Yn.boundingBox.min,St.max[Ot]=Yn.boundingBox.max,St.resolution[Ot]=Yn.resolution,St.intensity[Ot]=Yn.intensity,Ot++);for(let Yn in St)St[Yn].length=Ot;Vt.probesSH.value=St.textures,Vt.probesMin.value=St.min,Vt.probesMax.value=St.max,Vt.probesResolution.value=St.resolution,Vt.probesIntensity.value=St.intensity}er.upload(C,Xu(Ue),Vt,Re)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(er.upload(C,Xu(Ue),Vt,Re),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pt.setValue(C,"center",V.center),pt.setValue(C,"modelViewMatrix",V.modelViewMatrix),pt.setValue(C,"normalMatrix",V.normalMatrix),pt.setValue(C,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let Ot=0,Yn=St.length;Ot<Yn;Ot++){let Zu=St[Ot];Se.update(Zu,jt),Se.bind(Zu,jt)}}return jt}function ap(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function lp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,O,q){let G=ie.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ie.get(A.texture).__webglTexture=O,ie.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let q=ie.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,q=0){$=A,W=O,k=q;let G=null,V=!1,_e=!1;if(A){let ve=ie.get(A);if(ve.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(C.FRAMEBUFFER,ve.__webglFramebuffer),pe.copy(A.viewport),le.copy(A.scissor),Ve=A.scissorTest,ae.viewport(pe),ae.scissor(le),ae.setScissorTest(Ve),X=-1;return}else if(ve.__webglFramebuffer===void 0)Re.setupRenderTarget(A);else if(ve.__hasExternalTextures)Re.rebindTextures(A,ie.get(A.texture).__webglTexture,ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(ve.__boundDepthTexture!==Ye){if(Ye!==null&&ie.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Ge=ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?G=Ge[O][q]:G=Ge[O],V=!0):A.samples>0&&Re.useMultisampledRTT(A)===!1?G=ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[q]:G=Ge,pe.copy(A.viewport),le.copy(A.scissor),Ve=A.scissorTest}else pe.copy(Le).multiplyScalar(Me).round(),le.copy($e).multiplyScalar(Me).round(),Ve=ut;if(q!==0&&(G=N),ae.bindFramebuffer(C.FRAMEBUFFER,G)&&ae.drawBuffers(A,G),ae.viewport(pe),ae.scissor(le),ae.setScissorTest(Ve),V){let ve=ie.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(_e){let ve=O;for(let Ae=0;Ae<A.textures.length;Ae++){let Ge=ie.get(A.textures[Ae]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ae,Ge.__webglTexture,q,ve)}}else if(A!==null&&q!==0){let ve=ie.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ve.__webglTexture,q)}X=-1};function Yu(A){let O=ie.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Qe.textureFormatReadable(A.format),O.__typeReadable=Qe.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,q,G,V,_e,Ne,ve=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Ge=ae.getBoundFramebuffer(C.READ_FRAMEBUFFER);ae.bindFramebuffer(C.READ_FRAMEBUFFER,Ae);try{let Ye=A.textures[ve],ht=Ye.format,Fe=Ye.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve);let ct=Yu(Ye);if(ct.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-G&&q>=0&&q<=A.height-V&&C.readPixels(O,q,G,V,ue.convert(ht),ue.convert(Fe),_e)}finally{ae.bindFramebuffer(C.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,O,q,G,V,_e,Ne,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(O>=0&&O<=A.width-G&&q>=0&&q<=A.height-V){let Ge=ae.getBoundFramebuffer(C.READ_FRAMEBUFFER);ae.bindFramebuffer(C.READ_FRAMEBUFFER,Ae);let Ye=A.textures[ve],ht=Ye.format,Fe=Ye.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ve);let ct=Yu(Ye);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(O,q,G,V,ue.convert(ht),ue.convert(Fe),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(C.READ_FRAMEBUFFER,Ge);let bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await mf(C,bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ct),C.deleteSync(bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,q=0){let G=Math.pow(2,-q),V=Math.floor(A.image.width*G),_e=Math.floor(A.image.height*G),Ne=O!==null?O.x:0,ve=O!==null?O.y:0;Re.setTexture2D(A,0),ae.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,Ne,ve,V,_e),ae.unbindTexture()},this.copyTextureToTexture=function(A,O,q=null,G=null,V=0,_e=0){let Ne,ve,Ae,Ge,Ye,ht,Fe,ct,Ct,bt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(q!==null)Ne=q.max.x-q.min.x,ve=q.max.y-q.min.y,Ae=q.isBox3?q.max.z-q.min.z:1,Ge=q.min.x,Ye=q.min.y,ht=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-V);Ne=Math.floor(A.width*pt),ve=Math.floor(A.height*pt),A.isDataArrayTexture?Ae=bt.depth:A.isData3DTexture?Ae=Math.floor(bt.depth*pt):Ae=1,Ge=0,Ye=0,ht=0}G!==null?(Fe=G.x,ct=G.y,Ct=G.z):(Fe=0,ct=0,Ct=0);let Mt=ue.convert(O.format),Qt=ue.convert(O.type),Ue;O.isData3DTexture?(Re.setTexture3D(O,0),Ue=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Re.setTexture2DArray(O,0),Ue=C.TEXTURE_2D_ARRAY):(Re.setTexture2D(O,0),Ue=C.TEXTURE_2D),ae.activeTexture(C.TEXTURE0),ae.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),ae.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ae.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=ae.getParameter(C.UNPACK_ROW_LENGTH),gt=ae.getParameter(C.UNPACK_IMAGE_HEIGHT),ki=ae.getParameter(C.UNPACK_SKIP_PIXELS),jt=ae.getParameter(C.UNPACK_SKIP_ROWS),bo=ae.getParameter(C.UNPACK_SKIP_IMAGES);ae.pixelStorei(C.UNPACK_ROW_LENGTH,bt.width),ae.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bt.height),ae.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),ae.pixelStorei(C.UNPACK_SKIP_ROWS,Ye),ae.pixelStorei(C.UNPACK_SKIP_IMAGES,ht);let bi=A.isDataArrayTexture||A.isData3DTexture,Hi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let pt=ie.get(A),Vt=ie.get(O),Nn=ie.get(pt.__renderTarget),St=ie.get(Vt.__renderTarget);ae.bindFramebuffer(C.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<Ae;Ot++)bi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ie.get(A).__webglTexture,V,ht+Ot),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ie.get(O).__webglTexture,_e,Ct+Ot)),C.blitFramebuffer(Ge,Ye,Ge+Ne,Ye+ve,Fe,ct,Fe+Ne,ct+ve,C.DEPTH_BUFFER_BIT,C.NEAREST);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||ie.has(A)){let pt=ie.get(A),Vt=ie.get(O);ae.bindFramebuffer(C.READ_FRAMEBUFFER,F),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let Nn=0;Nn<Ae;Nn++)bi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pt.__webglTexture,V,ht+Nn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pt.__webglTexture,V),Hi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Vt.__webglTexture,_e,Ct+Nn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Vt.__webglTexture,_e),V!==0?C.blitFramebuffer(Ge,Ye,Ge+Ne,Ye+ve,Fe,ct,Fe+Ne,ct+ve,C.COLOR_BUFFER_BIT,C.NEAREST):Hi?C.copyTexSubImage3D(Ue,_e,Fe,ct,Ct+Nn,Ge,Ye,Ne,ve):C.copyTexSubImage2D(Ue,_e,Fe,ct,Ge,Ye,Ne,ve);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Hi?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Ue,_e,Fe,ct,Ct,Ne,ve,Ae,Mt,Qt,bt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ue,_e,Fe,ct,Ct,bt.width,bt.height,Ae,Mt,bt.data):C.texSubImage3D(Ue,_e,Fe,ct,Ct,Ne,ve,Ae,Mt,Qt,bt):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,Fe,ct,Ne,ve,Mt,Qt,bt.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,Fe,ct,bt.width,bt.height,Mt,bt.data):C.texSubImage2D(C.TEXTURE_2D,_e,Fe,ct,Ne,ve,Mt,Qt,bt);ae.pixelStorei(C.UNPACK_ROW_LENGTH,cn),ae.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gt),ae.pixelStorei(C.UNPACK_SKIP_PIXELS,ki),ae.pixelStorei(C.UNPACK_SKIP_ROWS,jt),ae.pixelStorei(C.UNPACK_SKIP_IMAGES,bo),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&C.generateMipmap(Ue),ae.unbindTexture()},this.initRenderTarget=function(A){ie.get(A).__webglFramebuffer===void 0&&Re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Re.setTextureCube(A,0):A.isData3DTexture?Re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Re.setTexture2DArray(A,0):Re.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){W=0,k=0,$=null,ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function rs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new dt;a.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in r){let f=od(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][h]);let m=od(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(m)}}}return a}function od(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?mn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),l=new vt(o,t,n),a=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let y=u.getComponent(h,m);l.setComponent(h+f,m,y)}}else o.set(u.array,a);a+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var fv=new Float64Array(1),xb=new Int32Array(fv.buffer);var mo=new L;function In(i,e,t,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;mo.copy(e),mo[n]=0,mo.normalize();let c=.5*o/(o+l),u=1-mo.angleTo(i)/a;return Math.sign(mo[t])===1?u*c:l/(o+l)+c+c*(1-u)}var Ll=class i extends pn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,y=new L,g=.5/o;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(a.fromArray(f,p),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(a.x)+c.x*r,f[p+1]=u.y*Math.sign(a.y)+c.y*r,f[p+2]=u.z*Math.sign(a.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:y.set(1,0,0),d[x+0]=In(y,c,"z","y",r,n),d[x+1]=1-In(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[x+0]=1-In(y,c,"z","y",r,n),d[x+1]=1-In(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[x+0]=1-In(y,c,"x","z",r,e),d[x+1]=In(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[x+0]=1-In(y,c,"x","z",r,e),d[x+1]=1-In(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[x+0]=1-In(y,c,"x","y",r,e),d[x+1]=1-In(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[x+0]=In(y,c,"x","y",r,e),d[x+1]=1-In(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ne=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Dl=new Te,dv=new lt,pv=new nn,mv=new Lt,gv=new L,xv=new L,et=class{parts=[];surf=0;as(e){return this.surf=e,this}add(e,t,n=0,s=0,r=0,{s:o=1,sx:l=o,sy:a=o,sz:c=o,rx:u=0,ry:f=0,rz:h=0}={}){let d=e.index?e.toNonIndexed():e.clone();for(let m of Object.keys(d.attributes))["position","normal","color"].includes(m)||d.deleteAttribute(m);if(!d.attributes.color){Dl.set(t);let m=d.attributes.position.count,y=new Float32Array(m*3);for(let g=0;g<m;g++)y.set([Dl.r,Dl.g,Dl.b],g*3);d.setAttribute("color",new vt(y,3))}return d.setAttribute("surf",new vt(new Float32Array(d.attributes.position.count).fill(this.surf),1)),d.applyMatrix4(dv.compose(gv.set(n,s,r),mv.setFromEuler(pv.set(u,f,h)),xv.set(l,a,c))),this.parts.push(d),this}box(e,t,n,s,r,o,l,a){return this.add(new pn(t,n,s),e,r,o,l,a)}soft(e,t,n,s,r,o,l,a,c){return this.add(new Ll(t,n,s,3,r),e,o,l,a,c)}tube(e,t,n,s,r,o,l,a,c=20){return this.add(new Ut(t,n,s,c),e,r,o,l,a==="x"?{rz:-Math.PI/2}:a==="z"?{rx:Math.PI/2}:{})}ball(e,t,n,s,r,o,l=1){return this.add(new ti(t,l),e,n,s,r,o)}roof(e,t,n,s,r,o,l){let a=new Jt([new j(-s/2,0),new j(s/2,0),new j(0,n)]),c=new rn(a,{depth:t,bevelEnabled:!1});return c.translate(0,0,-t/2),this.add(c,e,r,o,l,{ry:Math.PI/2})}mesh(e,t=!0){if(!this.parts.length)return new Xt;let n=new rt(rs(this.parts),e);return this.parts.forEach(s=>s.dispose()),this.parts=[],n.castShadow=n.receiveShadow=t,n}};var sr={uGemAt:{value:new L},uGemTurn:{value:0},uGemC:{value:new Te(0,0,0)}},Kt={time:{value:0},scroll:{value:0},high:{value:new Te},low:{value:new Te}};function _v(){let e=(a,c)=>{let u=new Float32Array(a*a);for(let f=0;f<u.length;f++)u[f]=ne(f*1.37+c*91.7);return u},t=(a,c)=>{let u=e(a,c),f=new Float32Array(256*256),h=a/256,d=m=>m*m*(3-2*m);for(let m=0;m<256;m++)for(let y=0;y<256;y++){let g=y*h,p=m*h,x=g|0,b=p|0,_=d(g-x),E=d(p-b),S=(x+1)%a,v=(b+1)%a,M=u[b*a+x],R=u[b*a+S],T=u[v*a+x],I=u[v*a+S];f[m*256+y]=M+(R-M)*_+(T-M)*E+(M-R-T+I)*_*E}return f},n=(a,c)=>{let u=new Float32Array(65536),f=.5,h=0;a.forEach((y,g)=>{let p=t(y,c+g);for(let x=0;x<u.length;x++)u[x]+=p[x]*f;h+=f,f*=.55});let d=1e9,m=-1e9;for(let y of u)d=Math.min(d,y),m=Math.max(m,y);return u.map(y=>(y-d)/(m-d))},s=n([4,8,16,32,64],1),r=n([16,32,64,128],11),o=new Uint8Array(256*256*4);for(let a=0;a<256;a++)for(let c=0;c<256;c++){let u=a*256+c,f=r[a*256+(c+1)%256]-r[a*256+(c+256-1)%256],h=r[(a+1)%256*256+c]-r[(a+256-1)%256*256+c];o[u*4]=s[u]*255,o[u*4+1]=r[u]*255,o[u*4+2]=Math.max(0,Math.min(255,127.5+f*500)),o[u*4+3]=Math.max(0,Math.min(255,127.5+h*500))}let l=new Ai(o,256,256);return l.wrapS=l.wrapT=Ls,l.magFilter=Wt,l.minFilter=ii,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var qn=_v();function ad(i,e=256,t=256){let n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0});i(s,e,t);let r=s.getImageData(0,0,e,t).data,o=new Uint8Array(r.length);for(let a=0;a<t;a++)for(let c=0;c<e;c++){let u=(a*e+c)*4,f=((t-1-a)*e+c)*4,h=r[u+3]<20;for(let d=0;d<3;d++)o[f+d]=h?175:r[u+d];o[f+3]=r[u+3]}let l=new Ai(o,e,t);return l.colorSpace=Yt,l.magFilter=Wt,l.minFilter=ii,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var ld=i=>{let e=Math.round(i*255);return`rgb(${e},${e},${e})`},cd=ad((i,e,t)=>{for(let n=0;n<120;n++){let s=ne(n)*6.28,r=Math.sqrt(ne(n+50))*88,o=e*.54+Math.cos(s)*r,l=t*.46+Math.sin(s)*r,a=11+ne(n+9)*11;i.save(),i.translate(o,l),i.rotate(ne(n+31)*6.28),i.fillStyle=ld(.62+n/120*.3+ne(n+4)*.08),i.beginPath(),i.moveTo(-a,0),i.quadraticCurveTo(0,-a*.72,a,0),i.quadraticCurveTo(0,a*.72,-a,0),i.fill(),i.restore()}i.fillStyle="#fff",i.fillRect(0,t-24,24,24)}),ud=ad((i,e,t)=>{i.lineCap="round";let n=(s,r,o,l,a)=>{for(let c=0;c<l;c+=2.6){let u=s+Math.sin(o)*c,f=r-Math.cos(o)*c,h=(1-c/l)*15+6;for(let d of[-1,1])i.strokeStyle=ld(a+ne(c+s+d)*.2),i.lineWidth=2.6,i.beginPath(),i.moveTo(u,f),i.lineTo(u+Math.sin(o+d*.85)*h,f-Math.cos(o+d*.85)*h),i.stroke()}};for(let s=0;s<9;s++){let r=t*.9-s*21,o=(1-s/10)*100+18;for(let l of[-1,1])n(e/2,r,l*1.02,o,.52+s*.02)}n(e/2,t*.96,0,t*.9,.68),i.fillStyle="#fff",i.fillRect(0,t-24,24,24)}),Ke=0,rr=1,os=2,It=3,_i=4,go=5,Pn=6,or=7,hd=8,Bi=9,vv=`
  vec3 an = abs(vLN); vec2 q = an.y > 0.86 ? vLP.xz : an.x > an.z ? vLP.zy : vLP.xy;
  vec4 nA = texture2D(uNoise, q * 0.07 + vLP.z * 0.013), nB = texture2D(uNoise, q * 0.43);
  float bump = 0.0, k = floor(vSurf + 0.5); vec3 c0 = diffuseColor.rgb;
  c0 *= 0.9 + 0.2 * nA.r;
  if (k == 1.0 || k == 4.0 || k == 8.0) {
    vec2 size = k == 1.0 ? vec2(0.34, 0.125) : k == 4.0 ? vec2(0.72, 0.36) : vec2(1.0, 0.75);
    vec2 b = q / size; float row = floor(b.y); b.x += 0.5 * mod(row, 2.0);
    float fade = 1.0 - smoothstep(0.25, 0.8, max(fwidth(b.x), fwidth(b.y)));
    vec2 f = fract(b), e = (0.5 - abs(f - 0.5)) * size; float gap = k == 1.0 ? 0.014 : 0.018;
    float solid = smoothstep(gap * 0.4, gap * 1.6, min(e.x, e.y));
    float r = fract(sin(dot(floor(b), vec2(12.98, 78.2))) * 43758.5);
    vec3 tone = c0 * (0.8 + 0.36 * r + 0.14 * (nB.g - 0.5));
    c0 = mix(c0, mix(k == 1.0 ? mix(c0, vec3(0.62, 0.57, 0.5), 0.6) : c0 * 0.55, tone, solid), fade);
    bump = (solid * 0.016 + nB.g * 0.008) * fade;
  } else if (k == 2.0) {
    vec2 b = vec2(q.x / 0.3, q.y / 0.2); float row = floor(b.y); b.x += 0.5 * mod(row, 2.0);
    float fade = 1.0 - smoothstep(0.25, 0.8, max(fwidth(b.x), fwidth(b.y)));
    vec2 f = fract(b); float lip = smoothstep(0.0, 0.22, f.y - 0.18 * pow(abs(f.x - 0.5) * 2.0, 3.0)), r = fract(sin(dot(floor(b), vec2(41.3, 17.1))) * 9871.3);
    c0 = mix(c0, c0 * (0.72 + 0.42 * r) * (0.55 + 0.45 * lip) * (1.0 - 0.3 * smoothstep(0.42, 0.5, abs(f.x - 0.5))), fade);
    bump = (1.0 - f.y) * 0.03 * lip * fade;
  } else if (k == 3.0 || k == 5.0) {
    vec2 w = k == 3.0 ? q : q.yx; float b = w.x / 0.3, f = fract(b), fade = 1.0 - smoothstep(0.3, 0.9, fwidth(b));
    float r = fract(sin(floor(b) * 91.7) * 4371.1), grain = texture2D(uNoise, vec2(w.x * 1.7, w.y * 0.12 + r)).g, groove = smoothstep(0.0, 0.09, min(f, 1.0 - f));
    c0 *= mix(1.0, (0.78 + 0.3 * r) * (0.8 + 0.4 * grain) * (0.45 + 0.55 * groove), fade); bump = (groove * 0.018 + grain * 0.012) * fade;
  } else if (k == 6.0) {
    float g = texture2D(uNoise, vec2(q.x * 0.9, q.y * 0.2)).g * 0.6 + texture2D(uNoise, vLP.xz * 0.5 + vLP.y * 0.1).g * 0.4;
    c0 *= 0.55 + 0.9 * g; bump = g * 0.07;
  } else if (k == 7.0) {
    float g = nB.g * 0.6 + texture2D(uNoise, q * 0.19).r * 0.7; c0 *= 0.62 + 0.62 * g;
    c0 = mix(c0, vec3(0.2, 0.27, 0.09), smoothstep(0.45, 0.95, vLN.y) * smoothstep(0.5, 0.75, nA.r) * 0.45); bump = g * 0.12;
  } else if (k == 9.0) { // cave rock: layered, with veins and specks that catch the light
    float g = nB.g * 0.6 + texture2D(uNoise, q * 0.19).r * 0.7, l = texture2D(uNoise, vec2(q.x * 0.05, q.y * 0.5 + nA.r * 0.8)).g; c0 *= (0.55 + 0.65 * g) * (0.8 + 0.4 * l);
    c0 += vec3(0.5, 0.52, 0.62) * smoothstep(0.03, 0.0, abs(nA.r - 0.5)) * smoothstep(0.35, 0.8, nB.g) * 0.35 + vec3(0.9, 0.85, 1.0) * smoothstep(0.86, 0.93, texture2D(uNoise, q * 1.9).g) * 0.35; bump = g * 0.13 + l * 0.05;
  } else { c0 *= 0.94 + 0.12 * nB.g; bump = nB.g * 0.004; }
  diffuseColor.rgb = c0;`,yv=`
  { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
    float det = dot(sx, r1) * faceDirection; vec3 gr = sign(det) * (dFdx(bump) * r1 + dFdy(bump) * r2);
    normal = normalize(abs(det) * normal - gr); }`,Mv=`
  if (k == 9.0 && uGemC.r + uGemC.g + uGemC.b > 0.01) {
    vec3 w = vWP - uGemAt; float far = length(w); w /= far; float c = cos(uGemTurn), s = sin(uGemTurn); w.xz = mat2(c, s, -s, c) * w.xz;
    vec2 g = w.xy / (0.55 + abs(w.z)) * 1.9; vec3 l;
    for (int i = 0; i < 3; i++) { vec2 o = g * (1.0 + float(i) * 0.012); float a = texture2D(uNoise, o * 0.23 + 0.1).r, b = texture2D(uNoise, o * 0.31 + vec2(0.6, uGemTurn * 0.02)).r, v = pow(1.0 - min(1.0, abs(a - b) * 4.5), 6.0); if (i == 0) l.r = v; else if (i == 1) l.g = v; else l.b = v; }
    totalEmissiveRadiance += (uGemC * 0.75 + 0.25 * dot(uGemC, vec3(0.33))) * l * (0.35 + diffuseColor.rgb) * smoothstep(17.0, 3.0, far) * max(0.15, dot(normalize(vLN), -normalize(vWP - uGemAt)));
  }`;function Ft(i={},e=Rt){let t=new e({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.8,...i});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,sr),n.uniforms.uNoise={value:qn},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float surf; varying float vSurf; varying vec3 vLP, vLN, vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix * vec4(position, 1.0)).xyz; vSurf = surf; vLP = position; vLN = normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uNoise; uniform vec3 uGemAt, uGemC; uniform float uGemTurn; varying float vSurf; varying vec3 vLP, vLN, vWP;`).replace("#include <emissivemap_fragment>",Mv).replace("#include <color_fragment>",`#include <color_fragment>
`+vv).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+yv)},t.customProgramCacheKey=()=>"surfaced",t}function xu(i,e){let t=new jn,n=new L(...e.from).normalize(),s=new At({side:Bt,uniforms:{a:{value:new Te(e.sky[0])},b:{value:new Te(e.sky[1])},g:{value:new Te(e.ground[0])},s:{value:new Te(e.sun)},d:{value:n},k:{value:e.night?.35:1}},vertexShader:"varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 v; uniform vec3 a, b, g, s, d; uniform float k;
      void main() { vec3 n = normalize(v); float hill = 0.05 + 0.04 * sin(n.x * 9.0) + 0.03 * sin(n.z * 14.0);
        vec3 c = mix(b * 1.25, a, smoothstep(0.0, 0.7, n.y)); c = mix(g * 0.35, c, smoothstep(hill - 0.02, hill + 0.02, n.y)); c = mix(c, g * 0.55, smoothstep(0.0, -0.3, n.y));
        c += s * k * (smoothstep(0.955, 0.985, dot(n, d)) * 9.0 + pow(max(0.0, dot(n, d)), 6.0) * 0.5) + vec3(1.0) * k * 0.9 * smoothstep(0.12, 0.0, abs(n.y - 0.62)) * smoothstep(0.1, 0.6, n.z);
        gl_FragColor = vec4(c, 1.0); }`}),r=new rt(new pi(10,48,32),s);t.add(r);let o=new tr(i),l=o.fromScene(t,.01).texture;return o.dispose(),r.geometry.dispose(),s.dispose(),l}var fd=new Zr({vertexColors:!0,roughness:.34,metalness:.1,envMapIntensity:1.25,clearcoat:1,clearcoatRoughness:.05}),bv=Ft({roughness:.8}),dd=new Rt({vertexColors:!0,roughness:.24,metalness:.92,envMapIntensity:1.25}),ar=new Rt({color:"#41546e",roughness:.06,metalness:.75,envMapIntensity:2.6,emissive:"#ffc766",emissiveIntensity:0}),Sv=new dn({color:new Te("#fff0c0").multiplyScalar(1.9)}),En="#1b1e27",Gt="#c4ccd8",pd="#efe4c8",gn="#e3b04b";function Ev(i,e){let t=new et,n=i>.5,s=(o,l,a,c)=>{let u=new Jt().absarc(0,0,o,0,Math.PI*2),f=new Zi().absarc(0,0,l,0,Math.PI*2);u.holes.push(f);let h=new rn(u,{depth:a,bevelEnabled:!1,curveSegments:c});return h.translate(0,0,-a/2),h};if(t.add(s(i,i*.88,.2,n?20:12),"#c3cad6").add(s(i*.89,i*.76,.17,n?20:12),e),n){for(let o=0;o<12;o++)t.add(new Ut(.022,.034,i*.64,6),e,Math.cos(o*Math.PI/6)*i*.48,Math.sin(o*Math.PI/6)*i*.48,0,{rz:o*Math.PI/6-Math.PI/2});t.add(new Ut(i*.78,i*.78,.12,12,1,!1,Math.PI-.55,1.1),e,0,0,0,{rx:Math.PI/2}),t.tube(e,i*.2,i*.2,.26,0,0,0,"z",16).tube("#d5dae2",i*.1,i*.1,.32,0,0,0,"z",12)}else t.tube(e,i*.78,i*.78,.09,0,0,0,"z",18).tube(En,i*.3,i*.36,.26,0,0,0,"z",12).tube("#c3cad6",i*.13,i*.13,.3,0,0,0,"z",10);return t.mesh(fd)}function Nl(i){let e=new st;return e.userData={wheels:[],rods:[]},{g:e,wheels:(n,s,r)=>{for(let o of s)for(let l of[-.78,.78]){let a=Ev(n,r);a.position.set(o,n,l),e.add(a),e.userData.wheels.push([a,n])}},body:new et,win:new et,lamp:new et,shine:new et,wood:new et,t:i}}function Ul({g:i,body:e,win:t,lamp:n,shine:s,wood:r}){i.add(e.mesh(fd),s.mesh(dd),r.mesh(bv));let o=t.mesh(ar,!1);return i.add(o),i.add(n.mesh(Sv,!1)),i}function wv(i,e){let t=Nl(i),{body:n,win:s,shine:r,wood:o}=t,l=-e/2,a=i.kind==="maglev"?.35:.85;n.box(En,e-.3,.26,1.7,l,a+.02,0),n.soft(i.body,e,1.9,2.1,.16,l,a+1.02,0),n.soft(i.roof,e-.08,.5,1.96,.22,l,a+2,0),n.soft(i.roof,e+.06,.12,2.2,.05,l,a+1.95,0);for(let c=0;c<4;c++)o.as(Ke).tube("#6f7684",.11,.13,.14,l+(c-1.5)*(e/4),a+2.3,0,null,12).tube("#8b92a0",.16,.16,.04,l+(c-1.5)*(e/4),a+2.39,0,null,12);for(let c of[-.04,-e+.04])n.box(En,.3,1.75,1.3,c,a+1.05,0);if(i.kind!=="maglev"){for(let c of[-.98,.98]){o.as(It).box("#5a463a",e-.8,.06,.26,l,a-.16,c),o.as(Ke).box(En,e-3.8,.05,.05,l,a-.36,c*.85);for(let u of[-1,1])o.box(En,.7,.05,.05,l+u*(e/2-2.15),a-.26,c*.85,{rz:u*.35})}o.as(Ke).box("#363b47",1.1,.42,1.2,l+.5,a-.25,0).tube("#4a505e",.2,.2,1.2,l-.8,a-.25,.4,"x",14);for(let c of[-.6,.6])for(let u of[.1,-e-.1])r.tube(Gt,.13,.13,.05,u,a+.04,c,"x",14)}for(let c of[-1.055,1.055]){n.soft(pd,e-.16,.98,.03,.01,l,a+1.24,c*.998);for(let f of[-.42,-e+.42])n.box(i.body,.5,1.62,.035,f,a+.98,c*1.004).box(i.trim,.02,1.66,.045,f-.27,a+.98,c).box(i.trim,.02,1.66,.045,f+.27,a+.98,c),s.box("#fff",.3,.56,.05,f,a+1.32,c*1.006),r.box("#e8c56a",.03,.16,.05,f+.17,a+.86,c*1.02).tube("#e8c56a",.016,.016,.6,f+.33,a+1,c*1.05,null,6);n.box(i.trim,e-.1,.05,.05,l,a+.73,c).box(i.trim,e-.1,.03,.05,l,a+1.76,c),n.box(i.dark,e-.1,.32,.03,l,a+.3,c);let u=Math.floor((e-1.6)/.86);for(let f=0;f<u;f++){let h=l+(f-(u-1)/2)*.86;n.soft(i.dark,.7,.74,.05,.02,h,a+1.24,c),s.soft("#fff",.6,.64,.07,.03,h,a+1.24,c),r.box("#d8dde6",.6,.02,.08,h,a+1.42,c)}}return n.box(En,.5,.16,.3,.2,a,0),i.kind!=="maglev"?t.wheels(.42,[-.85,-1.75,-e+1.75,-e+.85],"#5c6473"):n.soft(i.trim,e-.3,.12,1.5,.05,l,.14,0),Ul(t)}function Tv(i){let e=Nl(i),{body:t,win:n,lamp:s,shine:r,wood:o}=e,l=i.id==="pip";for(let a of[-.93,.93]){r.tube(Gt,.022,.022,4.2,-2.75,2.62,a*.92,"x",8);for(let c of[-.8,-2,-3.2,-4.6])r.ball(gn,.045,c,2.62,a*.92,{},1)}for(let a=0;a<34;a++)for(let c of[-1.06,1.06])r.ball(a%2?Gt:"#9aa3b2",.022,-.25-a*.2,1.18,c,{},0);for(let a=0;a<20;a++){let c=a/20*6.2832;for(let u of[-.46,-1.41])r.ball(Gt,.024,u,2.12+Math.sin(c)*.925*(u>-1?.93:1),Math.cos(c)*.925*(u>-1?.93:1),{},0)}r.tube(Gt,.03,.03,.9,-.33,2.12,0,"z",8).tube(Gt,.03,.03,.62,-.31,2.12,0,null,8).box(Gt,.05,.07,.75,-.37,2.42,.3).box(Gt,.05,.07,.75,-.37,1.82,.3),r.tube(gn,.05,.07,.28,-4.75,3.12,.3,null,10).tube(gn,.08,.05,.08,-4.75,3.28,.3,null,10).tube(gn,.05,.07,.28,-4.75,3.12,-.3,null,10),t.box("#b3271e",.05,.26,.95,-.02,1.62,0).box(pd,.06,.2,.86,-.01,1.62,0),o.as(Ke).tube("#2a2d36",.05,.05,.7,.1,.85,.28,null,8).tube("#2a2d36",.045,.045,.35,.22,.95,0,"x",8);for(let a of[-1.02,1.02]){for(let c of[.42,.78])o.box("#2a2d36",.5,.05,.3,-6.5,c,a);o.box("#2a2d36",.05,.8,.05,-6.72,.75,a).box("#2a2d36",.05,.8,.05,-6.28,.75,a),r.tube(gn,.022,.022,1,-5.02,2.1,a*1.07,null,8).tube(gn,.022,.022,1,-6.92,2.1,a*1.07,null,8)}o.as(It).box("#6b4f38",1.7,.05,1.8,-5.95,2.56,0).as(Ke);for(let a=0;a<40;a++)o.ball(a%3?"#1c1e25":"#343843",.09+a%5*.018,-6.95+a*37%21*.03,2.7+a*13%7*.05,-.75+a*29%31*.05,{ry:a,rx:a*2},0);t.box(En,7,.28,1.5,-3.6,.98,0),t.box(i.dark,7.1,.12,2.1,-3.6,1.18,0),t.box("#b3271e",.2,.55,2.1,-.1,1.05,0);for(let a of[-.65,.65])r.tube(Gt,.21,.21,.07,.24,1.08,a,"x",24).tube(Gt,.09,.12,.3,.06,1.08,a,"x",16);t.tube(i.body,.88,.88,3.6,-3.1,2.12,0,"x",56),t.tube(En,.92,.92,.95,-.95,2.12,0,"x",36).tube("#343a47",.74,.8,.12,-.43,2.12,0,"x",30).tube(Gt,.12,.12,.12,-.34,2.12,0,"x"),t.box(En,.9,.7,1.1,-.95,1.4,0);for(let a of[-1.5,-2.5,-3.5,-4.4])r.tube(gn,.905,.905,.06,a,2.12,0,"x",48);if(t.tube(En,.26,.32,.85,-.95,3.32,0),r.tube("#e08a4e",.4,.29,.16,-.95,3.8,0,null,32).tube("#e08a4e",.42,.4,.05,-.95,3.9,0,null,32).tube("#e08a4e",.36,.4,.06,-.95,2.98,0,null,32),t.tube("#0c0d11",.27,.27,.02,-.95,3.93,0,null,24),r.add(new Ki([[.56,0],[.45,.08],[.38,.2],[.37,.42],[.3,.6],[.15,.7],[0,.73]].map(([a,c])=>new j(a,c)),36),gn,-2.35,2.86,0),r.tube(gn,.11,.17,.42,-3.9,3.12,0,null,20).tube(gn,.14,.14,.05,-3.9,3.34,0,null,20),l)for(let a of[-.98,.98])t.soft(i.body,2.7,1.15,.42,.06,-3.15,1.82,a),t.box(i.trim,2.4,.05,.03,-3.15,2.2,a*1.215).box(i.trim,2.4,.05,.03,-3.15,1.44,a*1.215);else for(let a of[-.95,.95])for(let c of[-1.95,-3.55])t.add(new Ut(.86,.86,.3,24,1,!1,Math.PI/2,Math.PI),i.dark,c,1.12,a,{rx:Math.PI/2,sy:1});t.soft(i.body,1.9,1.35,2.1,.06,-5.95,1.88,0);for(let a of[-5.1,-6.8])for(let c of[-.95,.95])t.box(i.body,.2,1.1,.2,a,3,c);t.box(i.body,.14,1,2,-5.08,2.95,0),t.soft(i.dark,2.4,.2,2.35,.09,-5.95,3.62,0);for(let a of[-.5,.5])n.tube("#fff",.25,.25,.05,-4.99,3.05,a,"x",28),r.add(new _n(.26,.03,8,28),gn,-4.98,3.05,a,{ry:Math.PI/2});for(let a of[-1.06,1.06])t.box(i.trim,1.5,.05,.03,-5.95,2.42,a).box(i.trim,1.5,.05,.03,-5.95,1.36,a);t.box("#2c2a2a",.9,.6,1.5,-6.6,2.5,0),s.tube("#fff",.2,.2,.08,-.3,3.12,0,"x"),r.tube(gn,.25,.22,.3,-.48,3.12,0,"x",24),r.tube(Gt,.05,.05,1,-1.9,.98,1.12,"x",10).tube(Gt,.05,.05,1,-1.9,.98,-1.12,"x",10),e.wheels(.74,[-2,-3.6,-5.2],i.wheel),e.wheels(.42,[-.75],i.wheel);for(let a of[-1.02,1.02]){let c=new et().box("#c9d0db",3.5,.13,.08,0,0,0).tube("#c9d0db",.15,.15,.1,-1.6,0,0,"z").tube("#c9d0db",.15,.15,.1,0,0,0,"z").tube("#c9d0db",.15,.15,.1,1.6,0,0,"z").mesh(dd);c.position.set(-3.6,.74,a),e.g.add(c),e.g.userData.rods.push(c),t.tube(i.body,.27,.27,.9,-.98,.98,a*.98,"x",24),r.tube(Gt,.29,.29,.06,-.52,.98,a*.98,"x",24).tube(Gt,.29,.29,.06,-1.44,.98,a*.98,"x",24)}return e.g.userData.chimney=[-.95,4],e.g.userData.length=7.1,Ul(e)}function Av(i){let e=Nl(i),{body:t,win:n,lamp:s,shine:r,wood:o}=e;for(let l of[-.98,.98]){r.tube("#f4ead0",.022,.022,4,-2.3,1.95,l,"x",8);for(let a=0;a<5;a++)r.tube("#f4ead0",.02,.02,.8,-.4-a*.95,1.55,l,null,8);o.as(Ke).tube("#3a3f4c",.24,.24,1.3,-4.1,.62,l*.8,"x",18);for(let a of[.35,.68])o.box("#2a2d36",.55,.05,.3,-6.3,a,l);for(let a=0;a<5;a++)t.box(i.dark,.02,1.2,.03,-.55-a*.86,1.9,l*.825);for(let a=0;a<4;a++)r.box(Gt,.05,.14,.05,-.75-a*.86,1.5,l*.83);for(let a of[-4.62,-6.38])r.tube("#f4ead0",.022,.022,1.1,a,2.1,l*1.1,null,8);t.box(i.dark,.7,1.5,.03,-6,2,l*1.075),r.box(gn,.12,.04,.05,-5.75,2,l*1.1)}for(let l of[-.65,.65])r.tube(Gt,.2,.2,.07,.24,1,l,"x",22).tube(Gt,.09,.12,.28,.08,1,l,"x",14);o.box("#2a2d36",.03,.78,.95,-.24,1.94,0);for(let l=0;l<9;l++)o.box("#565c6a",.05,.03,.9,-.24,1.62+l*.08,0);o.tube("#3a3f4c",.34,.34,.08,-3.2,2.7,0,null,24).box("#2a2d36",.05,.05,.62,-3.2,2.75,0).box("#2a2d36",.62,.05,.05,-3.2,2.75,0),r.tube(gn,.04,.12,.4,-4.7,3.7,.45,"x",16).tube(gn,.04,.1,.34,-4.7,3.7,.18,"x",16),t.box(En,6.6,.4,1.9,-3.35,.95,0),t.soft(i.body,4.2,1.5,1.6,.14,-2.35,1.9,0),t.soft(i.body,2.1,2.35,2.1,.12,-5.5,2.3,0),t.soft(i.dark,2.4,.22,2.3,.1,-5.5,3.52,0),t.tube(En,.12,.12,.6,-1.7,2.9,.3);for(let l=0;l<6;l++)for(let a of[-.815,.815])t.box(i.dark,.1,.8,.03,-1.3-l*.32,1.95,a);for(let l=0;l<5;l++)t.box(l%2?"#1c1f27":"#ffd21f",.06,.62,.38,-.02,1.05,-.76+l*.38);for(let l of[-1.06,1.06])n.box("#fff",1.4,.75,.04,-5.5,2.85,l),t.box(i.dark,2,.12,.03,-5.5,1.75,l);n.box("#fff",.04,.65,1.5,-4.44,3,0);for(let l of[-.5,.5])s.tube("#fff",.15,.15,.08,-.22,2.3,l,"x");return e.wheels(.6,[-1.3,-3.1,-5.2],"#c9a227"),e.g.userData.length=6.8,Ul(e)}function Rv(i){let e=Nl(i),{body:t,win:n,lamp:s,shine:r,wood:o}=e,l=i.kind==="maglev",a=9.4,c=l?.35:.72,u=c+2.5,f={electric:.5,express:2.6,bullet:4.4,maglev:4.8}[i.kind],h=(p,x,b)=>{let _=new Jt,E=c+x,S=Math.min(u-p,c+b);_.moveTo(-a,E),_.lineTo(-a,S);let v=i.kind==="express"?M=>-(Math.max(0,(M-c)/2.5)**1.15)*f:i.kind==="electric"?M=>-(Math.max(0,(M-c)/2.5)**3)*f:M=>-(Math.max(0,(M-c-.25)/2.25)**1.9)*f;for(let M=0;M<=18;M++){let R=S+(E-S)*M/18;_.lineTo(Math.min(-.02,v(R)),R)}return _.closePath(),_},d=(p,x,b,_,E,S=t,v=.14)=>{let M=new rn(h(b,_,E),{depth:x-v*2,bevelEnabled:v>0,bevelThickness:v,bevelSize:v*.6,bevelOffset:-v*.6,bevelSegments:4});S.add(M,p,0,0,-(x-v*2)/2)};d(i.body,2.1,0,0,2.5),d(i.dark,2.14,0,.02,.42,t,.03),d(i.trim,2.15,0,.5,.6,t,.03),t.soft(i.roof,a-f-.4,.3,1.7,.12,-(a+f)/2,u,0),(i.kind==="electric"||i.kind==="express")&&d("#ffd21f",1.7,0,.62,i.kind==="express"?1.25:1.2,t,.02);let m=Math.floor((a-f-1.6)/.86);for(let p of[-1.06,1.06]){for(let x=0;x<m;x++){let b=-a+1.5+x*.86;if(b>-f-1.5)break;t.soft(i.dark,.72,.76,.05,.02,b,c+1.62,p),n.soft("#fff",.6,.64,.08,.03,b,c+1.62,p)}for(let x of[-a+.65,-f-1.1]){for(let b of[-.31,.31])t.box(i.dark,.025,1.75,.04,x+b,c+1.38,p);n.soft("#fff",.3,.6,.08,.03,x,c+1.66,p),r.tube(Gt,.02,.02,.8,x+.4,c+1.25,p*1.04,null,8)}for(let x=0;x<7;x++)t.box(i.dark,.32,.03,.04,-a/2-f/2,c+.7+x*.055,p);o.as(Ke).box("#363b47",2.4,.4,.3,-a/2-.2,c-(l?-.1:.2),p*.8)}t.box(En,.3,1.9,1.4,-a-.12,c+1.15,0);for(let p of[-a+1.4,-a+2.6])o.soft("#6f7684",.8,.16,1,.04,p,u+.2,0);let y={electric:[1.35,2.1,1.75],express:[1.45,2.15,1.7],bullet:[1.35,2,1.55],maglev:[1.35,2.05,1.6]}[i.kind],g=new rn((()=>{let p=h(0,y[0],y[1]),x=p.getPoints(),b=x.filter(E=>E.x>-a+1),_=new Jt;return b.forEach((E,S)=>S?_.lineTo(E.x+.07,E.y+.03):_.moveTo(E.x+.07,E.y+.03)),[...b].reverse().forEach(E=>_.lineTo(E.x-.5,E.y)),_.closePath(),_})(),{depth:y[2],bevelEnabled:!1});n.add(g,"#fff",0,0,-y[2]/2);for(let p of[-.72,.72])s.tube("#fff",.13,.13,.1,i.kind==="express"?-.38:i.kind==="electric"?.02:-.32,c+.85,p,"x");if(l?t.soft(i.trim,a-1,.12,1.5,.05,-a/2-.3,.14,0):e.wheels(.42,[-1.5,-2.5,-a+2.4,-a+1.4],"#5c6473"),i.kind==="electric"||i.kind==="express"){let p=-a+4,x=u+.18;for(let b of[-.4,.4])for(let _ of[-.4,.4])o.tube("#8a4b32",.06,.09,.16,p+b,x,_,null,12);o.box("#3a3f4c",1,.06,.95,p,x+.1,0),o.box("#4a505e",.92,.06,.12,p,x+.38,0,{rz:.6}).box("#4a505e",.9,.05,.1,p,x+.87,0,{rz:-.6}).tube("#8b92a0",.07,.07,.3,p+.37,x+.63,0,"z",12),o.box("#4a505e",.12,.06,1.5,p-.36,x+1.13,0).box("#4a505e",.4,.05,.06,p-.36,x+1.13,.6).box("#4a505e",.4,.05,.06,p-.36,x+1.13,-.6)}return e.g.userData.length=a,Ul(e)}function Fl(i,e=i.cars){let t=new st,n=i.kind==="steam"?Tv(i):i.kind==="diesel"?Av(i):Rv(i);t.add(n);let s=i.kind==="steam"||i.kind==="diesel"?6.2:8,r=-n.userData.length-.35;for(let a=0;a<e;a++){let c=wv(i,s);c.position.x=r,t.add(c),r-=s+.35}let o=t.children.flatMap(a=>a.userData.wheels||[]),l=n.userData.rods;return t.userData={chimney:n.userData.chimney,roll(a){for(let[u,f]of o)u.rotation.z=-a/f;let c=-a/.74;for(let u of l)u.position.x=-3.6+Math.cos(c)*.36,u.position.y=.74+Math.sin(c)*.36},dispose(){t.traverse(a=>a.geometry&&a.geometry.dispose())}},t}var Cv=Ft({roughness:.7,envMapIntensity:.7}),md=["#3a2a20","#7a4a26","#1f1c1e","#b98a4a","#8c8a88"];function lr(i,e,t,n,s=!1){let r=new et,o="#"+new Te(e).multiplyScalar(.62).getHexString(),l=md[Math.floor(ne(i*1.9)*md.length)],a=["#c8463a","#2f78a5","#e6ab3c","#f0eadc"][Math.floor(ne(i*5.1)*4)];for(let c of[-1,1])r.tube("#2c3040",.1,.1,.4,c*.13,.22,0,null,12).ball("#2a211d",.13,c*.13,.07,.06,{sy:.6,sz:1.5},2);r.add(new Ki([[.36,.28],[.37,.32],[.33,.62],[.29,.86],[.3,1.05],[.24,1.22],[.1,1.31]].map(([c,u])=>new j(c,u)),24),e),r.tube(o,.305,.315,.07,0,.8,0,null,24).box("#e2b04a",.09,.075,.03,0,.8,.31);for(let c of[.55,.95,1.1])r.ball("#f2e3b8",.026,0,c,c>1?.285:.315+(c<.6?.03:0),{},1);r.add(new _n(.17,.065,10,22),a,0,1.3,0,{rx:Math.PI/2}).box(a,.12,.3,.05,.12,1.13,.25,{rz:.12,rx:-.15}),r.ball(n,.31,0,1.62,0,{sy:1.05},4).ball(n,.05,0,1.6,.31,{},2),r.ball(l,.325,0,1.68,-.05,{sy:.98},3);for(let c of[-1,1])r.ball("#231f24",.036,c*.115,1.67,.285,{sy:1.25},2).ball("#e88f7a",.05,c*.19,1.56,.235,{sz:.4},2).ball(n,.06,c*.31,1.6,0,{},2);r.add(new _n(.075,.013,6,12,Math.PI),"#7d3b33",0,1.535,.283,{rz:Math.PI}),r.tube(t,.29,.33,.2,0,1.93,-.02,null,26).ball(t,.29,0,2.02,-.02,{sy:.28},3).tube(o,.336,.336,.05,0,1.86,-.02,null,26).tube(t,.44,.46,.035,0,1.83,.04,null,28);for(let c of[-1,1])s?r.tube(e,.085,.1,.52,c*.33,1.06,.2,null,12):r.add(new Gs(.085,.42,4,12),e,c*.36,.95,.03,{rz:c*.2}).ball(n,.085,c*.42,.66,.05,{},2),s&&r.add(new Gs(.08,.34,4,12),e,c*.33,1.06,.4,{rx:Math.PI/2}).ball(n,.09,c*.33,1.06,.66,{},2);return r.mesh(Cv)}var qt=240,ls=30,Pt=i=>new Te(i),Iv=`
uniform vec3 uHighAir, uLowAir;
`,Mu=(i,e="")=>{i.uniforms.uHighAir=Kt.high,i.uniforms.uLowAir=Kt.low,i.fragmentShader=i.fragmentShader.replace("#include <common>","#include <common>"+Iv).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * mix(uLowAir, uHighAir, 0.5 + 0.5 * (normal.x * viewMatrix[1][0] + normal.y * viewMatrix[1][1] + normal.z * viewMatrix[1][2]));${e}`)},vd=`uniform sampler2D uNoise; uniform vec3 uA, uB, uC, uHigh;
  vec3 soil(vec3 p) { float n = texture2D(uNoise, p.xz / 60.0).r, m = texture2D(uNoise, p.xz / 24.0 + 0.3).r;
    vec3 c = mix(uA, uB, smoothstep(0.3, 0.7, n)); c = mix(c, uC, smoothstep(0.55, 0.85, m) * 0.55); return mix(c, uHigh, smoothstep(1.5, 7.0, p.y) * 0.85); }`,yd=i=>({uNoise:{value:qn},uA:{value:Pt(i.ground[0])},uB:{value:Pt(i.ground[1])},uC:{value:Pt(i.dry)},uHigh:{value:Pt(i.high[0])}});function Md(i){let n=[],s=[],r=[];for(let u=0;u<=90;u++)for(let f=0;f<=240;f++){let h=f/240*qt,d=34-124*(u/90)**1.15,m=(g,p)=>i.height(g,p);n.push(h,m(h,d),d);let y=new L(m(h-.4,d)-m(h+.4,d),2*.4,m(h,d-.4)-m(h,d+.4)).normalize();if(s.push(y.x,y.y,y.z),f<240&&u<90){let g=u*241+f,p=g+1,x=g+240+1;r.push(g,p,x,p,x+1,x)}}let l=new dt;l.setAttribute("position",new He(n,3)),l.setAttribute("normal",new He(s,3)),l.setIndex(r);let a=new $i;a.onBeforeCompile=u=>{Mu(u),Object.assign(u.uniforms,yd(i),{uBed:{value:Pt(i.ballast)},uRock:{value:Pt(i.rock||"#7d7a78")},uSnow:{value:i.snow||999},uWet:{value:i.sea?1:0}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLP, vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLP = position; vLN = normal;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLP, vLN; uniform vec3 uBed, uRock; uniform float uSnow, uWet;
`+vd).replace("#include <color_fragment>",`
        vec4 fine = texture2D(uNoise, vLP.xz / 6.0), mid = texture2D(uNoise, vLP.xz / 20.0), side = texture2D(uNoise, vec2(vLP.x / 15.0, vLP.y / 9.0));
        vec3 g0 = soil(vLP) * (0.82 + 0.36 * fine.g); float wetness = 0.0;
        float steep = smoothstep(0.86, 0.66, vLN.y + (mid.g - 0.5) * 0.22); g0 = mix(g0, uRock * (0.55 + 0.8 * side.g), steep);
        float snow = smoothstep(uSnow - 1.0, uSnow + 1.5, vLP.y + (mid.r - 0.5) * 9.0) * smoothstep(0.42, 0.66, vLN.y + (side.g - 0.5) * 0.25); g0 = mix(g0, vec3(0.86, 0.9, 0.98), snow);
        g0 = mix(g0, uBed * (0.6 + 0.6 * fine.g), smoothstep(3.0, 2.0, abs(vLP.z) + (fine.g - 0.5) * 1.6));
        if (uWet > 0.5) { wetness = smoothstep(-0.5, -1.7, vLP.y + (mid.r - 0.5) * 0.5); g0 *= mix(vec3(1.0), vec3(0.6, 0.56, 0.5), wetness); }
        diffuseColor.rgb = g0;`).replace("#include <normal_fragment_maps>",`vec2 tilt = (fine.ba - 0.5) * (0.55 - 0.35 * snow) + (mid.ba - 0.5) * 0.5 + (side.ba - 0.5) * steep * 1.4;
        normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);`)},a.customProgramCacheKey=()=>"ground";let c=new rt(l,a);return c.receiveShadow=!0,c}function bd(i,e){let t=[],n=[],s=[];for(let o=0;o<i;o++){let l=ne(o*3.1)*6.28,a=ne(o*7.7)*.2,c=Math.cos(l)*a,u=Math.sin(l)*a,f=.6+ne(o*5.3)*.55,h=.032+ne(o)*.02,d=ne(o*9.3)*6.28,m=(.12+ne(o*2.9)*.34)*f,y=t.length/3;for(let g=0;g<=e;g++){let p=g/e,x=h*(1-p**1.6),b=m*p*p;for(let _ of g===e?[0]:[-1,1])t.push(c+Math.cos(d)*x*_-Math.sin(d)*b,f*p,u+Math.sin(d)*x*_+Math.cos(d)*b),n.push(p)}for(let g=0;g<e;g++){let p=y+g*2;s.push(p,p+1,p+2),g<e-1&&s.push(p+1,p+3,p+2)}}let r=new dt;return r.setAttribute("position",new He(t,3)),r.setAttribute("up",new He(n,1)),r.setAttribute("normal",new He(n.flatMap(()=>[0,1,0]),3)),r.setIndex(s),r}var Pv=bd(6,3),_u=bd(5,1);function Lv(){let i=[],e=[],t=[],n=[],s=(u,f,h,d,m)=>(i.push(u,f,h),e.push(d),t.push(m),i.length/3-1),r=s(-.012,0,0,0,0),o=s(.012,0,0,0,0),l=s(0,.7,0,.8,0);n.push(r,o,l);let a=s(0,.71,.02,1,2);for(let u=0;u<5;u++){let f=(y,g)=>{let p=(u+y)*1.2566;return s(Math.cos(p)*g,.71+Math.sin(p)*g*.62,.03-Math.sin(p)*g*.75,1,1)},h=f(-.42,.1),d=f(0,.15),m=f(.42,.1);n.push(a,h,d,a,d,m)}let c=new dt;return c.setAttribute("position",new He(i,3)),c.setAttribute("up",new He(e,1)),c.setAttribute("normal",new He(e.flatMap(()=>[0,1,0]),3)),c.setAttribute("tint",new He(t,1)),c.setIndex(n),c}var Dv=Lv();function gd(i,e){let t=new $i({side:zt});return t.onBeforeCompile=n=>{Mu(n),Object.assign(n.uniforms,yd(i),{uTime:Kt.time,uTip:{value:Pt(i.tip||"#b7c96a")},uDim:{value:i.night?.75:1}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute float up; attribute vec4 spot; attribute vec4 dye; ${e?"attribute float tint;":""} varying vec3 vDye; uniform float uTime, uDim; uniform vec3 uTip;
`+vd).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(sin(dye.w) * 0.25, 1.0, 0.35 + cos(dye.w) * 0.25));").replace("#include <begin_vertex>",`float cs = cos(dye.w), sn = sin(dye.w); vec3 q = position * spot.w;
        vec3 transformed = vec3(q.x * cs - q.z * sn, q.y, q.x * sn + q.z * cs) + spot.xyz;
        float gust = texture2D(uNoise, vec2(spot.x * 0.0125 - uTime * 0.035, spot.z * 0.0125)).r - 0.4;
        transformed.xz += up * up * spot.w * vec2(gust * 0.9 + sin(uTime * 2.6 + spot.x * 2.0 + dye.w) * 0.045, gust * 0.25);
        ${e?"vDye = tint < 0.5 ? soil(spot.xyz) * 0.8 : tint > 1.5 ? vec3(0.95, 0.68, 0.12) : dye.rgb;":"vec3 root = soil(spot.xyz); vDye = mix(root * 0.42, mix(root * 1.18, uTip, dye.x) , up);"} vDye *= uDim;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDye;`).replace("#include <color_fragment>","diffuseColor.rgb = vDye;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},t.customProgramCacheKey=()=>"blade"+(e?1:0),t}function Sd(i,e){let t=new st,n=gd(i,!1),s=i.flowers&&gd(i,!0),r=i.grass,o=(c,u,f,h,d,m,y)=>{if(!f.length)return;let g=new Zs;g.index=c.index;for(let[x,b]of Object.entries(c.attributes))g.setAttribute(x,b);g.setAttribute("spot",new Gn(new Float32Array(f),4)),g.setAttribute("dye",new Gn(new Float32Array(h),4)),g.instanceCount=f.length/4,g.boundingSphere=new kn(new L(d+ls/2,m<-12?6:.5,(m+y)/2),Math.hypot(ls/2,(y-m)/2)+(m<-12?6:1));let p=new rt(g,u);p.receiveShadow=!0,p.userData.full=g.instanceCount,t.add(p)},l=e*1e3,a=()=>ne(++l*.731);for(let c=0;c<qt;c+=ls){let u=[],f=[],h=[],d=[],m=[],y=[],g=[],p=[],x=[],b=[],_=(E,S,v,M,R,T)=>{for(let I=0;I<E*r.much;I++){let D=c+a()*ls,N=S+a()*(v-S),F=i.height(D,N),z=Math.sin(D*.7+N)*Math.sin(N*.9-D*.31);Math.abs(N)<2.35+a()*.5||i.sea&&(F<-.3||z<.15)||i.snow&&F>i.snow-3||(R.push(D,F-.03,N,M*r.tall*(.65+a()*.7+z*.2)),T.push(a()*.55,0,0,a()*6.28))}};if(_(3e3,2,11,.62,u,f),_(800,11,26,1,h,d),_(2300,-12,-2,.62,m,y),_(1900,-34,-12,.98,g,p),_(600,-60,-34,i.sea?.8:1.4,g,p),i.flowers)for(let E=0;E<26;E++){let S=c+a()*ls,v=E%2?3.4+a()*7:-4-a()*20,M=Pt(i.flowers[Math.floor(a()*i.flowers.length)]);for(let R=0;R<16;R++){let T=Math.max(c,Math.min(c+ls,S+(a()+a()-1)*2.6)),I=v+(a()+a()-1)*1.3;Math.abs(I)<2.8||(x.push(T,i.height(T,I),I,.6+a()*.45),b.push(M.r,M.g,M.b,a()*1.4-.7))}}o(Pv,n,u,f,c,2,11),o(_u,n,h,d,c,11,26),o(_u,n,m,y,c,-12,-2),o(_u,n,g,p,c,-60,-12),s&&o(Dv,s,x,b,c,-25,12)}return t}var cs=(i,e=1,t=.03)=>{let n=i.attributes.position.count;return i.setAttribute("color",new vt(new Float32Array(n*3).fill(e),3)),i.setAttribute("uv",new vt(new Float32Array(n*2).fill(t),2)),i},yu=(i,e)=>{let t=Pt(e),n=i.attributes.color;for(let s=0;s<n.count;s++)n.setXYZ(s,t.r,t.g,t.b);return i},xo=i=>i.index?i.toNonIndexed():i;function Ed(i){let e=[],t=[],n=[],s=[],r=new Lt,o=new L(0,0,1),l=new L,a=new Lt;for(let u of i){r.setFromUnitVectors(o,u.face),r.multiply(a.setFromAxisAngle(o,u.roll));for(let[f,h]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])l.set(f*u.size*(u.wide||1),h*u.size,0).applyQuaternion(r).add(u.at),e.push(l.x,l.y,l.z),t.push(u.normal.x,u.normal.y,u.normal.z),n.push(.54+f*.44,.5+h*.48),s.push(u.shade,u.shade,u.shade)}let c=new dt;for(let[u,f,h]of[["position",e,3],["normal",t,3],["uv",n,2],["color",s,3]])c.setAttribute(u,new He(f,h));return c}function as(i,{height:e=1.7,blobs:t=6,wide:n=1.15,tall:s=1,bark:r="#6b5240",per:o=30,trunk:l=!0}={}){let a=h=>ne(i*17.3+h*1.91),c=[],u=[],f=new L(0,e+.85*s,0);if(l){let h=xo(new Ut(.1,.2,e+.6,8,3));h.translate(0,(e+.6)/2-.1,0),c.push(yu(cs(h),r));for(let d=0;d<3;d++){let m=xo(new Ut(.03,.08,1.2,5));m.translate(0,.6,0),m.rotateZ(.7),m.rotateY(d*2.1+a(d)),m.translate(0,e*.72+d*.1,0),c.push(yu(cs(m),r))}}for(let h=0;h<t;h++){let d=h*2.4+a(h),m=h===0?0:.38+a(h+20)*.3,y=(h===0?1.12:.62+a(h+40)*.2)*n*.8,g=new L(Math.cos(d)*m*n,e+(.35+(h===0?.55:a(h+60)*1))*s,Math.sin(d)*m*n),p=xo(new ti(y*.8,1));p.scale(1,s**.5,1),p.translate(g.x,g.y,g.z),c.push(cs(p,.3));for(let x=0;x<o;x++){let b=1-2*(x+.5)/o,_=x*2.39996+h,E=Math.sqrt(1-b*b),S=new L(Math.cos(_)*E,b,Math.sin(_)*E),v=S.clone().multiplyScalar(y*(.86+a(x+h*31)*.24));v.y*=s**.5,v.add(g);let M=S.clone().add(new L(a(x)-.5,a(x+9)-.3,a(x+18)-.5).multiplyScalar(1.1)).normalize(),R=v.clone().sub(f).normalize().lerp(S,.45).add(new L(0,.25,0)).normalize();u.push({at:v,face:M,size:.4+a(x+77)*.16,roll:a(x+5)*6.28,normal:R,shade:.5+.55*Math.min(1,Math.max(0,(v.y-e)/(1.9*s)))+a(x+3)*.14})}}return c.push(Ed(u)),rs(c)}function vu(i,e=9){let t=[],n=[],s=a=>ne(i*11.7+a*2.3),o=xo(new Ut(.03,.16,4.6,7));o.translate(0,4.6/2-.1,0),t.push(yu(cs(o),"#5d4634"));let l=xo(new sn(.62,4.6-1,9));l.translate(0,4.6/2+.35,0),t.push(cs(l,.2));for(let a=0;a<e;a++){let c=a/(e-1),u=.75+c*(4.6-1.05),f=(1-c)**.85*1.15+.2,h=Math.round(9-c*4),d=.45-c*.75;for(let m=0;m<h;m++){let y=(m+s(a))/h*6.283+s(m+a*9)*.35,g=new L(Math.cos(y),0,Math.sin(y)),p=g.clone().multiplyScalar(Math.cos(d)).add(new L(0,-Math.sin(d),0)),x=new L(-g.z,0,g.x),b=new L().crossVectors(x,p).normalize();b.y<0&&b.negate();let _=new Lt().setFromUnitVectors(new L(0,0,1),b),E=new L(0,1,0).applyQuaternion(_),S=Math.atan2(new L().crossVectors(E,p).dot(b),E.dot(p));n.push({at:p.clone().multiplyScalar(f*.5).add(new L(0,u,0)),face:b,size:f*.62,wide:.95,roll:S,normal:g.clone().add(new L(0,.75,0)).normalize(),shade:.85+c*.4+s(m*3+a)*.2})}}return t.push(Ed(n)),rs(t)}function xn(i,e=3){let t=new ti(1,e),n=t.attributes.position,s=new L,r=Array.from({length:9},(o,l)=>new L(ne(i+l)-.5,ne(i+l*3.3)-.45,ne(i+l*5.1)-.5).normalize());for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o);for(let[l,a]of r.entries()){let c=s.dot(a)-(.62+ne(i*3+l)*.22);c>0&&s.addScaledVector(a,-c*.94)}s.addScaledVector(s,Math.sin(s.x*7+i)*Math.sin(s.y*6)*Math.sin(s.z*8)*.035),n.setXYZ(o,s.x,s.y,s.z)}return t.deleteAttribute("uv"),t.computeVertexNormals(),t}var Nv,xd=()=>Nv??={oak:[as(1),as(2,{wide:1.35,blobs:7}),as(3,{height:1.4})],birch:[as(4,{height:2.1,wide:.75,tall:1.35,blobs:6,bark:"#d8d2c4",per:24})],poplar:[as(5,{height:1.1,wide:.6,tall:2.3,blobs:7,per:22})],pine:[vu(1),vu(2,10),vu(3,8)],bush:[as(6,{height:-.15,wide:.85,tall:.55,blobs:4,per:24,trunk:!1}),as(7,{height:-.2,wide:1.1,tall:.5,blobs:5,per:22,trunk:!1})],rock:[xn(1),xn(2),xn(3)].map(i=>{let e=i.attributes.position.count;return i.setAttribute("surf",new vt(new Float32Array(e).fill(or),1)),cs(i)}),gravel:[xn(4,0),xn(5,0)].map(i=>{let e=i.attributes.position.count;return i.setAttribute("surf",new vt(new Float32Array(e),1)),cs(i)})},wd=(i,e)=>{let t=new $i({map:i,alphaTest:e,side:zt,vertexColors:!0});return t.onBeforeCompile=n=>{Mu(n," totalEmissiveRadiance += diffuseColor.rgb * vec3(0.1, 0.1, 0.03);"),n.uniforms.uTime=Kt.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      { float w = uTime * 1.1 + instanceMatrix[3].x * 0.4, h = max(0.0, position.y) * 0.03; transformed.x += (sin(w) + 0.5 * sin(w * 2.3 + position.y)) * h; if (uv.x > 0.06) transformed += normal * sin(uTime * 3.1 + position.x * 7.0 + position.z * 9.0) * 0.018; }`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`)},t.customProgramCacheKey=()=>"foliage",t},Uv=wd(cd,.4),Fv=wd(ud,.26),_d=Ft({roughness:.9}),Ov={pine:Fv,rock:_d,gravel:_d},Ol=class{beds=new Map;add(e,t,n,s,r,o,l=0,a=1){let c=xd()[e].length,u=Math.floor(ne(t*3.3+s*7.1)*c),f=[e,u,Math.floor(t/(ls*2))].join();this.beds.has(f)||this.beds.set(f,[]),this.beds.get(f).push([t,n,s,r,o,l,a])}build(){let e=new st,t=new lt,n=new Lt,s=new L(0,1,0),r=new L,o=new L,l=new Te;for(let[a,c]of this.beds){let[u,f]=a.split(","),h=new Ri(xd()[u][f],Ov[u]||Uv,c.length);c.forEach(([d,m,y,g,p,x,b],_)=>{h.setMatrixAt(_,t.compose(r.set(d,m,y),n.setFromAxisAngle(s,x),o.set(g,g*b,g))),h.setColorAt(_,l.set(p).offsetHSL((ne(d)-.5)*.035,0,(ne(y+d)-.5)*.07))}),h.castShadow=u!=="gravel",h.receiveShadow=!0,h.computeBoundingSphere(),h.boundingSphere.radius+=1,e.add(h)}return e}};function Td(i){let e=new Rt({color:i.sea,roughness:.14,metalness:0,envMapIntensity:1.1});e.onBeforeCompile=n=>{Object.assign(n.uniforms,{uNoise:{value:qn},uTime:Kt.time,uScroll:Kt.scroll,uShallow:{value:Pt("#58c4bd")}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D uNoise; uniform float uTime, uScroll; uniform vec3 uShallow;`).replace("#include <color_fragment>",`vec2 w = vec2(vW.x + uScroll, vW.z);
        vec4 a = texture2D(uNoise, w / vec2(24.0, 12.0) + uTime * vec2(0.008, 0.02)), b = texture2D(uNoise, w / vec2(10.0, 5.0) - uTime * vec2(0.013, -0.017)), big = texture2D(uNoise, w / 120.0 + uTime * 0.002);
        float out_ = -21.0 - vW.z + (big.r - 0.5) * 2.0; diffuseColor.rgb = mix(uShallow, diffuseColor.rgb, smoothstep(0.0, 26.0, out_ + (big.g - 0.5) * 10.0)) * (0.8 + 0.4 * big.r);
        float roll = fract(out_ / 5.5 + uTime * 0.09), foam = smoothstep(0.62, 0.98, roll) * smoothstep(9.0, 0.0, out_) * smoothstep(0.3, 0.6, b.g) + smoothstep(1.0, 0.0, out_ - sin(uTime * 0.6) * 0.5) * (0.5 + 0.5 * b.g);
        foam += smoothstep(0.76, 0.86, a.g * 0.6 + b.g * 0.4) * 0.35; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.97, 0.98), clamp(foam, 0.0, 1.0));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.8, clamp(foam, 0.0, 1.0));`).replace("#include <normal_fragment_maps>","vec2 tilt = ((a.ba - 0.5) * 0.5 + (b.ba - 0.5) * 0.4) * smoothstep(320.0, 40.0, vViewPosition.z); normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);")},e.customProgramCacheKey=()=>"sea";let t=new rt(new Rn(700,400),e);return t.rotation.x=-Math.PI/2,t.position.set(0,-1.7,-212),t.receiveShadow=!0,t}function Ad(){let i={uNoise:{value:qn},uTime:Kt.time,uTop:{value:Pt("#fff")},uLow:{value:Pt("#fff")},uSun:{value:Pt("#fff")},uCloud:{value:Pt("#fff")},uShade:{value:Pt("#fff")},uCover:{value:.5},uNight:{value:0},uGlow:{value:0}},e=new At({uniforms:i,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform float uTime, uCover, uNight, uGlow; uniform vec3 uTop, uLow, uSun, uCloud, uShade;
      float puff(vec2 p) { vec2 q = p / vec2(300.0, 130.0) + vec2(uTime * 0.0016, 0.0); return texture2D(uNoise, q).r * 0.62 + texture2D(uNoise, q * 2.7 + uTime * 0.0012).r * 0.26 + texture2D(uNoise, q * 7.3).g * 0.12; }
      void main() { float h = clamp((vP.y - 2.0) / 95.0, 0.0, 1.0); vec3 c = mix(uLow, uTop, pow(h, 0.62));
        c += uSun * uGlow * exp(-length((vP - vec2(-95.0, 12.0)) / vec2(120.0, 42.0)));
        if (uNight > 0.5) { vec2 g = vP / 3.1, i = floor(g); float r = fract(sin(dot(i, vec2(12.9, 78.2))) * 43758.5); vec2 o = fract(g) - 0.5 - (vec2(r, fract(r * 57.0)) - 0.5) * 0.7; c += step(0.72, r) * smoothstep(0.09, 0.0, length(o)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 90.0)) * h * 3.0;
          vec2 mo = vP - vec2(38.0, 58.0); float d = length(mo); c += vec3(1.0, 0.96, 0.84) * (smoothstep(6.2, 5.8, d) * (1.5 - 0.7 * texture2D(uNoise, mo * 0.03).r) + 0.16 * exp(-d / 13.0)); }
        float d = puff(vP), k = smoothstep(uCover, uCover + 0.2, d) * smoothstep(0.02, 0.2, h), lit = clamp((d - puff(vP + vec2(-9.0, 11.0))) * 4.5 + 0.55, 0.0, 1.0);
        c = mix(c, mix(uShade, uCloud, lit), k * 0.92); gl_FragColor = vec4(c, 1.0); }`}),t=new rt(new Rn(2400,1400),e);return t.position.set(0,60,-330),t.renderOrder=-10,t.frustumCulled=!1,{mesh:t,set(n){i.uTop.value.set(n.sky[0]),i.uLow.value.set(n.fog),i.uSun.value.set(n.sun),i.uCloud.value.set(n.cloud?.[0]||"#ffffff").multiplyScalar(n.night?.6:1.12),i.uShade.value.set(n.cloud?.[1]||"#b9cbdc"),i.uCover.value=n.cover??.5,i.uNight.value=n.night?1:0,i.uGlow.value=n.glow||0}}}function Rd(i){let e=new st;return i.ridge&&i.ridge.forEach(([t,n,s,r,o],l)=>{let a=[],c=[],f=2*qt*(l+1.5),h=g=>{let p=0,x=1;for(let b=0;b<6;b++){let _=(b*2+2+l)*(1<<(b>>1)),E=Math.sin(g*_*6.2832/(f/2)+b*1.7+l*2);p+=(r?1-Math.abs(E)*1.6:E)*x,x*=r?.52:.36}return n+p*s};for(let g=0;g<=400;g++){let p=(g/400-.5)*f*1.5,x=h(p);if(a.push(p,-12,0,p,x,0),g<400){let b=g*2;c.push(b,b+2,b+1,b+1,b+2,b+3)}}let d=new dt;d.setAttribute("position",new He(a,3)),d.setIndex(c);let m=new At({uniforms:{uNoise:{value:qn},uC:{value:Pt(i.ridgeColour)},uF:{value:Pt(i.fog)},uMist:{value:o},uTop:{value:n+s*1.7},uSnow:{value:r?1:0}},side:zt,vertexShader:"varying vec3 v; void main() { v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 v; uniform sampler2D uNoise; uniform vec3 uC, uF; uniform float uMist, uTop, uSnow; void main() { vec4 n = texture2D(uNoise, v.xy * vec2(0.012, 0.02)), k = texture2D(uNoise, v.xy * vec2(0.03, 0.045) + v.y * 0.008);
        vec3 c = uC * (0.7 + 0.6 * n.r + (k.b - 0.5) * 1.1); c = mix(c, vec3(0.95, 0.93, 1.0) * (0.75 + (k.b - 0.5) * 1.6 + 0.3 * n.g), uSnow * smoothstep(0.42, 0.62, v.y / uTop + (n.g - 0.5) * 0.5)); gl_FragColor = vec4(mix(c, uF, uMist + (1.0 - uMist) * smoothstep(uTop * 0.55, 0.0, v.y)), 1.0); }`}),y=new rt(d,m);y.position.z=t,y.userData={slide:.28-l*.14,turn:f/2},y.frustumCulled=!1,e.add(y)}),e}function Cd(i){let e=new Zs,t=new Rn(2,2);e.index=t.index,e.setAttribute("position",t.attributes.position);let n=new Gn(new Float32Array(i*4),4),s=new Gn(new Float32Array(i*2),2);e.setAttribute("spot",n),e.setAttribute("life",s),e.instanceCount=i;let r={uNoise:{value:qn},uLit:{value:Pt("#fff")},uDark:{value:Pt("#9fb0c4")},uSun:{value:new L(-.5,.7,.4)}},o=new rt(e,new At({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 spot; attribute vec2 life; varying vec2 vP, vL; void main() { vP = position.xy; vL = life; vec4 v = viewMatrix * vec4(spot.xyz, 1.0); v.xy += position.xy * spot.w; v.z += spot.w * 0.35; gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec2 vP, vL; uniform sampler2D uNoise; uniform vec3 uLit, uDark, uSun; void main() {
      float s = sin(vL.y * 40.0), c = cos(vL.y * 40.0); vec2 r = mat2(c, s, -s, c) * vP; vec4 n = texture2D(uNoise, r * 0.17 + vL.y), f = texture2D(uNoise, r * 0.42 - vL.y);
      float d = length(vP) + (n.r - 0.5) * 0.75 + (f.g - 0.5) * 0.3, a = smoothstep(0.86, 0.2, d) * smoothstep(1.0, 0.8, length(vP)) * vL.x; if (a < 0.004) discard;
      vec3 o = normalize(vec3(vP + (n.ba - 0.5) * 1.5 + (f.ba - 0.5) * 0.7, 0.75)); float l = smoothstep(-0.35, 0.85, dot(o, uSun)); gl_FragColor = vec4(mix(uDark, uLit, l), a); }`}));return o.frustumCulled=!1,o.renderOrder=5,{mesh:o,spot:n,life:s,set(l){r.uSun.value.set(...l.from).normalize(),r.uLit.value.set(l.sun).lerp(Pt("#ffffff"),.55).multiplyScalar(l.night?.5:1.05),r.uDark.value.set(l.sky[0]).lerp(Pt(l.night?"#6b7596":"#c9d2dc"),.62).multiplyScalar(l.night?.5:.8)}}}function Id(){let e=new Float32Array(780);for(let r=0;r<e.length;r++)e[r]=ne(r*1.13);let t=new dt;t.setAttribute("position",new vt(e,3));let n={uTime:Kt.time,uScroll:Kt.scroll,uC:{value:Pt("#fff")},uFall:{value:0},uSize:{value:1},uA:{value:.5}},s=new Or(t,new At({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`uniform float uTime, uScroll, uFall, uSize; varying float vK; void main() { vec3 p = position; float t = uTime * (0.6 + p.z * 0.8);
      p.x = (fract(p.x - uScroll / 60.0 - t * 0.012) - 0.5) * 60.0 + sin(t + p.y * 40.0) * 0.6; p.y = fract(p.y - t * uFall) * 16.0 + 0.3 + sin(t * 0.7 + p.x) * 0.3; p.z = p.z * 34.0 - 22.0; vK = 0.45 + 0.55 * sin(t * 2.0 + position.y * 90.0);
      vec4 v = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = uSize * projectionMatrix[1][1] * 38.0 / -v.z * (0.6 + position.x); }`,fragmentShader:"uniform vec3 uC; uniform float uA; varying float vK; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uC, smoothstep(0.5, 0.1, d) * uA * vK); }"}));return s.frustumCulled=!1,s.renderOrder=6,{mesh:s,set(r){let o=r.motes;s.visible=!!o,o&&(n.uC.value.set(o[0]),n.uFall.value=o[1],n.uSize.value=o[2],n.uA.value=o[3])}}}var $t=(i,e,t=0)=>Math.sin(i*e*Math.PI*2/qt+t),Bl=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Ln=(i,e,t)=>Bl(-e,-t,i),bu=(i,e)=>Ln(e,11,22)*(.55*$t(9,i,e*.21)+.32*$t(17,i,-e*.33)),yi=[{sky:["#3f8fd0","#dcecf2"],fog:"#cfe2ea",near:55,far:210,sun:"#ffedc9",power:3.3,from:[-24,24,15],fill:.75,ground:["#5a8040","#6b8e46"],high:["#557d42"],dry:"#8f9c4a",tip:"#a9bd68",ballast:"#9a9186",grass:{much:1,tall:1},flowers:["#ffffff","#ffd23e","#e8483c","#8d6fe0","#ffffff"],cover:.46,cloud:["#ffffff","#a9c0d6"],ridgeColour:"#5f8f7c",ridge:[[-150,14,7,!1,.42],[-230,24,10,!1,.66]],motes:["#fff6cf",-.004,1,.55],height:(i,e)=>Ln(e,9,34)*(3.6+2.6*$t(3,i)+2*$t(5,i,1.4))+Ln(e,34,80)*(5+4*$t(2,i,2))+bu(i,e),things:["oak","oak","birch","bush","sheep","sheep","barn","oak","bush","poplar"],count:190,leaf:["#7fa83e","#6b9a3a","#90b549","#5f8f3a"]},{sky:["#2b86cf","#e6eef0"],fog:"#cfe4ec",near:90,far:330,sun:"#fff0d2",power:2.7,from:[-20,28,14],fill:.75,ground:["#d3b27a","#dfc590"],high:["#8fa85a"],dry:"#cdb27c",tip:"#d8cf8e",ballast:"#ab9d8a",sea:"#1c6c9c",grass:{much:.4,tall:1.35},rock:"#b8a78c",cover:.52,cloud:["#ffffff","#b5cde0"],ridgeColour:"#5b8c95",ridge:[[-260,3,9,!1,.55]],height:(i,e)=>-Ln(e,17,25)*3.4+Ln(e,30,62)*Math.max(0,$t(2,i,.6)-.35)*17+Bl(-9,-11,e)*Bl(-17,-14,e)*.35*(1+$t(13,i,e)),things:["hut","hut","boat","rock","boat","bush","hut"],count:100,leaf:["#93a85a","#a3b065"]},{sky:["#6fa7b8","#e6eed8"],fog:"#cfe0cf",near:40,far:175,sun:"#ffe7b0",power:3.1,from:[-27,20,13],fill:.5,ground:["#4c6e33","#5c7c39"],high:["#3d5f35"],dry:"#75653f",tip:"#8fae52",ballast:"#8d857a",grass:{much:.8,tall:1.05},flowers:["#b7a2ea","#ffffff","#8fa8f2"],cover:.5,cloud:["#fffdf2","#c3d3cf"],ridgeColour:"#3e6b59",ridge:[[-130,20,8,!1,.5],[-210,34,11,!1,.74]],motes:["#ffe9a3",.004,1.3,.7],height:(i,e)=>Ln(e,9,40)*(5+2.8*$t(4,i)+2*$t(7,i,2))+Ln(e,40,84)*(8+5*$t(3,i,1))+bu(i,e),things:["pine","pine","pine","birch","pine","pine","rock","cabin","pine","bush"],count:380,leaf:["#4f8248","#457a4a","#5b8a45","#3f7050"]},{sky:["#5f86c4","#ffd3a4"],fog:"#f0cfae",near:55,far:210,sun:"#ffbe78",power:3.7,from:[-30,15,14],fill:.5,glow:.35,ground:["#72843c","#849145"],high:["#6c7d3c"],dry:"#a4934f",tip:"#cdbb62",ballast:"#988c7e",grass:{much:.75,tall:.75},flowers:["#ffffff","#f2a03c","#d8567a"],cover:.44,cloud:["#ffe3c4","#b99db4"],ridgeColour:"#8d7f8c",ridge:[[-150,15,6,!1,.45],[-230,26,9,!1,.7]],motes:["#ffd9a0",.006,1.2,.5],height:(i,e)=>Ln(e,12,46)*(3.4+2*$t(2,i))+Ln(e,46,86)*(6+3*$t(3,i,1)),things:["house","house","house","oak","house","poplar","oak","church","bush","birch"],count:170,leaf:["#b08a34","#8f9a3c","#c4772f","#7c9140","#a9983a"]},{sky:["#4d5aa8","#ffc0a0"],fog:"#d9b3b4",near:60,far:260,sun:"#ffb588",power:4.4,from:[-28,18,17],fill:1,glow:.4,ground:["#6f8a4a","#7d9452"],high:["#6b6d5c"],dry:"#9a9260",tip:"#b9c07a",ballast:"#8a848a",snow:9.5,rock:"#77727f",grass:{much:.7,tall:.75},flowers:["#e9a3d0","#ffffff","#a48be0"],cover:.47,cloud:["#ffd0b4","#8f7fae"],ridgeColour:"#6a6590",ridge:[[-150,13,15,!0,.12],[-240,26,22,!0,.42]],motes:["#ffffff",.02,.9,.8],height:(i,e)=>Ln(e,9,26)*2.5+Ln(e,22,62)*(4+9*(1-Math.abs($t(3,i,.4)))+3*$t(8,i))*(.8+.2*$t(5,i,2))+Ln(e,24,44)*(1.6*$t(19,i,e*.3)+.9*$t(31,i,-e*.5))+bu(i,e),things:["pine","pine","pine","rock","rock","cabin","pine","bush"],count:240,leaf:["#4a7058","#54785a","#416452"]},{sky:["#070d26","#34467c"],fog:"#25325e",near:45,far:190,sun:"#a9c2ff",power:2.3,from:[-20,26,16],fill:.7,night:!0,ground:["#2f5250","#38605a"],high:["#2b3a4c"],dry:"#3d5560",tip:"#6f9a8c",ballast:"#454c62",grass:{much:.55,tall:.5},cover:.55,cloud:["#5a6a9c","#1c274c"],height:()=>0,things:["tower","tower","tower","poplar","tower","tower","lamp","lamp","bush","oak"],count:200,leaf:["#33564f","#3a5f55"]}];function vi(i,e,t,n,s,r,o,l="#efe8da"){i.as(Ke).box(l,t+.16,n+.16,.08,s,r,o).box(l,t+.3,.08,.18,s,r-n/2-.1,o+.05),e.box("#ffffff",t,n,.05,s,r,o+.03),i.box(l,.045,n,.04,s,r,o+.065).box(l,t,.045,.04,s,r+n*.1,o+.065)}var Bv={sheep(i,e,t,n,s){let r=s>.5?1:-1;i.as(Ke);for(let o=0;o<9;o++)i.ball(o%2?"#efe9dc":"#fbf7ec",.2+ne(s+o)*.07,e+(ne(s*9+o)-.5)*.75,t+.58+ne(s*5+o)*.22,n+(ne(s*3+o)-.5)*.4);i.ball("#f3eee2",.4,e,t+.6,n,{sx:1.2,sy:.85},2).ball("#37322f",.16,e+.58*r,t+.72,n,{sx:1.35},2).box("#37322f",.05,.05,.34,e+.5*r,t+.8,n);for(let o of[-.25,.25])for(let l of[-.13,.13])i.tube("#37322f",.04,.035,.4,e+o,t+.18,n+l,null,6)},barn(i,e,t,n,s,r){i.as(_i).box("#9c948a",4.6,.8,3.2,e,t,n).as(It).box("#a8412f",4.4,2.2,3,e,t+1.3,n).as(os).roof("#6b5248",5,1.7,3.8,e,t+2.35,n),i.as(It).box("#8c3324",1.3,1.7,.08,e,t+1,n+1.53).as(Ke);for(let o of[-1,1])i.box("#efe6d8",.1,1.75,.1,e+o*.68,t+1,n+1.55).box("#efe6d8",.1,2.1,.06,e,t+1,n+1.6,{rz:o*.68});i.box("#efe6d8",1.46,.1,.1,e,t+1.88,n+1.55),vi(i,r,.5,.5,e+1.45,t+1.5,n+1.52),vi(i,r,.5,.5,e-1.45,t+1.5,n+1.52)},cabin(i,e,t,n,s,r){i.as(_i).box("#8b857e",3,.8,2.4,e,t-.1,n).as(go).box("#8f6440",2.8,1.5,2.2,e,t+.95,n).as(os).roof("#55433a",3.5,1.5,3.1,e,t+1.65,n).as(_i).box("#857e79",.5,1.7,.5,e+.8,t+2.5,n-.3),i.as(It).box("#4e6a4a",.6,1.15,.06,e,t+.85,n+1.12),vi(i,r,.5,.5,e-.85,t+1.05,n+1.1),vi(i,r,.5,.5,e+.85,t+1.05,n+1.1)},hut(i,e,t,n,s,r){let o=["#c8463a","#2f78a5","#f0eadc","#3f9a80","#e6ab3c"][Math.floor(s*5)];i.as(Ke).box("#8f7a5e",1.8,.14,2.1,e,t+.14,n+.1).as(It).box(o,1.5,1.5,1.6,e,t+.95,n),i.as(It).box("#f4efe2",.12,1.5,.1,e-.72,t+.95,n+.8).box("#f4efe2",.12,1.5,.1,e+.72,t+.95,n+.8),i.as(os).add(new sn(1.32,.85,4),"#e9e2d2",e,t+2.1,n,{ry:Math.PI/4}).as(Ke).ball("#f4efe2",.09,e,t+2.58,n),vi(i,r,.42,.42,e+.36,t+1.15,n+.8),i.as(It).box("#f4efe2",.5,1.05,.05,e-.3,t+.75,n+.82)},boat(i,e,t,n,s){let r=new pi(1,18,10,0,Math.PI*2,Math.PI/2,Math.PI/2),o=s>.5?"#c8463a":"#f2eee2";i.as(Ke).add(r,o,e,-1.25,n,{sx:1.5,sy:.75,sz:.5}).add(new Ut(1,1,.08,18),"#a87a4c",e,-1.24,n,{sx:1.5,sz:.5}).tube("#6b4f38",.04,.05,4,e+.1,.6,n,null,6);let l=(a,c,u)=>{let f=new Jt([new j(0,0),new j(a,0),new j(c,u)]);return new rn(f,{depth:.03,bevelEnabled:!1})};i.add(l(-1.25,0,3.2),"#fbf7ec",e+.02,-.75,n).add(l(1.15,0,2.7),s>.3?"#fbf7ec":"#e6ab3c",e+.2,-.75,n)},house(i,e,t,n,s,r){let o=2.8+s*1.6,l=2.3+Math.floor(ne(s*77)*2)*1.35,a=ne(s*31)>.45,c=a?["#a9573f","#b96a4a","#9c5342"][Math.floor(ne(s*13)*3)]:["#eadfca","#dcc3a0","#e7d9c4"][Math.floor(ne(s*13)*3)];i.as(_i).box("#94897d",o+.12,1,2.72,e,t,n).as(a?rr:Ke).box(c,o,l+1,2.6,e,t+l/2-.4,n).as(os).roof(s>.5?"#54505c":"#8a4c3a",o+.45,1.6,3.3,e,t+l+.1,n);for(let f of[-1,1])i.as(rr).box("#96523f",.5,1.3,.5,e+f*o*.32,t+l+1.2,n).as(Ke).tube("#b9765a",.09,.11,.3,e+f*o*.32,t+l+1.98,n,null,8);let u=["#2f5d56","#8b2f2a","#294a78","#3b3b46"][Math.floor(ne(s*91)*4)];i.as(Ke).box("#efe8da",.8,1.35,.08,e,t+.8,n+1.31).as(It).box(u,.62,1.2,.08,e,t+.75,n+1.34).as(Ke).box("#8f867b",.9,.14,.4,e,t+.12,n+1.5).box("#54505c",1,.08,.4,e,t+1.6,n+1.48);for(let f of[-1,1])for(let h=1.05;h<l;h+=1.35)vi(i,r,.5,.65,e+f*o*.3,t+h+.05,n+1.3);l>3&&vi(i,r,.45,.65,e,t+2.45,n+1.3)},church(i,e,t,n,s,r){i.as(_i).box("#b9ad99",4.6,3.6,2.6,e,t+.9,n).box("#c0b5a1",1.8,6.4,1.8,e-2.9,t+2.2,n).as(os).roof("#54505c",4.9,1.9,3.2,e,t+2.65,n).add(new sn(1.4,3.6,4),"#54505c",e-2.9,t+7.1,n,{ry:Math.PI/4}),i.as(Ke).box("#d9b24a",.06,.7,.06,e-2.9,t+9.1,n).box("#d9b24a",.4,.06,.06,e-2.9,t+9.2,n).tube("#17244f",.42,.42,.1,e-2.9,t+4.3,n+.9,"z",20),r.tube("#ffffff",.34,.34,.12,e-2.9,t+4.3,n+.92,"z",20);for(let o=0;o<3;o++)vi(i,r,.4,1.2,e-.9+o*1.2,t+1.3,n+1.3,"#d5cab6")},tower(i,e,t,n,s,r){let o=Math.min(1,(-n-12)/50),l=3+s*2.4,a=4+o*12+ne(s*53)*9,c=["#3a4972","#4a567f","#31406a","#565c82"][Math.floor(ne(s*17)*4)],u=l*.9,f=ne(s*7)>.5;i.as(ne(s*23)>.5?rr:Ke).box(c,l,a,u,e,a/2,n).as(Ke).box("#566390",l+.2,.24,u+.2,e,a,n).box("#2a3459",l*.45,.8,l*.4,e-l*.15,a+.4,n).tube("#2a3459",.03,.05,2.4,e+l*.25,a+1.3,n,null,5).box("#8a93bb",l+.12,1.3,u+.12,e,.6,n),f&&i.box(c,l*.6,a*.22,u*.6,e,a*1.1,n);let h=Math.max(3,Math.round(l/.85));r.box("#ffffff",l*.8,.7,.05,e,.75,n+u/2+.07);for(let d=1.9;d<a-.8;d+=1.15){i.box("#59669a",l+.06,.07,u+.06,e,d-.45,n);for(let m=0;m<h;m++)(ne(s*999+d*7+m)>.45?r:i).box(ne(s*999+d*7+m)>.45?"#ffffff":"#18213f",l/h*.55,.62,.05,e+(m-(h-1)/2)*(l/h)*.92,d+.05,n+u/2+.02)}s>.6&&r.ball("#ff5a4a",.12,e+l*.25,a+2.5,n)},lamp(i,e,t,n,s,r){i.as(Ke).tube("#232b44",.05,.1,3.1,e,1.5,n,null,8).tube("#232b44",.14,.18,.3,e,.15,n,null,8).tube("#232b44",.3,.12,.16,e,3.45,n,null,10),r.ball("#ffffff",.2,e,3.2,n,{},2)}},Su={oak:1.35,birch:1.15,poplar:1.25,pine:1,bush:.85,rock:.8},Eu=Ft();function Ld(i){let e=yi[i],t=new et,n=new et,s=new st,r=new Ol,o=(u,f,h,d,m=e.height(f,h))=>{let y=u==="rock",g=y?e.rock||"#8f8c8a":e.leaf[Math.floor(ne(f*1.7+h)*e.leaf.length)];r.add(u,f,m-(y?.12:.06)*d,h,d,g,ne(f+h)*6.28,y?.72:1)};t.as(go);for(let u=0;u<qt;u+=1.25)t.box(e.night?"#333849":"#6d5745",.5,.2,2.7,u+.6,.22,(ne(u)-.5)*.08,{rz:0});{let u=new Jt([[-2.5,-.05],[2.5,-.05],[1.6,.2],[-1.6,.2]].map(([f,h])=>new j(f,h)));t.as(or).add(new rn(u,{depth:qt,bevelEnabled:!1}),e.ballast,0,0,0,{ry:Math.PI/2}).as(Ke)}for(let u=0;u<qt;u+=1.25)for(let f of[-.78,.78])t.box("#4a4540",.24,.1,.42,u+.6,.33,f);for(let u=0;u<5200;u++){let f=ne(u*1.7)*2-1,h=Math.sign(f)*Math.abs(f)**.7*2.5,d=.06+ne(u*3.1)*.075;r.add("gravel",ne(u*2.3+5)*qt,.16-Math.max(0,Math.abs(h)-1.35)*.17,h,d,e.ballast,u)}for(let u=0;u<e.count;u++){let f=e.things[u%e.things.length],h=ne(u*7.3+i*91),d=ne(u*3.7+i*13)*(qt-6)+3,m=ne(u*9.1+i*5),y=-10.5-m**1.4*62;f==="hut"&&(y=-10.8-m*2.5),f==="sheep"&&(y=-9.5-m*16),f==="boat"&&(y=-34-m*50),(f==="house"||f==="tower")&&(y=-12-m**1.3*52),(f==="church"||f==="barn"||f==="cabin")&&(y=-15-m*18),f==="lamp"&&(y=-8.6),f!=="boat"&&e.sea&&y<-17&&(y=-10.5-m*5);let g=e.height(d,y);e.snow&&g>e.snow-(Su[f]?1:0)||(Su[f]?o(f,d,y,Su[f]*(.75+h*.65)):Bv[f](t,d,g-.1,y,h,n))}for(let u=0;u<130;u++){let f=u<40,h=ne(u*5.7+i)*(qt-4)+2,d=f?5.6+ne(u*2.3)*3:10+ne(u*4.9)*17;o(u%3||e.sea?e.sea&&u%2?"rock":"bush":"rock",h,d,(f?.35:.6)+ne(u+i)*.35,0)}for(let u=6;u<qt;u+=20){let f=e.night?"#262d45":"#6b5442";t.as(Pn).tube(f,.08,.12,5.8,u,2.7,-7.4,null,8).as(Ke).box(f,.12,.12,1.5,u,5.1,-7.4);for(let h of[-.6,.6]){t.tube("#dfe5e6",.05,.06,.16,u,5.24,-7.4+h,null,6);let d=5.3,m=u;for(let y=1;y<=8;y++){let g=y/8,p=u+g*20,x=5.3-Math.sin(g*Math.PI)*.55;t.box("#2a2c33",Math.hypot(p-m,x-d),.022,.022,(p+m)/2,(x+d)/2,-7.4+h,{rz:Math.atan2(x-d,p-m)}),m=p,d=x}}}let l=new Rt({color:"#1b2534",roughness:.12,metalness:.3,envMapIntensity:1.3,emissive:"#ffb95a",emissiveIntensity:0,vertexColors:!1});s.add(Md(e),t.mesh(Eu),n.mesh(l,!1),r.build(),Sd(e,i));let a=s.clone();a.position.x=qt;let c=new st;return c.add(s,a),c.userData.still=new st,e.sea&&c.userData.still.add(Td(e)),c.userData.ridges=Rd(e),c.userData.still.add(c.userData.ridges),c.userData.windows=l,c}function zv(){let i=document.createElement("canvas");i.width=1024,i.height=160;let e=new Ii(i);return e.colorSpace=Yt,e.anisotropy=8,{texture:e,draw:n=>{let s=i.getContext("2d");s.fillStyle="#f7f3e8",s.fillRect(0,0,1024,160),s.strokeStyle="#17244f",s.lineWidth=12,s.strokeRect(12,12,1e3,136),s.fillStyle="#17244f",s.textAlign="center",s.textBaseline="middle";let r=88;do s.font=`400 ${r}px "Lato Digits", "Hammersmith One", "Trebuchet MS", sans-serif`,r-=4;while(s.measureText(n).width>930);s.fillText(n,512,84),e.needsUpdate=!0}}}var cr=["#b8483c","#3a6ea5","#5c8a4a","#7c5295","#c9822f","#2f7d7a"],Pd=["#f0c8a4","#8d5a3b","#d9a06f","#5f3b29","#e8b98f"],ur=["#2d3448","#7a4a3e","#e9dcc6","#3f5d49"];function wu(){let i=new st,e=new et,t=new et,n=Ft();e.as(_i).box("#a79f92",58,1,5.4,-6,.5,-4.85).as(hd).box("#b8b0a2",58,.1,5.3,-6,1,-4.85).box("#ded6c4",58,.14,.75,-6,1.02,-2.3).as(Ke).box("#e2b330",58,.15,.14,-6,1.02,-2.85),e.as(It);for(let E=-34.5;E<22.6;E+=.42)(E<3.6||E>15.2)&&e.box("#ece4d2",.12,.95,.05,E,1.5,-7.35);e.as(Ke).box("#ece4d2",38.4,.08,.05,-15.6,1.68,-7.4).box("#ece4d2",7.4,.08,.05,19,1.68,-7.4),e.as(rr).box("#ab5a42",9,3.4,3,9.5,2.7,-6).as(os).roof("#525a6b",9.9,2,4.2,9.5,4.4,-6).as(_i).box("#a79f92",9.3,.5,3.2,9.5,1.25,-6),e.as(_i);for(let E of[5.2,13.8])e.box("#e9dcc6",.4,3.4,3.1,E,2.7,-6);e.as(Ke).box("#e9dcc6",9.1,.25,3.1,9.5,4.3,-6);for(let E of[7.2,12]){e.as(rr).box("#8e4f3c",.7,2,.7,E,6.2,-6.4).as(Ke).box("#d8c9ae",.86,.14,.86,E,7.2,-6.4);for(let S of[-.17,.17])e.tube("#b9765a",.1,.13,.42,E+S,7.45,-6.4,null,10)}e.box("#e9dcc6",1.4,2.5,.08,9.5,2.2,-4.49).as(It).box("#2f5d56",1.1,2.1,.1,9.5,2.05,-4.46).as(Ke).ball("#e2b04a",.06,9.9,2.05,-4.38);for(let E of[6.7,8,11,12.3])vi(e,t,.72,1.25,E,2.6,-4.49,"#e9dcc6");t.box("#ffffff",.7,.35,.06,9.5,3.4,-4.44),e.as(It).box("#2f5d56",10,.14,1.9,9.5,4,-3.6,{rx:.12}).as(Ke).box("#e9dcc6",10,.07,.1,9.5,3.92,-2.66);for(let E=0;E<20;E++)e.box(E%2?"#f1ead9":"#2f5d56",.5,.36,.06,4.75+E*.5,3.72,-2.7);for(let E of[5.2,9.5,13.8]){e.tube("#2f5d56",.07,.09,2.9,E,2.45,-2.95,null,12).tube("#2f5d56",.15,.18,.4,E,1.2,-2.95,null,12).tube("#e2b04a",.11,.11,.08,E,3.45,-2.95,null,12);for(let S of[-1,1])e.box("#2f5d56",.07,.7,.07,E+S*.24,3.6,-2.95,{rz:S*-.8})}e.tube("#17244f",.55,.55,.16,9.5,5.15,-4,"z",32).tube("#e2b04a",.49,.49,.2,9.5,5.15,-4,"z",32),t.tube("#ffffff",.45,.45,.2,9.5,5.15,-3.98,"z",32),e.box("#17244f",.045,.3,.02,9.42,5.25,-3.86,{rz:.6}).box("#17244f",.035,.38,.02,9.62,5.29,-3.86,{rz:-.7}).ball("#17244f",.045,9.5,5.15,-3.86);for(let E=0;E<12;E++)e.box("#17244f",.025,.07,.02,9.5+Math.sin(E*.5236)*.38,5.15+Math.cos(E*.5236)*.38,-3.87,{rz:-E*.5236});for(let E of[-2,-14])e.box("#7a5a3e",2,.12,.6,E,1.55,-5.6).box("#7a5a3e",2,.5,.1,E,1.95,-5.9).box("#2b334c",.12,.5,.5,E-.8,1.25,-5.6).box("#2b334c",.12,.5,.5,E+.8,1.25,-5.6);for(let E of[-28,-18,-1.7,2.6,17.5])e.tube("#2b334c",.07,.11,3.6,E,2.8,-4.2,null,8).box("#2b334c",.6,.1,.6,E,5,-4.2),t.box("#ffffff",.4,.5,.4,E,4.72,-4.2);let s=e.mesh(n),r=new Rt({color:"#1b2534",roughness:.15,metalness:.3,envMapIntensity:1.2,emissive:"#ffc873",emissiveIntensity:0});i.add(s,t.mesh(r,!1));let o=zv(),l=new Rt({map:o.texture,roughness:.6,envMapIntensity:.3}),a=new et;for(let E of[-9.8,-3.2,19.7,26.3])a.tube("#2b334c",.08,.08,4.6,E,3.2,-6.6,null,8);i.add(a.mesh(n));for(let E of[-6.5,23]){let S=new rt(new pn(7,1.1,.12),l);S.position.set(E,4.9,-6.5),S.castShadow=!0,i.add(S)}let c=new et;for(let E of[6.7,8,11,12.3])c.box("#8a6b4c",1.25,.2,.08,E,2.8,-4.38,{rz:.35}).box("#7d6045",1.25,.2,.08,E,2.4,-4.38,{rz:-.3});c.box("#8a6b4c",1.7,.24,.08,9.5,2.3,-4.38,{rz:.5}).box("#7d6045",1.7,.24,.08,9.5,2.3,-4.34,{rz:-.5});let u=c.mesh(Eu);i.add(u);let f=new et,h=new sn(.26,.6,3);for(let E=0;E<22;E++){let S=E/21;f.add(h,["#c94f43","#e2b04a","#3b7ea6","#4f9a80"][E%4],4.5+S*10,4.75-Math.sin(S*Math.PI*3)**2*.35,-2.5,{rx:Math.PI,sz:.2})}for(let E of[5.9,13.1,-4.4,-11]){f.box("#7a4a3e",1.3,.45,.5,E,1.25,-3.6);for(let S=0;S<6;S++)f.ball(["#f0b429","#dd3f35","#fbf3e2"][S%3],.13,E-.5+S*.2,1.68,-3.5+S%2*.14,{},2).ball("#4f8a35",.17,E-.5+S*.2,1.54,-3.55,{},1)}let d=f.mesh(Eu);i.add(d);let m=new st;i.add(m);let y=(E,S,v,M,R)=>{let T=lr(E,M,R,Pd[Math.floor(ne(E)*Pd.length)]);return T.position.set(S,1.05,v),T.userData.at=E,m.add(T),T},g=0,p=0,x=new Te("#8f929c"),b=new Te("#ffffff"),_={group:i,name:"",set(E,S,v){_.name=E,o.draw(E),g=p=S?1:0,m.children.forEach(R=>R.geometry.dispose()),m.clear();let M=E.length*7+E.charCodeAt(0);v==="wren"?y(3,4.2,-2.75,"#e0a92e","#17244f"):(y(M,4.2,-2.75,cr[M%cr.length],ur[M%ur.length]),y(M+5,15.6,-3.4,cr[(M+2)%cr.length],ur[(M+1)%ur.length]),y(M+9,-1,-3.3,cr[(M+4)%cr.length],ur[(M+3)%ur.length])),_.first=v,_.talking=!1,_.tick(0,0)},open(){p=1},redraw(){o.draw(_.name)},get light(){return g},tick(E,S){g+=Math.sign(p-g)*Math.min(Math.abs(p-g),E*.9);let v=Bl(0,1,g);r.emissiveIntensity=v*(_.night?1.15:.7),n.color.copy(x).lerp(b,v),u.visible=v<.5,d.visible=v>.02,d.scale.y=Math.max(.01,v),d.position.y=(1-v)*1.2,m.children.forEach((R,T)=>{R.visible=_.first==="wren"||v>.5,R.position.y=1.05+(v>.5?Math.abs(Math.sin(S*5+T*1.3))*(_.talking?.05:.16)*v:0)});let M=m.children[0];M&&(M.rotation.x=_.talking?Math.sin(S*9)*.05:0,M.scale.y=_.talking?1+Math.abs(Math.sin(S*11))*.05:1)}};return _}var kv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Dd=`uniform sampler2D tDepth; uniform mat4 uInv; varying vec2 vUv;
  vec3 at(vec2 uv) { vec4 p = uInv * vec4(uv * 2.0 - 1.0, textureLod(tDepth, uv, 0.0).x * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
  float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`;function Nd(i){let e=new rt(new dt,null),t=new jn,n=new Qi;e.geometry.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),e.geometry.setAttribute("uv",new He([0,0,2,0,0,2],2)),e.frustumCulled=!1,t.add(e);let s=(E,S)=>new At({uniforms:E,vertexShader:kv,fragmentShader:S,depthTest:!1,depthWrite:!1}),r=E=>({value:E}),o=s({tDepth:r(null),uInv:r(new lt),uSize:r(new j),uScale:r(1)},Dd+`
    uniform vec2 uSize; uniform float uScale;
    void main() {
      if (texture2D(tDepth, vUv).x > 0.99999) { gl_FragColor = vec4(1.0); return; }
      vec3 p = at(vUv), dx = dFdx(p), dy = dFdy(p), n = normalize(cross(dx, dy)); float sum = 0.0, a = dither(gl_FragCoord.xy) * 6.2831, reach = min(1.5 * uScale / -p.z, 0.09);
      for (int i = 0; i < 12; i++) {
        float r = (float(i) + 0.5) / 12.0; a += 2.39996;
        vec3 w = at(vUv + vec2(cos(a) * uSize.y / uSize.x, sin(a)) * r * reach) - p;
        sum += max(0.0, dot(w, n) - 0.03 + p.z * 0.0004) / (dot(w, w) + 0.06) * step(dot(w, w), 9.0);
      }
      gl_FragColor = vec4(vec3(clamp(1.0 - sum / 12.0 * 1.25, 0.0, 1.0)), 1.0);
    }`),l=s({t:r(null),uPx:r(new j),uCut:r(1)},`uniform sampler2D t; uniform vec2 uPx; uniform float uCut; varying vec2 vUv;
    void main() { vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) c += min(texture2D(t, vUv + uPx * vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0)).rgb, 6.0);
      c *= 0.25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(uCut, uCut + 0.7, l), 1.0); }`),a=s({t:r(null),uDir:r(new j)},`uniform sampler2D t; uniform vec2 uDir; varying vec2 vUv;
    void main() { vec3 c = texture2D(t, vUv).rgb * 0.2; float w[4]; w[0] = 0.17; w[1] = 0.12; w[2] = 0.075; w[3] = 0.035;
      for (int i = 0; i < 4; i++) { vec2 o = uDir * (float(i) * 1.6 + 1.3); c += (texture2D(t, vUv + o).rgb + texture2D(t, vUv - o).rgb) * w[i]; } gl_FragColor = vec4(c, 1.0); }`),c=s({tDepth:r(null),uInv:o.uniforms.uInv,tScene:r(null),tShade:r(null),tGlow:r(null),tHaze:r(null),uPx:r(new j),uHalf:r(new j),uFull:r(1),uGlow:r(.5),uWarm:r(new Te("#fff")),uH:r(800)},Dd+`
    uniform sampler2D tScene, tShade, tGlow, tHaze; uniform vec2 uPx, uHalf; uniform float uFull, uGlow, uH; uniform vec3 uWarm;
    float soft(float z) { float d = -z - 38.0; return clamp(d > 0.0 ? (d - 14.0) / 60.0 : (-d - 7.0) / 16.0, 0.0, 1.0); }
    float tone(vec3 c) { float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
    vec3 near(vec2 o) { return textureLod(tScene, vUv + o, 0.0).rgb; }
    // Smooth jagged edges by blending along them (the FXAA method)
    vec3 smoothed(vec3 c) {
      float m = tone(c), a = tone(near(uPx * vec2(-1.0, -1.0))), b = tone(near(uPx * vec2(1.0, -1.0))), d = tone(near(uPx * vec2(-1.0, 1.0))), e = tone(near(uPx));
      float lo = min(m, min(min(a, b), min(d, e))), hi = max(m, max(max(a, b), max(d, e)));
      if (hi - lo < max(0.02, hi * 0.1)) return c;
      vec2 dir = vec2(-((a + b) - (d + e)), (a + d) - (b + e));
      dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + max((a + b + d + e) * 0.03, 0.008)), -6.0, 6.0) * uPx;
      vec3 p = 0.5 * (near(dir * -0.1667) + near(dir * 0.1667)), q = p * 0.5 + 0.25 * (near(dir * -0.5) + near(dir * 0.5)); float t = tone(q);
      return t < lo || t > hi ? p : q;
    }
    void main() {
      vec3 c = texture2D(tScene, vUv).rgb; float ao = 1.0;
      if (uFull > 0.5) {
        float z = at(vUv).z, r = soft(z) * uH * 0.0042;
        if (r > 0.6) { // blur from things at the same distance only, so nothing smears off the train
          vec3 sum = c; float n = 1.0, a = dither(gl_FragCoord.xy) * 6.2831;
          for (int i = 0; i < 14; i++) { a += 2.39996; vec2 o = vUv + vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 14.0) * r * uPx; float w = smoothstep(-9.0, -3.0, z - at(o).z + (z > -31.0 ? 9.0 : 0.0)); sum += min(textureLod(tScene, o, 0.0).rgb, 8.0) * w; n += w; }
          c = sum / n;
        }
        ao = 0.0; for (int i = 0; i < 9; i++) ao += textureLod(tShade, vUv + uHalf * vec2(mod(float(i), 3.0) - 1.0, floor(float(i) / 3.0) - 1.0) * 1.3, 0.0).r;
        ao = mix(ao / 9.0, 1.0, smoothstep(55.0, 110.0, -z));
      } else c = smoothed(c);
      c *= mix(vec3(0.42, 0.46, 0.62), vec3(1.0), ao);
      c += (texture2D(tGlow, vUv).rgb * 0.6 + texture2D(tHaze, vUv).rgb) * uGlow;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.1) * uWarm;
      vec2 e = vUv - 0.5; c *= 1.0 - dot(e, e) * 0.34;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (dither(gl_FragCoord.xy + 7.0) - 0.5) / 255.0;
    }`),u=(E={})=>new fn(4,4,{type:Sn,depthBuffer:!1,...E}),f=null,h=u({type:on}),d=u(),m=u(),y=u(),g=u(),p=(E,S)=>{e.material=E,i.setRenderTarget(S),i.render(t,n)},x=0,b=0,_=0;return{warm:c.uniforms.uWarm.value,glow:c.uniforms.uGlow,cut:l.uniforms.uCut,size(E,S,v){if(x=v,b=E,_=S,v===3)return;let M=[4,2,0,0][v];(!f||f.samples!==M)&&(f?.depthTexture.dispose(),f?.dispose(),f=u({depthBuffer:!0,samples:M,type:to,format:no,depthTexture:new Vn(4,4)})),f.setSize(E,S);let R=(T,I)=>T.setSize(Math.max(1,Math.round(E/I)),Math.max(1,Math.round(S/I)));R(h,2),R(d,4),R(m,4),R(y,12),R(g,12)},render(E,S){if(x===3){i.setRenderTarget(null),i.render(E,S);return}if(i.setRenderTarget(f),i.render(E,S),o.uniforms.uInv.value.copy(S.projectionMatrixInverse),x<2){let R=o.uniforms;R.tDepth.value=f.depthTexture,R.uSize.value.set(b,_),R.uScale.value=S.projectionMatrix.elements[5]*.5,p(o,h)}let v=(R,T,I,D)=>{a.uniforms.t.value=R.texture,a.uniforms.uDir.value.set(I/R.width,D/R.height),p(a,T)};l.uniforms.t.value=f.texture,l.uniforms.uPx.value.set(1/b,1/_),p(l,d),v(d,m,1,0),v(m,d,0,1),v(d,y,2,0),v(y,g,0,1),v(g,y,1,0),v(y,g,0,1);let M=c.uniforms;M.tScene.value=f.texture,M.tDepth.value=f.depthTexture,M.tShade.value=h.texture,M.tGlow.value=d.texture,M.tHaze.value=g.texture,M.uPx.value.set(1/b,1/_),M.uHalf.value.set(2/b,2/_),M.uFull.value=x<2?1:0,M.uH.value=_,p(c,null)}}}var Hv=Ft(),Gv=(i,e,t)=>{for(let n=0;n<5;n++)i.as(Ke).tube(n%2?"#c89a64":"#ecd0a0",e-n*e*.2,e-n*e*.2,t+.02+n*.008,0,0,0,"z",24);return i},Vv=i=>{i.as(Ke);for(let e=0;e<26;e++)i.ball(e%2?"#5f9a3d":"#4f8a35",.15,(ne(e)-.5)*.7,1.25+(ne(e+9)-.5)*.6,(ne(e+20)-.5)*.7,{sy:.45,rx:e,ry:e*2},0);return i},Ud=(i,e,t)=>new L(i,e,t),Wv={rocks(i,e){[[-.2,.75,-1.1,1.05],[.3,.7,.2,1.2],[-.1,.65,1.4,.95],[.9,.5,-.6,.7],[.1,1.75,-.5,.85],[.2,1.6,.8,.7],[-.8,.45,.5,.6],[.1,2.5,.1,.55]].forEach(([t,n,s,r],o)=>i(l=>l.as(or).add(xn(o+1),["#98949a","#aaa39c","#85848f"][o%3],0,0,0,{s:r*1.12,sy:r*.95,ry:e(o)*6,rz:e(o+9)}),t,n,s))},log(i){for(let e=0;e<4;e++)i(t=>Gv(t.as(Pn).tube("#8a6749",.56,.6,1.5,0,0,0,"z",24),.5,1.5),1.5-e*.85,1,-2.1+e*1.25,-.6);i(e=>{for(let t=0;t<90;t++){let n=ne(t)*6.28,s=ne(t+40)*2-1,r=Math.sqrt(1-s*s)*1.15;e.ball(["#4f8a35","#5f9a3d","#3f7430"][t%3],.2+ne(t+7)*.12,Math.cos(n)*r,s,Math.sin(n)*r,{sy:.5,ry:n,rx:s},0)}e.ball("#2c4d22",.95,0,0,0,{},2)},2.6,1.5,-3.3),i(e=>Vv(e.as(Pn).tube("#7a5a40",.08,.17,1.3,0,.6,0,null,10)),.3,1.4,-.4),i(e=>e.as(Pn).tube("#7a5a40",.05,.13,.9,0,.4,0,null,10),-.6,1.4,.8)},snow(i){[[0,.7,-1.2,1.25],[.2,.8,.3,1.45],[0,.6,1.6,1.1],[1,.45,-.2,.85],[-.9,.45,.6,.8],[.1,1.75,-.3,.9],[.1,1.6,.8,.7]].forEach(([e,t,n,s],r)=>i(o=>o.ball(r%2?"#fbfdff":"#eaf1fb",s,0,0,0,{sy:.8},4),e,t,n))},hay(i){for(let[e,t,n]of[[0,.95,-1.5],[0,.95,.1],[0,.95,1.7],[.1,2.15,-.7],[.1,2.15,.9]])i(s=>{s.as(Pn).tube("#e3b850",.72,.72,1.42,0,0,0,"z",32).as(Ke);for(let r=0;r<6;r++)s.add(new _n(.62-r*.11,.06,6,28),r%2?"#c99b38":"#ecc968",0,0,.7).add(new _n(.62-r*.11,.06,6,28),"#c99b38",0,0,-.7);for(let r of[-.35,.35])s.add(new _n(.73,.018,5,32),"#8a6a2a",0,0,r);for(let r=0;r<46;r++){let o=ne(r*3)*6.28;s.box(r%2?"#f0d27a":"#c99b38",.02,.3,.02,Math.cos(o)*.74,Math.sin(o)*.74,ne(r)*1.4-.7,{rz:o+ne(r+5)-.5,rx:ne(r+9)-.5})}},e,t,n)},crates(i,e){for(let[t,n,s,r,o]of[[0,0,.95,-1.4,1.35],[1,.1,.95,.2,1.35],[2,-.1,.85,1.7,1.15],[3,0,2.2,-.7,1.1],[4,.1,2.1,.7,.95],[5,1.2,.7,.4,.85]])i(l=>{l.as(It).box(["#c08850","#ad7743","#cb9960"][t%3],o,o,o,0,0,0);for(let a of[-1,1])l.box("#7d5330",o*1.04,o*.13,o*1.04,0,a*o*.44,0).box("#7d5330",o*.13,o,o*1.03,a*o*.46,0,0)},n,s,r,e(t)*.4-.2)},goats(i,e){for(let[t,n,s]of[[0,0,-1.3],[1,.5,.3],[2,-.2,1.7]])i(r=>{let o=["#f3efe4","#8a6a52","#d8cdbb"][t];r.ball(o,.5,0,.75,0,{sx:1.4,sy:.92},4).ball(o,.25,-.76,1.24,0,{sx:1.25},3).ball(o,.16,-1,1.15,0,{sx:1.2},3).tube(o,.17,.27,.62,-.56,1,0,null,16).ball(o,.1,.72,1,0,{sy:1.6},2).ball("#4b3a36",.05,-1.17,1.17,0,{sz:1.4},2);for(let l=0;l<40;l++){let a=ne(l)*6.28,c=ne(l+60)*1.3-.65;r.ball(o,.13,c,.72+Math.sin(a)*.38,Math.cos(a)*.42,{sy:1.4,rx:a},1)}for(let l of[-1,1])r.ball(o,.09,-.62,1.32,l*.26,{sz:1.7,sy:.5},2);for(let l of[-1,1])r.add(new sn(.07,.42,6),"#4b4038",-.72,1.6,l*.13,{rz:-.5}).ball("#22222a",.05,-1.02,1.28,l*.16).box("#4b4038",.12,.62,.12,-.4,.2,l*.2).box("#4b4038",.12,.62,.12,.42,.2,l*.2);r.add(new sn(.09,.3,5),"#efe9dc",-.98,.95,0,{rx:Math.PI})},n,.42,s,e(t)-.5,!0)}},Fd=[["hay","log","goats","crates"],["crates","rocks","log","goats"],["log","rocks","goats","log"],["crates","hay","log","rocks"],["snow","rocks","goats","snow"],["crates","rocks","log","snow"]];function Od(i,e){let t=new st,n=l=>ne(e*3.7+l*1.9),s=[];Wv[i]((l,a,c,u,f=0,h=!1)=>{let d=new et;l(d);let m=d.mesh(Hv);m.position.set(a,c,u),m.rotation.y=f,t.add(m),s.push({m,alive:h,v:Ud(0,0,0),w:Ud(0,0,0),home:c})},n);let r=!1,o=0;return{group:t,from:null,u:null,burst(l){r=!0,s.forEach((a,c)=>{let u=a.m.position.z>=.1?1:-1;a.alive?a.v.set(1+n(c)*2,7.5,u*6.5):(a.v.set((5+n(c)*9)*l,(6+n(c+5)*8)*l,(u*(3+n(c+11)*6)-1)*l),a.w.set(n(c)*9-4,n(c+3)*9-4,-4-n(c+7)*7))})},tick(l,a){if(!r)return s.forEach((c,u)=>{c.alive&&(c.m.position.y=c.home+Math.max(0,Math.sin(a*5+u*2))*.1)}),!0;o+=l;for(let c of s)c.m.scale.setScalar(Math.max(.001,Math.min(1,(1.35-o)/.45))),c.v.y-=22*l,c.m.position.addScaledVector(c.v,l),c.m.rotation.x+=c.w.x*l,c.m.rotation.y+=c.w.y*l,c.m.rotation.z+=c.w.z*l,c.m.position.y<c.home*.5&&c.v.y<0&&(c.m.position.y=c.home*.5,c.v.y*=c.alive?-.8:-.35,c.v.x*=.6,c.v.z*=c.alive?.95:.6,c.w.multiplyScalar(.5));return o<1.35},dispose(){s.forEach(l=>l.m.geometry.dispose())}}}var Tu=Ft({roughness:.6}),Xv=new Rt({vertexColors:!0,roughness:.3,metalness:.8,envMapIntensity:1.1}),Au=.46,zl=24,Ru=5;function Bd(){let i=new st,e=new st,t=[];i.visible=!1,i.add(e);let n=new et;n.soft("#b83a31",3.4,.3,1.9,.08,0,.72,0).box("#e2b04a",3.42,.08,1.92,0,.74,0).as(It).box("#8a6244",3.1,.06,1.7,0,.9,0).as(Ke),n.box("#20242e",.16,1.1,.5,.35,1.4,0);for(let[y,g,p]of[[1.05,.08,0],[1.6,.08,0]])n.as(It).box("#8d6038",g,.6,1.5,y,1.2,p);for(let y of[-.72,.72])n.box("#a8713f",.62,.6,.08,1.32,1.2,y);for(let y=0;y<7;y++)n.as(Ke).add(xn(y+20,1),"#2b2e38",1.2+ne(y+3)*.26,1.5,-.5+y*.17,{s:.2+ne(y)*.09,ry:y});e.add(n.mesh(Tu));for(let y of[-1.05,1.05])for(let g of[-.8,.8]){let p=new et().tube("#20242e",.42,.42,.16,0,0,0,"z",18).tube("#e2b04a",.3,.3,.18,0,0,0,"z",18);for(let b=0;b<3;b++)p.box("#20242e",.6,.08,.2,0,0,0,{rz:b*Math.PI/3});let x=p.mesh(Tu);x.position.set(y,.42,g),e.add(x),t.push(x)}let s=new et().tube("#8d96a6",.07,.07,2.2,0,0,0,"x",8).tube("#8d96a6",.07,.07,1,-1.1,0,0,"z",8).tube("#8d96a6",.07,.07,1,1.1,0,0,"z",8).mesh(Xv);s.position.set(.35,1.95,0),e.add(s);let r=lr(3,"#e0a92e","#17244f","#c98e66",!0);r.position.set(-.95,.92,0),r.rotation.y=1,e.add(r);let o=new Ri(xn(8,1).scale(.56,.56,.56),new Rt({color:"#2a2d38",roughness:.22,metalness:.35,flatShading:!0,envMapIntensity:1.6}),zl),l=new Ri(new ti(.58,2),new dn({color:new Te("#ffc93c").multiplyScalar(1.5),side:Bt}),zl);o.frustumCulled=l.frustumCulled=!1,o.castShadow=!0,i.add(o,l);let a=Array.from({length:Ru},()=>{let g=new et().as(Pn).tube("#8a6749",.52,.52,3,0,0,0,"z",24).as(Ke).tube("#f0d3a3",.42,.42,3.04,0,0,0,"z",24).tube("#b98d5c",.24,.24,3.07,0,0,0,"z",12).tube("#f0d3a3",.13,.13,3.1,0,0,0,"z",12).tube("#7a5a40",.1,.14,.5,.2,.6,-.6,null,6).mesh(Tu);return i.add(g),g}),c=new lt,u=new Lt,f=new nn,h=new L,d=new L,m=new lt().makeScale(0,0,0);return{group:i,draw(y,g,p){let x=y.y>0,b=p?0:Math.sin(y.bump*40)*y.bump*.35;e.position.y=Au-.02+y.y,e.rotation.z=(x?y.vy*.018:0)+b;for(let v of t)v.rotation.z=-y.x/.42;let _=Math.sin(y.x*.7);s.rotation.z=_*.2,r.scale.y=1-Math.max(0,_)*.06;let E=0,S=0;for(let v of y.items){let M=v.x-y.x;if(!(v.gone||M<-30||M>45)){if(v.what==="coal"){if(E>=zl)continue;c.compose(h.set(M,Au+v.y-.1+(p?0:Math.sin(g*4+v.x)*.08),0),u.setFromEuler(f.set(.4,g*1.6+v.x,0)),d.setScalar(1)),o.setMatrixAt(E,c),l.setMatrixAt(E++,c)}else if(S<Ru){let R=a[S++],T=v.hit;R.visible=T<1,R.position.set(M+T*9,Au+.5+Math.max(-.3,T*6-T*T*13),T*7),R.rotation.set(0,0,-T*9)}}}for(;E<zl;E++)o.setMatrixAt(E,m),l.setMatrixAt(E,m);for(;S<Ru;S++)a[S].visible=!1;o.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0}}}var Mi=(i,e,t)=>new L(i,e,t),hs=Math.PI*2;function Iu(i){return i.map(([e,t,n,s],r)=>{let o=Mi(e,t,n),l=Math.abs(t)<.9?Mi(0,1,0).cross(o).normalize():Mi(1,0,0).cross(o).normalize(),a=o.clone().cross(l),c=o.clone().multiplyScalar(s),u=[[-9,-9],[9,-9],[9,9],[-9,9]].map(([f,h])=>c.clone().addScaledVector(l,f).addScaledVector(a,h));for(let f=0;f<i.length&&u.length;f++){if(f===r)continue;let[h,d,m,y]=i[f],g=[],p=x=>x.x*h+x.y*d+x.z*m-y;for(let x=0;x<u.length;x++){let b=u[x],_=u[(x+1)%u.length],E=p(b),S=p(_);E<=1e-7&&g.push(b),(E<-1e-7&&S>1e-7||E>1e-7&&S<-1e-7)&&g.push(b.clone().lerp(_,E/(E-S)))}u=g}return{n:o,poly:u}}).filter(e=>e.poly.length>2)}function Hl(i){let e=[],t=[];for(let{n:s,poly:r}of Iu(i))for(let o=1;o<r.length-1;o++)for(let l of[r[0],r[o],r[o+1]])e.push(l.x,l.y,l.z),t.push(s.x,s.y,s.z);let n=new dt;return n.setAttribute("position",new He(e,3)),n.setAttribute("normal",new He(t,3)),n}var us=(i,e,t,n,s)=>{let r=Math.hypot(e,t);return[Math.cos(i)*e/r,t/r,Math.sin(i)*e/r,(e*n+t*s)/r]};function kl(i,{crown:e=.32,table:t=.56,depth:n=.86}={}){let s=[[0,1,0,e]],r=1-t;for(let o=0;o<16;o++){let l=o/16*hs+hs/32,a=i(l);if(s.push(us(l,e*1.42,a*r,a,0),us(l,n*1.1,-a,a,0)),o%2)continue;let c=o/16*hs,u=i(c),f=c+hs/16,h=i(f);s.push(us(c,e,u*r,u,0),us(c,n,-u,u,0),us(f,e*.62,h*r,h*(t+.045),e*.885))}return s}function qv(i,e,t){let n=[[0,1,0,.34]];for(let s=0;s<8;s++){let r=s/8*hs,o=s%2?t:s%4?e:i,l=o,a=0;for(let[c,u]of[[1.5,.12],[.95,.12],[.6,.12]])n.push(us(r,c,1,l,a)),l-=u/c,a+=u;l=o,a=0;for(let[c,u]of[[1.7,.26],[1.12,.24],[.78,.3]])n.push(us(r,c,-1,l,a)),l-=u/c,a-=u}return n}var _o=(i,e,t)=>{let n=[];for(let s=0;s<6;s++){let r=s/6*hs,o=l=>1+(ne(t+s*1.7+l)-.5)*.22;n.push([Math.cos(r),0,Math.sin(r),i*o(0)]);for(let l of[1,-1]){let a=Mi(Math.cos(r)*.79,l*.61,Math.sin(r)*.79).normalize();n.push([a.x,a.y,a.z,.61*e*(1+(ne(t+s*3.1+l)-.5)*.16)])}}return n},Yv=(i,e)=>{let t=[];for(let n of[-1,1]){t.push([n,0,0,i],[0,n,0,i],[0,0,n,i]);for(let s of[-1,1])for(let r of[-1,1])t.push([n,s,r].map(o=>o/Math.sqrt(3)).concat((3*i-e)/Math.sqrt(3)))}return t},Zv=i=>{let e=[],t=Math.SQRT1_2;for(let n of[-t,t])for(let s of[-t,t])e.push([n,s,0,i],[n,0,s,i],[0,n,s,i]);return e},Jv=(i,e)=>t=>Math.hypot(i*Math.cos(t),e*Math.sin(t)),Kv=(i,e)=>t=>i*(Math.abs(Math.cos(t))+Math.abs(Math.sin(t)))+e,$v=(i,e)=>t=>Math.max(i,e*Math.cos(t)),zd={quartz:{planes:_o(.42,1.2,1),ior:1.55,split:.03,clear:[.95,.975,1],edge:.35,body:.1,lean:.12,parts:[[0,.1,.92,0,.15,0],[.15,-.55,.6,.5,-.12,.12],[-.2,.75,.48,-.5,-.22,.18]],base:"#a79f98"},amethyst:{planes:_o(.4,1.05,7),ior:1.55,split:.03,clear:[.68,.34,.95],edge:.25,body:.16,lean:.12,parts:[[0,.04,.88,0,.16,-.05],[.25,-.62,.66,.5,-.05,.1],[.2,.6,.7,-.48,-.03,.05],[.85,.12,.55,-.1,-.16,.48],[-.6,-.3,.6,.2,0,-.42],[.55,-1.05,.42,.66,-.32,.32],[.5,1.1,.42,-.66,-.3,.3]],base:"#6d6078"},fluorite:{planes:Yv(.62,.09),ior:1.43,split:.02,clear:[.5,.98,.84],zone:[.8,.55,1],edge:.4,body:.3,lean:.45,parts:[[0,0,.98,0,0,0],[.5,.6,.62,.55,.35,.3],[.9,-.3,.52,-.58,-.32,.4]]},garnet:{planes:Zv(.88),ior:1.8,split:.03,clear:[.93,.2,.2],edge:.35,body:.16,lean:.62},peridot:{planes:kl($v(.74,1.12),{depth:.72}),ior:1.67,split:.03,clear:[.72,.93,.16],lean:1,turn:Math.PI/2},emerald:{planes:qv(.78,1.04,1.06),ior:1.6,split:.02,clear:[.07,.82,.42],garden:1,lean:1},sapphire:{planes:kl(Jv(1.06,.84),{depth:.8}),ior:1.77,split:.03,clear:[.1,.27,.93],lean:1},ruby:{planes:kl(Kv(.46,.4),{depth:.82}),ior:1.77,split:.03,clear:[.96,.08,.22],lean:1},diamond:{planes:kl(()=>1),ior:2.42,split:.045,clear:[.97,.985,1],lean:1.12},amber:{round:1,size:[.98,.76,.52],ior:1.54,clear:[.98,.6,.1],lean:0},opal:{round:2,size:[1,.8,.5],ior:1.45,clear:[.9,.95,1],lean:0},agate:{round:3,size:[1,.86,.17],ior:1.54,clear:[1,1,1],lean:0}},Qv=`varying vec3 vP, vN, vEye; varying mat3 vTurn;
  void main() { vP = position; vN = normal; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz; mat3 m = mat3(modelMatrix); vTurn = mat3(normalize(m[0]), normalize(m[1]), normalize(m[2])); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,kd=`varying vec3 vP, vN, vEye; varying mat3 vTurn; uniform vec3 uClear; uniform float uIor, uSplit, uBright; uniform sampler2D uNoise;
  float lamp(vec3 w, vec3 at, float size, float soft) { return smoothstep(1.0 - size - soft, 1.0 - size, dot(w, at)); }
  vec3 room(vec3 w) {
    vec3 c = mix(vec3(0.035, 0.04, 0.085), vec3(0.2, 0.22, 0.34), smoothstep(-0.6, 1.0, w.y)) + vec3(0.2, 0.11, 0.05) * smoothstep(0.2, 1.0, -w.x) * 0.8;
    c += vec3(1.0, 0.97, 0.92) * 5.2 * lamp(w, vec3(-0.424, 0.707, 0.566), 0.035, 0.03);
    c += vec3(1.0, 0.8, 0.52) * 4.2 * lamp(w, vec3(-0.86, 0.12, 0.496), 0.02, 0.03);
    c += vec3(0.72, 0.86, 1.0) * 4.6 * lamp(w, vec3(0.743, 0.446, 0.499), 0.02, 0.03);
    c += vec3(1.0) * 2.6 * lamp(w, vec3(0.1, 0.24, 0.9656), 0.007, 0.01);
    c += vec3(0.9, 0.95, 1.0) * 2.4 * lamp(w, vec3(0.2, 0.96, -0.196), 0.06, 0.08) + vec3(0.8, 0.85, 1.0) * 1.5 * lamp(w, vec3(0.36, -0.64, 0.6788), 0.03, 0.05) + vec3(1.0, 0.9, 0.8) * 1.2 * lamp(w, vec3(-0.5, -0.5, 0.7071), 0.02, 0.04);
    return c;
  }
  float mirror(float c) { float f = (uIor - 1.0) / (uIor + 1.0); f *= f; return f + (1.0 - f) * pow(1.0 - clamp(c, 0.0, 1.0), 5.0); }
  vec3 shine(vec3 d, vec3 n) { return min(vec3(1.7), 0.7 * room(normalize(vTurn * reflect(d, n)))) * mirror(dot(-d, n)); }
  float rnd(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`,Hd=`gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`,Gd=57,jv=kd+`uniform vec4 uPlanes[${Gd}]; uniform int uBounces, uCount; uniform float uEdge, uBody; uniform vec3 uZone; uniform float uGarden;
  // Light leaving through a facet, for one colour. x: how much goes out, y: how much is thrown back inside.
  vec2 leave(vec3 d, vec3 m, float ior, int k) {
    vec3 o = refract(d, -m, ior); if (dot(o, o) < 0.5) return vec2(0.0, 1.0);
    float f = mirror(dot(o, m)); vec3 l = room(normalize(vTurn * o)); return vec2((1.0 - f) * (k == 0 ? l.r : k == 1 ? l.g : l.b), f);
  }
  void main() {
    vec3 d = normalize(vP - vEye), n = normalize(vN), p = vP - n * 1e-4, c = shine(d, n), keep = vec3(1.0 - mirror(dot(-d, n)));
    float edge = 9.0; for (int j = 0; j < uCount; j++) { float s = uPlanes[j].w - dot(uPlanes[j].xyz, vP); if (dot(uPlanes[j].xyz, n) < 0.9999) edge = min(edge, s); }
    d = refract(d, n, 1.0 / uIor);
    for (int i = 0; i < 7; i++) {
      if (i >= uBounces) break;
      float t = 1e5; vec3 m = vec3(0.0, 1.0, 0.0);
      for (int j = 0; j < uCount; j++) { float a = dot(uPlanes[j].xyz, d); if (a > 1e-4) { float s = (uPlanes[j].w - dot(uPlanes[j].xyz, p)) / a; if (s < t) { t = s; m = uPlanes[j].xyz; } } }
      t = max(t, 0.0); vec3 hit = p + d * t, tint = uClear;
      if (uZone.x > 0.0) { vec3 q = abs(p + d * t * 0.5); float r = max(q.x, max(q.y, q.z)); tint = mix(uClear, uZone, smoothstep(0.1, 0.4, r) * (0.55 + 0.45 * sin(r * 34.0))); }
      if (uGarden > 0.0) { vec4 g = texture2D(uNoise, (p.xy + p.z * 0.6 + d.xy * t * 0.4) * 0.55); keep *= 1.0 - 0.3 * smoothstep(0.62, 0.8, g.g); }
      keep *= pow(tint, vec3(t));
      vec2 r = leave(d, m, uIor - uSplit, 0), g = leave(d, m, uIor, 1), b = leave(d, m, uIor + uSplit, 2); // each colour bends a little differently
      c += keep * vec3(r.x, g.x, b.x); vec3 left = vec3(r.y, g.y, b.y);
      keep *= left; d = reflect(d, m); p = hit - m * 1e-4;
      if (max(keep.r, max(keep.g, keep.b)) < 0.02) break;
    }
    c += keep * room(normalize(vTurn * d)) * 0.6;
    c += (uClear * 0.7 + 0.3) * smoothstep(0.02, 0.0, edge) * uEdge;
    c = c * (0.92 + 0.12 * uBright) + uClear * uClear * uBody * (0.7 + 0.6 * dot(normalize(vTurn * n), vec3(-0.42, 0.7, 0.57)));
    ${Hd}`,ey=i=>kd+`uniform vec3 uSize; uniform float uTime;
  ${i===1?`
  float dot2(vec2 q, vec2 at, vec2 r) { q = (q - at) / r; return dot(q, q); }
  float leg(vec2 q, vec2 a, vec2 b) { q -= a; b -= a; return length(q - b * clamp(dot(q, b) / dot(b, b), 0.0, 1.0)); }
  float ant(vec2 q) { // caught in the resin long ago
    float s = smoothstep(1.15, 0.85, min(dot2(q, vec2(-0.155, 0.0), vec2(0.115, 0.075)), min(dot2(q, vec2(0.0, 0.005), vec2(0.066, 0.04)), dot2(q, vec2(0.12, 0.012), vec2(0.062, 0.055))))), l = 1.0;
    for (int i = 0; i < 3; i++) for (int j = 0; j < 2; j++) { float x = float(i) - 1.0, y = j == 0 ? 1.0 : -1.0; vec2 k = vec2(x * 0.09 + 0.01, y * 0.12); l = min(l, min(leg(q, vec2(x * 0.03, y * 0.02), k), leg(q, k, k + vec2(x * 0.07 - 0.02, y * 0.07)))); }
    l = min(l, min(min(leg(q, vec2(0.16, 0.03), vec2(0.23, 0.09)), leg(q, vec2(0.23, 0.09), vec2(0.3, 0.07))), min(leg(q, vec2(0.16, -0.01), vec2(0.24, -0.05)), leg(q, vec2(0.24, -0.05), vec2(0.31, -0.03)))));
    return max(s, smoothstep(0.013, 0.006, l));
  }`:""}
  ${i===2?`
  vec3 rainbow(float h) { return clamp(abs(fract(h + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
  vec3 play(vec3 p, vec3 look, float size) { // patches of tiny balls: each patch flashes one colour, from one side
    p *= size; vec3 cell = floor(p), best = vec3(0.0); float near = 9.0, next = 9.0;
    for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = cell + vec3(x, y, z), q = o + vec3(rnd(o), rnd(o + 7.1), rnd(o + 3.7)) - p; float d = dot(q, q); if (d < near) { next = near; near = d; best = o; } else next = min(next, d); }
    vec3 tilt = normalize(vec3(rnd(best + 1.3), rnd(best + 5.9), rnd(best + 9.2)) - 0.5); float a = dot(tilt, look);
    return rainbow(rnd(best) * 0.55 + a * 0.85) * pow(0.5 + 0.5 * sin(a * 9.0 + rnd(best + 2.0) * 6.28), 2.0) * smoothstep(0.0, 0.12, sqrt(next) - sqrt(near));
  }`:""}
  void main() {
    vec3 d = normalize(vP - vEye), n = normalize(vN), c = shine(d, n) * 1.2, i = refract(d, n, 1.0 / uIor); float open = 1.0 - mirror(dot(-d, n));
    ${i===1?`
    vec3 a = vP / uSize, b = i / uSize; float t = max(0.0, -2.0 * dot(a, b) / dot(b, b)); vec3 far = vP + i * t, m = normalize(far / (uSize * uSize)), o = refract(i, -m, uIor); if (dot(o, o) == 0.0) o = reflect(i, m);
    vec3 glow = room(normalize(vTurn * o)) * 0.8 + vec3(0.5, 0.42, 0.3) * (0.5 + 0.5 * dot(normalize(vTurn * n), vec3(-0.4, 0.8, 0.4)));
    float cloud = texture2D(uNoise, (vP.xy + i.xy * t * 0.5) * 0.35).r, s = abs(i.z) > 0.05 ? -vP.z / i.z : -1.0; vec3 q = vP + i * s;
    glow *= pow(uClear, vec3(t * (1.0 + cloud * 0.9)));
    if (s > 0.0 && s < t) { glow *= 1.0 - 0.93 * ant(mat2(0.94, 0.34, -0.34, 0.94) * (q.xy - vec2(0.05, -0.02)) * 0.72); }
    for (int k = 0; k < 7; k++) { vec3 g = vec3(rnd(vec3(k, 1, 2)) - 0.5, rnd(vec3(k, 5, 3)) - 0.5, (rnd(vec3(k, 9, 4)) - 0.5) * 0.4) * vec3(1.4, 1.0, 1.0), w = g - vP; float r = 0.018 + 0.03 * rnd(vec3(k, 2, 8)), e = length(w - i * dot(w, i)) / r; glow += vec3(1.0, 0.75, 0.35) * (smoothstep(1.0, 0.8, e) * smoothstep(0.3, 0.95, e) * 0.7); }
    c += glow * open;`:i===2?`
    vec3 w = normalize(vTurn * n); float lit = 0.35 + 0.65 * clamp(dot(w, vec3(-0.42, 0.7, 0.57)), 0.0, 1.0);
    vec3 look = normalize(vTurn * i) + vTurn[0] * 0.8, milk = mix(vec3(0.5, 0.62, 0.78), vec3(0.95, 0.93, 0.98), texture2D(uNoise, vP.xy * 0.3 + i.xy * 0.1).r) * lit * 0.62;
    vec3 fire = play(vP + i * 0.1, look, 4.2) + play(vP + i * 0.28 + 3.0, look, 6.5) * 0.7 + play(vP + i * 0.5 + 8.0, look, 3.0) * 0.55;
    c += (milk + fire * (0.85 + 0.5 * uBright) * (0.55 + 0.6 * lit)) * open;`:`
    vec2 q = vP.xy; vec4 k = texture2D(uNoise, q * 0.21 + 0.3); float r = length(q / uSize.xy) + (k.r - 0.5) * 0.42 + (texture2D(uNoise, q * 0.6).g - 0.5) * 0.07, b = r * 15.0, f = fract(b), id = floor(b), h = rnd(vec3(id, 3.0, 1.0));
    vec3 one = mix(mix(vec3(0.78, 0.27, 0.12), vec3(0.96, 0.78, 0.6), h), mix(vec3(0.36, 0.13, 0.12), vec3(0.98, 0.93, 0.86), rnd(vec3(id, 8.0, 2.0))), step(0.55, rnd(vec3(id, 1.0, 5.0)))), two = one * 0.72;
    vec3 body = mix(two, one, smoothstep(0.0, 0.25, f) * (0.86 + 0.14 * sin(b * 25.0)));
    float heart = smoothstep(0.3, 0.24, r); vec3 cell; { vec2 g = q * 15.0, o = floor(g); float near = 9.0; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) { vec2 w = o + vec2(x, y); vec2 e = w + vec2(rnd(vec3(w, 1.0)), rnd(vec3(w, 2.0))) - g; float l = dot(e, e); if (l < near) { near = l; cell = vec3(w, 1.0); } } } // small crystals in the hollow middle
    body = mix(body, vec3(0.6, 0.62, 0.74) * (0.45 + 0.8 * rnd(cell)) + 2.5 * pow(0.5 + 0.5 * sin(rnd(cell + 4.0) * 40.0 + dot(vTurn[2], vec3(30.0, 22.0, 5.0))), 24.0), heart);
    if (abs(n.z) < 0.5) body = vec3(0.33, 0.25, 0.2) * (0.6 + 0.8 * texture2D(uNoise, vP.xz * 0.8 + vP.y).g);
    c += body * (0.3 + 0.75 * clamp(dot(normalize(vTurn * n), vec3(-0.42, 0.6, 0.68)), 0.0, 1.0)) * open;`}
    c *= 1.0 + 0.25 * uBright;
    ${Hd}`,Vd={value:5};var Wd=i=>{Vd.value=[6,5,4,3][i]},Cu={};function ty(i){if(Cu[i])return Cu[i];let e=zd[i],t={uNoise:{value:qn},uClear:{value:Mi(...e.clear)},uIor:{value:e.ior},uSplit:{value:e.split||0}},n,s;if(e.round)if(t.uSize={value:Mi(...e.size)},s=ey(e.round),e.round===3){let o=new Jt(Array.from({length:60},(l,a)=>{let c=a/60*hs,u=1+.05*Math.sin(c*3+1)+.03*Math.sin(c*7)+.02*Math.sin(c*13);return new j(Math.cos(c)*u*e.size[0],Math.sin(c)*u*e.size[1])}));n=new rn(o,{depth:.2,bevelThickness:.05,bevelSize:.05,bevelSegments:4}),n.translate(0,0,-.1)}else{n=new pi(1,64,40);let o=n.attributes.position,l=n.attributes.normal,a=Mi();for(let c=0;c<o.count;c++)a.fromBufferAttribute(o,c),l.setXYZ(c,...a.clone().divide(t.uSize.value).normalize().toArray()),a.multiply(t.uSize.value),o.setXYZ(c,a.x,a.y,a.z)}else n=Hl(e.planes),s=jv,Object.assign(t,{uPlanes:{value:Array.from({length:Gd},(o,l)=>new yt(...e.planes[l]||[0,0,0,9]))},uCount:{value:e.planes.length},uEdge:{value:e.edge||0},uBody:{value:e.body??.05},uBounces:Vd,uZone:{value:e.zone?Mi(...e.zone):Mi(0,0,0)},uGarden:{value:e.garden||0}});let r=o=>new At({uniforms:{...t,uBright:{value:o}},vertexShader:Qv,fragmentShader:s});return Cu[i]={geometry:n,plain:r(0),bright:r(1),base:e.base&&iy(e.base)}}var ny=Ft({roughness:.75});function iy(i){let e=new et().as(Bi);for(let[t,n,s,r]of[[0,-.66,0,.62],[.42,-.62,.2,.42],[-.45,-.62,.14,.42],[0,-.6,.42,.36]])e.add(xn(r*40,2),i,t,n,s,{s:r,sy:r*.62});return e.mesh(ny)}function hr(i,e=!1){let t=zd[i],n=ty(i),s=new st,r=new st,o=new st;for(let[a,c,u,f,h,d]of t.parts||[[0,0,1,0,0,0]]){let m=new rt(n.geometry,e?n.bright:n.plain);m.position.set(f,h,d),m.rotation.set(a,0,c),m.scale.setScalar(u),m.castShadow=!0,o.add(m)}n.base&&o.add(n.base.clone()),o.rotation.y=t.turn||0,r.rotation.x=t.lean,r.add(o),s.add(r);let l=t.round||t.lean>.9;return s.userData={id:i,body:o,lean:r,flat:l,turn(a,c=0){o.rotation.y=(t.turn||0)+(t.round?0:a),r.rotation.x=t.lean+c,s.rotation.y=l?Math.sin(a)*.55:0}},s}var Jd={sky:["#1a1c3a","#4a3a58"],fog:"#141226",near:46,far:90,sun:"#a9bfff",power:1.7,from:[-12,26,16],fill:.6,glare:.5,cut:1.35,ground:["#3a2c30"],night:!0,ridgeColour:"#141226",motes:["#ffdca0",.003,.8,.5]},ai=(i,e,t)=>new L(i,e,t),vo=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),ln=i=>new Te(i),Du=Ft({roughness:.68,envMapIntensity:.55}),Kd=Ft({roughness:.7}),Gl=new Rt({vertexColors:!0,roughness:.32,metalness:.85,envMapIntensity:1.3}),Nu=new Rt({vertexColors:!0,roughness:.12,metalness:.1,envMapIntensity:1.6});Nu.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vColor.rgb * (0.35 + 0.9 * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 1.5));")};function sy(){let i=[[34,-1.2],[13,-.5],[4,-.05],[1.6,.12],[-1.6,.12],[-6,.3],[-8.6,1.6],[-10.6,5],[-10.4,9],[-7.5,13],[-1,15.6],[8,16.4],[16,17]].map(([g,p])=>ai(0,p,g)),e=new Ws(i),t=170,n=88,s=120,r=[],o=[],l=[],a=ln("#fff"),c=ln("#6e6070"),u=ln("#4d4a68"),f=ln("#8a6a5a"),h=(g,p,x)=>Math.sin(g*.9+x)*Math.sin(p*.8+g*.3)+.55*Math.sin(g*2.1+p*1.7)*Math.sin(x*1.9+p)+.3*Math.sin(g*4.3+x*3.1)*Math.sin(p*4.1+1);for(let g=0;g<=n;g++){let p=g/n,x=e.getPointAt(p),b=e.getTangentAt(p),_=ai(0,b.z,-b.y);for(let E=0;E<=t;E++){let S=(E/t-.5)*s,v=x.y<1?vo((Math.abs(x.z+1.4)-3.6)/3)*.35+.02:1,M=.5+.5*Math.sin(S*.21+1),R=(h(S*.55,x.y*.6,x.z*.6)*1.1+h(S*1.7,x.y*1.9,x.z*1.8)*.3+(x.y>9?-M*1.6:0))*v;if(r.push(S,x.y+_.y*R,x.z+_.z*R),a.copy(c).lerp(u,.5+.5*Math.sin(S*.17+x.y*.4)).lerp(f,.35*(.5+.5*Math.sin(S*.31-x.y*.7+2))),x.y<.6&&a.lerp(f,.4),o.push(a.r,a.g,a.b),E<t&&g<n){let T=g*(t+1)+E;l.push(T,T+1,T+t+1,T+1,T+t+2,T+t+1)}}}let d=new dt;d.setAttribute("position",new He(r,3)),d.setAttribute("color",new He(o,3)),d.setAttribute("surf",new vt(new Float32Array(r.length/3).fill(Bi),1)),d.setIndex(l),d.computeVertexNormals();let m=Ft({roughness:.62,envMapIntensity:.5,side:zt}),y=new rt(d,m);return y.receiveShadow=!0,y}var Xd=["#4fd8e8","#9a5cf0","#f05c9a","#4fe0a0","#5c86f5","#f0a84a"];function ry(){let i=new et,e=[1,2,3].map(t=>Hl(_o(.26,1.35,t)));return[[-27,3.4,-8.6],[-19.5,1.2,-7.4],[-15.4,6.5,-9.6],[-10.6,1,-7],[-6.8,7.6,-9.4],[-2.6,4.6,-9.9],[2.6,7.4,-9.6],[7.2,4.4,-9.8],[11.4,1,-7],[14.6,6.4,-9.6],[19,1.4,-7.4],[26,4,-8.8],[-23,9,-9.4],[21.5,9,-9.4]].forEach(([t,n,s],r)=>{let o=Xd[r%Xd.length],l=n<2;for(let a=0;a<8;a++){let c=h=>ne(r*13.1+a*3.7+h),u=.35+c(1)*.75,f=(c(2)-.5)*1.7;i.add(e[a%3],ln(o).lerp(ln(a%3?o:"#ffffff"),.35),t+f*1.1,n+(l?0:(c(3)-.5)*1.5),s+.3+c(5)*.5,{s:u,rx:(l?.25:1.05)+(c(4)-.5)*.6,rz:-f*.75,ry:c(6)*3})}}),i.mesh(Nu,!1)}function oy(){let i=new et,e=new et,t=new et,n="#8a6547";i.as(go);for(let o=-50;o<50;o+=1.25)i.box("#6d5745",.5,.2,2.7,o,.2,0,{ry:(ne(o)-.5)*.06});i.as(Bi);for(let o=0;o<260;o++){let l=.07+ne(o)*.2,a=(ne(o+5)-.5)*11-1;i.add(xn(o%7,0),["#6b6070","#584f66","#7d6a62"][o%3],ne(o*1.7)*76-38,.16,a,{s:l,sy:l*.7,ry:o})}for(let o of[-26,-13.2,13.2,26]){i.as(Pn);for(let l of[-6.4,3.4])i.tube(n,.36,.42,10.4,o+(l>0?.15:0),5,l,null,14);i.tube(n,.42,.42,11.6,o,10.2,-1.5,"z",14).add(new Ut(.2,.2,3,10),n,o,9,-5.4,{rx:-.8}).add(new Ut(.2,.2,3,10),n,o,9,2.4,{rx:.8}),i.as(Ke);for(let l of[-6.8,3.9])i.tube("#d9b27e",.3,.3,.02,o,10.2,l<0?-7.31:4.31,"z",14)}for(let[o,l,a]of $d){e.tube("#3a3d48",.02,.02,10.2-l-.75,o,(10.2+l+.75)/2,a,null,6).add(new sn(.42,.3,12),"#4a4d58",o,l+.62,a).tube("#4a4d58",.4,.4,.1,o,l-.48,a,null,12);for(let c=0;c<4;c++)e.tube("#4a4d58",.025,.025,.95,o+Math.cos(c*1.57+.78)*.34,l,a+Math.sin(c*1.57+.78)*.34,null,5);t.tube("#ffb950",.27,.3,.85,o,l,a,null,14)}for(let[o,l,a]of[[-17.4,-4,1.3],[-16.6,-2.7,.9],[16.8,-4.3,1.2],[18,-3,.95]]){i.as(It).box("#a8743f",a,a,a,o,.3+a/2,l,{ry:o}).as(Ke);for(let c of[-1,1])i.box("#6f4a2c",a*1.05,a*.12,a*1.05,o,.3+a/2+c*a*.43,l,{ry:o})}let s=t.mesh(new dn({color:ln("#ffd18a").multiplyScalar(2.6)}),!1),r=new st;return r.add(i.mesh(Du),e.mesh(Gl),s),r}var $d=[[-12.4,7.4,-1.6],[12.4,7.4,-1.6]];function ay(){let i=new At({uniforms:{uNoise:{value:qn},uTime:Kt.time},transparent:!0,depthWrite:!1,blending:mi,side:zt,vertexShader:"varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform sampler2D uNoise; uniform float uTime; void main() { float x = (v.x - 0.5) / mix(0.5, 0.2, v.y), s = texture2D(uNoise, vec2(x * 0.24 + uTime * 0.004, 0.3)).r, d = texture2D(uNoise, vec2(x * 0.3, v.y * 0.5 + uTime * 0.012)).r; gl_FragColor = vec4(vec3(0.5, 0.62, 1.0) * smoothstep(1.0, 0.35, abs(x)) * smoothstep(0.0, 0.35, v.y) * (0.25 + s * s * 1.5) * (0.6 + d * 0.6) * 0.34, 1.0); }"}),e=new rt(new Rn(15,21),i);return e.position.set(-3.5,9,-6.2),e.rotation.z=-.3,e.renderOrder=4,e}var Qd=i=>i.multiplyScalar(1+.035*(Math.sin(i.x*5.1+1)+Math.sin(i.y*4.7+i.z*3)+Math.sin(i.z*5.9+i.x*2)));function ly(i,e,t,n,s){let r=[],o=[],l=[],a=[],c=ln("#fff"),u=ln("#efe6f2"),f=ln(t);i.forEach(({n:d,poly:m,outer:y})=>{let g=m.reduce((x,b)=>x.add(b),ai(0,0,0)).divideScalar(m.length),p=(x,b,_,E)=>{if(E){let S=x.clone().lerp(b,.5),v=b.clone().lerp(_,.5),M=_.clone().lerp(x,.5);for(let R of[[x,S,M],[S,b,v],[M,v,_],[S,v,M]])p(...R,E-1);return}for(let S of[x,b,_]){let v=S.length(),M=Qd(S.clone()).sub(s),R=y?d.clone().lerp(S.clone().normalize(),.5).normalize():d;r.push(M.x,M.y,M.z),o.push(R.x,R.y,R.z),a.push(y?Bi:Ke),y?c.copy(n).multiplyScalar(.9+.2*ne(Math.round(S.y*3)+.3)):c.copy(f).lerp(u,v<.42?.12:v<.52?.8:v<.62?.35:.75).lerp(n,vo((v-.66)/.2)),l.push(c.r,c.g,c.b)}};for(let x=0;x<m.length;x++)p(g,m[x],m[(x+1)%m.length],2)});let h=new dt;for(let[d,m,y]of[["position",r,3],["normal",o,3],["color",l,3],["surf",a,1]])h.setAttribute(d,new He(m,y));return h}var Pu=[[.05,1.1,.16,.6,-.1,.24,.13,-.18,-.06,-.55,.1,-1],[.16,.6,.5,.68,.74,.42,1.05,.5],[-.1,.24,-.45,.12,-.62,-.22,-1,-.3],[.13,-.18,.46,-.34,.62,-.75],[-.45,.12,-.72,.5]];function cy(i,e,t,n,s,r=Pu){let o=[],l=t%2?1:-1,a=(c,u)=>{let f=l*c*1.15-e,h=u*.95+.1,d=ai(Math.sin(f)*Math.cos(h),Math.sin(h),Math.cos(f)*Math.cos(h));return Qd(d.multiplyScalar(Math.min(...i.map(([m,y,g,p])=>{let x=d.x*m+d.y*y+d.z*g;return x>0?p/x:9}))+s))};return r.forEach((c,u)=>{for(let f=0;f<c.length-2;f+=2)for(let h=0;h<3;h++){let[d,m]=[h,h+1].map(p=>{let x=p/3,b=p%3?(ne(t+u*5+f*3+p)-.5)*.14:0;return a(c[f]+(c[f+2]-c[f])*x+b,c[f+1]+(c[f+3]-c[f+1])*x+b)}),y=n*(u?.75:1),g=new Ut(y,y,d.distanceTo(m)+y,5,1);g.applyQuaternion(new Lt().setFromUnitVectors(ai(0,1,0),m.clone().sub(d).normalize())),d.lerp(m,.5),g.translate(d.x,d.y,d.z),o.push(g)}}),rs(o)}var jd=i=>i.map(([e,t,n,s])=>({thick:n,out:s,m:new dn({color:ln(e).multiplyScalar(t),fog:!1})})),uy=jd([["#3a1408",1,.062,-.02],["#ff9a1e",1.7,.036,.02],["#ffe08a",2.4,.017,.045]]),hy=jd([["#160a0c",1,.046,.004]]),Lu=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.3,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ii(i)})(),ep=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d");e.translate(64,64);for(let[t,n]of[[0,62],[Math.PI/2,62],[Math.PI/4,26],[-Math.PI/4,26]]){e.save(),e.rotate(t);let s=e.createLinearGradient(-n,0,n,0);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,"#fff"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.beginPath(),e.moveTo(-n,0),e.lineTo(0,-2.6),e.lineTo(n,0),e.lineTo(0,2.6),e.fill(),e.restore()}return new Ii(i)})(),Vl=(i,e,t=1,n=!0)=>new Ur(new Hs({map:i,color:ln(e).multiplyScalar(t),transparent:!0,blending:mi,depthWrite:!1,depthTest:!n,fog:!1})),qd=i=>i.glowing?"glow":i.cracked?"dark":"";function Yd(i,e,t){let n=M=>ne(i*7.13+M*1.31),s=ln(["#8d8390","#7c7689","#94857f"][i%3]),r=new st,o=new st,l=[],a=8+e,c=Array.from({length:17},(M,R)=>{let T=1-(R+.5)/17*2,I=R*2.39996+i,D=Math.sqrt(1-T*T),N=ai(Math.cos(I)*D+(n(R)-.5)*.4,T+(n(R+20)-.5)*.3,Math.sin(I)*D+(n(R+40)-.5)*.4).normalize();return[N.x,N.y,N.z,.8+n(R+60)*.2]}),u=Array.from({length:a},(M,R)=>{let T=1-(R+.5)/a*2,I=R*2.39996+i*2,D=Math.sqrt(1-T*T),N=.45+n(R+80)*.25;return ai(Math.cos(I)*D*N,T*N,Math.sin(I)*D*N)});u.forEach((M,R)=>{let T=u.filter((W,k)=>k!==R).map(W=>{let k=W.clone().sub(M),$=k.length(),X=W.clone().add(M).multiplyScalar(.5);return k.divideScalar($),[k.x,k.y,k.z,k.dot(X)]}),I=[...c,...T],D=I.map((W,k)=>({p:W,j:k})),N=Iu(I).map(W=>({...W,outer:D.some(({p:k,j:$})=>$<c.length&&k[0]===W.n.x&&k[1]===W.n.y&&k[2]===W.n.z)}));if(!N.length)return;let F=M.clone(),z=new rt(ly(N,c,t,s,F),Du);z.position.copy(F),z.castShadow=z.receiveShadow=!0,o.add(z),l.push({m:z,home:F.clone(),out:F.clone().normalize(),v:ai(0,0,0),w:ai(0,0,0)})});let f=[1.05,1.42,1.85][e];o.scale.set(f*1.1,f,f),o.rotation.y=n(90)*6;let h=new et,d=Hl(_o(.3,1.3,i)),m=[];for(let M=0;M<6+e*3;M++){let R=(n(M+100)-.5)*2.4,T=n(M+130)*1.3-.15,I=ai(Math.sin(R)*Math.cos(T),Math.sin(T),Math.cos(R)*Math.cos(T)),D=.17+n(M+160)*.17;h.add(d,ln(t).lerp(ln("#ffffff"),.15),I.x*f*1.02,I.y*f*.9,I.z*f*.92,{s:D*(.8+e*.25),rx:Math.PI/2-Math.asin(I.y)+(n(M)-.5)*.4,ry:Math.atan2(I.x,I.z),rz:(n(M+9)-.5)*.5}),m.push(I.multiplyScalar(f*1.12))}let y=h.mesh(Nu),g=Vl(Lu,t,2.2,!1),p=Vl(ep,"#ffffff",1.6);g.scale.setScalar(0),p.scale.setScalar(0),r.add(o,y,g,p);let x=0,b=0,_=-1,E=0,S=[],v="";return{group:r,R:f,crack(){b=1},shake(){E=.45},get gone(){return _>1.5},marks(M){M!==v&&(v=M,S.forEach(R=>{o.remove(R),R.geometry.dispose()}),S=(M==="glow"?uy:M?hy:[]).map(({thick:R,out:T,m:I})=>new rt(cy(c,o.rotation.y,i,R,T,M==="glow"?Pu:Pu.slice(0,3)),I)),S.length&&o.add(...S))},burst(){_=0,y.visible=p.visible=!1;for(let M of S)M.visible=!1;l.forEach((M,R)=>{let T=M.out.clone().applyEuler(o.rotation);M.v.set(T.x*(5+n(R)*5),3.5+T.y*4+n(R+3)*4,T.z*5+1.5).applyEuler(new nn(0,-o.rotation.y,0)).divideScalar(f),M.w.set(n(R+5)*12-6,n(R+7)*12-6,n(R+11)*12-6)})},tick(M,R,T){x+=(b-x)*Math.min(1,M*14),E=Math.max(0,E-M),o.position.x=y.position.x=T?0:Math.sin(R*70)*E*.12;let I=(R*.45+i*.37)%1,D=m[Math.floor(R*.45+i*.37)%m.length];if(p.position.copy(D),p.scale.setScalar(T?0:Math.sin(Math.min(1,I*2.6)*Math.PI)*.75*f),p.material.rotation=I,_<0){for(let F of l)F.m.position.copy(F.home).addScaledVector(F.out,x*.1);g.scale.setScalar(f*2.4*x);return}_+=M,g.scale.setScalar(f*(3+_*12)*Math.max(0,1-_*2.4));let N=Math.max(.001,Math.min(1,(1.45-_)/.5));for(let F of l){if(T){F.m.position.copy(F.home).addScaledVector(F.out,.1),F.m.scale.setScalar(N);continue}F.v.y-=20/f*M,F.m.position.addScaledVector(F.v,M),F.m.rotation.x+=F.w.x*M,F.m.rotation.y+=F.w.y*M,F.m.rotation.z+=F.w.z*M,F.m.scale.setScalar(N),F.m.position.y<-.75&&F.v.y<0&&(F.m.position.y=-.75,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6,F.w.multiplyScalar(.5))}},dispose(){for(let M of[...l.map(R=>R.m),...S])M.geometry.dispose();y.geometry.dispose(),g.material.dispose(),p.material.dispose()}}}function fy(){let i=new st,e=new et().as(Pn).tube("#a9743f",.075,.1,2.7,0,1.35,0,null,12),t=new et,n=new _n(1.5,.12,8,26,1.5);return n.rotateZ(Math.PI/2-.75),t.add(n,"#aeb6c4",0,1.15,0,{sz:1.3}).box("#7b8494",.32,.34,.34,0,2.62,0),i.add(e.mesh(Kd),t.mesh(Gl)),i}function dy(){let i=new st,e=new et,t=new et,n=[],s=new Jt([[-1.25,0],[1.25,0],[1.62,1.25],[-1.62,1.25]].map(([r,o])=>new j(r,o)));for(let r of[-.95,.83])e.as(It).add(new rn(s,{depth:.12,bevelEnabled:!1}),"#9c6b3f",0,.75,r);for(let r of[-1,1])e.box("#8d5f38",.12,1.3,1.8,r*1.44,1.38,0,{rz:-r*.29});e.box("#5e4330",2.5,.12,1.8,0,.78,0);for(let r of[-.98,.98]){t.box("#6a7180",3.36,.13,.1,0,1.98,r).box("#6a7180",2.6,.13,.1,0,.8,r);for(let o of[-1,0,1]){t.box("#6a7180",.12,1.24,.09,o*1.22,1.38,r,{rz:-o*.2});for(let l of[1,1.4,1.8])t.ball("#b8c0ce",.045,o*(.98+l*.18),l,r+Math.sign(r)*.06,{},1)}}for(let r of[-1,1])t.box("#6a7180",.1,.13,2.05,r*1.64,1.98,0);t.box("#454a56",2.7,.2,1.2,0,.62,0),i.add(e.mesh(Kd),t.mesh(Gl));for(let r of[-.85,.85])for(let o of[-.8,.8]){let l=new et().tube("#565d6b",.4,.4,.14,0,0,0,"z",20).tube("#8e97a6",.27,.27,.17,0,0,0,"z",16);for(let c=0;c<3;c++)l.box("#565d6b",.56,.08,.19,0,0,0,{rz:c*Math.PI/3});let a=l.mesh(Gl);a.position.set(r,.4,o),i.add(a),n.push(a)}return i.userData.wheels=n,i}function tp(i,e){let t=new st,n=dy(),s=fy(),r=lr(3,"#e0a92e","#c9822f","#c98e66"),o=sy(),l=$d.map(([x,b,_])=>{let E=new ji("#ffb057",70,34,1.5);return E.position.set(x*.9,b-.2,_+1.6),E}),a=new st,c=new et().as(Bi).tube("#8b8296",1.15,1.3,.5,0,.45,0,null,40).tube("#9a91a6",.95,1.05,.9,0,1.1,0,null,40).as(Ke).tube("#e2b04a",1,1,.08,0,1.56,0,null,40).mesh(Ft({roughness:.4}));t.add(o,ry(),oy(),ay(),n,s,r,c,...l);for(let x of l){let b=Vl(Lu,"#ff9a3c",.5);b.position.copy(x.position),b.scale.setScalar(9),t.add(b)}n.add(a),a.position.y=1.78;let u=Array.from({length:4},()=>{let x=Vl(ep,"#ffffff",2.2);return x.renderOrder=7,x.scale.setScalar(0),t.add(x),x}),f=Array.from({length:12},()=>{let x=new rt(new Rn(2.4,1.5),new dn({map:Lu,transparent:!0,depthWrite:!1,blending:mi,fog:!1}));return x.rotation.x=-Math.PI/2,x.visible=!1,t.add(x),x}),h={mode:"",rocks:[],going:[],at:-1,swing:-1,then:null,out:null,gap:5,game:null,items:new Map,bag:0,seen:null,spin:0,tip:0,push:0,held:!1,tx:0},d=(x,b,_)=>{let E=hr(x,b);return E.scale.setScalar(_),t.add(E),E},m=x=>{t.remove(x)};function y(){for(let x of[...h.rocks,...h.going])x&&(m(x.group),x.dispose());h.out&&m(h.out.g),h.seen&&(m(h.seen.group),h.seen.dispose?.());for(let x of h.items.values())m(x.g);h.items.clear(),a.clear(),Object.assign(h,{rocks:[],going:[],at:-1,swing:-1,then:null,out:null,game:null,bag:0,seen:null}),e.intensity=0}let g=x=>(x-1)*h.gap+[.2,-.1,0][x];function p(x,b){if(b>=26)return;let _=hr(x),E=b*2.4,S=Math.sqrt(b%9/9);_.scale.setScalar(.36),_.position.set(Math.cos(E)*S*1.1,Math.floor(b/9)*.3+ne(b)*.15,Math.sin(E)*S*.6),_.userData.turn(b*1.7),_.rotation.z=ne(b)*2-1,a.add(_)}return{group:t,get mode(){return h.mode},get focus(){return h.at<0?null:{x:g(h.at),out:!!h.out}},enter(x){y(),h.mode=x,n.visible=x!=="show",r.visible=x==="wall",s.visible=!1,c.visible=x==="show",f.forEach(b=>{b.visible=!1}),u.forEach(b=>b.scale.setScalar(0))},wall(x){h.then&&(h.then(),h.then=null),x.forEach((b,_)=>{if(h.rocks[_]?.id===b.id)return h.rocks[_].marks(qd(b));let E=Yd(b.id*3+b.size,b.size,b.gem.colour);E.id=b.id,E.gem=b.gem,E.rise=h.rocks[_]===void 0&&!h.going.length?1:0,h.rocks[_]&&h.going.push(h.rocks[_]),h.rocks[_]=E,E.marks(qd(b)),t.add(E.group)})},choose(x){h.then&&(h.then(),h.then=null),h.at=x,s.visible=x>=0,h.swing=-1,h.out&&(h.out.leave=0)},strike(x){h.swing=0;let b=h.rocks[h.at];x!==null&&b.crack(),h.then=()=>{let _=g(h.at),E=.2+b.R*.9;if(x===null){b.shake();for(let S=0;S<5;S++)i(_+b.R*.5,E+.4,-2.2,.35,ne(S)*8-2,2,3);return}b.burst(),h.out={g:d(b.gem.id,x,.2),t:0,x:_,y:E,leave:-1,bright:x,id:b.gem.id},e.color.set(b.gem.colour);for(let S=0;S<14;S++)i(_+ne(S)*2-1,E*.7+ne(S+3),-2.6,.9,ne(S+5)*12-6,ne(S+7)*5,ne(S+9)*6-2)}},run(x){h.game=x,a.clear(),h.bag=0},show(x,b){if(h.seen&&(m(h.seen.group),h.seen.dispose?.()),b===null){let _=Yd(x.size*5+x.name.length,x.size,x.colour);_.group.scale.setScalar(1.35/_.R),h.seen=_}else{let _=hr(x.id,b);_.scale.setScalar(1.42),h.seen={group:_,gem:!0,bright:b}}h.seen.group.position.set(0,3.55,-2.6),c.position.z=-2.6,t.add(h.seen.group),h.seen.group.scale.multiplyScalar(.6),h.seen.full=h.seen.group.scale.x/.6,h.spin=.4,h.tip=0,h.push=0,e.color.set(x.colour)},drag(x,b,_){h.held=_,h.spin+=x,h.push=x*30,h.tip=Math.max(-.7,Math.min(.7,h.tip+b))},tick(x,b,_,E){let S=0,v=sr.uGemAt.value;l.forEach((T,I)=>{T.intensity=74*(_?1:1+.07*Math.sin(b*9+I*4)*Math.sin(b*5.3+I)+.04*Math.sin(b*23+I))}),h.gap=Math.min(7.6,Math.max(4.3,E*.26));let M=null;if(h.mode==="wall"){h.rocks.forEach((I,D)=>{I.rise=Math.min(1,I.rise+x*2.4);let N=vo(I.rise);I.group.position.set(g(D),.15+I.R*.88-(1-N)*I.R*2,-3.2),I.tick(x,b,_)}),h.going=h.going.filter(I=>(I.tick(x,b,_),I.gone&&(m(I.group),I.dispose()),!I.gone)),n.position.set(-h.gap-5.7,.46,0),r.position.set(-h.gap-3.3,.15,-2.6),r.rotation.y=.5,r.position.y=.15+(_?0:Math.abs(Math.sin(b*1.6))*.03);let T=h.rocks[h.at];if(T&&s.visible){h.swing>=0&&(h.swing+=x);let I=h.swing,D=I<0?-.75+(_?0:Math.sin(b*2.2)*.05):I<.13?-.75-Math.sin(I/.13*Math.PI*.5)*.3+(I/.13)**2*1.9:.85-vo((I-.13)/.4)*1.6;s.position.set(g(h.at)+T.R*.95+1.5,.25+T.R*.45,-.9),s.rotation.set(0,.25,D),s.scale.setScalar(.85),I>=.13&&h.then&&(h.then(),h.then=null),h.out&&(s.visible=!1)}if(h.out){let I=h.out;I.t+=x;let D=vo(I.t/.4),N=I.x,F=I.y+D*(3.5-I.y)+(_?0:Math.sin(b*2)*.06),z=.2+D*1.12;if(I.g.userData.turn(_?.4:.4+I.t*1.9,0),I.g.position.set(N,F,-3.2+D*3.2),I.leave>=0){I.leave+=x;let W=Math.min(1,I.leave/.45),k=W*W;z*=1-k*.7,I.g.position.set(N+(n.position.x-N)*W,F+Math.sin(W*Math.PI)*1.6-k*1.6,0),W>=1&&(m(I.g),p(I.id,h.bag++),h.out=null)}I.g.scale.setScalar(z),e.position.set(I.g.position.x,I.g.position.y,1.6),e.intensity=16*D*(1-Math.max(0,I.leave)*2),I.leave<0&&(S=D*(I.bright?1.5:.9),v.copy(I.g.position),sr.uGemTurn.value=I.t*.9,M={p:I.g.position,r:1.15,k:(I.bright?1.5:.75)*D})}else T?(e.color.set(T.gem.colour),e.position.set(g(h.at),2.4,.4),e.intensity+=(7-e.intensity)*Math.min(1,x*6)):e.intensity*=Math.exp(-x*6)}else if(h.mode==="cart"&&h.game){let T=h.game;n.position.set(T.x,.46,0),n.rotation.z=_?0:Math.max(-.09,Math.min(.09,-T.vx*.006))+Math.sin(T.bump*45)*T.bump*.2;for(let D of n.userData.wheels)D.rotation.z=-T.x/.4;for(;a.children.length>T.bag.length;)a.remove(a.children[a.children.length-1]);for(;a.children.length<Math.min(26,T.bag.length);)p(T.bag[a.children.length],a.children.length);let I=0;for(let D of T.items){let N=h.items.get(D);if(!(!D.gone&&D.y<12.5&&(D.hit<.35||!D.hit))){if(N){if(D.gone)for(let z=0;z<2;z++)i(D.x,2.4,.4,.28,ne(z+b)*6-3,3,1);m(N.g),h.items.delete(D)}continue}if(!N){let z;D.what==="gem"?z=d(D.id,!0,.82):(z=new rt(yo,Du),z.castShadow=!0,z.scale.setScalar(.85),t.add(z)),N={g:z,s:z.scale.x},h.items.set(D,N);for(let W=0;W<3;W++)i(D.x+ne(W)-.5,12,0,.5,0,-2)}if(N.g.position.set(D.x+(D.hit&&D.what==="rock"?D.hit*6:0),D.y+.7,0),D.what==="gem"?N.g.userData.turn(D.spin+(_?0:b*2.2)):N.g.rotation.set(b*1.3+D.spin,D.spin,b*.9),N.g.scale.setScalar(N.s*(1-Math.min(1,D.hit/.35))),!D.hit&&I<f.length){let z=f[I++],W=1-D.y/12.5;z.visible=!0,z.position.set(D.x,.52,.2),z.scale.setScalar(1.5-W*.6),z.material.color.set(D.what==="gem"?Zd[D.id]:"#ff4030").multiplyScalar(.25+W*.8)}}for(;I<f.length;I++)f[I].visible=!1;e.intensity=0}else if(h.mode==="show"&&h.seen){let T=h.seen;h.held||(h.push+=(.5-h.push)*Math.min(1,x*1.6),h.spin+=h.push*x*(_?0:1),h.tip*=Math.exp(-x*.8));let I=T.group.scale.x;if(T.group.scale.setScalar(I+(T.full-I)*Math.min(1,x*8)),T.group.position.y=3.55+(_?0:Math.sin(b*1.3)*.07),T.gem){let D=T.group.userData;D.turn(h.spin,h.tip),D.flat&&(T.group.rotation.y=h.held||Math.abs(h.push-.5)>.6?h.spin:h.tx=Math.sin(h.spin)*.6),M={p:T.group.position,r:1.35,k:T.bright?1.5:.8}}else T.group.rotation.y=h.spin,T.tick(x,b,_);e.position.set(0,2.2,0),e.intensity=9,T.gem&&(S=T.bright?1.5:.9,v.copy(T.group.position),sr.uGemTurn.value=h.spin*.5)}let R=sr.uGemC.value;S?R.copy(e.color).multiplyScalar(S):R.multiplyScalar(Math.exp(-x*6)),u.forEach((T,I)=>{if(!M||_){T.scale.setScalar(0);return}let D=b*(.55+I*.13)+I*.31,N=Math.floor(D),F=D-N,z=ne(N*3.1+I)*6.28,W=M.r*(.35+.5*ne(N+I*7));T.position.set(M.p.x+Math.cos(z)*W,M.p.y+Math.sin(z)*W*.8,M.p.z+1.2),T.scale.setScalar((I>1&&M.k<1?0:1.3)*M.k*Math.sin(Math.min(1,F*1.8)*Math.PI)),T.material.rotation=F*.8})},colours(x){x.forEach(b=>{Zd[b.id]=b.colour})}}}var Zd={},yo=xn(5,3);yo.setAttribute("surf",new vt(new Float32Array(yo.attributes.position.count).fill(Bi),1));{let i=ln("#8a8292"),e=new Float32Array(yo.attributes.position.count*3);for(let t=0;t<e.length;t+=3)e.set([i.r,i.g,i.b],t);yo.setAttribute("color",new vt(e,3))}var fr=yi.push(Jd)-1,Uu=["mine","cart","gems"],py={pip:{roof:"#d9d2c0",wheel:"#2c6b4a",body:"#2f7d55",dark:"#1d4a35",trim:"#e2b04a"},buttercup:{roof:"#3c4354",wheel:"#c9a227",body:"#e6ae2b",dark:"#2a3350",trim:"#f7f3e8"},bluebell:{roof:"#e4ddcb",wheel:"#b8483c",body:"#2c5fa8",dark:"#1a3563",trim:"#d9a640"},poppy:{roof:"#59606e",wheel:"#5c6473",body:"#b83a31",dark:"#5e1f1c",trim:"#f0e3c4"},comet:{roof:"#3f5563",wheel:"#5c6473",body:"#1f7f8f",dark:"#123f55",trim:"#f0e3c4"},nightowl:{roof:"#2a2540",wheel:"#a63a3a",body:"#453a7a",dark:"#231d45",trim:"#e2a94a"},arrow:{roof:"#c3cad8",wheel:"#5c6473",body:"#e6eaf1",dark:"#5b6d95",trim:"#c23a6b"},zero:{roof:"#27335c",wheel:"#5c6473",body:"#22305f",dark:"#121a38",trim:"#4fe0c6"}},Ou=i=>({...i,...py[i.id]});function my(i,e){let t=new po({canvas:i,antialias:!1,powerPreference:"high-performance"});t.toneMapping=Qs,t.toneMappingExposure=1.16,t.shadowMap.enabled=!0,t.shadowMap.type=es;let n=matchMedia("(prefers-reduced-motion: reduce)"),s=new jn,r=new Zt(20,2,4,900);s.fog=new Dr("#fff",60,160),t.info.autoReset=!1;let o=Nd(t),l=Ad(),a=Id(),c=[];s.add(l.mesh,a.mesh);let u=new Ys("#fff",3),f=new Kr("#dfeaff","#8a7a62",1),h=new ji("#ffc766",0,26,1.6);u.castShadow=!0,u.shadow.mapSize.set(1536,1536),u.shadow.normalBias=.04,u.shadow.bias=-5e-4,u.shadow.radius=2.2,Object.assign(u.shadow.camera,{left:-40,right:40,top:30,bottom:-22,near:1,far:110}),u.target.position.set(0,0,-8),s.add(u,u.target,f,h);for(let B of[-.78,.78])for(let[C,ye,De,Qe]of[[.05,.13,.435,{color:"#dfe5ee",roughness:.16,metalness:1,envMapIntensity:1.4}],[.1,.05,.37,{color:"#6b4a3a",roughness:.7,metalness:.4}],[.03,.2,.315,{color:"#6b4a3a",roughness:.7,metalness:.4}]]){let ae=new rt(new pn(400,C,ye),new Rt(Qe));ae.position.set(0,De,B),ae.receiveShadow=!0,s.add(ae)}let d=150,m=Array.from({length:d},()=>({life:0,x:0,y:0,z:0,s:1,vx:0,vy:0,vz:0})),y=Cd(d);s.add(y.mesh);let g=new rt(new sn(3.4,22,24,12,!0),new dn({color:"#ffe9ae",vertexColors:!0,transparent:!0,opacity:.12,blending:mi,depthWrite:!1,side:zt,fog:!1}));{let B=g.geometry.attributes.position,C=new Float32Array(B.count*3);for(let ye=0;ye<B.count;ye++)C.fill(Math.max(0,B.getY(ye)/22+.5)**2,ye*3,ye*3+3);g.geometry.setAttribute("color",new vt(C,3))}g.rotation.z=Math.PI/2,g.visible=!1,s.add(g);let p=new rt(new pn(1,60,1),new dn({color:"#161b2c",fog:!1}));p.visible=!1,s.add(p);let x=[],b=[wu(),wu()];b.forEach(B=>{B.group.visible=!1,s.add(B.group)}),document.fonts?.ready.then(()=>b.forEach(B=>B.name&&B.redraw()));let _={mph:0,shown:0,x:0,time:0,place:-1,next:null,shake:0,puff:0,mode:"home",power:0,forward:0,drawn:!1},E={x:0,y:7,z:40,tx:0,ty:3,fov:18,part:1,set:!1},S=null,v="",M=0,R=0,T=0,I=0,D=(()=>{let B=t.getContext(),C=B.getExtension("WEBGL_debug_renderer_info"),ye=C?B.getParameter(C.UNMASKED_RENDERER_WEBGL):"";return/nvidia|geforce|rtx|radeon (rx|pro)|apple m\d|arc\(tm\)/i.test(ye)?0:/swiftshader|llvmpipe|basic render/i.test(ye)?3:1})(),N=2;function F(B){if(_.place===B)return;x[_.place]&&(x[_.place].visible=!1,x[_.place].userData.still.visible=!1),_.place=B,x[B]||(x[B]=B===fr?W():Ld(B),s.add(x[B],x[B].userData.still),c[B]=xu(t,yi[B]),$(x[B])),x[B].visible=x[B].userData.still.visible=!0;let C=yi[B];l.set(C),y.set(C),a.set(C),s.environment=c[B],o.warm.set(C.night?"#f2f5ff":"#fffaf0"),o.glow.value=C.glare??(C.night?.85:.42),o.cut.value=C.cut??(C.night?.75:1.05),b.forEach(ye=>{ye.night=!!C.night}),s.fog.color.set(C.fog),s.fog.near=C.near,s.fog.far=C.far,u.color.set(C.sun),u.intensity=C.power,u.position.set(C.from[0],C.from[1],C.from[2]-8),f.intensity=C.fill,Kt.high.value.set(C.sky[0]).lerp(new Te(C.sky[1]),.6).lerp(new Te(C.sun),.25).multiplyScalar(C.night?.42:.5),Kt.low.value.set(C.ground[0]).multiplyScalar(.3),s.environmentIntensity=C.night?.75:.62,ar.emissiveIntensity=C.night?1.5:B===4?.9:B===3?.35:0,g.visible=!!C.night,k()}let z=null;function W(){return z=tp(Oe,h),Object.assign(z.group.userData,{still:new st,ridges:new st}),z.group}function k(){let B=x[_.place]?.userData.windows;B&&(B.emissiveIntensity=_.power*(yi[_.place].night?1.7:_.place>2?1.1:.55))}function $(B){B.traverse(C=>{C.userData.full&&(C.geometry.instanceCount=Math.round(C.userData.full*[1,.8,.5,.25][D]))})}let X=[],te=B=>({x:9,tx:Math.min(6.5,3+B*1.2),y:6.6,ty:3.4,tall:Math.max(9.4,17/B)}),pe=()=>{let B=M/(R*_.part)||2,C=te(B);return C.tx+C.tall*B/2},le=null,Ve=null,Z=0,ge=new L;function Ie(B){let C=Fd[_.place];le=Od(C[Z%C.length],++Z),le.group.position.x=pe()+B,s.add(le.group)}function ke(B,C){if(!le)return;let ye=le.group.position.x;le.burst(B),X.push(le),le=null,_.shake=B>.8?.7:.3;for(let De=0;De<(n.matches?6:22);De++)Oe(ye+ne(_.time+De)-.5,1+ne(De)*1.6,ne(De+4)*3-1.5,1.3*B,ne(De+_.time)*14-3,ne(De+2)*9,ne(De+8)*14-7);C?(_.mph=0,_.shown=n.matches?40:105,Ie(2.5)):_.mph=80}function Me(){for(let B of[le,...X])B&&(s.remove(B.group),B.dispose());le=Ve=null,X.length=0}function Oe(B,C,ye,De,Qe=0,ae=0,xt=0){Object.assign(m.reduce((ie,Re)=>ie.life<Re.life?ie:Re),{life:1,x:B,y:C,z:ye,s:De,vx:Qe,vy:ae,vz:xt})}let mt=null,Le=null,$e=0,ut=B=>{let C=Math.max(9.6,15.5/B);return{x:C*B*.3+2,tx:C*B*.3,y:6.4,ty:3.5,tall:C}},ee=B=>{let C=z.focus,ye=C?Math.max(6.4,9.5/B):Math.max(8.4,15/B);return{x:C?C.x*.8:2,tx:C?C.x+(B>1.6?.5:0):0,y:6.2,ty:C?2.75:3.1,tall:ye}},he=B=>{let C=Math.max(4.9,4.2/B);return{x:1.5,tx:0,y:5.4,ty:3.05+C*Math.min(.17,30/(R*_.part)),tall:C}},ce=B=>({x:0,tx:0,y:7.6,ty:5.5,tall:Math.max(11.4,16.6/B)});function Ce(){let B=i.getBoundingClientRect();if(!B.width||!B.height)return!1;let C=Math.round(B.width),ye=Math.round(B.height);return _.part=Math.max(.15,Math.min(1,i.parentElement.offsetHeight/ye)),(C!==M||ye!==R)&&(M=C,R=ye,fe(),r.aspect=C/ye,E.set=!1),!0}function fe(){let B=Math.min(devicePixelRatio||1,[1.5,1.25,1,1][D]);Wd(D),t.setPixelRatio(B),t.setSize(M,R,!1),o.size(Math.round(M*B),Math.round(R*B),D),x.forEach(ye=>ye&&$(ye)),u.castShadow=D<3;let C=D<1?2048:D<2?1536:1024;u.shadow.mapSize.x!==C&&(u.shadow.mapSize.set(C,C),u.shadow.map?.dispose(),u.shadow.map=null)}function Ze(B){let C=r.aspect/_.part,ye=Math.min(1,Math.max(0,(C-1.4)/2.6)),De=_.mode==="landing"?{x:8,tx:C<1?0:-3.5,y:5,ty:C<1?6:6.4,tall:Math.max(16,15/C)}:_.mode==="clear"?te(C):_.mode==="coal"?ut(C):_.mode==="mine"?ee(C):_.mode==="cart"?ce(C):_.mode==="gems"?he(C):_.mode==="story"?{x:7.5,tx:6.2-ye*.4,y:6.2,ty:3.5,tall:Math.max(7.6,13/C)}:_.mode==="run"?{x:2+ye*3,tx:-3.5+ye*1.5,y:7.6,ty:3.6,tall:Math.max(9.5,19/C)}:{x:3+ye*2,tx:1.8-ye*4,y:7.2,ty:3.9,tall:Math.max(10.2,21/C)},Qe=2*Math.atan(De.tall/_.part/2/40)*180/Math.PI,ae=E.set?1-Math.exp(-B*2.6):1;for(let Re of["x","y","tx","ty"])E[Re]+=(De[Re]-E[Re])*ae;E.fov+=(Qe-E.fov)*ae,E.part+=(_.part-E.part)*ae,E.set=!0;let xt=n.matches?0:Math.sin(_.time*.35)*.35,ie=n.matches?0:(_.shown/186)**2*.035*Math.sin(_.time*41)+_.shake*.16*Math.sin(_.time*60);r.position.set(E.x+xt,E.y+ie,38),r.lookAt(E.tx,E.ty+ie,0),r.fov=E.fov,r.setViewOffset(M,R,0,R*(1-E.part)/2,M,R)}function Be(B){if(!Ce())return;_.place<0&&F(0),_.time+=B,Kt.time.value=n.matches?_.time*.25:_.time;let C=n.matches?.25:1;_.shown+=(_.mph-_.shown)*Math.min(1,B*(_.mph<_.shown?4:1.6)),_.shown<.3&&!_.mph&&(_.shown=0);let ye=_.shown*.24*B*C;if(le&&le.u!==null){let ie=S.position.x+2.6,Re=le.group.position.x;le.from??=Re,ye=Math.max(0,Re-(ie+(le.from-ie)*(1-le.u)**1.2)),B&&(_.shown=ye/B/.24)}Le&&(ye=Le.x-$e,$e=Le.x,_.shown=45),_.x+=ye,_.shake=Math.max(0,_.shake-B*2.2),p.visible&&(p.position.x-=Math.max(150,260)*B,_.next!==null&&p.position.x<6&&(F(_.next),_.next=null,b.forEach(ie=>{ie.group.visible=!1})),p.position.x<-170&&(p.visible=!1)),le&&(le.group.position.x-=ye,le.tick(B,_.time));for(let ie=X.length-1;ie>=0;ie--){let Re=X[ie];Re.group.position.x-=ye,Re.tick(B,_.time)||(s.remove(Re.group),Re.dispose(),X.splice(ie,1))}if(Ve){Ve.t+=B/.2;let ie=le?le.group.position.x:12,Re=Math.min(1,Ve.t);ge.set(S.position.x+.6+(ie-S.position.x-.6)*Re,2.3+Math.sin(Re*Math.PI)*.7,0);for(let P=0;P<4;P++)Oe(ge.x-P*.7,ge.y+ne(P+_.time)*.6-.3,0,1.1,4,0,ne(_.time*3+P)*3-1.5);if(Re>=1){let P=Ve.more;Ve=null,ke(1,P)}}let De=x[_.place];_.place!==fr&&(De.position.x=-qt-_.x%qt+qt*.42),Kt.scroll.value=_.x%qt;for(let ie of De.userData.ridges.children)ie.position.x=-(_.x*ie.userData.slide%ie.userData.turn)+ie.userData.turn/2;for(let ie of b)ie.group.visible&&(ie.group.position.x-=ye,ie.tick(B,_.time),ie.group.position.x<-110&&(ie.group.visible=!1),ie.waiting&&ie.group.position.x<16&&(ie.open(),ie.waiting=!1));let Qe=b.filter(ie=>ie.group.visible).sort((ie,Re)=>Math.abs(ie.group.position.x)-Math.abs(Re.group.position.x))[0];if(_.place===fr){let ie=M/(R*_.part);z.tick(B,_.time,n.matches,ie*(Uu.includes(_.mode)?Math.max(8.4,15/ie):10))}else h.intensity=Qe?Qe.light*(yi[_.place].night?26:12):0;Qe&&_.place!==fr&&(h.color.set("#ffc766"),h.position.set(Qe.group.position.x+9.5,4.6,-1.6));let ae=_.mode==="run"&&!n.matches?Math.min(3.5,_.shown*.022):0;_.forward+=(ae-_.forward)*Math.min(1,B*2),S.position.x=N+_.forward,S.position.y=.46+(n.matches?0:Math.sin(_.time*34)*.012*Math.min(1,_.shown/60))+(v==="zero"?Math.sin(_.time*2.4)*.06:0),S.userData.roll(_.x),g.position.set(S.position.x+11,2.9,0),Le&&mt.draw(Le,_.time,n.matches);let xt=S.userData.chimney;_.puff-=B*(3.4+_.shown/6),xt&&_.puff<0&&!Le&&_.place!==fr&&(_.puff=1,Oe(S.position.x+xt[0],.46+xt[1]+.1,0,.62+ne(_.time)*.45,0,1.6)),m.forEach((ie,Re)=>{if(ie.life>0){ie.life-=B*.7,ie.x+=ie.vx*B-ye*.82-B*.25,ie.y+=B*(.9+ie.life+ie.vy),ie.z+=B*(ie.vz-.35);let w=Math.exp(-B*4);ie.vx*=w,ie.vy*=w,ie.vz*=w}let P=ie.life>0?ie.s*(.55+(1-ie.life)*1.7)*Math.min(1,ie.life*2.4):0;y.spot.setXYZW(Re,ie.x,ie.y,ie.z,P*.95),y.life.setXY(Re,Math.max(0,Math.min(.92,ie.life*1.5)),Re*.137%1)}),y.spot.needsUpdate=y.life.needsUpdate=!0,Ze(B),t.info.reset(),o.render(s,r)}function tt(B){B>120||(T+=B,I++,!(I<100)&&(T/I>21&&D<3&&(D++,fe()),T=I=0))}let at=(B,C,ye,De,Qe)=>{B.group.position.x=C,B.group.visible=!0,B.waiting=!1,B.set(ye,De,Qe)};return{frame:Be,pacing:tt,setDetail(B){D=B,fe()},get speed(){return _.shown},get detail(){return{tier:D,calls:t.info.render.calls,triangles:t.info.render.triangles}},setSpeed(B){_.mph=B},setMode(B){let C=Uu.includes(B);(C||Uu.includes(_.mode))&&(E.set=!1,m.forEach(ye=>{ye.life=0})),C&&(F(fr),b.forEach(ye=>{ye.group.visible=!1}),p.visible=!1,_.next=null,_.mph=_.shown=0,z.enter({mine:"wall",cart:"cart",gems:"show"}[B])),B!=="clear"&&Me(),B!=="coal"&&(Le=null),[B,_.mode].some(ye=>ye==="landing"||ye==="coal")&&(E.set=!1),_.mode=B,S.visible=!Le&&!C,mt&&(mt.group.visible=!!Le),g.visible=!Le&&!C&&!!yi[_.place]?.night},coal(B){mt||(mt=Bd(),s.add(mt.group)),Le=B,$e=B.x,m.forEach(C=>{C.life=0}),this.setMode("coal")},rocks(B){z.wall(B)},choose(B){z.choose(B)},strike(B){z.strike(B),B!==null&&(_.shake=n.matches?0:.35)},cart(B,C){z.colours(C),z.run(B)},bump(){_.shake=n.matches?0:.6},aimX(B){let C=M/(R*_.part);return E.tx+(B/M-.5)*ce(C).tall*C*.95},exhibit(B,C){z.show(B,C)},turnGem(B,C,ye){z.drag(B,C,ye)},spill(){_.shake=n.matches?0:.6;for(let B=0;B<6;B++)Oe(ne(B)*2-.5,1+ne(B+3),ne(B+5)*2-1,.7,ne(B+7)*8-6,3,ne(B+9)*8-4)},block(){le||(Ce(),Ie(-1.5))},approach(B){le&&(le.u=Math.min(1,B))},blast(B){Ve={t:0,more:B}},shove(B){ke(.55,B)},setPower(B){_.power=B,k()},setTrain(B){if(B===v)return;S&&(s.remove(S),S.userData.dispose());let C=e.find(ye=>ye.id===B)||e[0];v=C.id,S=Fl(Ou(C),Math.min(5,C.cars+1)),s.add(S)},setPlace(B){F(B),_.next=null,p.visible=!1},goTo(B){B!==_.place&&(_.next=B,p.visible=!0,p.scale.set(130,1,1),p.position.set(110,10,14))},brake(){_.shake=1},atPlatform(B,C=!1,ye){_.mph=_.shown=0,b[1].group.visible=!1,at(b[0],0,B,C,ye)},passStation(B,C=!1){let ye=b.find(De=>!De.group.visible)||b.sort((De,Qe)=>De.group.position.x-Qe.group.position.x)[0];at(ye,62,B,!1),ye.waiting=C},setTalking(B){b.forEach(C=>{C.talking=B})},openStation(){b.filter(B=>B.group.visible).forEach(B=>B.open())}}}var Fu;function np(){if(!Fu){let i=new po({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});i.toneMapping=Qs;let e=new jn;e.environment=xu(i,yi[0]),e.environmentIntensity=.8;let t=new Ys("#fff3df",2.6);t.position.set(6,12,14),e.add(t),Fu={renderer:i,scene:e,camera:new Zt(14,3,1,200)}}return Fu}function gy(i){let{renderer:e,scene:t,camera:n}=np(),s=Fl(Ou(i),1);return e.compileAsync(s,n,t).then(()=>s.userData.dispose())}function ip(i,e,t){let{renderer:n,scene:s,camera:r}=np(),o=Math.min(2,devicePixelRatio||1),l=Math.round(Math.max(40,i.clientWidth)*o),a=Math.round(Math.max(40,i.clientHeight)*o);n.setSize(l,a,!1),s.add(e),r.aspect=l/a,t(r),r.updateProjectionMatrix(),n.render(s,r),s.remove(e),i.width=l,i.height=a,i.getContext("2d").drawImage(n.domElement,0,0)}function xy(i,e,t=2){let n=Fl(Ou(e),t),s=ar.emissiveIntensity;ar.emissiveIntensity=0,ip(i,n,r=>{let o=Math.max(6.4,20/r.aspect),l=2.6-o*r.aspect/2;r.fov=2*Math.atan(o/2/60)*180/Math.PI,r.position.set(l+16,9,57),r.lookAt(l,1.7,0)}),ar.emissiveIntensity=s,n.userData.dispose()}function _y(i,{id:e},t){let n=hr(e,t);n.userData.turn(.42),ip(i,n,s=>{s.fov=2*Math.atan(1.22/30/Math.min(1,s.aspect))*180/Math.PI,s.position.set(0,0,30),s.lookAt(0,-.03,0)})}window.Scene3D={create:my,portrait:xy,warm:gy,gem:_y};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
