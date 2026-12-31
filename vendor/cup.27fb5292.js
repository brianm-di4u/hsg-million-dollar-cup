/*! Million-Dollar Cup, MIT. Includes three.js, MIT, (c) 2010-2026 three.js authors. */
var se={"linen-color":"assets/linen-color.494fe0ab.webp","linen-detail":"assets/linen-detail.26371fcd.webp","lm-objects":"assets/lm-objects.dfe6dd37.webp","lm-table-jug":"assets/lm-table-jug.bbaf5a59.webp","lm-table":"assets/lm-table.d08c652f.webp",mark:"assets/mark.9632692b.webp",photons:"assets/photons.50b7b847.webp","room-small":"assets/room-small.96dbc350.webp",room:"assets/room.08caf2dc.webp",scene:"assets/scene.2dad58ef.bin","walnut-color":"assets/walnut-color.5c902a8a.webp","walnut-detail":"assets/walnut-detail.689bec27.webp",range:{lm_table:1.0679,lm_table_jug:1.018,lm_objects:2.5398}};var fu=0,xl=1,du=2;var Er=1,pu=2,Gs=3,Zi=0,Ze=1,Be=2,Ti=0,Vs=1,vl=2,yl=3,_l=4,vi=5;var Ni=100,mu=101,Au=102,gu=103,xu=104,vu=200,fi=201,yu=202,_u=203,Sl=204,Kn=205,Su=206,wu=207,Mu=208,bu=209,Eu=210,Tu=211,Cu=212,Ru=213,Bu=214,Mo=0,bo=1,Eo=2,Bs=3,To=4,Co=5,Ro=6,Bo=7,wl=0,Du=1,Pu=2,yi=0,Ml=1,bl=2,El=3,Tl=4,Cl=5,Rl=6,Bl=7;var Dl=300,Dn=301,$n=302,ts=303,ia=304,Tr=306,Xi=1e3,ze=1001,Do=1002,Ce=1003,Iu=1004;var Cr=1005;var ce=1006,na=1007;var di=1008;var pi=1009,Pl=1010,Il=1011,Ws=1012,sa=1013,_i=1014,ni=1015,Pe=1016,ra=1017,oa=1018,Xs=1020,Ll=35902,Fl=35899,Nl=1021,Ul=1022,Ye=1023,Qi=1026,Pn=1027,In=1028,aa=1029,Ln=1030,ca=1031;var la=1033,Rr=33776,Br=33777,Dr=33778,Pr=33779,ha=35840,ua=35841,fa=35842,da=35843,pa=36196,ma=37492,Aa=37496,ga=37488,xa=37489,Ir=37490,va=37491,ya=37808,_a=37809,Sa=37810,wa=37811,Ma=37812,ba=37813,Ea=37814,Ta=37815,Ca=37816,Ra=37817,Ba=37818,Da=37819,Pa=37820,Ia=37821,La=36492,Fa=36494,Na=36495,Ua=36283,za=36284,Lr=36285,ka=36286;var dr=2300,Po=2301,So=2302,ll=2303,hl=2400,ul=2401,fl=2402;var Lu=3200;var Oa=0,Fu=1,ke="",ai="srgb",Xn="srgb-linear",pr="linear",ae="srgb";var wo=7680;var Nu=519,Uu=512,zu=513,ku=514,Ha=515,Ou=516,Hu=517,Ga=518,Gu=519,Vu=35044;var Fr="300 es",Li=2e3,Ds=2001;function yd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _d(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wu(){let n=mr("canvas");return n.style.display="block",n}var kh={},Ps=null;function zl(...n){let t="THREE."+n.shift();Ps?Ps("log",t,...n):console.log(t,...n)}function Xu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function It(...n){n=Xu(n);let t="THREE."+n.shift();if(Ps)Ps("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Lt(...n){n=Xu(n);let t="THREE."+n.shift();if(Ps)Ps("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wn(...n){let t=n.join(" ");t in kh||(kh[t]=!0,It(...n))}function Qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var qu={[Mo]:bo,[Eo]:Ro,[To]:Bo,[Bs]:Co,[bo]:Mo,[Ro]:Eo,[Bo]:To,[Co]:Bs},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Io=180/Math.PI;function Nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Sd(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function or(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Rt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],A=r[o+2],g=r[o+3];if(f!==g||l!==u||c!==p||h!==A){let d=l*u+c*p+h*A+f*g;d<0&&(u=-u,p=-p,A=-A,g=-g,d=-d);let m=1-a;if(d<.9995){let y=Math.acos(d),b=Math.sin(y);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b,l=l*m+u*a,c=c*m+p*a,h=h*m+A*a,f=f*m+g*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+A*a,f=f*m+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],A=r[o+3];return t[e]=a*A+h*f+l*p-c*u,t[e+1]=l*A+h*u+c*f-a*p,t[e+2]=c*A+h*p+a*u-l*f,t[e+3]=h*A-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),A=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*A,this._y=c*p*f-u*h*A,this._z=c*h*A+u*p*f,this._w=c*h*f-u*p*A;break;case"YXZ":this._x=u*h*f+c*p*A,this._y=c*p*f-u*h*A,this._z=c*h*A-u*p*f,this._w=c*h*f+u*p*A;break;case"ZXY":this._x=u*h*f-c*p*A,this._y=c*p*f+u*h*A,this._z=c*h*A+u*p*f,this._w=c*h*f-u*p*A;break;case"ZYX":this._x=u*h*f-c*p*A,this._y=c*p*f+u*h*A,this._z=c*h*A-u*p*f,this._w=c*h*f+u*p*A;break;case"YZX":this._x=u*h*f+c*p*A,this._y=c*p*f+u*h*A,this._z=c*h*A-u*p*f,this._w=c*h*f-u*p*A;break;case"XZY":this._x=u*h*f-c*p*A,this._y=c*p*f-u*h*A,this._z=c*h*A+u*p*f,this._w=c*h*f+u*p*A;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new B,Oh=new bi,zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],A=i[8],g=s[0],d=s[3],m=s[6],y=s[1],b=s[4],_=s[7],M=s[2],S=s[5],T=s[8];return r[0]=o*g+a*y+l*M,r[3]=o*d+a*b+l*S,r[6]=o*m+a*_+l*T,r[1]=c*g+h*y+f*M,r[4]=c*d+h*b+f*S,r[7]=c*m+h*_+f*T,r[2]=u*g+p*y+A*M,r[5]=u*d+p*b+A*S,r[8]=u*m+p*_+A*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,A=e*f+i*u+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=f*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new zt,Hh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let n={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ke?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xn]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var Kt=wd();function un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,Lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=mr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=un(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(un(e[i]/255)*255):e[i]=un(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var bd=0,Xc=new B,qe=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ze,s=ze,r=ce,o=di,a=Ye,l=pi,c=n.DEFAULT_ANISOTROPY,h=ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Nr(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case ze:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case ze:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Dl;qe.DEFAULT_ANISOTROPY=1;var Ft=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],A=l[9],g=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(A-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(A+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,M=(m+1)/2,S=(h+u)/4,T=(f+g)/4,x=(A+d)/4;return b>_&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=T/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=x/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=x/r),this.set(i,s,r,e),this}let y=Math.sqrt((d-A)*(d-A)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-A)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ft(0,0,t,e),this.scissorTest=!1,this.viewport=new Ft(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new qe(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ar=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ls=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,A,g,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,A,g,d)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,A,g,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=A,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,A=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+A*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=A+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,A=c*h,g=c*f;e[0]=u+g*a,e[4]=A*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-A,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,A=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=A+p*a,e[1]=p+A*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,A=a*h,g=a*f;e[0]=l*h,e[4]=A*c-p,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=p*c-A,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=A*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+A,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=p*f-A,e[2]=A*f-p,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,i){let s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),_n.crossVectors(i,mi),_n.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),_n.crossVectors(i,mi)),_n.normalize(),$r.crossVectors(mi,_n),s[0]=_n.x,s[4]=$r.x,s[8]=mi.x,s[1]=_n.y,s[5]=$r.y,s[9]=mi.y,s[2]=_n.z,s[6]=$r.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],A=i[2],g=i[6],d=i[10],m=i[14],y=i[3],b=i[7],_=i[11],M=i[15],S=s[0],T=s[4],x=s[8],E=s[12],R=s[1],L=s[5],N=s[9],z=s[13],P=s[2],H=s[6],Q=s[10],V=s[14],Z=s[3],X=s[7],K=s[11],et=s[15];return r[0]=o*S+a*R+l*P+c*Z,r[4]=o*T+a*L+l*H+c*X,r[8]=o*x+a*N+l*Q+c*K,r[12]=o*E+a*z+l*V+c*et,r[1]=h*S+f*R+u*P+p*Z,r[5]=h*T+f*L+u*H+p*X,r[9]=h*x+f*N+u*Q+p*K,r[13]=h*E+f*z+u*V+p*et,r[2]=A*S+g*R+d*P+m*Z,r[6]=A*T+g*L+d*H+m*X,r[10]=A*x+g*N+d*Q+m*K,r[14]=A*E+g*z+d*V+m*et,r[3]=y*S+b*R+_*P+M*Z,r[7]=y*T+b*L+_*H+M*X,r[11]=y*x+b*N+_*Q+M*K,r[15]=y*E+b*z+_*V+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],A=t[3],g=t[7],d=t[11],m=t[15],y=l*p-c*u,b=a*p-c*f,_=a*u-l*f,M=o*p-c*h,S=o*u-l*h,T=o*f-a*h;return e*(g*y-d*b+m*_)-i*(A*y-d*M+m*S)+s*(A*b-g*M+m*T)-r*(A*_-g*S+d*T)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],A=t[12],g=t[13],d=t[14],m=t[15],y=e*a-i*o,b=e*l-s*o,_=e*c-r*o,M=i*l-s*a,S=i*c-r*a,T=s*c-r*l,x=h*g-f*A,E=h*d-u*A,R=h*m-p*A,L=f*d-u*g,N=f*m-p*g,z=u*m-p*d,P=y*z-b*N+_*L+M*R-S*E+T*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(a*z-l*N+c*L)*H,t[1]=(s*N-i*z-r*L)*H,t[2]=(g*T-d*S+m*M)*H,t[3]=(u*S-f*T-p*M)*H,t[4]=(l*R-o*z-c*E)*H,t[5]=(e*z-s*R+r*E)*H,t[6]=(d*_-A*T-m*b)*H,t[7]=(h*T-u*_+p*b)*H,t[8]=(o*N-a*R+c*x)*H,t[9]=(i*R-e*N-r*x)*H,t[10]=(A*S-g*_+m*y)*H,t[11]=(f*_-h*S-p*y)*H,t[12]=(a*E-o*L-l*x)*H,t[13]=(e*L-i*E+s*x)*H,t[14]=(g*b-A*M-d*y)*H,t[15]=(h*M-f*b+u*y)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,A=r*f,g=o*h,d=o*f,m=a*f,y=l*c,b=l*h,_=l*f,M=i.x,S=i.y,T=i.z;return s[0]=(1-(g+m))*M,s[1]=(p+_)*M,s[2]=(A-b)*M,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(u+m))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(A+b)*T,s[9]=(d-y)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Di.copy(this);let c=1/o,h=1/a,f=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),A,g;if(l)A=r/(o-r),g=o*r/(o-r);else if(a===Li)A=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ds)A=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),A,g;if(l)A=1/(o-r),g=o/(o-r);else if(a===Li)A=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ds)A=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},As=new B,Di=new kt,Ed=new B(0,0,0),Td=new B(1,1,1),_n=new B,$r=new B,mi=new B,Vh=new kt,Wh=new bi,fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,Xh=new B,gs=new bi,sn=new kt,to=new B,ar=new B,Rd=new B,Bd=new bi,Qh=new B(1,0,0),qh=new B(0,1,0),Yh=new B(0,0,1),jh={type:"added"},Dd={type:"removed"},xs={type:"childadded",child:null},Qc={type:"childremoved",child:null},ii=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new fn,i=new bi,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new zt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?to.copy(t):to.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(ar,to,this.up):sn.lookAt(to,ar,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(sn),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),xs.child=t,this.dispatchEvent(xs),xs.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),A=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),A.length>0&&(i.nodes=A)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ii.DEFAULT_UP=new B(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,i),m=this._getHandJoint(c,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,A=.005;c.inputState.pinching&&u>p+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},eo={h:0,s:0,l:0};function qc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=Sd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qc(o,r,t+1/3),this.g=qc(o,r,t),this.b=qc(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return Kt.workingToColorSpace(ei.copy(this),t),Math.round(jt(ei.r*255,0,255))*65536+Math.round(jt(ei.g*255,0,255))*256+Math.round(jt(ei.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(ei.copy(this),e);let i=ei.r,s=ei.g,r=ei.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=ai){Kt.workingToColorSpace(ei.copy(this),t);let e=ei.r,i=ei.g,s=ei.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(eo);let i=Hc(Sn.h,eo.h,e),s=Hc(Sn.s,eo.s,e),r=Hc(Sn.l,eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Bt;Bt.NAMES=Yu;var Ei=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new B,rn=new B,Yc=new B,on=new B,vs=new B,ys=new B,Jh=new B,jc=new B,Jc=new B,Zc=new B,Kc=new Ft,$c=new Ft,tl=new Ft,En=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),rn.subVectors(i,e),Yc.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(rn),l=Pi.dot(Yc),c=rn.dot(rn),h=rn.dot(Yc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,A=(o*h-a*l)*u;return r.set(1-p-A,A,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,on)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,on.x),l.addScaledVector(o,on.y),l.addScaledVector(a,on.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kc.setScalar(0),$c.setScalar(0),tl.setScalar(0),Kc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),rn.subVectors(t,e),Pi.cross(rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Pi.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),ys.subVectors(r,i),jc.subVectors(t,i);let l=vs.dot(jc),c=ys.dot(jc);if(l<=0&&c<=0)return e.copy(i);Jc.subVectors(t,s);let h=vs.dot(Jc),f=ys.dot(Jc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(vs,o);Zc.subVectors(t,r);let p=vs.dot(Zc),A=ys.dot(Zc);if(A>=0&&p<=A)return e.copy(r);let g=p*c-l*A;if(g<=0&&c>=0&&A<=0)return a=c/(c-A),e.copy(i).addScaledVector(ys,a);let d=h*A-p*f;if(d<=0&&f-h>=0&&p-A>=0)return Jh.subVectors(r,s),a=(f-h)/(f-h+(p-A)),e.copy(s).addScaledVector(Jh,a);let m=1/(d+g+u);return o=g*m,a=u*m,e.copy(i).addScaledVector(vs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),no.subVectors(this.max,cr),_s.subVectors(t.a,cr),Ss.subVectors(t.b,cr),ws.subVectors(t.c,cr),wn.subVectors(Ss,_s),Mn.subVectors(ws,Ss),On.subVectors(_s,ws);let e=[0,-wn.z,wn.y,0,-Mn.z,Mn.y,0,-On.z,On.y,wn.z,0,-wn.x,Mn.z,0,-Mn.x,On.z,0,-On.x,-wn.y,wn.x,0,-Mn.y,Mn.x,0,-On.y,On.x,0];return!el(e,_s,Ss,ws,no)||(e=[1,0,0,0,1,0,0,0,1],!el(e,_s,Ss,ws,no))?!1:(so.crossVectors(wn,Mn),e=[so.x,so.y,so.z],el(e,_s,Ss,ws,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new B,new B,new B,new B,new B,new B,new B,new B],Ii=new B,io=new Yi,_s=new B,Ss=new B,ws=new B,wn=new B,Mn=new B,On=new B,cr=new B,no=new B,so=new B,Hn=new B;function el(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hn.fromArray(n,r);let a=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),l=t.dot(Hn),c=e.dot(Hn),h=i.dot(Hn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=Id();function Id(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ld(n){Math.abs(n)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),ln.floatView[0]=n;let t=ln.uint32View[0],e=t>>23&511;return ln.baseTable[e]+((t&8388607)>>ln.shiftTable[e])}function Fd(n){let t=n>>10;return ln.uint32View[0]=ln.mantissaTable[ln.offsetTable[t]+(n&1023)]+ln.exponentTable[t],ln.floatView[0]}var gr=class{static toHalfFloat(t){return Ld(t)}static fromHalfFloat(t){return Fd(t)}},Ue=new B,ro=new Rt,Nd=0,de=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=or(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ui(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=ui(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=ui(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ui(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=ui(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ui(e,this.array),i=ui(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ui(e,this.array),i=ui(i,this.array),s=ui(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ui(e,this.array),i=ui(i,this.array),s=ui(s,this.array),r=ui(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var xr=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ud=new Yi,lr=new B,il=new B,gi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ud.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(il)),this.expandByPoint(lr.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zd=0,Mi=new kt,nl=new ii,Ms=new B,Ai=new Yi,hr=new Yi,Qe=new B,ye=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?vr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Ai.min,hr.min),Ai.expandByPoint(Qe),Qe.addVectors(Ai.max,hr.max),Ai.expandByPoint(Qe)):(Ai.expandByPoint(hr.min),Ai.expandByPoint(hr.max))}Ai.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Qe.add(Ms)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new B,l[x]=new B;let c=new B,h=new B,f=new B,u=new Rt,p=new Rt,A=new Rt,g=new B,d=new B;function m(x,E,R){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,E),A.fromBufferAttribute(r,R),h.sub(c),f.sub(c),p.sub(u),A.sub(u);let L=1/(p.x*A.y-A.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(A.y).addScaledVector(f,-p.y).multiplyScalar(L),d.copy(f).multiplyScalar(p.x).addScaledVector(h,-A.x).multiplyScalar(L),a[x].add(g),a[E].add(g),a[R].add(g),l[x].add(d),l[E].add(d),l[R].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let x=0,E=y.length;x<E;++x){let R=y[x],L=R.start,N=R.count;for(let z=L,P=L+N;z<P;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new B,_=new B,M=new B,S=new B;function T(x){M.fromBufferAttribute(s,x),S.copy(M);let E=a[x];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(S,E);let L=_.dot(l[x])<0?-1:1;o.setXYZW(x,b.x,b.y,b.z,L)}for(let x=0,E=y.length;x<E;++x){let R=y[x],L=R.start,N=R.count;for(let z=L,P=L+N;z<P;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let A=t.getX(u+0),g=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,A),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,A=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)u[A++]=c[p++]}return new de(u,h,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sl=new B,kd=new B,Od=new zt,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sl.subVectors(i,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Od.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hd=0,dn=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Vs,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Kn,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cn=new B,rl=new B,oo=new B,ao=new B,Us=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rl.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=ao.dot(this.direction),l=-ao.dot(oo),c=ao.lengthSq(),h=Math.abs(1-o*o),f,u,p,A;if(h>0)if(f=o*l-a,u=o*a-l,A=r*h,f>=0)if(u>=-A)if(u<=A){let g=1/h;f*=g,u*=g,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-A?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=A?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rl).addScaledVector(oo,u),p}intersectSphere(t,e){if(t.radius<0)return null;cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),s=cn.dot(cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,A=e.x-o.x,g=e.y-o.y,d=e.z-o.z,m=i.x-o.x,y=i.y-o.y,b=i.z-o.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),T,x,E,R,L,N,z,P,H,Q,V,Z;if(_>=M&&_>=S?(E=l,N=f,H=A,Z=m,l>=0?(T=c,x=h,R=u,L=p,z=g,P=d,Q=y,V=b):(T=h,x=c,R=p,L=u,z=d,P=g,Q=b,V=y)):M>=S?(E=c,N=u,H=g,Z=y,c>=0?(T=h,x=l,R=p,L=f,z=d,P=A,Q=b,V=m):(T=l,x=h,R=f,L=p,z=A,P=d,Q=m,V=b)):(E=h,N=p,H=d,Z=b,h>=0?(T=l,x=c,R=f,L=u,z=A,P=g,Q=m,V=y):(T=c,x=l,R=u,L=f,z=g,P=A,Q=y,V=m)),E===0)return null;let X=T/E,K=x/E,et=1/E,bt=R-X*N,vt=L-K*N,te=z-X*H,Gt=P-K*H,Jt=Q-X*Z,q=V-K*Z,tt=Jt*Gt-q*te,At=bt*q-vt*Jt,Nt=te*vt-Gt*bt;if(s){if(tt<0||At<0||Nt<0)return null}else if((tt<0||At<0||Nt<0)&&(tt>0||At>0||Nt>0))return null;let gt=tt+At+Nt;if(gt===0)return null;let Qt=et*(tt*N+At*H+Nt*Z);return(gt>0?Qt<0:Qt>0)?null:this.at(Qt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new kt,Gn=new Us,co=new gi,Kh=new B,lo=new B,ho=new B,uo=new B,ol=new B,fo=new B,$h=new B,po=new B,ie=class extends ii{constructor(t=new ye,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ol.fromBufferAttribute(f,t),o?fo.addScaledVector(ol,h):fo.addScaledVector(ol.sub(e),h))}e.add(fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(co.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(co,Kh)===null||Gn.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=u.length;A<g;A++){let d=u[A],m=o[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,M=b;_<M;_+=3){let S=a.getX(_),T=a.getX(_+1),x=a.getX(_+2);s=mo(this,m,t,i,c,h,f,S,T,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let y=a.getX(d),b=a.getX(d+1),_=a.getX(d+2);s=mo(this,o,t,i,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,g=u.length;A<g;A++){let d=u[A],m=o[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let _=y,M=b;_<M;_+=3){let S=_,T=_+1,x=_+2;s=mo(this,m,t,i,c,h,f,S,T,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let y=d,b=d+1,_=d+2;s=mo(this,o,t,i,c,h,f,y,b,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Gd(n,t,e,i,s,r,o,a){let l;if(t.side===Ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Zi,a),l===null)return null;po.copy(a),po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,lo),n.getVertexPosition(l,ho),n.getVertexPosition(c,uo);let h=Gd(n,t,e,i,lo,ho,uo,$h);if(h){let f=new B;En.getBarycoord($h,lo,ho,uo,f),s&&(h.uv=En.getInterpolatedAttribute(s,a,l,c,f,new Rt)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,l,c,f,new Rt)),o&&(h.normal=En.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};En.getNormal(lo,ho,uo,u.normal),h.face=u,h.barycoord=f}return h}var pn=class extends qe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ce,h=Ce,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new kt,tu=new kt,Ao=[],eu=new Yi,Vd=new kt,ur=new ie,fr=new gi,Tn=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),eu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),fr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),tu.multiplyMatrices(i,bs),ur.matrixWorld=tu,ur.raycast(t,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(s*this.count),s,this.count,In,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vn=new gi,Wd=new Rt(.5,.5),go=new B,zs=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],A=r[8],g=r[9],d=r[10],m=r[11],y=r[12],b=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,m-A,M-y).normalize(),s[1].setComponents(c+o,p+h,m+A,M+y).normalize(),s[2].setComponents(c+a,p+f,m+g,M+b).normalize(),s[3].setComponents(c-a,p-f,m-g,M-b).normalize(),i)s[4].setComponents(l,u,d,_).normalize(),s[5].setComponents(c-l,p-u,m-d,M-_).normalize();else if(s[4].setComponents(c-l,p-u,m-d,M-_).normalize(),e===Li)s[5].setComponents(c+l,p+u,m+d,M+_).normalize();else if(e===Ds)s[5].setComponents(l,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){Vn.center.set(0,0,0);let e=Wd.distanceTo(t.center);return Vn.radius=.7071067811865476+e,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var No=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},iu=new kt,dl=new Us,xo=new gi,vo=new B,qn=class extends ii{constructor(t=new ye,e=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;iu.copy(s).invert(),dl.copy(t.ray).applyMatrix4(iu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let A=u,g=p;A<g;A++){let d=c.getX(A);vo.fromBufferAttribute(f,d),nu(vo,d,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let A=u,g=p;A<g;A++)vo.fromBufferAttribute(f,A),nu(vo,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(n,t,e,i,s,r,o){let a=dl.distanceSqToPoint(n);if(a<e){let l=new B;dl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yr=class extends qe{constructor(t=[],e=Dn,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ji=class extends qe{constructor(t,e,i=_i,s,r,o,a=Ce,l=Ce,c,h=Qi,f=1){if(h!==Qi&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Uo=class extends ji{constructor(t,e=_i,i=Dn,s,r,o=Ce,a=Ce,l,c=Qi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yn=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;A("z","y","x",-1,-1,i,e,t,o,r,0),A("z","y","x",1,-1,i,e,-t,o,r,1),A("x","z","y",1,1,t,i,e,s,o,2),A("x","z","y",1,-1,t,i,-e,s,o,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function A(g,d,m,y,b,_,M,S,T,x,E){let R=_/T,L=M/x,N=_/2,z=M/2,P=S/2,H=T+1,Q=x+1,V=0,Z=0,X=new B;for(let K=0;K<Q;K++){let et=K*L-z;for(let bt=0;bt<H;bt++){let vt=bt*R-N;X[g]=vt*y,X[d]=et*b,X[m]=P,c.push(X.x,X.y,X.z),X[g]=0,X[d]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),f.push(bt/T),f.push(1-K/x),V+=1}}for(let K=0;K<x;K++)for(let et=0;et<T;et++){let bt=u+et+H*K,vt=u+et+H*(K+1),te=u+(et+1)+H*(K+1),Gt=u+(et+1)+H*K;l.push(bt,vt,Gt),l.push(vt,te,Gt),Z+=6}a.addGroup(p,Z,E),p+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zo=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new B,_=new B,M=new B;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],_),p(e[S+2],M),l(b,_,M,y)}function l(y,b,_,M){let S=M+1,T=[];for(let x=0;x<=S;x++){T[x]=[];let E=y.clone().lerp(_,x/S),R=b.clone().lerp(_,x/S),L=S-x;for(let N=0;N<=L;N++)N===0&&x===S?T[x][N]=E:T[x][N]=E.clone().lerp(R,N/L)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){let R=Math.floor(E/2);E%2===0?(u(T[x][R+1]),u(T[x+1][R]),u(T[x][R])):(u(T[x][R+1]),u(T[x+1][R+1]),u(T[x+1][R]))}}function c(y){let b=new B;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new B;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=d(y)/2/Math.PI+.5,M=m(y)/Math.PI+.5;o.push(_,1-M)}A(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],M=o[y+4],S=Math.max(b,_,M),T=Math.min(b,_,M);S>.9&&T<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function A(){let y=new B,b=new B,_=new B,M=new B,S=new Rt,T=new Rt,x=new Rt;for(let E=0,R=0;E<r.length;E+=9,R+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),S.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),x.set(o[R+4],o[R+5]),M.copy(y).add(b).add(_).divideScalar(3);let L=d(M);g(S,R+0,y,L),g(T,R+2,b,L),g(x,R+4,_,L)}}function g(y,b,_,M){M<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=M/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var _r=class n extends zo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var jn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],A=[],g=[],d=[];for(let m=0;m<h;m++){let y=m*u-o;for(let b=0;b<c;b++){let _=b*f-r;A.push(_,-y,0),g.push(0,0,1),d.push(b/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let b=y+c*m,_=y+c*(m+1),M=y+1+c*(m+1),S=y+1+c*m;p.push(b,_,S),p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new we(A,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,u=new B,p=[],A=[],g=[],d=[];for(let m=0;m<=i;m++){let y=[],b=m/i,_=o+b*a,M=t*Math.cos(_),S=Math.sqrt(t*t-M*M),T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let x=0;x<=e;x++){let E=x/e,R=s+E*r;f.x=-S*Math.cos(R),f.y=M,f.z=S*Math.sin(R),A.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),d.push(E+T,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let b=h[m][y+1],_=h[m][y],M=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&p.push(b,_,S),(m!==i-1||l<Math.PI)&&p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new we(A,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(su(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(su(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function si(n){let t={};for(let e=0;e<n.length;e++){let i=es(n[e]);for(let s in i)t[s]=i[s]}return t}function su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var ju={clone:es,merge:si},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hs=class extends le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ko=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sr=class extends ko{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Oo=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Cn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=t,a=2*e-i;break;case fl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:o=t,l=2*i-e;break;case fl:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,A=(i-e)/(s-e),g=A*A,d=g*A,m=-u*d+2*u*g-u*A,y=(1+u)*d+(-1.5-2*u)*g+(-.5+u)*A+1,b=(-1-p)*d+(1.5+p)*g+.5*A,_=p*d-p*g;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+y*o[c+M]+b*o[l+M]+_*o[f+M];return r}},Vo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Wo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends Cn{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let A=(i-e)/(s-e),g=1-A;for(let d=0;d!==a;++d)r[d]=o[c+d]*g+o[l+d]*A;return r}let u=a*2,p=t-1;for(let A=0;A!==a;++A){let g=o[c+A],d=o[l+A],m=p*u+A*2,y=f[m],b=f[m+1],_=t*u+A*2,M=h[_],S=h[_+1],T=jd(i,e,y,M,s);r[A]=Ju(T,g,b,S,d)}return r}};function Ju(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Yd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jd(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ju(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Yd(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),al(t.settings)&&(i.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;al(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Lt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_d(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let A=0;A!==i;++A){let g=e[f+A];if(g!==e[u+A]||g!==e[p+A]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Po;var Rn=class extends xi{constructor(t,e,i){super(t,e,i)}};Rn.prototype.ValueTypeName="bool";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=dr;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="color";var qo=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends xi{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=dr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],A=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zu=new Jo,Zo=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends ii{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var cl=new kt,ou=new B,au=new B,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new B,_o=new bi,Wi=new B,Jn=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,_o,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,_o,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(yo,_o,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,_o,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bn=new B,cu=new Rt,lu=new Rt,Je=class extends Jn{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,cu,lu),e.subVectors(lu,cu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ji=class extends Jn{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pl=class extends $o{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new pl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zn=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,Cs=1,ta=class extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Ts,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Je(Ts,Cs,t,e);r.layers=this.layers,this.add(r);let o=new Je(Ts,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Je(Ts,Cs,t,e);a.layers=this.layers,this.add(a);let l=new Je(Ts,Cs,t,e);l.layers=this.layers,this.add(l);let c=new Je(Ts,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},ea=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ol="\\[\\]\\.:\\/",Jd=new RegExp("["+Ol+"]","g"),Hl="[^"+Ol+"]",Zd="[^"+Ol.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Hl),$d=/(WCOD+)?/.source.replace("WCOD",Zd),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),i0=new RegExp("^"+Kd+$d+t0+e0+"$"),n0=["material","materials","bones","map"],ml=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ml;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var hu=new kt,br=class{constructor(t,e,i=0,s=1/0){this.ray=new Us(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(t,e=!0,i=[]){return Al(t,this,i,e),i.sort(uu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Al(t[s],this,i,e);return i.sort(uu),i}};function uu(n,t){return n.distance-t.distance}function Al(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Al(r[o],t,e,!0)}}var gl=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Gl(n,t,e,i){let s=s0(i);switch(e){case Nl:return n*t;case In:return n*t/s.components*s.byteLength;case aa:return n*t/s.components*s.byteLength;case Ln:return n*t*2/s.components*s.byteLength;case ca:return n*t*2/s.components*s.byteLength;case Ul:return n*t*3/s.components*s.byteLength;case Ye:return n*t*4/s.components*s.byteLength;case la:return n*t*4/s.components*s.byteLength;case Rr:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ua:case da:return Math.max(n,16)*Math.max(t,8)/4;case ha:case fa:return Math.max(n,8)*Math.max(t,8)/2;case pa:case ma:case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ir:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case La:case Fa:case Na:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ua:case za:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lr:case ka:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(n){switch(n){case pi:case Pl:return{byteLength:1,components:1};case Ws:case Il:case Pe:return{byteLength:2,components:1};case ra:case oa:return{byteLength:2,components:4};case _i:case sa:case ni:return{byteLength:4,components:1};case Ll:case Fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function yf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function o0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,A)=>p.start-A.start);let u=0;for(let p=1;p<f.length;p++){let A=f[u],g=f[p];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,A=f.length;p<A;p++){let g=f[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,op=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Bm=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Dm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:a0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:A0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:b0,color_fragment:E0,color_pars_fragment:T0,color_pars_vertex:C0,color_vertex:R0,common:B0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:F0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:z0,envmap_fragment:k0,envmap_common_pars_fragment:O0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:$0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:Q0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:j0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Z0,lights_pars_begin:K0,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:ip,lights_phong_pars_fragment:np,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:cp,lightprobes_pars_fragment:lp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:Ap,map_particle_pars_fragment:gp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:vp,morphinstance_vertex:yp,morphcolor_vertex:_p,morphnormal_vertex:Sp,morphtarget_pars_vertex:wp,morphtarget_vertex:Mp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Fp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:zp,dithering_fragment:kp,dithering_pars_fragment:Op,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Qp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:jp,skinnormal_vertex:Jp,specularmap_fragment:Zp,specularmap_pars_fragment:Kp,tonemapping_fragment:$p,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:im,uv_pars_fragment:nm,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:cm,backgroundCube_vert:lm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distance_vert:mm,distance_frag:Am,equirect_vert:gm,equirect_frag:xm,linedashed_vert:vm,linedashed_frag:ym,meshbasic_vert:_m,meshbasic_frag:Sm,meshlambert_vert:wm,meshlambert_frag:Mm,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Bm,meshphysical_vert:Dm,meshphysical_frag:Pm,meshtoon_vert:Im,meshtoon_frag:Lm,points_vert:Fm,points_frag:Nm,shadow_vert:Um,shadow_frag:zm,sprite_vert:km,sprite_frag:Om},ut={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},$i={basic:{uniforms:si([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:si([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:si([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:si([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:si([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:si([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:si([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:si([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:si([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:si([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:si([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:si([ut.common,ut.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:si([ut.lights,ut.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};$i.physical={uniforms:si([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Va={r:0,b:0,g:0},Hm=new kt,_f=new zt;_f.set(-1,0,0,0,1,0,0,0,1);function Gm(n,t,e,i,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function A(y){let b=!1,_=p(y);_===null?d(o,a):_&&_.isColor&&(d(_,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===Tr)?(c===void 0&&(c=new ie(new ks(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:es($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_f),c.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ae,(h!==_||f!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new jn(2,2),new le({name:"BackgroundMaterial",uniforms:es($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,b){y.getRGB(Va,kl(n)),e.buffers.color.setClear(Va.r,Va.g,Va.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,d(o,a)},render:A,addToRenderList:g,dispose:m}}function Vm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,N,z,P,H){let Q=!1,V=f(L,P,z,N);r!==V&&(r=V,c(r.object)),Q=p(L,P,z,H),Q&&A(L,P,z,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(L,N,z,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,N,z,P){let H=P.wireframe===!0,Q=i[N.id];Q===void 0&&(Q={},i[N.id]=Q);let V=L.isInstancedMesh===!0?L.id:0,Z=Q[V];Z===void 0&&(Z={},Q[V]=Z);let X=Z[z.id];X===void 0&&(X={},Z[z.id]=X);let K=X[H];return K===void 0&&(K=u(l()),X[H]=K),K}function u(L){let N=[],z=[],P=[];for(let H=0;H<e;H++)N[H]=0,z[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,N,z,P){let H=r.attributes,Q=N.attributes,V=0,Z=z.getAttributes();for(let X in Z)if(Z[X].location>=0){let et=H[X],bt=Q[X];if(bt===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),et===void 0||et.attribute!==bt||bt&&et.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function A(L,N,z,P){let H={},Q=N.attributes,V=0,Z=z.getAttributes();for(let X in Z)if(Z[X].location>=0){let et=Q[X];et===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let bt={};bt.attribute=et,et&&et.data&&(bt.data=et.data),H[X]=bt,V++}r.attributes=H,r.attributesNum=V,r.index=P}function g(){let L=r.newAttributes;for(let N=0,z=L.length;N<z;N++)L[N]=0}function d(L){m(L,0)}function m(L,N){let z=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;z[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),H[L]!==N&&(n.vertexAttribDivisor(L,N),H[L]=N)}function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let z=0,P=N.length;z<P;z++)N[z]!==L[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function b(L,N,z,P,H,Q,V){V===!0?n.vertexAttribIPointer(L,N,z,H,Q):n.vertexAttribPointer(L,N,z,P,H,Q)}function _(L,N,z,P){g();let H=P.attributes,Q=z.getAttributes(),V=N.defaultAttributeValues;for(let Z in Q){let X=Q[Z];if(X.location>=0){let K=H[Z];if(K===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let et=K.normalized,bt=K.itemSize,vt=t.get(K);if(vt===void 0)continue;let te=vt.buffer,Gt=vt.type,Jt=vt.bytesPerElement,q=Gt===n.INT||Gt===n.UNSIGNED_INT||K.gpuType===sa;if(K.isInterleavedBufferAttribute){let tt=K.data,At=tt.stride,Nt=K.offset;if(tt.isInstancedInterleavedBuffer){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<X.locationSize;gt++)d(X.location+gt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let gt=0;gt<X.locationSize;gt++)b(X.location+gt,bt/X.locationSize,Gt,et,At*Jt,(Nt+bt/X.locationSize*gt)*Jt,q)}else{if(K.isInstancedBufferAttribute){for(let tt=0;tt<X.locationSize;tt++)m(X.location+tt,K.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<X.locationSize;tt++)d(X.location+tt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let tt=0;tt<X.locationSize;tt++)b(X.location+tt,bt/X.locationSize,Gt,et,bt*Jt,bt/X.locationSize*tt*Jt,q)}}else if(V!==void 0){let et=V[Z];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(X.location,et);break;case 3:n.vertexAttrib3fv(X.location,et);break;case 4:n.vertexAttrib4fv(X.location,et);break;default:n.vertexAttrib1fv(X.location,et)}}}}y()}function M(){E();for(let L in i){let N=i[L];for(let z in N){let P=N[z];for(let H in P){let Q=P[H];for(let V in Q)h(Q[V].object),delete Q[V];delete P[H]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let z in N){let P=N[z];for(let H in P){let Q=P[H];for(let V in Q)h(Q[V].object),delete Q[V];delete P[H]}}delete i[L.id]}function T(L){for(let N in i){let z=i[N];for(let P in z){let H=z[P];if(H[L.id]===void 0)continue;let Q=H[L.id];for(let V in Q)h(Q[V].object),delete Q[V];delete H[L.id]}}}function x(L){for(let N in i){let z=i[N],P=L.isInstancedMesh===!0?L.id:0,H=z[P];if(H!==void 0){for(let Q in H){let V=H[Q];for(let Z in V)h(V[Z].object),delete V[Z];delete H[Q]}delete z[P],Object.keys(z).length===0&&delete i[N]}}}function E(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:d,disableUnusedAttributes:y}}function Wm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ye&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let x=T===Pe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==pi&&T!==ni&&!x&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:S}}function Qm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let A=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||A===null||A.length===0||r&&!d)r?h(null):c();else{let y=r?0:i,b=y*4,_=m.clippingState||null;l.value=_,_=h(A,u,b,p);for(let M=0;M!==b;++M)_[M]=e[M];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,A){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,A!==!0||d===null){let m=p+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,_=p;b!==g;++b,_+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(d,_),d[_+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}var qs=4,qm=6,Ym=20,jm=256,Ur=new Ji,Ku=new Bt,Vl=null,Wl=0,Xl=0,Ql=!1,Jm=new B,is=new B,js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jm}=r;Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vl,Wl,Xl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dn||t.mapping===$n?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ce,minFilter:ce,generateMipmaps:!1,type:Pe,format:Ye,colorSpace:Xn,depthBuffer:!1},s=$u(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Zm(r)),this._blurMaterial=$m(r,t,e),this._ggxMaterial=Km(r,t,e)}return s}_compileMaterial(t){let e=new ie(new ye,t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,i,s,r){let l=new Je(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Ku),f.toneMapping=yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ie(new ks,new Qn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,d=g.material,m=!1,y=t.background;y?y.isColor&&(d.color.copy(y),t.background=null,m=!0):(d.color.copy(Ku),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let M=this._cubeSize;Qs(s,_*M,b>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(g,l),f.render(t,l)}f.toneMapping=p,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Dn||t.mapping===$n;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ur)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=c*1.25,p=f*u,{_lodMax:A}=this,g=this._sizeLods[i],d=3*g*(i>A-qs?i-A+qs:0),m=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=A-e,Qs(r,d,m,3*g,2*g),s.setRenderTarget(r),s.render(a,Ur),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=A-i,Qs(t,d,m,3*g,2*g),s.setRenderTarget(t),s.render(a,Ur)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-qs?s-this._lodMax+qs:0),u=4*(this._cubeSize-h);Qs(e,f,u,3*h,2*h),o.setRenderTarget(e),o.render(l,Ur)}};function Zm(n){let t=[],e=[],i=n,s=n-qs+1+qm;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,u=6,p=3,A=new Float32Array(p*u*f),g=new Float32Array(p*u*f);for(let m=0;m<f;m++){let y=m%3*2/3-1,b=m>2?0:-1,_=[y,b,0,y+2/3,b,0,y+2/3,b+1,0,y,b,0,y+2/3,b+1,0,y,b+1,0];A.set(_,p*u*m);for(let M=0;M<u;M++){let S=h[M*2]*2-1,T=h[M*2+1]*2-1;m===0?is.set(1,T,S):m===1?is.set(-S,1,-T):m===2?is.set(-S,T,1):m===3?is.set(-1,T,-S):m===4?is.set(-S,-1,T):is.set(S,T,-1),is.toArray(g,(m*u+M)*p)}}let d=new ye;d.setAttribute("position",new de(A,p)),d.setAttribute("outputDirection",new de(g,p)),e.push(new ie(d,null)),i>qs&&i--}return{lodMeshes:e,sizeLods:t}}function $u(n,t,e){let i=new Re(n,t,e);return i.texture.mapping=Tr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Km(n,t,e){return new le({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function $m(n,t,e){return new le({name:"SphericalGaussianBlur",defines:{SAMPLES:Ym,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:qa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function tf(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ef(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Xa=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ti});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=ce),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function tA(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ts||p===ia)if(t.has(u)){let A=t.get(u).texture;return a(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let g=new Xa(A.height);return g.fromEquirectangularTexture(n,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,A=p===ts||p===ia,g=p===Dn||p===$n;if(A||g){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new js(n)),d=A?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return A&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new js(n)),d=A?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,p){return p===ts?u.mapping=Dn:p===ia&&(u.mapping=$n),u}function l(u){let p=0,A=6;for(let g=0;g<A;g++)u[g]!==void 0&&p++;return p===A}function c(u){let p=u.target;p.removeEventListener("dispose",c);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function eA(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wn("WebGLRenderer: "+i+" extension not supported."),s}}}function iA(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let A in u.attributes)t.remove(u.attributes[A]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,A=f.attributes.position,g=0;if(A===void 0)return;if(p!==null){let y=p.array;g=p.version;for(let b=0,_=y.length;b<_;b+=3){let M=y[b+0],S=y[b+1],T=y[b+2];u.push(M,S,S,T,T,M)}}else{let y=A.array;g=A.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let M=b+0,S=b+1,T=b+2;u.push(M,S,S,T,T,M)}}let d=new(A.count>=65535?vr:xr)(u,1);d.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,d)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function nA(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*o,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let g=0;for(let d=0;d<p;d++)g+=u[d];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sA(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rA(n,t,e){let i=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;p===!0&&(b=1),A===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*f),T=new Ar(S,_,M,f);T.type=ni,T.needsUpdate=!0;let x=b*4;for(let R=0;R<f;R++){let L=d[R],N=m[R],z=y[R],P=_*M*4*R;for(let H=0;H<L.count;H++){let Q=H*x;p===!0&&(s.fromBufferAttribute(L,H),S[P+Q+0]=s.x,S[P+Q+1]=s.y,S[P+Q+2]=s.z,S[P+Q+3]=0),A===!0&&(s.fromBufferAttribute(N,H),S[P+Q+4]=s.x,S[P+Q+5]=s.y,S[P+Q+6]=s.z,S[P+Q+7]=0),g===!0&&(s.fromBufferAttribute(z,H),S[P+Q+8]=s.x,S[P+Q+9]=s.y,S[P+Q+10]=s.z,S[P+Q+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Rt(_,M)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let A=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function oA(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var aA={[Ml]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[El]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Rl]:"AGX_TONE_MAPPING",[Bl]:"NEUTRAL_TONE_MAPPING",[Cl]:"CUSTOM_TONE_MAPPING"};function cA(n,t,e,i,s,r){let o=new Re(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new ye;c.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new we([0,2,0,0,2,0],2));let h=new Hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ie(c,h),u=new Ji(-1,1,1,-1,0,1),p=null,A=null,g=!1,d,m=null,y=[],b=!1;this.setSize=function(_,M){o.setSize(_,M),a!==null&&a.setSize(_,M),l!==null&&l.setSize(_,M);for(let S=0;S<y.length;S++){let T=y[S];T.setSize&&T.setSize(_,M)}},this.setEffects=function(_){y=_,b=y.length>0&&y[0].isRenderPass===!0;let M=o.width,S=o.height;y.length>0&&a===null&&(a=new Re(M,S,{type:Pe,depthBuffer:!1,stencilBuffer:!1}),l=new Re(M,S,{type:Pe,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<y.length;T++){let x=y[T];x.setSize&&x.setSize(M,S)}},this.begin=function(_,M){if(g||_.toneMapping===yi&&y.length===0)return!1;if(m=M,M!==null){let S=M.width,T=M.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return b===!1&&_.setRenderTarget(o),d=_.toneMapping,_.toneMapping=yi,!0},this.hasRenderPass=function(){return b},this.end=function(_,M){_.toneMapping=d,g=!0;let S=o,T=a;for(let x=0;x<y.length;x++){let E=y[x];E.enabled!==!1&&(E.render(_,T,S,M),E.needsSwap!==!1&&(S=T,T=T===a?l:a))}if(p!==_.outputColorSpace||A!==_.toneMapping){p=_.outputColorSpace,A=_.toneMapping,h.defines={},Kt.getTransfer(p)===ae&&(h.defines.SRGB_TRANSFER="");let x=aA[A];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(m),_.render(f,u),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Sf=new qe,jl=new ji(1,1),wf=new Ar,Mf=new Ls,bf=new yr,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function Js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ya(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function uA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function fA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function dA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),Ve(e,i)}}function pA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;of.set(i),n.uniformMatrix3fv(this.addr,!1,of),Ve(e,i)}}function mA(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),Ve(e,i)}}function AA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function xA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function vA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function yA(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _A(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function SA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function wA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function MA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jl.compareFunction=e.isReversedDepthBuffer()?Ga:Ha,r=jl):r=Sf,e.setTexture2D(t||r,s)}function bA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mf,s)}function EA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bf,s)}function TA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wf,s)}function CA(n){switch(n){case 5126:return lA;case 35664:return hA;case 35665:return uA;case 35666:return fA;case 35674:return dA;case 35675:return pA;case 35676:return mA;case 5124:case 35670:return AA;case 35667:case 35671:return gA;case 35668:case 35672:return xA;case 35669:case 35673:return vA;case 5125:return yA;case 36294:return _A;case 36295:return SA;case 36296:return wA;case 35678:case 36198:case 36298:case 36306:case 35682:return MA;case 35679:case 36299:case 36307:return bA;case 35680:case 36300:case 36308:case 36293:return EA;case 36289:case 36303:case 36311:case 36292:return TA}}function RA(n,t){n.uniform1fv(this.addr,t)}function BA(n,t){let e=Js(t,this.size,2);n.uniform2fv(this.addr,e)}function DA(n,t){let e=Js(t,this.size,3);n.uniform3fv(this.addr,e)}function PA(n,t){let e=Js(t,this.size,4);n.uniform4fv(this.addr,e)}function IA(n,t){let e=Js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function LA(n,t){let e=Js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function FA(n,t){let e=Js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function NA(n,t){n.uniform1iv(this.addr,t)}function UA(n,t){n.uniform2iv(this.addr,t)}function zA(n,t){n.uniform3iv(this.addr,t)}function kA(n,t){n.uniform4iv(this.addr,t)}function OA(n,t){n.uniform1uiv(this.addr,t)}function HA(n,t){n.uniform2uiv(this.addr,t)}function GA(n,t){n.uniform3uiv(this.addr,t)}function VA(n,t){n.uniform4uiv(this.addr,t)}function WA(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=jl:o=Sf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function XA(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mf,r[o])}function QA(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bf,r[o])}function qA(n,t,e){let i=this.cache,s=t.length,r=Ya(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wf,r[o])}function YA(n){switch(n){case 5126:return RA;case 35664:return BA;case 35665:return DA;case 35666:return PA;case 35674:return IA;case 35675:return LA;case 35676:return FA;case 5124:case 35670:return NA;case 35667:case 35671:return UA;case 35668:case 35672:return zA;case 35669:case 35673:return kA;case 5125:return OA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return WA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return qA}}var Jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=CA(e.type)}},Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=YA(e.type)}},Kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ql=/(\w+)(\])?(\[|\.)?/g;function cf(n,t){n.seq.push(t),n.map[t.id]=t}function jA(n,t,e){let i=n.name,s=i.length;for(ql.lastIndex=0;;){let r=ql.exec(i),o=ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cf(e,c===void 0?new Jl(a,n,t):new Zl(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Kl(a),cf(e,f)),e=f}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);jA(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function lf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var JA=37297,ZA=0;function KA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hf=new zt;function $A(n){Kt._getMatrix(hf,Kt.workingColorSpace,n);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case pr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+KA(n.getShaderSource(t),a)}else return r}function tg(n,t){let e=$A(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var eg={[Ml]:"Linear",[bl]:"Reinhard",[El]:"Cineon",[Tl]:"ACESFilmic",[Rl]:"AgX",[Bl]:"Neutral",[Cl]:"Custom"};function ig(n,t){let e=eg[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wa=new B;function ng(){Kt.getLuminanceCoefficients(Wa);let n=Wa.x.toFixed(4),t=Wa.y.toFixed(4),e=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function rg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function og(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function kr(n){return n!==""}function ff(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function df(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(n){return n.replace(ag,lg)}var cg=new Map;function lg(n,t){let e=Wt[t];if(e===void 0){let i=cg.get(t);if(i!==void 0)e=Wt[i],It('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return $l(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(hg,ug)}function ug(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var fg={[Er]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function dg(n){return fg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pg={[Dn]:"ENVMAP_TYPE_CUBE",[$n]:"ENVMAP_TYPE_CUBE",[Tr]:"ENVMAP_TYPE_CUBE_UV"};function mg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":pg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ag={[$n]:"ENVMAP_MODE_REFRACTION"};function gg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ag[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xg={[wl]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function vg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xg[n.combine]||"ENVMAP_BLENDING_NONE"}function yg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _g(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dg(e),c=mg(e),h=gg(e),f=vg(e),u=yg(e),p=sg(e),A=rg(r),g=s.createProgram(),d,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(kr).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(d=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==yi?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=$l(o),o=ff(o,e),o=df(o,e),a=$l(a),a=ff(a,e),a=df(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===Fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+d+o,_=y+m+a,M=lf(s,s.VERTEX_SHADER,b),S=lf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",H=N.trim(),Q=z.trim(),V=P.trim(),Z=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,S);else{let K=uf(s,M,"vertex"),et=uf(s,S,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+K+`
`+et)}else H!==""?It("WebGLProgram: Program Info Log:",H):(Q===""||V==="")&&(X=!1);X&&(L.diagnostics={runnable:Z,programLog:H,vertexShader:{log:Q,prefix:d},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(S),x=new Ys(s,g),E=og(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,JA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ZA++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var Sg=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eh(t),e.set(t,i)),i}},eh=class{constructor(t){this.id=Sg++,this.code=t,this.usedTimes=0}};function wg(n){return n===Ln||n===Ir||n===Lr}function Mg(n,t,e,i,s,r){let o=new Fs,a=new th,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,R,L,N,z){let P=L.fog,H=N.geometry,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||Q,V),X=Z&&Z.mapping===Tr?Z.image.height:null,K=p[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=et!==void 0?et.length:0,vt=0;H.morphAttributes.position!==void 0&&(vt=1),H.morphAttributes.normal!==void 0&&(vt=2),H.morphAttributes.color!==void 0&&(vt=3);let te,Gt,Jt,q;if(K){let xe=$i[K];te=xe.vertexShader,Gt=xe.fragmentShader}else{te=x.vertexShader,Gt=x.fragmentShader;let xe=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,xe,re),Jt=xe.id,q=re.id}let tt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Qt=!!x.map,He=!!x.matcap,qt=!!Z,ne=!!x.aoMap,ge=!!x.lightMap,Zt=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Xe=!!x.displacementMap,hi=!!x.emissiveMap,Te=!!x.metalnessMap,Fe=!!x.roughnessMap,F=x.anisotropy>0,Ke=x.clearcoat>0,he=x.dispersion>0,C=x.retroreflectivity>0,v=x.iridescence>0,U=x.sheen>0,G=x.transmission>0,Y=F&&!!x.anisotropyMap,st=Ke&&!!x.clearcoatMap,rt=Ke&&!!x.clearcoatNormalMap,j=Ke&&!!x.clearcoatRoughnessMap,$=v&&!!x.iridescenceMap,ot=v&&!!x.iridescenceThicknessMap,Et=U&&!!x.sheenColorMap,ht=U&&!!x.sheenRoughnessMap,at=!!x.specularMap,Tt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,Vt=G&&!!x.transmissionMap,I=G&&!!x.thicknessMap,ct=!!x.gradientMap,J=!!x.alphaMap,lt=x.alphaTest>0,pt=!!x.alphaHash,it=!!x.extensions,Ct=yi;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let wt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:Gt,defines:x.defines,customVertexShaderID:Jt,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qt,matcap:He,envMap:qt,envMapMode:qt&&Z.mapping,envMapCubeUVHeight:X,aoMap:ne,lightMap:ge,bumpMap:Zt,normalMap:Ee,displacementMap:Xe,emissiveMap:hi,normalMapObjectSpace:Ee&&x.normalMapType===Fu,normalMapTangentSpace:Ee&&x.normalMapType===Oa,packedNormalMap:Ee&&x.normalMapType===Oa&&wg(x.normalMap.format),metalnessMap:Te,roughnessMap:Fe,anisotropy:F,anisotropyMap:Y,clearcoat:Ke,clearcoatMap:st,clearcoatNormalMap:rt,clearcoatRoughnessMap:j,dispersion:he,retroreflection:C,iridescence:v,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:U,sheenColorMap:Et,sheenRoughnessMap:ht,specularMap:at,specularColorMap:Tt,specularIntensityMap:Pt,transmission:G,transmissionMap:Vt,thicknessMap:I,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Vs&&x.alphaToCoverage===!1,alphaMap:J,alphaTest:lt,alphaHash:pt,combine:x.combine,mapUv:Qt&&A(x.map.channel),aoMapUv:ne&&A(x.aoMap.channel),lightMapUv:ge&&A(x.lightMap.channel),bumpMapUv:Zt&&A(x.bumpMap.channel),normalMapUv:Ee&&A(x.normalMap.channel),displacementMapUv:Xe&&A(x.displacementMap.channel),emissiveMapUv:hi&&A(x.emissiveMap.channel),metalnessMapUv:Te&&A(x.metalnessMap.channel),roughnessMapUv:Fe&&A(x.roughnessMap.channel),anisotropyMapUv:Y&&A(x.anisotropyMap.channel),clearcoatMapUv:st&&A(x.clearcoatMap.channel),clearcoatNormalMapUv:rt&&A(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&A(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&A(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&A(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&A(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&A(x.sheenRoughnessMap.channel),specularMapUv:at&&A(x.specularMap.channel),specularColorMapUv:Tt&&A(x.specularColorMap.channel),specularIntensityMapUv:Pt&&A(x.specularIntensityMap.channel),transmissionMapUv:Vt&&A(x.transmissionMap.channel),thicknessMapUv:I&&A(x.thicknessMap.channel),alphaMapUv:J&&A(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ee||F),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Qt||J),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:vt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Qt&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:hi&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function d(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(E,x),y(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let E=p[x.type],R;if(E){let L=$i[E];R=ju.clone(L.uniforms)}else R=x.uniforms;return R}function _(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new _g(n,E,x,s),c.push(R),h.set(E,R)),R}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:b,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function bg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Af(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,A,g,d,m){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:p,material:A,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:d,group:m},n[t]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=A,y.materialVariant=o(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=d,y.group=m),t++,y}function l(u,p,A,g,d,m,y){y.reversedDepth===!0&&(d=-d);let b=a(u,p,A,g,d,m);A.transmission>0?i.push(b):A.transparent===!0?s.push(b):e.push(b)}function c(u,p,A,g,d,m){let y=a(u,p,A,g,d,m);A.transmission>0?i.unshift(y):A.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,p){e.length>1&&e.sort(u||Eg),i.length>1&&i.sort(p||Af),s.length>1&&s.sort(p||Af)}function f(){for(let u=t,p=n.length;u<p;u++){let A=n[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Tg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new gf,n.set(i,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Cg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Bt};break;case"SpotLight":e={position:new B,direction:new B,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Rg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Bg=0;function Dg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Pg(n){let t=new Cg,e=Rg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new kt,o=new kt;function a(c){let h=0,f=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,A=0,g=0,d=0,m=0,y=0,b=0,_=0,M=0,S=0,T=0,x=0,E=0,R=0;c.sort(Dg);for(let N=0,z=c.length;N<z;N++){let P=c[N],H=P.color,Q=P.intensity,V=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ln?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*Q,f+=H.g*Q,u+=H.b*Q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],Q);R++}else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[A]=et,i.sunShadowMap[A]=Z;let bt=K.getViewportCount();for(let vt=0;vt<bt;vt++)i.sunShadowMatrix[g+vt]=K.getMatrix(vt),i.sunShadowCascade[g+vt]=K._cascadeData[vt];g+=bt,A++}i.sun[p]=X,p++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.directionalShadow[d]=et,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=P.shadow.matrix,M++}i.directional[d]=X,d++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(Q),X.distance=V,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[y]=X;let K=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,K.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=K.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=Z,T++}y++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(H).multiplyScalar(Q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=X,b++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let K=P.shadow,et=e.get(P);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=P.shadow.matrix,S++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(Q),X.groundColor.copy(P.groundColor).multiplyScalar(Q),i.hemi[_]=X,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==p||L.directionalLength!==d||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==b||L.hemiLength!==_||L.numSunShadows!==A||L.numDirectionalShadows!==M||L.numPointShadows!==S||L.numSpotShadows!==T||L.numSpotMaps!==x||L.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=d,i.spot.length=y,i.rectArea.length=b,i.point.length=m,i.hemi.length=_,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,L.sunLength=p,L.directionalLength=d,L.pointLength=m,L.spotLength=y,L.rectAreaLength=b,L.hemiLength=_,L.numSunShadows=A,L.numDirectionalShadows=M,L.numPointShadows=S,L.numSpotShadows=T,L.numSpotMaps=x,L.numLightProbes=R,i.version=Bg++)}function l(c,h){let f=0,u=0,p=0,A=0,g=0,d=0,m=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=i.spot[A];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),A++}else if(_.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let M=i.hemi[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:i}}function xf(n){let t=new Pg(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Ig(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xf(n),t.set(s,[a])):r>=o.length?(a=new xf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ng=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ug=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],vf=new kt,zr=new B,Yl=new B;function zg(n,t,e){let i=new zs,s=new Rt,r=new Rt,o=new Ft,a=new Oo,l=new Ho,c={},h=e.maxTextureSize,f={[Zi]:Ze,[Ze]:Zi,[Be]:Be},u=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Lg,fragmentShader:Fg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let A=new ye;A.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ie(A,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(S,T,x){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===pu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let E=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ti),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=m!==this.type;z&&T.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=S.length;P<H;P++){let Q=S[P],V=Q.shadow;if(V===void 0){It("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Gs){if(Q.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Re(s.x,s.y,{format:Ln,type:Pe,minFilter:ce,magFilter:ce,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new ji(s.x,s.y,ni),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=Qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce}else Q.isPointLight?(V.map=new Xa(s.x),V.map.depthTexture=new Uo(s.x,_i)):(V.map=new Re(s.x,s.y),V.map.depthTexture=new ji(s.x,s.y,_i)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=Qi,this.type===Er?(V.map.depthTexture.compareFunction=X?Ga:Ha,V.map.depthTexture.minFilter=ce,V.map.depthTexture.magFilter=ce):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,x);for(let et=0;et<K;et++){let bt=V.getCamera(et);if(Q.isPointLight){let vt=V.camera,te=V.matrix,Gt=Q.distance||vt.far;Gt!==vt.far&&(vt.far=Gt,vt.updateProjectionMatrix()),zr.setFromMatrixPosition(Q.matrixWorld),vt.position.copy(zr),Yl.copy(vt.position),Yl.add(Ng[et]),vt.up.copy(Ug[et]),vt.lookAt(Yl),vt.updateMatrixWorld(),te.makeTranslation(-zr.x,-zr.y,-zr.z),vf.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(vf,vt.coordinateSystem,vt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,et),n.clear();else{et===0&&(n.setRenderTarget(V.map),n.clear());let vt=V.getViewport(et);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),N.viewport(o)}i=V.getFrustum(et),_(T,x,bt,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Gs&&y(V,x),V.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(E,R,L)};function y(S,T){let x=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Re(s.x,s.y,{format:Ln,type:Pe}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,x,u,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,x,p,g,null)}function b(S,T,x,E){let R=null,L=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=x.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=R.uuid,z=T.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let H=P[z];H===void 0&&(H=R.clone(),P[z]=H,T.addEventListener("dispose",M)),R=H}if(R.visible=T.visible,R.wireframe=T.wireframe,E===Gs?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:f[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=x}return R}function _(S,T,x,E,R){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Gs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let z=t.update(S),P=S.material;if(Array.isArray(P)){let H=z.groups;for(let Q=0,V=H.length;Q<V;Q++){let Z=H[Q],X=P[Z.materialIndex];if(X&&X.visible){let K=b(S,X,E,R);S.onBeforeShadow(n,S,T,x,z,K,Z),n.renderBufferDirect(x,null,z,K,S,Z),S.onAfterShadow(n,S,T,x,z,K,Z)}}}else if(P.visible){let H=b(S,P,E,R);S.onBeforeShadow(n,S,T,x,z,H,null),n.renderBufferDirect(x,null,z,H,S,null),S.onAfterShadow(n,S,T,x,z,H,null)}}let N=S.children;for(let z=0,P=N.length;z<P;z++)_(N[z],T,x,E,R)}function M(S){S.target.removeEventListener("dispose",M);for(let x in c){let E=c[x],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function kg(n,t){function e(){let I=!1,ct=new Ft,J=null,lt=new Ft(0,0,0,0);return{setMask:function(pt){J!==pt&&!I&&(n.colorMask(pt,pt,pt,pt),J=pt)},setLocked:function(pt){I=pt},setClear:function(pt,it,Ct,wt,xe){xe===!0&&(pt*=wt,it*=wt,Ct*=wt),ct.set(pt,it,Ct,wt),lt.equals(ct)===!1&&(n.clearColor(pt,it,Ct,wt),lt.copy(ct))},reset:function(){I=!1,J=null,lt.set(-1,0,0,0)}}}function i(){let I=!1,ct=!1,J=null,lt=null,pt=null;return{setReversed:function(it){if(ct!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=it;let wt=pt;pt=null,this.setClear(wt)}},getReversed:function(){return ct},setTest:function(it){it?tt(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(it){J!==it&&!I&&(n.depthMask(it),J=it)},setFunc:function(it){if(ct&&(it=qu[it]),lt!==it){switch(it){case Mo:n.depthFunc(n.NEVER);break;case bo:n.depthFunc(n.ALWAYS);break;case Eo:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case To:n.depthFunc(n.EQUAL);break;case Co:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=it}},setLocked:function(it){I=it},setClear:function(it){pt!==it&&(pt=it,ct&&(it=1-it),n.clearDepth(it))},reset:function(){I=!1,J=null,lt=null,pt=null,ct=!1}}}function s(){let I=!1,ct=null,J=null,lt=null,pt=null,it=null,Ct=null,wt=null,xe=null;return{setTest:function(re){I||(re?tt(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(re){ct!==re&&!I&&(n.stencilMask(re),ct=re)},setFunc:function(re,Bi,Gi){(J!==re||lt!==Bi||pt!==Gi)&&(n.stencilFunc(re,Bi,Gi),J=re,lt=Bi,pt=Gi)},setOp:function(re,Bi,Gi){(it!==re||Ct!==Bi||wt!==Gi)&&(n.stencilOp(re,Bi,Gi),it=re,Ct=Bi,wt=Gi)},setLocked:function(re){I=re},setClear:function(re){xe!==re&&(n.clearStencil(re),xe=re)},reset:function(){I=!1,ct=null,J=null,lt=null,pt=null,it=null,Ct=null,wt=null,xe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u={},p=new WeakMap,A=[],g=null,d=!1,m=null,y=null,b=null,_=null,M=null,S=null,T=null,x=new Bt(0,0,0),E=0,R=!1,L=null,N=null,z=null,P=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Z>=2);let K=null,et={},bt=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),te=new Ft().fromArray(bt),Gt=new Ft().fromArray(vt);function Jt(I,ct,J,lt){let pt=new Uint8Array(4),it=n.createTexture();n.bindTexture(I,it),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<J;Ct++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ct+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return it}let q={};q[n.TEXTURE_2D]=Jt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Bs),Zt(!1),Ee(xl),tt(n.CULL_FACE),ne(Ti);function tt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function At(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Nt(I,ct){return u[I]!==ct?(n.bindFramebuffer(I,ct),u[I]=ct,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function gt(I,ct){let J=A,lt=!1;if(I){J=p.get(ct),J===void 0&&(J=[],p.set(ct,J));let pt=I.textures;if(J.length!==pt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let it=0,Ct=pt.length;it<Ct;it++)J[it]=n.COLOR_ATTACHMENT0+it;J.length=pt.length,lt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,lt=!0);lt&&n.drawBuffers(J)}function Qt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}let He={[Ni]:n.FUNC_ADD,[mu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};He[gu]=n.MIN,He[xu]=n.MAX;let qt={[vu]:n.ZERO,[fi]:n.ONE,[yu]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[Eu]:n.SRC_ALPHA_SATURATE,[Mu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[_u]:n.ONE_MINUS_SRC_COLOR,[Kn]:n.ONE_MINUS_SRC_ALPHA,[bu]:n.ONE_MINUS_DST_COLOR,[wu]:n.ONE_MINUS_DST_ALPHA,[Tu]:n.CONSTANT_COLOR,[Cu]:n.ONE_MINUS_CONSTANT_COLOR,[Ru]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(I,ct,J,lt,pt,it,Ct,wt,xe,re){if(I===Ti){d===!0&&(At(n.BLEND),d=!1);return}if(d===!1&&(tt(n.BLEND),d=!0),I!==vi){if(I!==m||re!==R){if((y!==Ni||M!==Ni)&&(n.blendEquation(n.FUNC_ADD),y=Ni,M=Ni),re)switch(I){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFunc(n.ONE,n.ONE);break;case yl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _l:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Lt("WebGLState: Invalid blending: ",I);break}else switch(I){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yl:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _l:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",I);break}b=null,_=null,S=null,T=null,x.set(0,0,0),E=0,m=I,R=re}return}pt=pt||ct,it=it||J,Ct=Ct||lt,(ct!==y||pt!==M)&&(n.blendEquationSeparate(He[ct],He[pt]),y=ct,M=pt),(J!==b||lt!==_||it!==S||Ct!==T)&&(n.blendFuncSeparate(qt[J],qt[lt],qt[it],qt[Ct]),b=J,_=lt,S=it,T=Ct),(wt.equals(x)===!1||xe!==E)&&(n.blendColor(wt.r,wt.g,wt.b,xe),x.copy(wt),E=xe),m=I,R=!1}function ge(I,ct){I.side===Be?At(n.CULL_FACE):tt(n.CULL_FACE);let J=I.side===Ze;ct&&(J=!J),Zt(J),I.blending===Vs&&I.transparent===!1?ne(Ti):ne(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;a.setTest(lt),lt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),hi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function Ee(I){I!==fu?(tt(n.CULL_FACE),I!==N&&(I===xl?n.cullFace(n.BACK):I===du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),N=I}function Xe(I){I!==z&&(V&&n.lineWidth(I),z=I)}function hi(I,ct,J){I?(tt(n.POLYGON_OFFSET_FILL),(P!==ct||H!==J)&&(P=ct,H=J,o.getReversed()&&(ct=-ct),n.polygonOffset(ct,J))):At(n.POLYGON_OFFSET_FILL)}function Te(I){I?tt(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function Fe(I){I===void 0&&(I=n.TEXTURE0+Q-1),K!==I&&(n.activeTexture(I),K=I)}function F(I,ct,J){J===void 0&&(K===null?J=n.TEXTURE0+Q-1:J=K);let lt=et[J];lt===void 0&&(lt={type:void 0,texture:void 0},et[J]=lt),(lt.type!==I||lt.texture!==ct)&&(K!==J&&(n.activeTexture(J),K=J),n.bindTexture(I,ct||q[I]),lt.type=I,lt.texture=ct)}function Ke(){let I=et[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function C(){try{n.compressedTexImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function v(){try{n.texSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function U(){try{n.texSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function st(){try{n.texStorage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function rt(){try{n.texStorage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function j(){try{n.texImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function $(){try{n.texImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function ot(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function Et(I,ct){f[I]!==ct&&(n.pixelStorei(I,ct),f[I]=ct)}function ht(I){te.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function at(I){Gt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Gt.copy(I))}function Tt(I,ct){let J=c.get(ct);J===void 0&&(J=new WeakMap,c.set(ct,J));let lt=J.get(I);lt===void 0&&(lt=n.getUniformBlockIndex(ct,I.name),J.set(I,lt))}function Pt(I,ct){let lt=c.get(ct).get(I);l.get(ct)!==lt&&(n.uniformBlockBinding(ct,lt,I.__bindingPointIndex),l.set(ct,lt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,et={},u={},p=new WeakMap,A=[],g=null,d=!1,m=null,y=null,b=null,_=null,M=null,S=null,T=null,x=new Bt(0,0,0),E=0,R=!1,L=null,N=null,z=null,P=null,H=null,te.set(0,0,n.canvas.width,n.canvas.height),Gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:At,bindFramebuffer:Nt,drawBuffers:gt,useProgram:Qt,setBlending:ne,setMaterial:ge,setFlipSided:Zt,setCullFace:Ee,setLineWidth:Xe,setPolygonOffset:hi,setScissorTest:Te,activeTexture:Fe,bindTexture:F,unbindTexture:Ke,compressedTexImage2D:he,compressedTexImage3D:C,texImage2D:j,texImage3D:$,pixelStorei:Et,getParameter:ot,updateUBOMapping:Tt,uniformBlockBinding:Pt,texStorage2D:st,texStorage3D:rt,texSubImage2D:v,texSubImage3D:U,compressedTexSubImage2D:G,compressedTexSubImage3D:Y,scissor:ht,viewport:at,reset:Vt}}function Og(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f=new Set,u,p=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return A?new OffscreenCanvas(C,v):mr("canvas")}function d(C,v,U){let G=1,Y=he(C);if((Y.width>U||Y.height>U)&&(G=U/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(G*Y.width),rt=Math.floor(G*Y.height);u===void 0&&(u=g(st,rt));let j=v?g(st,rt):u;return j.width=st,j.height=rt,j.getContext("2d").drawImage(C,0,0,st,rt),It("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+st+"x"+rt+")."),j}else return"data"in C&&It("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,v,U,G,Y,st=!1){if(C!==null){if(n[C]!==void 0)return n[C];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt;G&&(rt=t.get("EXT_texture_norm16"),rt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(U===n.FLOAT&&(j=n.R32F),U===n.HALF_FLOAT&&(j=n.R16F),U===n.UNSIGNED_BYTE&&(j=n.R8),U===n.UNSIGNED_SHORT&&rt&&(j=rt.R16_EXT),U===n.SHORT&&rt&&(j=rt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.R8UI),U===n.UNSIGNED_SHORT&&(j=n.R16UI),U===n.UNSIGNED_INT&&(j=n.R32UI),U===n.BYTE&&(j=n.R8I),U===n.SHORT&&(j=n.R16I),U===n.INT&&(j=n.R32I)),v===n.RG&&(U===n.FLOAT&&(j=n.RG32F),U===n.HALF_FLOAT&&(j=n.RG16F),U===n.UNSIGNED_BYTE&&(j=n.RG8),U===n.UNSIGNED_SHORT&&rt&&(j=rt.RG16_EXT),U===n.SHORT&&rt&&(j=rt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RG8UI),U===n.UNSIGNED_SHORT&&(j=n.RG16UI),U===n.UNSIGNED_INT&&(j=n.RG32UI),U===n.BYTE&&(j=n.RG8I),U===n.SHORT&&(j=n.RG16I),U===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGB8UI),U===n.UNSIGNED_SHORT&&(j=n.RGB16UI),U===n.UNSIGNED_INT&&(j=n.RGB32UI),U===n.BYTE&&(j=n.RGB8I),U===n.SHORT&&(j=n.RGB16I),U===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),U===n.UNSIGNED_INT&&(j=n.RGBA32UI),U===n.BYTE&&(j=n.RGBA8I),U===n.SHORT&&(j=n.RGBA16I),U===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(U===n.UNSIGNED_SHORT&&rt&&(j=rt.RGB16_EXT),U===n.SHORT&&rt&&(j=rt.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let $=st?pr:Kt.getTransfer(Y);U===n.FLOAT&&(j=n.RGBA32F),U===n.HALF_FLOAT&&(j=n.RGBA16F),U===n.UNSIGNED_BYTE&&(j=$===ae?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&rt&&(j=rt.RGBA16_EXT),U===n.SHORT&&rt&&(j=rt.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(C,v){let U;return C?v===null||v===_i||v===Xs?U=n.DEPTH24_STENCIL8:v===ni?U=n.DEPTH32F_STENCIL8:v===Ws&&(U=n.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_i||v===Xs?U=n.DEPTH_COMPONENT24:v===ni?U=n.DEPTH_COMPONENT32F:v===Ws&&(U=n.DEPTH_COMPONENT16),U}function S(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ce&&C.minFilter!==ce?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function T(C){let v=C.target;v.removeEventListener("dispose",T),E(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function x(C){let v=C.target;v.removeEventListener("dispose",x),L(v)}function E(C){let v=i.get(C);if(v.__webglInit===void 0)return;let U=C.source,G=p.get(U);if(G){let Y=G[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(C),Object.keys(G).length===0&&p.delete(U)}i.remove(C)}function R(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let U=C.source,G=p.get(U);delete G[v.__cacheKey],o.memory.textures--}function L(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(v.__webglFramebuffer[G]))for(let Y=0;Y<v.__webglFramebuffer[G].length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[G][Y]);else n.deleteFramebuffer(v.__webglFramebuffer[G]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[G])}else{if(Array.isArray(v.__webglFramebuffer))for(let G=0;G<v.__webglFramebuffer.length;G++)n.deleteFramebuffer(v.__webglFramebuffer[G]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let G=0;G<v.__webglColorRenderbuffer.length;G++)v.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let U=C.textures;for(let G=0,Y=U.length;G<Y;G++){let st=i.get(U[G]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(U[G])}i.remove(C)}let N=0;function z(){N=0}function P(){return N}function H(C){N=C}function Q(){let C=N;return C>=s.maxTextures&&It("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function V(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function Z(C,v){let U=i.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&U.__version!==C.version){let G=C.image;if(G===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{At(U,C,v);return}}else C.isExternalTexture&&(U.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function X(C,v){let U=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){At(U,C,v);return}else C.isExternalTexture&&(U.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function K(C,v){let U=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){At(U,C,v);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function et(C,v){let U=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&U.__version!==C.version){Nt(U,C,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}let bt={[Xi]:n.REPEAT,[ze]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},vt={[Ce]:n.NEAREST,[Iu]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[ce]:n.LINEAR,[na]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},te={[Uu]:n.NEVER,[Gu]:n.ALWAYS,[zu]:n.LESS,[Ha]:n.LEQUAL,[ku]:n.EQUAL,[Ga]:n.GEQUAL,[Ou]:n.GREATER,[Hu]:n.NOTEQUAL};function Gt(C,v){if(v.type===ni&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ce||v.magFilter===na||v.magFilter===Cr||v.magFilter===di||v.minFilter===ce||v.minFilter===na||v.minFilter===Cr||v.minFilter===di)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,bt[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,bt[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,bt[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,vt[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,vt[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ce||v.minFilter!==Cr&&v.minFilter!==di||v.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(C,v){let U=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",T));let G=v.source,Y=p.get(G);Y===void 0&&(Y={},p.set(G,Y));let st=V(v);if(st!==C.__cacheKey){Y[st]===void 0&&(Y[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Y[st].usedTimes++;let rt=Y[C.__cacheKey];rt!==void 0&&(Y[C.__cacheKey].usedTimes--,rt.usedTimes===0&&R(v)),C.__cacheKey=st,C.__webglTexture=Y[st].texture}return U}function q(C,v,U){return Math.floor(Math.floor(C/U)/v)}function tt(C,v,U,G){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,U,G,v.data);else{st.sort((Et,ht)=>Et.start-ht.start);let rt=0;for(let Et=1;Et<st.length;Et++){let ht=st[rt],at=st[Et],Tt=ht.start+ht.count,Pt=q(at.start,v.width,4),Vt=q(ht.start,v.width,4);at.start<=Tt+1&&Pt===Vt&&q(at.start+at.count-1,v.width,4)===Pt?ht.count=Math.max(ht.count,at.start+at.count-ht.start):(++rt,st[rt]=at)}st.length=rt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Et=0,ht=st.length;Et<ht;Et++){let at=st[Et],Tt=Math.floor(at.start/4),Pt=Math.ceil(at.count/4),Vt=Tt%v.width,I=Math.floor(Tt/v.width),ct=Pt,J=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,Vt,I,ct,J,U,G,v.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function At(C,v,U){let G=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(G=n.TEXTURE_3D);let Y=Jt(C,v),st=v.source;e.bindTexture(G,C.__webglTexture,n.TEXTURE0+U);let rt=i.get(st);if(st.version!==rt.__version||Y===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let J=Kt.getPrimaries(Kt.workingColorSpace),lt=v.colorSpace===ke?null:Kt.getPrimaries(v.colorSpace),pt=v.colorSpace===ke||J===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let $=d(v.image,!1,s.maxTextureSize);$=Ke(v,$);let ot=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),ht=_(v.internalFormat,ot,Et,v.normalized,v.colorSpace,v.isVideoTexture);Gt(G,v);let at,Tt=v.mipmaps,Pt=v.isVideoTexture!==!0,Vt=rt.__version===void 0||Y===!0,I=st.dataReady,ct=S(v,$);if(v.isDepthTexture)ht=M(v.format===Pn,v.type),Vt&&(Pt?e.texStorage2D(n.TEXTURE_2D,1,ht,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,ht,$.width,$.height,0,ot,Et,null));else if(v.isDataTexture)if(Tt.length>0){Pt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ct,ht,Tt[0].width,Tt[0].height);for(let J=0,lt=Tt.length;J<lt;J++)at=Tt[J],Pt?I&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,at.width,at.height,ot,Et,at.data):e.texImage2D(n.TEXTURE_2D,J,ht,at.width,at.height,0,ot,Et,at.data);v.generateMipmaps=!1}else Pt?(Vt&&e.texStorage2D(n.TEXTURE_2D,ct,ht,$.width,$.height),I&&tt(v,$,ot,Et)):e.texImage2D(n.TEXTURE_2D,0,ht,$.width,$.height,0,ot,Et,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Pt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ht,Tt[0].width,Tt[0].height,$.depth);for(let J=0,lt=Tt.length;J<lt;J++)if(at=Tt[J],v.format!==Ye)if(ot!==null)if(Pt){if(I)if(v.layerUpdates.size>0){let pt=Gl(at.width,at.height,v.format,v.type);for(let it of v.layerUpdates){let Ct=at.data.subarray(it*pt/at.data.BYTES_PER_ELEMENT,(it+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,it,at.width,at.height,1,ot,Ct)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,at.width,at.height,$.depth,ot,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ht,at.width,at.height,$.depth,0,at.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,at.width,at.height,$.depth,ot,Et,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,ht,at.width,at.height,$.depth,0,ot,Et,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Pt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ct,ht,Tt[0].width,Tt[0].height);for(let J=0,lt=Tt.length;J<lt;J++)at=Tt[J],v.format!==Ye?ot!==null?Pt?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,at.width,at.height,ot,at.data):e.compressedTexImage2D(n.TEXTURE_2D,J,ht,at.width,at.height,0,at.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?I&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,at.width,at.height,ot,Et,at.data):e.texImage2D(n.TEXTURE_2D,J,ht,at.width,at.height,0,ot,Et,at.data)}else if(v.isDataArrayTexture)if(Pt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,ht,$.width,$.height,$.depth),I)if(v.layerUpdates.size>0){let J=Gl($.width,$.height,v.format,v.type);for(let lt of v.layerUpdates){let pt=$.data.subarray(lt*J/$.data.BYTES_PER_ELEMENT,(lt+1)*J/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,$.width,$.height,1,ot,Et,pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ot,Et,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ht,$.width,$.height,$.depth,0,ot,Et,$.data);else if(v.isData3DTexture)Pt?(Vt&&e.texStorage3D(n.TEXTURE_3D,ct,ht,$.width,$.height,$.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ot,Et,$.data)):e.texImage3D(n.TEXTURE_3D,0,ht,$.width,$.height,$.depth,0,ot,Et,$.data);else if(v.isFramebufferTexture){if(Vt)if(Pt)e.texStorage2D(n.TEXTURE_2D,ct,ht,$.width,$.height);else{let J=$.width,lt=$.height;for(let pt=0;pt<ct;pt++)e.texImage2D(n.TEXTURE_2D,pt,ht,J,lt,0,ot,Et,null),J>>=1,lt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),$.parentNode!==J){J.appendChild($),f.add(v),J.onpaint=lt=>{let pt=lt.changedElements;for(let it of f)pt.includes(it.image)&&(it.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let pt=n.RGBA,it=n.RGBA,Ct=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,it,Ct,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Pt&&Vt){let J=he(Tt[0]);e.texStorage2D(n.TEXTURE_2D,ct,ht,J.width,J.height)}for(let J=0,lt=Tt.length;J<lt;J++)at=Tt[J],Pt?I&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ot,Et,at):e.texImage2D(n.TEXTURE_2D,J,ht,ot,Et,at);v.generateMipmaps=!1}else if(Pt){if(Vt){let J=he($);e.texStorage2D(n.TEXTURE_2D,ct,ht,J.width,J.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Et,$)}else e.texImage2D(n.TEXTURE_2D,0,ht,ot,Et,$);m(v)&&y(G),rt.__version=st.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Nt(C,v,U){if(v.image.length!==6)return;let G=Jt(C,v),Y=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+U);let st=i.get(Y);if(Y.version!==st.__version||G===!0){e.activeTexture(n.TEXTURE0+U);let rt=Kt.getPrimaries(Kt.workingColorSpace),j=v.colorSpace===ke?null:Kt.getPrimaries(v.colorSpace),$=v.colorSpace===ke||rt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ot=v.isCompressedTexture||v.image[0].isCompressedTexture,Et=v.image[0]&&v.image[0].isDataTexture,ht=[];for(let it=0;it<6;it++)!ot&&!Et?ht[it]=d(v.image[it],!0,s.maxCubemapSize):ht[it]=Et?v.image[it].image:v.image[it],ht[it]=Ke(v,ht[it]);let at=ht[0],Tt=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),Vt=_(v.internalFormat,Tt,Pt,v.normalized,v.colorSpace),I=v.isVideoTexture!==!0,ct=st.__version===void 0||G===!0,J=Y.dataReady,lt=S(v,at);Gt(n.TEXTURE_CUBE_MAP,v);let pt;if(ot){I&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Vt,at.width,at.height);for(let it=0;it<6;it++){pt=ht[it].mipmaps;for(let Ct=0;Ct<pt.length;Ct++){let wt=pt[Ct];v.format!==Ye?Tt!==null?I?J&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,wt.width,wt.height,Tt,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Vt,wt.width,wt.height,0,wt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,wt.width,wt.height,Tt,Pt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Vt,wt.width,wt.height,0,Tt,Pt,wt.data)}}}else{if(pt=v.mipmaps,I&&ct){pt.length>0&&lt++;let it=he(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Vt,it.width,it.height)}for(let it=0;it<6;it++)if(Et){I?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ht[it].width,ht[it].height,Tt,Pt,ht[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,ht[it].width,ht[it].height,0,Tt,Pt,ht[it].data);for(let Ct=0;Ct<pt.length;Ct++){let xe=pt[Ct].image[it].image;I?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,xe.width,xe.height,Tt,Pt,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Vt,xe.width,xe.height,0,Tt,Pt,xe.data)}}else{I?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Tt,Pt,ht[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,Tt,Pt,ht[it]);for(let Ct=0;Ct<pt.length;Ct++){let wt=pt[Ct];I?J&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,Tt,Pt,wt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Vt,Tt,Pt,wt.image[it])}}}m(v)&&y(n.TEXTURE_CUBE_MAP),st.__version=Y.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function gt(C,v,U,G,Y,st){let rt=r.convert(U.format,U.colorSpace),j=r.convert(U.type),$=_(U.internalFormat,rt,j,U.normalized,U.colorSpace),ot=i.get(v),Et=i.get(U);if(Et.__renderTarget=v,!ot.__hasExternalTextures){let ht=Math.max(1,v.width>>st),at=Math.max(1,v.height>>st);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?e.texImage3D(Y,st,$,ht,at,v.depth,0,rt,j,null):e.texImage2D(Y,st,$,ht,at,0,rt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Fe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,Y,Et.__webglTexture,0,Te(v)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,Y,Et.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(C,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let G=v.depthTexture,Y=G&&G.isDepthTexture?G.type:null,st=M(v.stencilBuffer,Y),rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Fe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),st,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),st,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,st,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,C)}else{let G=v.textures;for(let Y=0;Y<G.length;Y++){let st=G[Y],rt=r.convert(st.format,st.colorSpace),j=r.convert(st.type),$=_(st.internalFormat,rt,j,st.normalized,st.colorSpace);Fe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),$,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(C,v,U){let G=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(v.depthTexture);if(Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,v.depthTexture);let ot=r.convert(v.depthTexture.format),Et=r.convert(v.depthTexture.type),ht;v.depthTexture.format===Qi?ht=n.DEPTH_COMPONENT24:v.depthTexture.format===Pn&&(ht=n.DEPTH24_STENCIL8);for(let at=0;at<6;at++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,v.width,v.height,0,ot,Et,null)}}else Z(v.depthTexture,0);let st=Y.__webglTexture,rt=Te(v),j=G?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,$=v.depthTexture.format===Pn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qi)Fe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,st,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,$,j,st,0);else if(v.depthTexture.format===Pn)Fe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,st,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,$,j,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){let v=i.get(C),U=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let G=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),G){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=G}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let G=0;G<6;G++)He(v.__webglFramebuffer[G],C,G);else{let G=C.texture.mipmaps;G&&G.length>0?He(v.__webglFramebuffer[0],C,0):He(v.__webglFramebuffer,C,0)}else if(U){v.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[G]),v.__webglDepthbuffer[G]===void 0)v.__webglDepthbuffer[G]=n.createRenderbuffer(),Qt(v.__webglDepthbuffer[G],C,!1);else{let Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,st)}}else{let G=C.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Qt(v.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(C,v,U){let G=i.get(C);v!==void 0&&gt(G.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&qt(C)}function ge(C){let v=C.texture,U=i.get(C),G=i.get(v);C.addEventListener("dispose",x);let Y=C.textures,st=C.isWebGLCubeRenderTarget===!0,rt=Y.length>1;if(rt||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=v.version,o.memory.textures++),st){U.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[j]=[];for(let $=0;$<v.mipmaps.length;$++)U.__webglFramebuffer[j][$]=n.createFramebuffer()}else U.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)U.__webglFramebuffer[j]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(rt)for(let j=0,$=Y.length;j<$;j++){let ot=i.get(Y[j]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Fe(C)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let j=0;j<Y.length;j++){let $=Y[j];U.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[j]);let ot=r.convert($.format,$.colorSpace),Et=r.convert($.type),ht=_($.internalFormat,ot,Et,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),at=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ht,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,U.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(U.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)gt(U.__webglFramebuffer[j][$],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else gt(U.__webglFramebuffer[j],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(v)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let j=0,$=Y.length;j<$;j++){let ot=Y[j],Et=i.get(ot),ht=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Et.__webglTexture),Gt(ht,ot),gt(U.__webglFramebuffer,C,ot,n.COLOR_ATTACHMENT0+j,ht,0),m(ot)&&y(ht)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,G.__webglTexture),Gt(j,v),v.mipmaps&&v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)gt(U.__webglFramebuffer[$],C,v,n.COLOR_ATTACHMENT0,j,$);else gt(U.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,j,0);m(v)&&y(j),e.unbindTexture()}C.depthBuffer&&qt(C)}function Zt(C){let v=C.textures;for(let U=0,G=v.length;U<G;U++){let Y=v[U];if(m(Y)){let st=b(C),rt=i.get(Y).__webglTexture;e.bindTexture(st,rt),y(st),e.unbindTexture()}}}let Ee=[],Xe=[];function hi(C){if(C.samples>0){if(Fe(C)===!1){let v=C.textures,U=C.width,G=C.height,Y=n.COLOR_BUFFER_BIT,st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(C),j=v.length>1;if(j)for(let ot=0;ot<v.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let $=C.texture.mipmaps;$&&$.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ot=0;ot<v.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let Et=i.get(v[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,U,G,0,0,U,G,Y,n.NEAREST),l===!0&&(Ee.length=0,Xe.length=0,Ee.push(n.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Ee.push(st),Xe.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ot=0;ot<v.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let Et=i.get(v[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function Fe(C){let v=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function F(C){let v=o.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Ke(C,v){let U=C.colorSpace,G=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||U!==Xn&&U!==ke&&(Kt.getTransfer(U)===ae?(G!==Ye||Y!==pi)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",U)),v}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=z,this.getTextureUnits=P,this.setTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=et,this.rebindTextures=ne,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=hi,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Hg(n,t){function e(i,s=ke){let r,o=Kt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===ra)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ll)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pl)return n.BYTE;if(i===Il)return n.SHORT;if(i===Ws)return n.UNSIGNED_SHORT;if(i===sa)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Pe)return n.HALF_FLOAT;if(i===Nl)return n.ALPHA;if(i===Ul)return n.RGB;if(i===Ye)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===Pn)return n.DEPTH_STENCIL;if(i===In)return n.RED;if(i===aa)return n.RED_INTEGER;if(i===Ln)return n.RG;if(i===ca)return n.RG_INTEGER;if(i===la)return n.RGBA_INTEGER;if(i===Rr||i===Br||i===Dr||i===Pr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ha||i===ua||i===fa||i===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pa||i===ma||i===Aa||i===ga||i===xa||i===Ir||i===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pa||i===ma)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ga)return r.COMPRESSED_R11_EAC;if(i===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return r.COMPRESSED_RG11_EAC;if(i===va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ya||i===_a||i===Sa||i===wa||i===Ma||i===ba||i===Ea||i===Ta||i===Ca||i===Ra||i===Ba||i===Da||i===Pa||i===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ma)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ea)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Da)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Fa||i===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===La)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ua||i===za||i===Lr||i===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yn(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new le({vertexShader:Gg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,A=null,g=typeof XRWebGLBinding<"u",d=new ih,m={},y=e.getContextAttributes(),b=null,_=null,M=[],S=[],T=new Rt,x=null,E=null,R=new Je;R.viewport=new Ft;let L=new Je;L.viewport=new Ft;let N=[R,L],z=new ea,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=M[q];return tt===void 0&&(tt=new Ns,M[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=M[q];return tt===void 0&&(tt=new Ns,M[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=M[q];return tt===void 0&&(tt=new Ns,M[q]=tt),tt.getHandSpace()};function Q(q){let tt=S.indexOf(q.inputSource);if(tt===-1)return;let At=M[tt];At!==void 0&&(At.update(q.inputSource,q.frame,c||o),At.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<M.length;q++){let tt=S[q];tt!==null&&(S[q]=null,M[q].disconnect(tt))}P=null,H=null,d.reset();for(let q in m)delete m[q];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,_=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(T.width,T.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Nt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Pn:Qi,Nt=y.stencil?Xs:_i);let Qt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Re(u.textureWidth,u.textureHeight,{format:Ye,type:pi,depthTexture:new ji(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Re(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Z(q){for(let tt=0;tt<q.removed.length;tt++){let At=q.removed[tt],Nt=S.indexOf(At);Nt>=0&&(S[Nt]=null,M[Nt].disconnect(At))}for(let tt=0;tt<q.added.length;tt++){let At=q.added[tt],Nt=S.indexOf(At);if(Nt===-1){for(let Qt=0;Qt<M.length;Qt++)if(Qt>=S.length){S.push(At),Nt=Qt;break}else if(S[Qt]===null){S[Qt]=At,Nt=Qt;break}if(Nt===-1)break}let gt=M[Nt];gt&&gt.connect(At)}}let X=new B,K=new B;function et(q,tt,At){X.setFromMatrixPosition(tt.matrixWorld),K.setFromMatrixPosition(At.matrixWorld);let Nt=X.distanceTo(K),gt=tt.projectionMatrix.elements,Qt=At.projectionMatrix.elements,He=gt[14]/(gt[10]-1),qt=gt[14]/(gt[10]+1),ne=(gt[9]+1)/gt[5],ge=(gt[9]-1)/gt[5],Zt=(gt[8]-1)/gt[0],Ee=(Qt[8]+1)/Qt[0],Xe=He*Zt,hi=He*Ee,Te=Nt/(-Zt+Ee),Fe=Te*-Zt;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Fe),q.translateZ(Te),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),gt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let F=He+Te,Ke=qt+Te,he=Xe-Fe,C=hi+(Nt-Fe),v=ne*qt/Ke*F,U=ge*qt/Ke*F;q.projectionMatrix.makePerspective(he,C,v,U,F,Ke),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function bt(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,At=q.far;d.texture!==null&&(d.depthNear>0&&(tt=d.depthNear),d.depthFar>0&&(At=d.depthFar)),z.near=L.near=R.near=tt,z.far=L.far=R.far=At,(P!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,H=z.far),z.layers.mask=q.layers.mask|6,R.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Nt=q.parent,gt=z.cameras;bt(z,Nt);for(let Qt=0;Qt<gt.length;Qt++)bt(gt[Qt],Nt);gt.length===2?et(z,R,L):z.projectionMatrix.copy(R.projectionMatrix),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),vt(q,z,Nt)};function vt(q,tt,At){At===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(At.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Io*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(q){return m[q]};let te=null;function Gt(q,tt){if(h=tt.getViewerPose(c||o),A=tt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Nt=!1;At.length!==z.cameras.length&&(z.cameras.length=0,Nt=!0);for(let qt=0;qt<At.length;qt++){let ne=At[qt],ge=null;if(p!==null)ge=p.getViewport(ne);else{let Ee=f.getViewSubImage(u,ne);ge=Ee.viewport,qt===0&&(t.setRenderTargetTextures(_,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(_))}let Zt=N[qt];Zt===void 0&&(Zt=new Je,Zt.layers.enable(qt),Zt.viewport=new Ft,N[qt]=Zt),Zt.matrix.fromArray(ne.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ne.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ge.x,ge.y,ge.width,ge.height),qt===0&&(z.matrix.copy(Zt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Nt===!0&&z.cameras.push(Zt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let qt=f.getDepthInformation(At[0]);qt&&qt.isValid&&qt.texture&&d.init(qt,s.renderState)}if(gt&&gt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let qt=0;qt<At.length;qt++){let ne=At[qt].camera;if(ne){let ge=m[ne];ge||(ge=new Yn,m[ne]=ge);let Zt=f.getCameraImage(ne);ge.sourceTexture=Zt}}}}for(let At=0;At<M.length;At++){let Nt=S[At],gt=M[At];Nt!==null&&gt!==void 0&&gt.update(Nt,tt,c||o)}te&&te(q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),A=null}let Jt=new yf;Jt.setAnimationLoop(Gt),this.setAnimationLoop=function(q){te=q},this.dispose=function(){}}},Wg=new kt,Ef=new zt;Ef.set(-1,0,0,0,1,0,0,0,1);function Xg(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,kl(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,_)):m.isMeshMatcapMaterial?(r(d,m),A(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),g(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,y,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ze&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ze&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,_=y.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ef),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,y,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=b*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,y){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){let y=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qg(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let S=M.program;i.uniformBlockBinding(_,S)}function c(_,M){let S=s[_.id];S===void 0&&(d(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",y));let T=M.program;i.updateUBOMapping(_,T);let x=t.render.frame;r[_.id]!==x&&(u(_),r[_.id]=x)}function h(_){let M=f();_.__bindingPointIndex=M;let S=n.createBuffer(),T=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=s[_.id],S=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let x=0,E=S.length;x<E;x++){let R=S[x];if(Array.isArray(R))for(let L=0,N=R.length;L<N;L++)p(R[L],x,L,T);else p(R,x,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,M,S,T){if(g(_,M,S,T)===!0){let x=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let L=0;L<E.length;L++){let N=E[L],z=m(N);A(N,_.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else A(E,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function A(_,M,S){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,S)}function g(_,M,S,T){let x=_.value,E=M+"_"+S;if(T[E]===void 0)return typeof x=="number"||typeof x=="boolean"?T[E]=x:ArrayBuffer.isView(x)?T[E]=x.slice():T[E]=x.clone(),!0;{let R=T[E];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return T[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function d(_){let M=_.uniforms,S=0,T=16;for(let E=0,R=M.length;E<R;E++){let L=Array.isArray(M[E])?M[E]:[M[E]];for(let N=0,z=L.length;N<z;N++){let P=L[N],H=Array.isArray(P.value)?P.value:[P.value];for(let Q=0,V=H.length;Q<V;Q++){let Z=H[Q],X=m(Z),K=S%T,et=K%X.boundary,bt=K+et;S+=et,bt!==0&&T-bt<X.storage&&(S+=T-bt),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=X.storage}}}let x=S%T;return x>0&&(S+=T-x),_.__size=S,_.__cache={},this}function m(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):It("WebGLRenderer: Unsupported uniform value type.",_),M}function y(_){let M=_.target;M.removeEventListener("dispose",y);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function b(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:b}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Yg(){return Ki===null&&(Ki=new pn(qg,16,16,Ln,Pe),Ki.name="DFG_LUT",Ki.minFilter=ce,Ki.magFilter=ce,Ki.wrapS=ze,Ki.wrapT=ze,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Qa=class{constructor(t={}){let{canvas:e=Wu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=pi}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;let g=p,d=new Set([la,ca,aa]),m=new Set([pi,_i,Ws,Xs,ra,oa]),y=new Uint32Array(4),b=new Int32Array(4),_=new B,M=null,S=null,T=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,z=null,P=null,H=null;this._outputColorSpace=ai;let Q=0,V=0,Z=null,X=-1,K=null,et=new Ft,bt=new Ft,vt=null,te=new Bt(0),Gt=0,Jt=e.width,q=e.height,tt=1,At=null,Nt=null,gt=new Ft(0,0,Jt,q),Qt=new Ft(0,0,Jt,q),He=!1,qt=new zs,ne=!1,ge=!1,Zt=new kt,Ee=new B,Xe=new Ft,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Fe(){return Z===null?tt:1}let F=i;function Ke(w,D){return e.getContext(w,D)}let he,C,v,U,G,Y,st,rt,j,$,ot,Et,ht,at,Tt,Pt,Vt,I,ct,J,lt,pt,it;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Bi,!1),F===null){let D="webgl2";if(F=Ke(D,w),F===null)throw Ke(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(w){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Bi,!1),Lt("WebGLRenderer: "+w.message),w}function Ct(){he=new eA(F),he.init(),lt=new Hg(F,he),C=new Xm(F,he,t,lt),v=new kg(F,he),C.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),z=F.createFramebuffer(),P=F.createFramebuffer(),H=F.createFramebuffer(),U=new sA(F),G=new bg,Y=new Og(F,he,v,G,C,lt,U),st=new tA(R),rt=new o0(F),pt=new Vm(F,rt),j=new iA(F,rt,U,pt),$=new oA(F,j,rt,pt,U),I=new rA(F,C,Y),Tt=new Qm(G),ot=new Mg(R,st,he,C,pt,Tt),Et=new Xg(R,G),ht=new Tg,at=new Ig(he),Vt=new Gm(R,st,v,$,A,l),Pt=new zg(R,$,C),it=new Qg(F,U,C,v),ct=new Wm(F,he,U),J=new nA(F,he,U),U.programs=ot.programs,R.capabilities=C,R.extensions=he,R.properties=G,R.renderLists=ht,R.shadowMap=Pt,R.state=v,R.info=U}g!==pi&&(E=new cA(g,e.width,e.height,a,s,r));let wt=new nh(R,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=he.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=he.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w!==void 0&&(tt=w,this.setSize(Jt,q,!1))},this.getSize=function(w){return w.set(Jt,q)},this.setSize=function(w,D,W=!0){if(wt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=w,q=D,e.width=Math.floor(w*tt),e.height=Math.floor(D*tt),W===!0&&(e.style.width=w+"px",e.style.height=D+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Jt*tt,q*tt).floor()},this.setDrawingBufferSize=function(w,D,W){Jt=w,q=D,tt=W,e.width=Math.floor(w*W),e.height=Math.floor(D*W),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(g===pi){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,D,W,k){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,D,W,k),v.viewport(et.copy(gt).multiplyScalar(tt).round())},this.getScissor=function(w){return w.copy(Qt)},this.setScissor=function(w,D,W,k){w.isVector4?Qt.set(w.x,w.y,w.z,w.w):Qt.set(w,D,W,k),v.scissor(bt.copy(Qt).multiplyScalar(tt).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(w){v.setScissorTest(He=w)},this.setOpaqueSort=function(w){At=w},this.setTransparentSort=function(w){Nt=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,W=!0){let k=0;if(w){let O=!1;if(Z!==null){let dt=Z.texture.format;O=d.has(dt)}if(O){let dt=Z.texture.type,xt=m.has(dt),ft=Vt.getClearColor(),yt=Vt.getClearAlpha(),Mt=ft.r,Xt=ft.g,Yt=ft.b;xt?(y[0]=Mt,y[1]=Xt,y[2]=Yt,y[3]=yt,F.clearBufferuiv(F.COLOR,0,y)):(b[0]=Mt,b[1]=Xt,b[2]=Yt,b[3]=yt,F.clearBufferiv(F.COLOR,0,b))}else k|=F.COLOR_BUFFER_BIT}D&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Bi,!1),Vt.dispose(),ht.dispose(),at.dispose(),G.dispose(),st.dispose(),$.dispose(),pt.dispose(),it.dispose(),ot.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Bh),wt.removeEventListener("sessionend",Dh),kn.stop()};function xe(w){w.preventDefault(),zl("WebGLRenderer: Context Lost."),L=!0}function re(){zl("WebGLRenderer: Context Restored."),L=!1;let w=U.autoReset,D=Pt.enabled,W=Pt.autoUpdate,k=Pt.needsUpdate,O=Pt.type;Ct(),U.autoReset=w,Pt.enabled=D,Pt.autoUpdate=W,Pt.needsUpdate=k,Pt.type=O}function Bi(w){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gi(w){let D=w.target;D.removeEventListener("dispose",Gi),fd(D)}function fd(w){dd(w),G.remove(w)}function dd(w){let D=G.get(w).programs;D!==void 0&&(D.forEach(function(W){ot.releaseProgram(W)}),w.isShaderMaterial&&ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,W,k,O,dt){D===null&&(D=hi);let xt=O.isMesh&&O.matrixWorld.determinantAffine()<0,ft=Ad(w,D,W,k,O);v.setMaterial(k,xt);let yt=W.index,Mt=1;if(k.wireframe===!0){if(yt=j.getWireframeAttribute(W),yt===void 0)return;Mt=2}let Xt=W.drawRange,Yt=W.attributes.position,_t=Xt.start*Mt,oe=(Xt.start+Xt.count)*Mt;dt!==null&&(_t=Math.max(_t,dt.start*Mt),oe=Math.min(oe,(dt.start+dt.count)*Mt)),yt!==null?(_t=Math.max(_t,0),oe=Math.min(oe,yt.count)):Yt!=null&&(_t=Math.max(_t,0),oe=Math.min(oe,Yt.count));let Ne=oe-_t;if(Ne<0||Ne===1/0)return;pt.setup(O,k,ft,W,yt);let _e,Ae=ct;if(yt!==null&&(_e=rt.get(yt),Ae=J,Ae.setIndex(_e)),O.isMesh)k.wireframe===!0?(v.setLineWidth(k.wireframeLinewidth*Fe()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(O.isLine){let $e=k.linewidth;$e===void 0&&($e=1),v.setLineWidth($e*Fe()),O.isLineSegments?Ae.setMode(F.LINES):O.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else O.isPoints?Ae.setMode(F.POINTS):O.isSprite&&Ae.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let $e=O._multiDrawStarts,mt=O._multiDrawCounts,oi=O._multiDrawCount,ee=yt?rt.get(yt).bytesPerElement:1,wi=G.get(k).currentProgram.getUniforms();for(let Vi=0;Vi<oi;Vi++)wi.setValue(F,"_gl_DrawID",Vi),Ae.render($e[Vi]/ee,mt[Vi])}else if(O.isInstancedMesh)Ae.renderInstances(_t,Ne,O.count);else if(W.isInstancedBufferGeometry){let $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,mt=Math.min(W.instanceCount,$e);Ae.renderInstances(_t,Ne,mt)}else Ae.render(_t,Ne)};function Rh(w,D,W,k){N!==null&&w.isNodeMaterial&&N.setObject(k,w),ne===!0&&Tt.setState(w,W,!1),w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,Kr(w,D,k),w.side=Zi,w.needsUpdate=!0,Kr(w,D,k),w.side=Be):Kr(w,D,k)}this.compile=function(w,D,W=null){W===null&&(W=w),N!==null&&N.renderStart(w,D,W),S=at.get(W),S.init(D),x.push(S),W.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),ge=this.localClippingEnabled,ne=Tt.init(this.clippingPlanes,ge),ne===!0&&Tt.setGlobalState(this.clippingPlanes,D),N!==null&&Pt.render(S.state.shadowsArray,W,D);let k=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let dt=O.material;if(dt)if(Array.isArray(dt))for(let xt=0;xt<dt.length;xt++){let ft=dt[xt];Rh(ft,W,D,O),k.add(ft)}else Rh(dt,W,D,O),k.add(dt)}),S=x.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(w,D,W=null){let k=this.compile(w,D,W);return new Promise(O=>{function dt(){if(k.forEach(function(xt){let yt=G.get(xt).currentProgram;(yt===void 0||yt.isReady())&&k.delete(xt)}),k.size===0){O(w);return}setTimeout(dt,10)}he.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let zc=null;function pd(w){zc&&zc(w)}function Bh(){kn.stop()}function Dh(){kn.start()}let kn=new yf;kn.setAnimationLoop(pd),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(w){zc=w,wt.setAnimationLoop(w),w===null?kn.stop():kn.start()},wt.addEventListener("sessionstart",Bh),wt.addEventListener("sessionend",Dh),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,D);let W=wt.enabled===!0&&wt.isPresenting===!0,k=E!==null&&(Z===null||W)&&E.begin(R,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(D),D=wt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,Z),S=at.get(w,x.length),S.init(D),S.state.textureUnits=Y.getTextureUnits(),x.push(S),Zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),qt.setFromProjectionMatrix(Zt,Li,D.reversedDepth),ge=this.localClippingEnabled,ne=Tt.init(this.clippingPlanes,ge),M=ht.get(w,T.length),M.init(),T.push(M),wt.enabled===!0&&wt.isPresenting===!0){let xt=R.xr.getDepthSensingMesh();xt!==null&&kc(xt,D,-1/0,R.sortObjects)}kc(w,D,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&M.sort(At,Nt),Te=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Te&&Vt.addToRenderList(M,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ne===!0&&Tt.beginShadows();let O=S.state.shadowsArray;if(Pt.render(O,w,D),ne===!0&&Tt.endShadows(),(k&&E.hasRenderPass())===!1){let xt=M.opaque,ft=M.transmissive;if(S.setupLights(),D.isArrayCamera){let yt=D.cameras;if(ft.length>0)for(let Mt=0,Xt=yt.length;Mt<Xt;Mt++){let Yt=yt[Mt];Ih(xt,ft,w,Yt)}Te&&Vt.render(w);for(let Mt=0,Xt=yt.length;Mt<Xt;Mt++){let Yt=yt[Mt];Ph(M,w,Yt,Yt.viewport)}}else ft.length>0&&Ih(xt,ft,w,D),Te&&Vt.render(w),Ph(M,w,D)}Z!==null&&V===0&&(Y.updateMultisampleRenderTarget(Z),Y.updateRenderTargetMipmap(Z)),k&&E.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),pt.resetDefaultState(),X=-1,K=null,x.pop(),x.length>0?(S=x[x.length-1],Y.setTextureUnits(S.state.textureUnits),ne===!0&&Tt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?M=T[T.length-1]:M=null,N!==null&&N.renderEnd()};function kc(w,D,W,k){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLightProbeGrid)S.pushLightProbeGrid(w);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(qt)){k&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Zt);let xt=$.update(w),ft=w.material;ft.visible&&M.push(w,xt,ft,W,Xe.z,null,D)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(qt))){let xt=$.update(w),ft=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Xe.copy(xt.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(Zt)),Array.isArray(ft)){let yt=xt.groups;for(let Mt=0,Xt=yt.length;Mt<Xt;Mt++){let Yt=yt[Mt],_t=ft[Yt.materialIndex];_t&&_t.visible&&M.push(w,xt,_t,W,Xe.z,Yt,D)}}else ft.visible&&M.push(w,xt,ft,W,Xe.z,null,D)}}let dt=w.children;for(let xt=0,ft=dt.length;xt<ft;xt++)kc(dt[xt],D,W,k)}function Ph(w,D,W,k){let{opaque:O,transmissive:dt,transparent:xt}=w;S.setupLightsView(W),ne===!0&&Tt.setGlobalState(R.clippingPlanes,W),k&&v.viewport(et.copy(k)),O.length>0&&Zr(O,D,W),dt.length>0&&Zr(dt,D,W),xt.length>0&&Zr(xt,D,W),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Ih(w,D,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let _t=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new Re(1,1,{generateMipmaps:!0,type:_t?Pe:pi,minFilter:di,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let dt=S.state.transmissionRenderTarget[k.id],xt=k.viewport||et;dt.setSize(xt.z*R.transmissionResolutionScale,xt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),yt=R.getActiveCubeFace(),Mt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(te),Gt=R.getClearAlpha(),Gt<1&&R.setClearColor(16777215,.5),R.clear(),Te&&Vt.render(W);let Xt=R.toneMapping;R.toneMapping=yi;let Yt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),ne===!0&&Tt.setGlobalState(R.clippingPlanes,k),Zr(w,W,k),Y.updateMultisampleRenderTarget(dt),Y.updateRenderTargetMipmap(dt),he.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let oe=0,Ne=D.length;oe<Ne;oe++){let _e=D[oe],{object:Ae,geometry:$e,material:mt,group:oi}=_e;if(mt.side===Be&&Ae.layers.test(k.layers)){let ee=mt.side;mt.side=Ze,mt.needsUpdate=!0,Lh(Ae,W,k,$e,mt,oi),mt.side=ee,mt.needsUpdate=!0,_t=!0}}_t===!0&&(Y.updateMultisampleRenderTarget(dt),Y.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,yt,Mt),R.setClearColor(te,Gt),Yt!==void 0&&(k.viewport=Yt),R.toneMapping=Xt}function Zr(w,D,W){let k=D.isScene===!0?D.overrideMaterial:null;for(let O=0,dt=w.length;O<dt;O++){let xt=w[O],{object:ft,geometry:yt,group:Mt}=xt,Xt=xt.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),ft.layers.test(W.layers)&&Lh(ft,D,W,yt,Xt,Mt)}}function Lh(w,D,W,k,O,dt){N!==null&&O.isNodeMaterial&&N.setObject(w,O),w.onBeforeRender(R,D,W,k,O,dt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(R,D,W,k,w,dt),O.transparent===!0&&O.side===Be&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,R.renderBufferDirect(W,D,k,O,w,dt),O.side=Zi,O.needsUpdate=!0,R.renderBufferDirect(W,D,k,O,w,dt),O.side=Be):R.renderBufferDirect(W,D,k,O,w,dt),w.onAfterRender(R,D,W,k,O,dt)}function Kr(w,D,W){D.isScene!==!0&&(D=hi);let k=G.get(w),O=S.state.lights,dt=S.state.shadowsArray,xt=O.state.version,ft=ot.getParameters(w,O.state,dt,D,W,S.state.lightProbeGridArray),yt=ot.getProgramCacheKey(ft),Mt=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=st.get(w.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Mt===void 0&&(w.addEventListener("dispose",Gi),Mt=new Map,k.programs=Mt);let Yt=Mt.get(yt);if(Yt!==void 0){if(k.currentProgram===Yt&&k.lightsStateVersion===xt)return Nh(w,ft),Yt}else ft.uniforms=ot.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,W,ft),w.onBeforeCompile(ft,R),Yt=ot.acquireProgram(ft,yt),Mt.set(yt,Yt),k.uniforms=ft.uniforms;let _t=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=Tt.uniform),Nh(w,ft),k.needsLights=xd(w),k.lightsStateVersion=xt,k.needsLights&&(_t.ambientLightColor.value=O.state.ambient,_t.lightProbe.value=O.state.probe,_t.sunLights.value=O.state.sun,_t.sunLightShadows.value=O.state.sunShadow,_t.directionalLights.value=O.state.directional,_t.directionalLightShadows.value=O.state.directionalShadow,_t.spotLights.value=O.state.spot,_t.spotLightShadows.value=O.state.spotShadow,_t.rectAreaLights.value=O.state.rectArea,_t.ltc_1.value=O.state.rectAreaLTC1,_t.ltc_2.value=O.state.rectAreaLTC2,_t.pointLights.value=O.state.point,_t.pointLightShadows.value=O.state.pointShadow,_t.hemisphereLights.value=O.state.hemi,_t.sunShadowMatrix.value=O.state.sunShadowMatrix,_t.sunShadowCascade.value=O.state.sunShadowCascade,_t.directionalShadowMatrix.value=O.state.directionalShadowMatrix,_t.spotLightMatrix.value=O.state.spotLightMatrix,_t.spotLightMap.value=O.state.spotLightMap,_t.pointShadowMatrix.value=O.state.pointShadowMatrix),k.lightProbeGrid=S.state.lightProbeGridArray.length>0,k.currentProgram=Yt,k.uniformsList=null,Yt}function Fh(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Nh(w,D){let W=G.get(w);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function md(w,D){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;_.setFromMatrixPosition(D.matrixWorld);for(let W=0,k=w.length;W<k;W++){let O=w[W];if(O.texture!==null&&O.boundingBox.containsPoint(_))return O}return null}function Ad(w,D,W,k,O){D.isScene!==!0&&(D=hi),Y.resetTextureUnits();let dt=D.fog,xt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,ft=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Kt.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Mt=st.get(k.envMap||xt,yt),Xt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),_t=!!W.morphAttributes.position,oe=!!W.morphAttributes.normal,Ne=!!W.morphAttributes.color,_e=yi;k.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(_e=R.toneMapping);let Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=Ae!==void 0?Ae.length:0,mt=G.get(k),oi=S.state.lights;if(ne===!0&&(ge===!0||w!==K)){let ve=w===K&&k.id===X;Tt.setState(k,w,ve)}let ee=!1;k.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==oi.state.version||mt.outputColorSpace!==ft||O.isBatchedMesh&&mt.batching===!1||!O.isBatchedMesh&&mt.batching===!0||O.isBatchedMesh&&mt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&mt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&mt.instancing===!1||!O.isInstancedMesh&&mt.instancing===!0||O.isSkinnedMesh&&mt.skinning===!1||!O.isSkinnedMesh&&mt.skinning===!0||O.isInstancedMesh&&mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&mt.instancingMorph===!1&&O.morphTexture!==null||mt.envMap!==Mt||k.fog===!0&&mt.fog!==dt||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Tt.numPlanes||mt.numIntersection!==Tt.numIntersection)||mt.vertexAlphas!==Xt||mt.vertexTangents!==Yt||mt.morphTargets!==_t||mt.morphNormals!==oe||mt.morphColors!==Ne||mt.toneMapping!==_e||mt.morphTargetsCount!==$e||!!mt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,mt.__version=k.version);let wi=mt.currentProgram;ee===!0&&(wi=Kr(k,D,O),N&&k.isNodeMaterial&&N.onUpdateProgram(k,wi,mt));let Vi=!1,xn=!1,ds=!1,fe=wi.getUniforms(),De=mt.uniforms;if(v.useProgram(wi.program)&&(Vi=!0,xn=!0,ds=!0),k.id!==X&&(X=k.id,xn=!0),mt.needsLights){let ve=md(S.state.lightProbeGridArray,O);mt.lightProbeGrid!==ve&&(mt.lightProbeGrid=ve,xn=!0)}if(Vi||K!==w){v.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(F,"projectionMatrix",w.projectionMatrix),fe.setValue(F,"viewMatrix",w.matrixWorldInverse);let yn=fe.map.cameraPosition;yn!==void 0&&yn.setValue(F,Ee.setFromMatrixPosition(w.matrixWorld)),C.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&fe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,xn=!0,ds=!0)}if(mt.needsLights&&(oi.state.sunShadowMap.length>0&&fe.setValue(F,"sunShadowMap",oi.state.sunShadowMap,Y),oi.state.directionalShadowMap.length>0&&fe.setValue(F,"directionalShadowMap",oi.state.directionalShadowMap,Y),oi.state.spotShadowMap.length>0&&fe.setValue(F,"spotShadowMap",oi.state.spotShadowMap,Y),oi.state.pointShadowMap.length>0&&fe.setValue(F,"pointShadowMap",oi.state.pointShadowMap,Y)),O.isSkinnedMesh){fe.setOptional(F,O,"bindMatrix"),fe.setOptional(F,O,"bindMatrixInverse");let ve=O.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),fe.setValue(F,"boneTexture",ve.boneTexture,Y))}O.isBatchedMesh&&(fe.setOptional(F,O,"batchingTexture"),fe.setValue(F,"batchingTexture",O._matricesTexture,Y),fe.setOptional(F,O,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",O._indirectTexture,Y),fe.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",O._colorsTexture,Y));let vn=W.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&I.update(O,W,wi),(xn||mt.receiveShadow!==O.receiveShadow)&&(mt.receiveShadow=O.receiveShadow,fe.setValue(F,"receiveShadow",O.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(De.envMapIntensity.value=D.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Yg()),xn){if(fe.setValue(F,"toneMappingExposure",R.toneMappingExposure),mt.needsLights&&gd(De,ds),dt&&k.fog===!0&&Et.refreshFogUniforms(De,dt),Et.refreshMaterialUniforms(De,k,tt,q,S.state.transmissionRenderTarget[w.id]),mt.needsLights&&mt.lightProbeGrid){let ve=mt.lightProbeGrid;De.probesSH.value=ve.texture,De.probesMin.value.copy(ve.boundingBox.min),De.probesMax.value.copy(ve.boundingBox.max),De.probesResolution.value.copy(ve.resolution)}Ys.upload(F,Fh(mt),De,Y)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ys.upload(F,Fh(mt),De,Y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&fe.setValue(F,"center",O.center),fe.setValue(F,"modelViewMatrix",O.modelViewMatrix),fe.setValue(F,"normalMatrix",O.normalMatrix),fe.setValue(F,"modelMatrix",O.matrixWorld),k.uniformsGroups!==void 0){let ve=k.uniformsGroups;for(let yn=0,ps=ve.length;yn<ps;yn++){let zh=ve[yn];it.update(zh,wi),it.bind(zh,wi)}}return wi}function gd(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function xd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,D,W){let k=G.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),G.get(w.texture).__webglTexture=D,G.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let W=G.get(w);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,W=0){Z=w,Q=D,V=W;let k=null,O=!1,dt=!1;if(w){let ft=G.get(w);if(ft.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),et.copy(w.viewport),bt.copy(w.scissor),vt=w.scissorTest,v.viewport(et),v.scissor(bt),v.setScissorTest(vt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Y.setupRenderTarget(w);else if(ft.__hasExternalTextures)Y.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(ft.__boundDepthTexture!==Xt){if(Xt!==null&&G.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(w)}}let yt=w.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Mt=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Mt[D])?k=Mt[D][W]:k=Mt[D],O=!0):w.samples>0&&Y.useMultisampledRTT(w)===!1?k=G.get(w).__webglMultisampledFramebuffer:Array.isArray(Mt)?k=Mt[W]:k=Mt,et.copy(w.viewport),bt.copy(w.scissor),vt=w.scissorTest}else et.copy(gt).multiplyScalar(tt).floor(),bt.copy(Qt).multiplyScalar(tt).floor(),vt=He;if(W!==0&&(k=z),v.bindFramebuffer(F.FRAMEBUFFER,k)&&v.drawBuffers(w,k),v.viewport(et),v.scissor(bt),v.setScissorTest(vt),O){let ft=G.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,W)}else if(dt){let ft=D;for(let yt=0;yt<w.textures.length;yt++){let Mt=G.get(w.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Mt.__webglTexture,W,ft)}}else if(w!==null&&W!==0){let ft=G.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function Uh(w){let D=G.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=C.textureFormatReadable(w.format),D.__typeReadable=C.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,W,k,O,dt,xt,ft=0){if(!(w&&w.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(yt=yt[xt]),yt){v.bindFramebuffer(F.FRAMEBUFFER,yt);try{let Mt=w.textures[ft],Xt=Mt.format,Yt=Mt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let _t=Uh(Mt);if(_t.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-k&&W>=0&&W<=w.height-O&&F.readPixels(D,W,k,O,lt.convert(Xt),lt.convert(Yt),dt)}finally{let Mt=Z!==null?G.get(Z).__webglFramebuffer:null;v.bindFramebuffer(F.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(w,D,W,k,O,dt,xt,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(yt=yt[xt]),yt)if(D>=0&&D<=w.width-k&&W>=0&&W<=w.height-O){v.bindFramebuffer(F.FRAMEBUFFER,yt);let Mt=w.textures[ft],Xt=Mt.format,Yt=Mt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let _t=Uh(Mt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,oe),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(D,W,k,O,lt.convert(Xt),lt.convert(Yt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ne=Z!==null?G.get(Z).__webglFramebuffer:null;v.bindFramebuffer(F.FRAMEBUFFER,Ne);let _e=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qu(F,_e,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(oe),F.deleteSync(_e),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,W=0){let k=Math.pow(2,-W),O=Math.floor(w.image.width*k),dt=Math.floor(w.image.height*k),xt=D!==null?D.x:0,ft=D!==null?D.y:0;Y.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,xt,ft,O,dt),v.unbindTexture()},this.copyTextureToTexture=function(w,D,W=null,k=null,O=0,dt=0){let xt,ft,yt,Mt,Xt,Yt,_t,oe,Ne,_e=w.isCompressedTexture?w.mipmaps[dt]:w.image;if(W!==null)xt=W.max.x-W.min.x,ft=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Mt=W.min.x,Xt=W.min.y,Yt=W.isBox3?W.min.z:0;else{let De=Math.pow(2,-O);xt=Math.floor(_e.width*De),ft=Math.floor(_e.height*De),w.isDataArrayTexture?yt=_e.depth:w.isData3DTexture?yt=Math.floor(_e.depth*De):yt=1,Mt=0,Xt=0,Yt=0}k!==null?(_t=k.x,oe=k.y,Ne=k.z):(_t=0,oe=0,Ne=0);let Ae=lt.convert(D.format),$e=lt.convert(D.type),mt;D.isData3DTexture?(Y.setTexture3D(D,0),mt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Y.setTexture2DArray(D,0),mt=F.TEXTURE_2D_ARRAY):(Y.setTexture2D(D,0),mt=F.TEXTURE_2D),v.activeTexture(F.TEXTURE0),v.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),v.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),v.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let oi=v.getParameter(F.UNPACK_ROW_LENGTH),ee=v.getParameter(F.UNPACK_IMAGE_HEIGHT),wi=v.getParameter(F.UNPACK_SKIP_PIXELS),Vi=v.getParameter(F.UNPACK_SKIP_ROWS),xn=v.getParameter(F.UNPACK_SKIP_IMAGES);v.pixelStorei(F.UNPACK_ROW_LENGTH,_e.width),v.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e.height),v.pixelStorei(F.UNPACK_SKIP_PIXELS,Mt),v.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),v.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let ds=w.isDataArrayTexture||w.isData3DTexture,fe=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let De=G.get(w),vn=G.get(D),ve=G.get(De.__renderTarget),yn=G.get(vn.__renderTarget);v.bindFramebuffer(F.READ_FRAMEBUFFER,ve.__webglFramebuffer),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let ps=0;ps<yt;ps++)ds&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(w).__webglTexture,O,Yt+ps),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,G.get(D).__webglTexture,dt,Ne+ps)),F.blitFramebuffer(Mt,Xt,xt,ft,_t,oe,xt,ft,F.DEPTH_BUFFER_BIT,F.NEAREST);v.bindFramebuffer(F.READ_FRAMEBUFFER,null),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||G.has(w)){let De=G.get(w),vn=G.get(D);v.bindFramebuffer(F.READ_FRAMEBUFFER,P),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let ve=0;ve<yt;ve++)ds?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,O,Yt+ve):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,O),fe?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,dt,Ne+ve):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,dt),O!==0?F.blitFramebuffer(Mt,Xt,xt,ft,_t,oe,xt,ft,F.COLOR_BUFFER_BIT,F.NEAREST):fe?F.copyTexSubImage3D(mt,dt,_t,oe,Ne+ve,Mt,Xt,xt,ft):F.copyTexSubImage2D(mt,dt,_t,oe,Mt,Xt,xt,ft);v.bindFramebuffer(F.READ_FRAMEBUFFER,null),v.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fe?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(mt,dt,_t,oe,Ne,xt,ft,yt,Ae,$e,_e.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(mt,dt,_t,oe,Ne,xt,ft,yt,Ae,_e.data):F.texSubImage3D(mt,dt,_t,oe,Ne,xt,ft,yt,Ae,$e,_e):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,_t,oe,xt,ft,Ae,$e,_e.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,_t,oe,_e.width,_e.height,Ae,_e.data):F.texSubImage2D(F.TEXTURE_2D,dt,_t,oe,xt,ft,Ae,$e,_e);v.pixelStorei(F.UNPACK_ROW_LENGTH,oi),v.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ee),v.pixelStorei(F.UNPACK_SKIP_PIXELS,wi),v.pixelStorei(F.UNPACK_SKIP_ROWS,Vi),v.pixelStorei(F.UNPACK_SKIP_IMAGES,xn),dt===0&&D.generateMipmaps&&F.generateMipmap(mt),v.unbindTexture()},this.initRenderTarget=function(w){G.get(w).__webglFramebuffer===void 0&&Y.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Y.setTextureCube(w,0):w.isData3DTexture?Y.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Y.setTexture2DArray(w,0):Y.setTexture2D(w,0),v.unbindTexture()},this.resetState=function(){Q=0,V=0,Z=null,v.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var jg=new Ji(-1,1,1,-1,0,1),rh=new ye;rh.setAttribute("position",new de(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Jg=`
in vec3 position; out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Zg=`precision highp float; precision highp int; precision highp sampler2D; uniform float uDither;
// GPUs round down when they store half floats, which would quietly drain mass and energy a little at every step.
// store() rounds to a representable value up or down at random, so the average stays right.
vec4 store(vec4 v) {
  // The gap between neighbouring half floats comes straight from the exponent bits. exp2 and log2 are allowed to
  // be off by a hair, and then every stored value lands just below a half float and loses a whole step: about 3% a second.
  uvec4 e = (floatBitsToUint(max(abs(v), vec4(6.2e-5))) & 0x7f800000u) - 0x05000000u; vec4 ulp = uintBitsToFloat(e), inv = uintBitsToFloat(0x7f000000u - e); vec3 p = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973) + uDither); p += dot(p, p.yzx + 33.33);
  return floor(v * inv + fract((p.xxyx + p.yzzz) * p.zyxy)) * ulp;
}
`,Kg={value:0},sh=new Set,Tf=()=>{let n=new Ei;for(let t of sh)n.add(new ie(rh,t.material));return n},Ie=class{constructor(t,e,i={},{blending:s=null,outputs:r=1,defines:o={}}={}){let a=r===1?`layout(location = 0) out vec4 o0;
`:Array.from({length:r},(l,c)=>`layout(location = ${c}) out vec4 o${c};
`).join("");this.u={};for(let l in i)this.u[l]={value:i[l]};this.u.uDither=Kg,this.material=new Hs({name:t,glslVersion:Fr,vertexShader:`precision highp float;
`+Jg,fragmentShader:Zg+a+`in vec2 vUv;
`+e,uniforms:this.u,defines:o,depthTest:!1,depthWrite:!1,blending:s||Ti,transparent:!!s}),s===vi&&(this.material.blendSrc=fi,this.material.blendDst=fi,this.material.blendEquation=Ni),this.mesh=new ie(rh,this.material),this.mesh.frustumCulled=!1,this.scene=new Ei,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,sh.add(this)}set(t){for(let e in t){let i=this.u[e];if(!i)throw new Error(`${this.material.name}: no uniform ${e}`);let s=t[e];i.value=s}return this}render(t,e){let i=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,jg),t.autoClear=i}dispose(){this.material.dispose(),sh.delete(this)}};function je(n,t,{type:e=Pe,format:i=Ye,filter:s=ce,count:r=1,wrap:o=ze,mip:a=!1}={}){return new Re(n,t,{type:e,format:i,magFilter:s,minFilter:a?di:s,wrapS:o,wrapT:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:a,count:r,colorSpace:ke})}var ja=class{constructor(t,e,i){this.r=je(t,e,i),this.w=je(t,e,i)}swap(){let t=this.r;this.r=this.w,this.w=t}get tex(){return this.r.texture}clear(t){for(let e of[this.r,this.w])t.setRenderTarget(e),t.setClearColor(0,0),t.clear(!0,!1,!1)}dispose(){this.r.dispose(),this.w.dispose()}};var Le={fov:30,sun:{azimuth:-118,elevation:34,color:[1,.8,.585],irradiance:11,angle:1},window:{bars:[-.145,.215],rails:[-.17,.205],half:.013,s:[-.52,.58],t:[-.4,.46]},roomTurn:-.361,jug:{park:[-.15,0,-.092]},lightmap:{x:[-.55,.55],z:[-.55,.45]},views:{hero:{eye:[.115,.325,.44],at:[.004,.04,.002],fstop:5.6},top:{eye:[.01,.505,.105],at:[0,.06,0],fstop:8},close:{eye:[-.055,.175,.205],at:[.004,.064,-.004],fstop:5.6},side:{eye:[.06,.092,.47],at:[0,.052,0],fstop:5.6},room:{eye:[.33,.3,.69],at:[-.015,.052,-.05],fstop:4}}};var ah=Math.PI/180,Or=Le.sun,pe=Le.window,Ja=Or.azimuth*ah,oh=Or.elevation*ah,Me=new B(Math.cos(oh)*Math.cos(Ja),Math.sin(oh),Math.cos(oh)*Math.sin(Ja)),tn=new B(-Math.sin(Ja),0,Math.cos(Ja)),Ui=new B().crossVectors(tn,Me);Ui.y<0&&Ui.negate();var Ka=new B(...Or.color).multiplyScalar(Or.irradiance),ue=n=>{let t=String(+(+n).toFixed(6));return/[.e]/.test(t)?t:t+".0"},ns=n=>`vec3(${ue(n.x)}, ${ue(n.y)}, ${ue(n.z)})`,Cf=`vec2 windowSeen(vec3 d) {
  float k = dot(d, ${ns(Me)}); if (k < 0.3) return vec2(0.0); vec2 q = vec2(dot(d, ${ns(tn)}), dot(d, ${ns(Ui)})) * 1.7 / k; const float b = 0.004, f = 0.055;
  vec2 lo = vec2(${ue(pe.s[0])}, ${ue(pe.t[0])}), hi = vec2(${ue(pe.s[1])}, ${ue(pe.t[1])}), i = smoothstep(lo - b, lo + b, q) * (1.0 - smoothstep(hi - b, hi + b, q)), o = smoothstep(lo - f - b, lo - f + b, q) * (1.0 - smoothstep(hi + f - b, hi + f + b, q)); float a = i.x * i.y;
  ${pe.bars.map(n=>`a *= smoothstep(${ue(pe.half)} - b, ${ue(pe.half)} + b, abs(q.x - ${ue(n)}));`).join(" ")} ${pe.rails.map(n=>`a *= smoothstep(${ue(pe.half)} - b, ${ue(pe.half)} + b, abs(q.y - ${ue(n)}));`).join(" ")} return vec2(a, o.x * o.y); }`,li=`
const vec3 SUN_DIR = ${ns(Me)}; const vec3 SUN_X = ${ns(tn)}; const vec3 SUN_Y = ${ns(Ui)}; const vec3 SUN_E = ${ns(Ka)};
uniform highp sampler2D uShadowMap; uniform vec4 uShadowSpan; uniform vec4 uShadowSet; uniform float uSun;
// the window frame is 1.7 m away, so its shadow has a soft edge about 1.5 cm wide
float windowLight(vec3 p) {
  vec2 q = vec2(dot(p, SUN_X), dot(p, SUN_Y)); const float b = 0.015;
  float a = smoothstep(${ue(pe.s[0])} - b, ${ue(pe.s[0])} + b, q.x) * (1.0 - smoothstep(${ue(pe.s[1])} - b, ${ue(pe.s[1])} + b, q.x)) * smoothstep(${ue(pe.t[0])} - b, ${ue(pe.t[0])} + b, q.y) * (1.0 - smoothstep(${ue(pe.t[1])} - b, ${ue(pe.t[1])} + b, q.y));
  ${pe.bars.map(n=>`a *= 1.0 - (smoothstep(${ue(n-pe.half)} - b, ${ue(n-pe.half)} + b, q.x) - smoothstep(${ue(n+pe.half)} - b, ${ue(n+pe.half)} + b, q.x));`).join(`
  `)}
  ${pe.rails.map(n=>`a *= 1.0 - (smoothstep(${ue(n-pe.half)} - b, ${ue(n-pe.half)} + b, q.y) - smoothstep(${ue(n+pe.half)} - b, ${ue(n+pe.half)} + b, q.y));`).join(`
  `)}
  return a;
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec2 spiral(float i, float n, float phi) { float t = i * 2.39996323 + phi; return sqrt((i + 0.5) / n) * vec2(cos(t), sin(t)); }
// uShadowSpan: xy centre, z half width (m), w texel (m). uShadowSet: x taps, y tangent of the sun's radius, z on, w hard
vec3 shadowUv(vec3 p) { return vec3((vec2(dot(p, SUN_X), dot(p, SUN_Y)) - uShadowSpan.xy) / (2.0 * uShadowSpan.z) + 0.5, dot(p, SUN_DIR)); }
float softShadow(vec3 p, vec3 n, float phi) {
  if (uShadowSet.z < 0.5) return 1.0;
  vec3 q = shadowUv(p + n * (uShadowSpan.w * 1.4 + 0.0002)); if (any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0;
  float bias = 0.00035 + uShadowSpan.w * 1.2, k = 1.0 / (2.0 * uShadowSpan.z), taps = uShadowSet.x;
  if (uShadowSet.w > 0.5) return textureLod(uShadowMap, q.xy, 0.0).x > q.z + bias ? 0.0 : 1.0;
  // find what blocks the light nearby; the gap between blocker and surface sets the width of the penumbra
  float sum = 0.0, cnt = 0.0, look = uShadowSet.y * 0.32;
  for (float i = 0.0; i < 12.0; i++) { float d = textureLod(uShadowMap, q.xy + spiral(i, 12.0, phi) * look * k, 0.0).x - q.z; if (d > bias) { sum += d; cnt++; } }
  if (cnt < 0.5) return 1.0;
  float w = max(uShadowSet.y * sum / cnt, uShadowSpan.w * 2.0), lit = 0.0;
  for (float i = 0.0; i < taps; i++) { vec2 o = spiral(i, taps, phi) * w; lit += 1.0 - smoothstep(0.0, uShadowSpan.w * 1.5 + w * 0.25, textureLod(uShadowMap, q.xy + o * k, 0.0).x - q.z - bias - length(o) * 0.9); }
  return lit / taps;
}
`,Za=class{constructor(t,e,i){this.renderer=t,this.half=.3,this.center=new Rt(.01,.055),this.rt=new Re(e,e,{type:t.extensions.get("EXT_color_buffer_float")?ni:Pe,format:In,minFilter:Ce,magFilter:Ce}),this.uniforms={uShadowMap:{value:this.rt.texture},uShadowSpan:{value:new Ft(this.center.x,this.center.y,this.half,2*this.half/e)},uShadowSet:{value:new Ft(18,Math.tan(.5*Or.angle*ah),1,0)},uSun:{value:1}};let s=this.camera=new Ji(-this.half,this.half,this.half,-this.half,.1,3),r=tn.clone().multiplyScalar(this.center.x).addScaledVector(Ui,this.center.y),o=new kt().makeBasis(tn,Ui,new B().crossVectors(tn,Ui));this.flip=new B().crossVectors(tn,Ui).dot(Me)<0,this.flip&&(o.makeBasis(tn.clone().negate(),Ui,Me),s.left=this.half,s.right=-this.half),s.quaternion.setFromRotationMatrix(o),s.position.copy(r).addScaledVector(Me,1.5),s.updateProjectionMatrix(),s.updateMatrixWorld(),this.material=new le({side:Be,uniforms:{uSunDir:{value:Me},uTime:{value:0},uWind:{value:1}},fragmentShader:"varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }",vertexShader:`varying float vH; attribute float aBend; uniform vec3 uSunDir; uniform float uTime, uWind; ${i}
      void main() { vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      p = modelMatrix * p; p.xyz += sway(p.xyz, aBend, uTime) * uWind; vH = dot(p.xyz, uSunDir); gl_Position = projectionMatrix * viewMatrix * p; }`}),this.material.defaultAttributeValues.aBend=[0]}render(t,e,i){let s=this.renderer,r=t.overrideMaterial,o=t.background,a=t.environment;this.camera.layers.set(e),t.overrideMaterial=this.material,t.background=null,t.environment=null,s.setRenderTarget(this.rt);let l=s.getContext(),c=s.autoClear;s.state.buffers.depth.setMask(!0),s.state.buffers.color.setMask(!0),l.clearBufferfv(l.COLOR,0,[-9,0,0,1]),l.clearBufferfv(l.DEPTH,0,[1]),s.autoClear=!1,s.render(t,this.camera),t.overrideMaterial=r,i&&(this.camera.layers.enableAll(),s.render(i,this.camera)),s.autoClear=c,t.background=o,t.environment=a,s.setRenderTarget(null)}};var tx=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec3 outdoors(vec3 d, float off) { vec2 q = vec2(dot(d, SX), dot(d, SY)) / max(0.05, dot(d, SZ)) * 57.3; /* degrees from the sun, to the right and up */ float big = n2(q * 0.16 + 3.0) + 0.5 * n2(q * 0.37 + 9.0), leaf = n2(q * 0.95) * 0.5 + n2(q * 2.1 + 5.0) * 0.32 + n2(q * 4.6 + 1.0) * 0.18, tree = 0.62 * q.x + 0.78 * q.y - 6.5 + 7.0 * (big - 0.75), hedge = -q.y - 9.5 + 3.0 * (big - 0.75), t = max(tree, hedge);
  float shut = smoothstep(-3.0, 5.0, t + 9.0 * (leaf - 0.5)); vec3 sky = vec3(0.94, 1.0, 1.08) + vec3(1.0, 0.92, 0.80) * 2.4 * exp(-off / 0.11), green = mix(vec3(0.045, 0.060, 0.022), vec3(0.30, 0.36, 0.10), leaf * leaf * 1.5 * exp(-max(t, 0.0) * 0.06)); return mix(sky, green, shut); }`,ex=`vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; c /= max(1.0 - max(c.r, max(c.g, c.b)), 0.012); float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)); vec2 w = windowSeen(d) * step(0.001, uSky);
  float off = acos(clamp(dot(d, vec3(${Me.toArray().map(n=>n.toFixed(6)).join(", ")})), -1.0, 1.0)); c = mix(mix(c, vec3(0.250, 0.228, 0.195), w.y) /* white-painted wood in the light of the room */, outdoors(d, off) * uSky, w.x); o0 = vec4(c, 1.0);`;function Rf(n,t){let s=document.createElement("canvas");s.width=128,s.height=64;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,128,64);let o=r.getImageData(0,0,128,64).data,a=Array.from({length:9},()=>[0,0,0]);for(let h=0;h<64;h++)for(let f=0;f<128;f++){let u=Math.PI*(h+.5)/64,p=((f+.5)/128-.5)*2*Math.PI,A=Math.sin(u)*Math.cos(p),g=Math.cos(u),d=Math.sin(u)*Math.sin(p),m=Math.sin(u)*(Math.PI/64)*(2*Math.PI/128),y=t&&g<0,b=(h*128+f)*4,_=y?t:[o[b],o[b+1],o[b+2]].map(T=>(T/255)**2),M=y?1:1/Math.max(1-Math.max(..._),.012),S=[.282095,.488603*g,.488603*d,.488603*A,1.092548*A*g,1.092548*g*d,.315392*(3*d*d-1),1.092548*A*d,.546274*(A*A-g*g)];for(let T=0;T<9;T++)for(let x=0;x<3;x++)a[T][x]+=_[x]*M*S[T]*m}let l=[Math.PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398],c=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];return a.map((h,f)=>new B(...h).multiplyScalar(l[f]*c[f]))}var zi=`
uniform vec3 uSH[9];
vec3 skyIrradiance(vec3 n) { return max(vec3(0.0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3.0 * n.z * n.z - 1.0) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }`,ki=`
const float CARD_E = 1.3;
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }
/** The room as the lens gathers it from one point of a mirror: it takes in a small cone of directions (ang: half its width), and what is far away blurs while the mirror itself is sharp. */
vec3 roomLens(vec3 d, float lod, float ang) {
  float px = ang * float(textureSize(uRoom, 0).x) * 0.15915494; vec3 one = room(d, lod); bool wide = px > 0.3 && exp2(lod) < 2.5 * px; if (wide) { vec3 a = normalize(vec3(-d.z, 0.0, d.x) + vec3(1e-5, 0.0, 0.0)), b = cross(d, a), c = vec3(0.0); lod = max(lod, log2(max(1.0, px * 0.62)));
  for (int i = 0; i < 8; i++) { float t = float(i) * 0.7853982, r = (i & 1) == 0 ? 0.42 : 0.86; c += room(normalize(d + ang * r * (cos(t) * a + sin(t) * b)), lod) * ((i & 1) == 0 ? 0.42 : 0.58); } one = c * 0.25; } return one;
}
/** A white card stands in front of the glass cup, just out of the picture, as a food photographer would place it: without it the side that faces the camera only sees the dark of the room. xyz: light on a surface facing n. */
const vec3 CARD = vec3(0.330, 0.270, 0.905); vec3 cardLight(vec3 n) { float k = max(0.0, (dot(n, CARD) + 0.25) / 1.25); return vec3(1.0, 0.975, 0.93) * CARD_E * k * k; }
vec3 cardSeen(vec3 d) { float k = dot(d, CARD); if (k < 0.3) return vec3(0.0); vec3 a = normalize(vec3(CARD.z, 0.0, -CARD.x)), b = cross(CARD, a); vec2 q = abs(vec2(dot(d, a), dot(d, b)) / k); vec2 s = 1.0 - smoothstep(vec2(0.36, 0.26), vec2(0.42, 0.32), q); return vec3(1.0, 0.975, 0.93) * CARD_E * 1.1 * s.x * s.y; }`,ix=[.14,.075,.04],nx=[3.38,2.7,1.98];function ch(n,t,e,i=1.55){let s=new qe(t);s.generateMipmaps=!1,s.minFilter=s.magFilter=ce,s.colorSpace=ke,s.needsUpdate=!0;let r=je(t.width,t.height,{mip:!0,wrap:Xi});r.texture.wrapT=ze,r.texture.mapping=ts;let o=new Ie("room-decode","uniform sampler2D uSrc; uniform float uSky; "+Cf+tx.replace(/S([XYZ])\b/g,(g,d)=>`vec3(${{X:tn,Y:Ui,Z:Me}[d].toArray().map(y=>y.toFixed(6)).join(", ")})`)+" void main() {"+ex+"}",{uSrc:s,uSky:i});o.render(n,r),n.setRenderTarget(null),o.dispose(),s.dispose();let a=Rf(e||t),l=[0,1,2].map(g=>{let d=m=>m.getComponent(g);return d(a[0])+d(a[1])-d(a[6])-d(a[8])}),c=l.map((g,d)=>ix[d]*(g+nx[d])/Math.PI),h=je(1024,512,{wrap:Xi});h.texture.wrapT=ze,h.texture.mapping=ts;let f=new Ie("room-over-table","uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }",{uSrc:r.texture,uWood:new B(...c)});f.render(n,h),n.setRenderTarget(null),f.dispose();let u=new js(n),p=n.debug.checkShaderErrors;n.debug.checkShaderErrors=!1;let A=u.fromEquirectangular(h.texture);return n.debug.checkShaderErrors=p,u.dispose(),h.dispose(),{texture:r.texture,env:A.texture,sh:Rf(e||t,c),dispose(){r.dispose(),A.dispose()}}}function Bf(n){let t=new DataView(n);if(t.getUint32(0,!1)!==1129664561)throw new Error("scene.bin: wrong header");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r={};for(let o of i.meshes){let a=o.stride/2,l=new Uint16Array(n,s+o.at,o.v*a),c=new Int16Array(n,s+o.at,o.v*a),h=new Float32Array(o.v*3),f=new Int16Array(o.v*4),u=o.uv.map(()=>new Float32Array(o.v*2));for(let A=0;A<o.v;A++){let g=A*a;for(let d=0;d<3;d++)h[A*3+d]=o.lo[d]+l[g+d]/65535*(o.hi[d]-o.lo[d]),f[A*4+d]=c[g+3+d];o.uv.forEach(([d,m],y)=>{for(let b=0;b<2;b++)u[y][A*2+b]=d[b]+l[g+6+y*2+b]/65535*(m[b]-d[b])})}let p=new ye;p.setAttribute("position",new de(h,3)),p.setAttribute("normal",new de(f,4,!0)),p.setAttribute("uv",new de(u[0],2)),u[1]&&p.setAttribute("uv1",new de(u[1],2)),p.setIndex(new de(o.wide?new Uint32Array(n,s+o.iat,o.i):new Uint16Array(n,s+o.iat,o.i),1)),p.computeBoundingSphere(),r[o.name]=p}return{geo:r,beans:i.beans,leaves:i.leaves,pot:i.pot,candle:i.candle}}var nt=Object.freeze({R:.053,RIM_R:.0532,DEPTH:.05,INNER_H:.062,FLOOR_Y:.0185,WALL:.0042,N:3,M:2.4}),Ut=nt.FLOOR_Y+nt.DEPTH,ri=nt.FLOOR_Y+nt.INNER_H;function Oi(n){let t=Math.min(1,Math.max(0,n/nt.INNER_H));return nt.RIM_R*Math.pow(Math.max(0,1-Math.pow(1-t,nt.N)),1/nt.M)}var mn=(()=>{let n=0,t=2e3;for(let e=0;e<t;e++)n+=Oi((e+.5)/t*nt.DEPTH)**2;return n*Math.PI*nt.DEPTH/t*1e6})(),Zs=nt.RIM_R,Hi=`
float cupInnerRadius(float y) {
  float t = clamp(y / ${nt.INNER_H.toFixed(5)}, 0.0, 1.0);
  return ${nt.RIM_R.toFixed(5)} * pow(max(1e-7, 1.0 - ${nt.N===3?"(1.0 - t) * (1.0 - t) * (1.0 - t)":`pow(max(1e-7, 1.0 - t), ${nt.N.toFixed(2)})`}), ${(1/nt.M).toFixed(6)});
}`,en=`
#define R_CUP ${nt.R.toFixed(5)}
#define H_CUP ${nt.DEPTH.toFixed(5)}
#define BOX ${nt.RIM_R.toFixed(5)}
${Hi}`,$a=Object.freeze({coffee:{rho:978,nu:42e-8,sigma:.052},water:{rho:978,nu:41e-8,sigma:.064},honey:{rho:1400,nu:.002,sigma:.055},cream:{rho:990,nu:4e-6,sigma:.046}}),Fn=9.81;var Nn=`
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 wavy(vec3 n, vec3 p, float f, float h) { p *= f; float c = vnoise(p); vec3 g = (vec3(vnoise(p + vec3(0.12, 0, 0)), vnoise(p + vec3(0, 0.12, 0)), vnoise(p + vec3(0, 0, 0.12))) - c) * (h * f / 0.12); return normalize(n - g + n * dot(g, n)); }
// distance to the nearest of a set of scattered points: speckles, bubbles, pores
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 o = vec3(x, y, z), c = i + o; vec3 r = o + vec3(h31(c), h31(c + 17.0), h31(c + 43.0)) - f; float q = dot(r, r); if (q < d) { d = q; id = h31(c + 91.0); } } return vec2(sqrt(d), id); }
`,lh=Le.lightmap.x,hh=Le.lightmap.z,Hr=n=>{let t=String(n);return/[.e]/.test(t)?t:t+".0"},tc=zi+`
#ifndef SELF_JUG
#define SELF_JUG 0
#endif
uniform sampler2D uLmTable, uLmJug; uniform vec4 uLmRange; uniform float uGI, uJugDown; uniform vec4 uBounce;
vec3 tableLight(vec3 p) { // light arriving on the table at p, baked; the parked jug's shade fades as it is lifted
  vec2 q = vec2((p.x - (${Hr(lh[0])})) / ${Hr(lh[1]-lh[0])}, (p.z - (${Hr(hh[0])})) / ${Hr(hh[1]-hh[0])}); q = clamp(q, 0.004, 0.996);
  vec3 a = texture2D(uLmTable, q).rgb, b = texture2D(uLmJug, q).rgb; return 3.14159265 * mix(a * a * uLmRange.x, b * b * uLmRange.y, SELF_JUG > 0 ? 0.0 : uJugDown);
}
vec3 bounceFromCup(vec3 p, vec3 n) { // color thrown back by the lit surface of the drink. The cup's own wall works it out for itself
  if (length(p.xz) < ${(nt.RIM_R+2e-4).toFixed(4)}) return vec3(0.0);
  vec3 d = vec3(0.0, ${Ut.toFixed(4)}, 0.0) - p; float l = length(d); float k = max(0.0, dot(n, d / l)) * max(0.0, p.y - ${(Ut-.002).toFixed(4)}) / l; return uBounce.rgb * k * ${(nt.R*nt.R).toFixed(6)} / (l * l + ${(nt.R*nt.R).toFixed(6)}) * 3.14159265;
}`,uh=`
vec3 sway(vec3 w, float k, float t) {
  if (k <= 0.0) return vec3(0.0);
  if (k > 1.5) return vec3(0.0, (k - 2.0) * 0.0011 * (0.5 + 0.5 * sin(t * 0.9 + w.x * 34.0 + w.z * 21.0)), 0.0);
  float h = max(0.0, w.y - 0.078), g = 0.55 + 0.45 * sin(t * 0.37) * sin(t * 0.23 + 1.0); vec2 a = vec2(sin(t * 1.3 + w.x * 9.0), cos(t * 1.07 + w.z * 11.0)) * 0.21 * h * h + vec2(0.12 * h * h, 0.05 * h * h);
  return g * k * vec3(a.x, 0.0, a.y) + k * g * smoothstep(0.0, 0.03, h) * 0.0009 * vec3(sin(t * 5.1 + w.z * 90.0), sin(t * 6.3 + w.x * 80.0), cos(t * 4.7 + w.y * 95.0));
}`;function Df(n,t,e){return{...t.uniforms,uSH:{value:n.sh},uCupSky:{value:new B(1,1,1)},uRoom:{value:n.texture},uLmTable:{value:e.lmTable},uLmJug:{value:e.lmJug},uLmObj:{value:e.lmObjects},uLmRange:{value:new Ft(e.range.lm_table,e.range.lm_table_jug,e.range.lm_objects,0)},uGI:{value:1},uJugDown:{value:1},uBounce:{value:new Ft(0,0,0,0)},uTime:{value:0},uWind:{value:1},uRim:{value:1},uSSS:{value:1},uNormals:{value:1},uDecals:{value:1},uCaustics:{value:1},uProc:{value:1},uTexel:{value:new Rt(1,1)},uVP:{value:new kt},uCandle:{value:new Ft(0,0,0,0)}}}var Pf=Wt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunV * sunTint;");if(!Pf.includes("sunV"))throw new Error("three.js light chunk changed");function Si(n,t,{lm:e="none",vertex:i="",vertexPars:s="",pars:r="",detail:o="",after:a="",specular:l="",light:c="",world:h="",uniforms:f={},spec:u=1,self:p=0,lift:A="",key:g}={}){return n.envMapIntensity=1,n.customProgramCacheKey=()=>g||n.name,n.onBeforeCompile=d=>{Object.assign(d.uniforms,t,f),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uWind;
${uh}
attribute float aBend;
${e==="objects"?"attribute vec2 uv1;":""}
${s}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vLP = position; vUv0 = uv; ${e==="objects"?"vLm = uv1;":"vLm = vec2(0.0);"}
${i}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0); vec3 n = objectNormal;
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
        #endif
        vWP = (modelMatrix * w).xyz; vWN = normalize(mat3(modelMatrix) * n); vec3 dW = sway(vWP, aBend, uTime) * uWind; ${h} vWP += dW; mvPosition.xyz += mat3(viewMatrix) * dW; gl_Position = projectionMatrix * mvPosition; }`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uRim, uSSS, uNormals, uDecals, uCaustics, uProc; uniform sampler2D uLmObj; uniform vec2 uTexel; uniform vec4 uCandle;
#define SELF_JUG ${p}
${li}
${tc}
${Nn}

        vec3 bump(vec3 n, float h, float k) { vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, n), b = cross(n, dx); float d = dot(dx, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * uNormals * g); }
${r}`).replace("#include <lights_physical_fragment>",`vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float occl = 1.0;
${o}
normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normalize((viewMatrix * vec4(mix(normalize(vWN) * faceDirection, wN, 0.25), 0.0)).xyz);
        #endif
        #include <lights_physical_fragment>
        float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP${A}, normalize(vWN) * faceDirection, ign(gl_FragCoord.xy) * 6.2832); vec3 sunTint = vec3(1.0);
${c}`).replace("#include <lights_fragment_begin>",Pf).replace("#include <lights_fragment_maps>",`
        vec3 open = skyIrradiance(wN); vec3 tl = tableLight(vWP); vec3 up = skyIrradiance(vec3(0.0, 1.0, 0.0));
        ${p?"vec3 baked = open * 0.42 + up * 0.50;":e==="objects"?"vec3 lmT = texture2D(uLmObj, vLm).rgb; vec3 baked = 3.14159265 * lmT * lmT * uLmRange.z;"+(g==="napkin"?" if (!gl_FrontFacing) baked = open * 0.30 + up * vec3(0.16, 0.14, 0.12) + SUN_E * SUN_DIR.y * uSun * windowLight(vWP) * vec3(0.045, 0.036, 0.027);":""):e==="table"?"vec3 baked = tl;":`
        float hi = clamp(vWP.y / 0.09, 0.0, 1.0); vec3 baked = open * mix(clamp(dot(tl, vec3(0.333)) / dot(up, vec3(0.333)), 0.0, 1.2), 1.0, hi * hi) + max(0.0, 0.5 - 0.5 * wN.y) * vec3(0.062, 0.026, 0.012) * (tl + SUN_E * SUN_DIR.y * uSun * windowLight(vWP)) * exp(-vWP.y * 7.0);`}
        vec3 gi = mix(open * 0.14, baked, uGI) + bounceFromCup(vWP, wN) * uGI; irradiance += gi * occl;
        float so = ${Hr(u)} * occl * mix(1.0, clamp(pow(max(0.0, dot(baked, vec3(0.333)) / max(dot(open, vec3(0.333)), 0.05) * 1.1), 1.4), 0.08, 1.0), 0.90 * uGI);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * so;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * so;
        #endif
        ${l}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 cd = uCandle.xyz - vWP; float c2 = dot(cd, cd) + 0.0004; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.52, 0.16) * uCandle.w * max(0.0, 0.3 + 0.7 * dot(wN, cd * inversesqrt(c2))) / c2 * 0.31830989; }
${a}`)},n}var sx=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) { vec3 a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); vec3 x = cross(b, n), y = cross(n, a), T = x * c.x + y * d.x, B = x * c.y + y * d.y; float s = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return mat3(T * s, B * s, n); }`,ec=`
uniform sampler2D uPhotons; uniform vec4 uPhotonOn; uniform vec2 uJugAt; uniform vec3 uPhotonTint;
vec3 glassTint(vec3 p) { // light that crossed the drink in the glass cup takes on its colour
  if (uPhotonOn.y <= 0.0) return vec3(1.0); vec3 c = vec3(0.0, 0.045, 0.0) - p; float s = dot(c, SUN_DIR); return mix(vec3(1.0), uPhotonTint, step(0.0, s) * (1.0 - smoothstep(0.045, 0.057, length(c - SUN_DIR * s))) * uCaustics);
}
float glassLight(vec3 p) {
  float k = 1.0; vec2 a = (p.xz - uJugAt) / 0.32 + 0.5, b = p.xz / 0.32 + 0.5; vec2 e = min(a, 1.0 - a), f = min(b, 1.0 - b);
  if (uPhotonOn.x > 0.0 && min(e.x, e.y) > 0.0) { float v = textureLod(uPhotons, a, 0.0).r; k *= mix(1.0, v * v * 6.0, uPhotonOn.x * smoothstep(0.0, 0.03, min(e.x, e.y))); }
  if (uPhotonOn.y + uPhotonOn.z > 0.0 && min(f.x, f.y) > 0.0) { vec2 v = textureLod(uPhotons, b, 0.0).gb; v *= v * 6.0; k *= mix(1.0, dot(v, uPhotonOn.yz), clamp(uPhotonOn.y + uPhotonOn.z, 0.0, 1.0) * smoothstep(0.0, 0.03, min(f.x, f.y))); }
  return mix(1.0, k, uCaustics);
}`,ic="sunV *= glassLight(vWP); sunTint = glassTint(vWP);";function If(n,t){let e={},i=c=>new Sr(c),s={uPhotons:{value:t.photons},uPhotonOn:{value:new Ft(1,0,0,0)},uJugAt:{value:new Rt},uPhotonTint:{value:new B(1,1,1)}};e.photons=s;let r=e.wet={uWet:{value:0},uWetColor:{value:new B(1,1,1)},uWetMilk:{value:new Ft(0,0,0,0)}},o={uMark:{value:t.mark}},a=`
    { vec3 q = vLP; vec2 c = cells(q * 760.0), c2 = cells(q * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c.x)) * step(0.80, c.y) * 0.75 + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y);
      float pool = fbm(q * 95.0); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.965, 0.955, 0.93), pool * uProc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc);
      roughnessFactor = mix(roughnessFactor, 0.10 + 0.09 * pool, uProc); wN = wavy(wN, q, 150.0, 0.000085 * uProc * uNormals); wN = wavy(wN, q, 420.0, 0.000014 * uProc * uNormals); }`;e.cup=Si(i({name:"cup",color:new Bt(.8,.775,.73),roughness:.13}),n,{lm:"objects",uniforms:{...r,...o},pars:"uniform float uWet; uniform vec3 uWetColor; uniform vec4 uWetMilk; uniform sampler2D uMark; float edge;",detail:`${a}
      float y = vWP.y, rr = length(vWP.xz); edge = smoothstep(${(ri-.0022).toFixed(4)}, ${(ri+.0012).toFixed(4)}, y + 0.0009 * (fbm(vLP * 160.0) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), edge * 0.80 * uProc); // iron-rich glaze breaks brown where it runs thin
      vec2 mc = vec2(atan(abs(vLP.x), vLP.z) * 0.056 / 0.082, y / 0.0205), mx = dFdx(mc), my = dFdy(mc); float raw = 1.0 - smoothstep(0.0098, 0.0106, y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.385, 0.27), raw); roughnessFactor = mix(roughnessFactor, 0.82, raw);
      if (rr > ${(nt.RIM_R-.004).toFixed(4)} * smoothstep(0.012, 0.05, y) && dot(wN.xz, vWP.xz) > 0.0) { // the equation, printed under the glaze on the outside
        float a = atan(vWP.x, vWP.z) - 0.02; vec2 m = vec2(a * 0.056 / 0.082 + 0.5, (y - 0.0425) / 0.0205 + 0.5); if (min(m.x, m.y) > 0.0 && max(m.x, m.y) < 1.0) { float ink = textureGrad(uMark, m, mx, my).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.085, 0.20), ink * 0.90 * uDecals); } }
      if (length(vLP.xz) < ${(nt.RIM_R+2e-4).toFixed(4)} && y > ${(Ut-.004).toFixed(4)} && y < ${ri.toFixed(4)}) { float up = y - ${Ut.toFixed(4)}, line = uWet * (0.55 + 0.9 * vnoise(vec3(normalize(vLP.xz + 1e-6) * 7.0, 3.0))), w = 1.0 - smoothstep(line * 0.7, line + 0.0006, up); diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * uWetColor, uWetMilk.rgb, uWetMilk.w), w); roughnessFactor = mix(roughnessFactor, 0.035, w); }`,after:`{ float up = vWP.y - ${Ut.toFixed(4)}, rr = length(vLP.xz); if (up > -0.002 && dot(wN.xz, vLP.xz) < 0.0 && rr < ${(nt.RIM_R+2e-4).toFixed(4)}) { up = max(up, 0.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.31830989 * uBounce.rgb / 3.4 * 0.5 * (1.0 - up / sqrt(up * up + ${(4*nt.R*nt.R).toFixed(5)})) * (SUN_E * SUN_DIR.y * uSun * 0.8 + skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.6) * uGI; } /* a milky drink lights the wall above it */
      float thin = exp(-max(0.0, ${ri.toFixed(4)} - vWP.y) / 0.0055); float back = max(0.0, dot(-wN, SUN_DIR)); float through = uSun * windowLight(vWP) * uSSS; // sunlight glowing through the thin lip
      reflectedLight.directDiffuse += SUN_E * through * vec3(0.95, 0.66, 0.42) * diffuseColor.rgb * 0.31830989 * (0.16 * thin * back + 0.012 * back); }`,key:"cup"}),e.saucer=Si(i({name:"saucer",color:new Bt(.8,.775,.73),roughness:.13}),n,{lm:"objects",uniforms:s,pars:ec,light:ic,detail:`${a} { float r = length(vLP.xz), e = smoothstep(0.0786, 0.0806, r + 0.0008 * (fbm(vLP * 160.0) - 0.5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), e * 0.8 * uProc); }`,key:"saucer"}),e.drops={uDrops:{value:Array.from({length:12},()=>new Ft)},uDropTint:{value:Array.from({length:12},()=>new Ft)}},e.tableMirror={uTableMirror:{value:null},uTableMirrorOn:{value:0}},e.table=Si(i({name:"table",color:16777215,roughness:.5,clearcoat:.38,clearcoatRoughness:.17}),n,{lm:"table",uniforms:{uC:{value:t.walnutColor},uD:{value:t.walnutDetail},...s,...e.drops,...e.tableMirror},pars:ec+"uniform sampler2D uC, uD, uTableMirror; uniform float uTableMirrorOn; uniform vec4 uDrops[12], uDropTint[12]; float coatR;",light:ic,detail:`{ vec3 c = texture2D(uC, vUv0).rgb, d = texture2D(uD, vUv0).rgb; diffuseColor.rgb = c * vec3(0.34, 0.25, 0.19); vec2 n = (d.xy * 2.0 - 1.0) * 0.7 * uNormals; if (vWN.y > 0.7) wN = normalize(vec3(n.x, 1.0, -n.y)); roughnessFactor = d.z; coatR = 0.17 + 0.10 * fbm(vec3(vWP.xz * 26.0, 2.0)) * uProc;
      // old coffee ring, a second faint one, and fresh drops
      if (vWN.y > 0.7) {
        vec2 p = vWP.xz; float st = 0.0; for (int i = 0; i < 2; i++) { vec2 o = i == 0 ? vec2(0.170, 0.232) : vec2(0.205, 0.214); float R = i == 0 ? 0.0310 : 0.0302, a = atan(p.y - o.y, p.x - o.x), r = length(p - o) + 0.0006 * (vnoise(vec3(p * 900.0, 1.0)) - 0.5) + 0.0010 * sin(a * 2.0 + float(i)); float gap = smoothstep(0.25, 0.55, vnoise(vec3(cos(a) * 1.7, sin(a) * 1.7, float(i) * 5.0 + 2.0)));
          float ring = exp(-pow(abs(r - R) / 0.00085, 2.0)) + 0.35 * exp(-pow(abs(r - R + 0.0022) / 0.0022, 2.0)) + 0.55 * exp(-pow(abs(r - R - 0.0010) / 0.00035, 2.0)); st += ring * gap * (i == 0 ? 0.80 : 0.45); }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.25, 0.15), clamp(st, 0.0, 1.0) * uDecals); coatR += 0.18 * clamp(st, 0.0, 1.0) * uDecals;
        for (int i = 0; i < 12; i++) { vec4 q = uDrops[i]; if (q.w <= 0.0) continue; vec2 e = p - q.xy; float a = atan(e.y, e.x), r = length(e) * (1.0 + 0.07 * sin(a * 3.0 + q.x * 900.0) + 0.04 * sin(a * 5.0 + q.y * 700.0)) / q.z; if (r > 1.3) continue; float in_ = (1.0 - smoothstep(0.94, 1.0, r)) * q.w * uDecals; float th = 1.0 - exp(-2.2 * uDropTint[i].w * sqrt(max(0.0, 1.0 - r * r)) - 0.6 * smoothstep(0.75, 0.98, r));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.55, uDropTint[i].rgb, th), in_); roughnessFactor = mix(roughnessFactor, 0.05, in_); coatR = mix(coatR, 0.03, in_); vec2 dn = e / q.z * pow(clamp(r, 0.0, 1.0), 3.0) * 0.75; wN = normalize(mix(wN, normalize(vec3(dn.x, 1.0, dn.y)), in_)); occl *= 1.0 - 0.35 * (1.0 - smoothstep(1.0, 1.25, r)) * smoothstep(0.93, 1.0, r) * q.w; }
      } }`,specular:`material.clearcoatRoughness = clamp(coatR, 0.03, 0.6); if (uTableMirrorOn > 0.5 && vWN.y > 0.7) { vec2 su = gl_FragCoord.xy * uTexel; vec2 to = normalize(wV.xz + 1e-6); vec4 mr = textureLod(uTableMirror, vec2(1.0 - su.x, su.y) - vec2(dot(wN.xz, vec2(to.y, -to.x)), dot(wN.xz, to)) * 0.10, coatR * 13.0); clearcoatRadiance = mix(clearcoatRadiance, mr.rgb / max(mr.a, 1e-3), clamp(mr.a, 0.0, 1.0)); vec2 mu = vec2(1.0 - su.x, su.y); vec4 wide = vec4(0.0); for (int i = -1; i <= 1; i++) wide += textureLod(uTableMirror, mu + vec2(0.0, float(i) * 0.055), 4.6) / 3.0; radiance = mix(radiance, wide.rgb / max(wide.a, 1e-3), clamp(wide.a * 1.25, 0.0, 1.0)); }
      else if (vWN.y > 0.7) { vec3 r = reflect(-wV, vec3(0.0, 1.0, 0.0)); float open_ = 1.0; for (int i = 0; i < 3; i++) { vec4 b = i == 0 ? vec4(0.0, 0.048, 0.0, 0.056) : i == 1 ? vec4(uJugAt.x, 0.040, uJugAt.y, 0.036) : vec4(-0.150, 0.130, -0.200, 0.075); vec3 d = b.xyz - vWP; float l = length(d); open_ *= 1.0 - smoothstep(-0.30, 0.30, b.w / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0)))) * 0.92; } radiance *= open_; clearcoatRadiance *= open_; } if (vWN.y > 0.7) radiance *= mix(0.42, 1.0, 1.0 - smoothstep(0.26, 0.52, dot(wN, wV)));`,key:"table"}),e.napkin=Si(i({name:"napkin",color:16777215,roughness:.9,side:Be,sheen:.35,sheenRoughness:.6,sheenColor:new Bt(.9,.86,.78)}),n,{lm:"objects",uniforms:{uC:{value:t.linenColor},uD:{value:t.linenDetail},...s},light:ic,pars:ec+sx+"uniform sampler2D uC, uD;",detail:`{ vec2 uv = vUv0 * 1.55; vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; diffuseColor.rgb = c * vec3(2.12, 1.32, 0.73); vec2 e = min(vUv0, vec2(0.6383, 1.5089) - vUv0); float m = min(e.x, e.y); float stitch = (1.0 - smoothstep(0.0, 0.004, abs(m - 0.045))) * smoothstep(0.35, 0.55, abs(fract((e.x < e.y ? vUv0.y : vUv0.x) * 74.0) - 0.5)); // hem and its stitches
        diffuseColor.rgb *= 1.0 - 0.10 * (1.0 - smoothstep(0.043, 0.047, m)) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.20), stitch * 0.5 * uProc); vec2 n = (d.xy * 2.0 - 1.0) * uNormals; mat3 F = cotangent(wN, vWP, uv); wN = normalize(F * vec3(n, 1.0)); roughnessFactor = d.z; }`,after:"{ float b = max(0.0, dot(-wN, SUN_DIR)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * SUN_E * uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0) * b * 0.20 * uSSS * 0.31830989; }",key:"napkin"}),e.rodState={uDip:{value:0},uFilmTint:{value:new B(.25,.1,.03)}},e.rod=Si(i({name:"rod",color:new Bt(.86,.63,.3),metalness:1,roughness:.2}),n,{lift:" + SUN_DIR * 0.0045",uniforms:e.rodState,pars:"uniform float uDip; uniform vec3 uFilmTint;",detail:"{ float a = fbm(vLP * vec3(240.0, 60.0, 240.0)), b = fbm(vLP * 900.0); float pat = smoothstep(0.42, 0.72, a) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.31, 0.14), pat * 0.55); roughnessFactor = 0.16 + 0.22 * pat + 0.08 * b * uProc; float w = 1.0 - smoothstep(uDip - 0.002, uDip + 0.001, vLP.y + 0.002 * vnoise(vLP * 700.0)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uFilmTint * 2.2, w * 0.7); roughnessFactor = mix(roughnessFactor, 0.06, w); roughnessFactor = max(roughnessFactor, min(0.45, 0.45 * length(fwidth(wN)))); }",specular:`{ vec3 r = reflect(-wV, wN); float turn = 2.0 * length(fwidth(wN)); if (r.y < -0.005) { // brass mirrors what lies below it: the sunlit table, the saucer, the drink
        float t = vWP.y / -r.y; vec3 h = vWP + r * min(t, 1.5), a = vec3(0.115, 0.062, 0.034); vec2 c = (vWP + r * max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y)).xz; float fw = min(t, 0.5) * turn; a = mix(vec3(0.72, 0.69, 0.64), a, smoothstep(0.0805 - fw, 0.0806 + fw, length(h.xz))); h.xz = mix(vWP.xz, h.xz, smoothstep(0.030, 0.060, vWP.y)); // lying down, one pixel of the thin rod mirrors a wide patch: use the light just below it, not at one far point
        vec3 g = a * 0.31830989 * (tableLight(h) + SUN_E * SUN_DIR.y * uSun * windowLight(h) * softShadow(h + vec3(0.0, 0.026, 0.0), vec3(0.0, 1.0, 0.0), 0.0));
        float fc = min(max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y), 0.5) * turn + 1e-5, lc = length(c); if (vWP.y > ${Ut.toFixed(4)} && lc < ${nt.RIM_R.toFixed(4)} + fc) { // the cup below, blended over the width that one pixel mirrors
          vec3 q = vec3(c.x, ${Ut.toFixed(4)}, c.y), k = mix(uBounce.rgb / 3.4 + 0.02, vec3(0.72, 0.69, 0.64), smoothstep(${(nt.R-5e-4).toFixed(4)} - fc, ${nt.R.toFixed(4)} + fc, lc)); g = mix(k * 0.31830989 * (tableLight(q) + SUN_E * SUN_DIR.y * uSun * windowLight(q) * 0.7), g, smoothstep(${nt.RIM_R.toFixed(4)} - fc, ${nt.RIM_R.toFixed(4)} + fc, lc)); }
        radiance = mix(radiance, g, smoothstep(0.005, 0.10, -r.y)); } }`,key:"rod"});let l=(c,h,f="0.006")=>`{ float nl = dot(wN, SUN_DIR), wrap = max(0.0, (nl + 0.55) / 1.55); vec3 bleed = mix(vec3(max(0.0, nl)), vec3(wrap), vec3(${h})); reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * ${f}, SUN_DIR, 0.0) * max(vec3(0.0), bleed - max(0.0, nl)) * ${c} * uSSS * 0.31830989; }`;e.creamLevel={uLevel:{value:1}},e.cream=Si(i({name:"cream",color:new Bt(.95,.915,.85),roughness:.3,side:Be}),n,{self:1,lift:" + SUN_DIR * 0.060",uniforms:e.creamLevel,pars:"uniform float uLevel;",detail:"if (vWP.y > uLevel) discard; if (!gl_FrontFacing) { wN = vec3(0.0, 1.0, 0.0); roughnessFactor = 0.45; diffuseColor.rgb *= vec3(1.0, 0.955, 0.88); }",after:l("0.60","1.0, 0.92, 0.80","0.060")+"reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP + SUN_DIR * 0.03) * vec3(0.170, 0.172, 0.170) * uSSS * 0.31830989;",key:"cream"}),e.wax=Si(i({name:"wax",color:new Bt(.9,.82,.66),roughness:.42,side:Be}),n,{lm:"objects",uniforms:{},detail:"if (length(vLP.xz - vec2(0.235, -0.215)) < 0.0013 && vLP.y > 0.0182) { diffuseColor.rgb = vec3(0.02); roughnessFactor = 1.0; }",after:l("0.9","1.0, 0.60, 0.32")+"{ vec3 q = vWP - vec3(0.235, 0.0215, -0.215); totalEmissiveRadiance += vec3(1.0, 0.42, 0.10) * uCandle.w * 170.0 * exp(-length(q) / 0.0085) * step(0.0014, length(q.xz)); }",key:"wax"}),e.bean=Si(i({name:"bean",color:new Bt(.072,.031,.0135),roughness:.42,clearcoat:.34,clearcoatRoughness:.24}),n,{spec:.8,after:"reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * up * 0.55 * occl * uGI * 0.31830989;",uniforms:s,pars:ec,light:ic,detail:"{ float n = fbm(vLP * 1900.0), w = fbm(vLP * 620.0); diffuseColor.rgb *= 0.65 + 0.9 * w * uProc; float crease = vLP.y < 0.0 ? exp(-pow(abs(vLP.z - 0.00066 * sin(vLP.x * 550.0)) / 0.00042, 2.0)) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.115, 0.055), crease * 0.55); roughnessFactor = 0.36 + 0.30 * n; wN = bump(wN, n * 0.00016, uProc); occl = mix(0.72, 1.0, smoothstep(-0.0005, 0.0060, vWP.y + wN.y * 0.0018)) * (1.0 - 0.5 * crease); }",key:"bean"}),e.pot=Si(i({name:"pot",color:new Bt(.36,.165,.095),roughness:.85}),n,{lm:"objects",detail:"{ vec3 q = vWP; float a = fbm(q * vec3(38.0, 24.0, 38.0)), b = fbm(q * 420.0); diffuseColor.rgb *= mix(1.0, 0.72 + 0.55 * a, uProc); float salt = smoothstep(0.50, 0.78, fbm(q * vec3(55.0, 90.0, 55.0) + 9.0)) * (1.0 - smoothstep(0.02, 0.10, q.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.52, 0.44), salt * 0.45 * uProc); wN = bump(wN, b * 0.00030 + 0.00012 * sin(q.y * 2600.0), uProc); }",key:"pot"}),e.soil=Si(i({name:"soil",color:new Bt(.04,.025,.016),roughness:.95,specularIntensity:.12}),n,{lm:"objects",detail:"{ vec2 c = cells(vWP * 420.0); diffuseColor.rgb *= 0.6 + 1.4 * c.y; wN = bump(wN, (1.0 - c.x) * 0.0016, 1.0); }",key:"soil"}),e.stems=Si(i({name:"stems",color:new Bt(.12,.19,.05),roughness:.6}),n,{detail:"diffuseColor.rgb = mix(vec3(0.15, 0.115, 0.055), diffuseColor.rgb, smoothstep(0.08, 0.13, vWP.y)); occl = smoothstep(0.070, 0.115, vWP.y) * 0.7 + 0.3;",key:"stems"}),e.leaf=Si(i({name:"leaf",color:new Bt(.075,.19,.03),roughness:.4,side:Be}),n,{pars:"float leafThin;",detail:"{ vec2 u = vec2(vUv0.x, abs(vUv0.y * 2.0 - 1.0)); float mid = exp(-pow(u.y / 0.045, 2.0)), rib = pow(max(0.0, 0.5 + 0.5 * cos((u.x * 11.0 - u.y * 2.6) * 6.2832 * 0.55)), 14.0) * (1.0 - mid) * (1.0 - smoothstep(0.6, 1.0, u.y)); float vein = max(mid, rib * 0.65); diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.6 * fbm(vec3(vUv0 * 14.0, 1.0))), vec3(0.19, 0.29, 0.075), vein * 0.55); if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.21, 0.07), 0.5); diffuseColor.rgb *= 0.72; leafThin = 1.0 - 0.6 * vein; roughnessFactor = 0.36 + 0.2 * vein; wN = bump(wN, -vein * 0.00028 + 0.00010 * fbm(vec3(vUv0 * 70.0, 3.0)), 1.0); occl = 0.45 + 0.55 * smoothstep(0.085, 0.17, vWP.y); }",after:"{ float b = max(0.0, -dot(wN, SUN_DIR)); float lit_ = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0); reflectedLight.directDiffuse += vec3(0.26, 0.50, 0.040) * leafThin * SUN_E * lit_ * b * 0.32 * uSSS * 0.31830989; reflectedLight.indirectDiffuse += vec3(0.20, 0.36, 0.04) * skyIrradiance(-wN) * occl * 0.22 * uSSS * 0.31830989; }",key:"leaf"});for(let c of Object.keys(e))e[c].isMaterial&&(e[c].defaultAttributeValues={aBend:[0],color:[1,1,1],uv:[0,0],uv1:[0,0]});return e}var rx=`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`,nc=class{constructor(t){if(this.gl=t,this.vao=t.createVertexArray(),this.fbos=new Map,this.programs=[],this.textures=new Set,this.passes=0,!t.getExtension("EXT_color_buffer_float"))throw new Error("This device cannot render to float textures.");this.linear32=!!t.getExtension("OES_texture_float_linear"),this.F={r32:[t.R32F,t.RED,t.FLOAT,4],rg32:[t.RG32F,t.RG,t.FLOAT,8],rgba32:[t.RGBA32F,t.RGBA,t.FLOAT,16],r16:[t.R16F,t.RED,t.HALF_FLOAT,2],rg16:[t.RG16F,t.RG,t.HALF_FLOAT,4],rgba16:[t.RGBA16F,t.RGBA,t.HALF_FLOAT,8],rgba8:[t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,4]}}tex(t,e,i,s=!1,r=null){let o=this.gl,a=this.F[i],l=o.createTexture(),c=s&&(this.linear32||!i.endsWith("32"))?o.LINEAR:o.NEAREST;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,l),o.texStorage2D(o.TEXTURE_2D,1,a[0],t,e);for(let[f,u]of[[o.TEXTURE_MIN_FILTER,c],[o.TEXTURE_MAG_FILTER,c],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,f,u);r&&(o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texSubImage2D(o.TEXTURE_2D,0,0,0,t,e,a[1],a[2],r));let h={id:l,w:t,h:e,format:i,n:this.count=(this.count||0)+1,bytes:t*e*a[3]};return this.textures.add(h),h}pair(t,e,i,s){return{r:this.tex(t,e,i,s),w:this.tex(t,e,i,s),swap(){let r=this.r;this.r=this.w,this.w=r}}}get bytes(){let t=0;for(let e of this.textures)t+=e.bytes;return t}program(t,e,i){let s=[],r=e.replace(/(layout\(location = \d\) )?out vec4 (o\d?);/g,(a,l,c)=>(s.push(c),`${l||""}out vec4 ${c}_; vec4 ${c};`));r=r.replace("void main()","void body()")+`
void main() { body(); ${s.map(a=>`${a}_ = ${a};`).join(" ")} }`;let o={name:t,frag:r,vert:i};return this.programs.push(o),this._start(o),o}_start(t){let e=this.gl,i=(r,o)=>{let a=e.createShader(r);return e.shaderSource(a,o),e.compileShader(a),a};this.vs||=i(e.VERTEX_SHADER,rx);let s=t.vert?i(e.VERTEX_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.vert):this.vs;t.fs=i(e.FRAGMENT_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.frag),t.id=e.createProgram(),e.attachShader(t.id,s),e.attachShader(t.id,t.fs),e.linkProgram(t.id)}_finish(t){let e=this.gl;if(!e.getProgramParameter(t.id,e.LINK_STATUS))throw new Error(t.name+": "+(e.getShaderInfoLog(t.fs)||e.getProgramInfoLog(t.id)));e.useProgram(t.id),t.u={};let i=0,s=e.getProgramParameter(t.id,e.ACTIVE_UNIFORMS);for(let r=0;r<s;r++){let o=e.getActiveUniform(t.id,r),a=o.name.replace(/\[0\]$/,""),l=e.getUniformLocation(t.id,o.name),c={loc:l,type:o.type,size:o.size,unit:-1,last:null};o.type===e.SAMPLER_2D&&(c.unit=i,e.uniform1i(l,i++)),t.u[a]=c}t.ready=!0}begin(){let t=this.gl;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),t.bindVertexArray(this.vao),this.bound=[],this.cur=null,this.live=!0}end(){let t=this.gl;t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.live=!1,this.onEnd?.()}_fbo(t){let e=this.gl,i="";for(let o of t)i+=o.n+",";let s=this.fbos.get(i);if(s){e.bindFramebuffer(e.FRAMEBUFFER,s);return}if(s=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,s),t.forEach((o,a)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,o.id,0)),e.drawBuffers(t.map((o,a)=>e.COLOR_ATTACHMENT0+a)),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Incomplete framebuffer "+t.map(o=>o.format).join());this.fbos.set(i,s)}run(t,e,i,s){let r=this.gl;this._use(t,i);let o=Array.isArray(e)?e:[e],a=o[0];this._fbo(o),s?r.viewport(...s):r.viewport(0,0,a.w,a.h),s&&(r.enable(r.SCISSOR_TEST),r.scissor(...s)),r.drawArrays(r.TRIANGLES,0,3),s&&r.disable(r.SCISSOR_TEST),this.passes++}splat(t,e,i,s){let r=this.gl;this._use(t,i),this._fbo([e]),r.viewport(0,0,e.w,e.h),r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ONE),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s),r.disable(r.BLEND),this.passes++}fill(t,e,i){let s=this.gl,r=this.F[t.format];s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t.id),this.bound[0]=t,s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texSubImage2D(s.TEXTURE_2D,0,0,0,t.w,i,r[1],r[2],e,0)}_use(t,e){let i=this.gl;t.ready?this.cur!==t&&(i.useProgram(t.id),this.cur=t):(this._finish(t),this.cur=t);for(let s in e){let r=t.u[s],o=e[s];if(r){if(r.unit>=0){this.bound[r.unit]!==o&&(i.activeTexture(i.TEXTURE0+r.unit),i.bindTexture(i.TEXTURE_2D,o.id),this.bound[r.unit]=o);continue}if(typeof o=="number"||typeof o=="boolean"){if(r.last===o)continue;r.last=o,r.type===i.FLOAT?i.uniform1f(r.loc,o):i.uniform1i(r.loc,o);continue}switch(r.type){case i.FLOAT:i.uniform1fv(r.loc,o);break;case i.FLOAT_VEC2:i.uniform2fv(r.loc,o);break;case i.FLOAT_VEC3:i.uniform3fv(r.loc,o);break;case i.FLOAT_VEC4:i.uniform4fv(r.loc,o);break;case i.INT_VEC2:i.uniform2iv(r.loc,o);break;case i.INT_VEC3:i.uniform3iv(r.loc,o);break;default:throw new Error(t.name+": uniform type of "+s)}}}}clear(...t){let e=this.gl;for(let i of t)this._fbo([i]),e.viewport(0,0,i.w,i.h),e.clearBufferfv(e.COLOR,0,[0,0,0,0])}read(t,e=0,i=0,s=t.w,r=t.h){let o=this.gl,a=new Float32Array(s*r*4);return this._fbo([t]),o.readPixels(e,i,s,r,o.RGBA,o.FLOAT,a),a}dispose(){let t=this.gl;for(let e of this.textures)t.deleteTexture(e.id);for(let e of this.fbos.values())t.deleteFramebuffer(e);for(let e of this.programs)t.deleteProgram(e.id),t.deleteShader(e.fs);t.deleteShader(this.vs),t.deleteVertexArray(this.vao),this.textures.clear(),this.fbos.clear()}};var ss=Math.PI;function ox(n){if(n<1e-9)return Math.sqrt(n);let t=1+n/2-Math.sqrt(n+n*n/4),e=0;for(let i=0;i<8;i++){let s=(i+.5)/8,r=1/(1+s*(1-t+n));e+=n*r*(s+.5+t/(1-t))}return e/8}var ax=n=>{let t=1+n/2-Math.sqrt(n+n*n/4);return n*(.5+t/(1-t))};function cx(n,t,{h:e,dt:i,g:s,st:r,nu:o,bulk:a=2,film:l,lim:c=.5}){let h=Math.hypot(n,t);if(h<1e-6)return[1,1,0];let f=4*(Math.sin(n/2)**2+Math.sin(t/2)**2),u=h/e,p=Math.sqrt(s*u+r*u*u*u),A=p*i/2,g=ox(f),d=Math.max(1,ax(f)/g),m=a*o*u*u+l*u*Math.sqrt(o*p)/(2*Math.SQRT2),y=Math.max(0,(h-.45*ss)/(.55*ss)),b=Math.min(m+.12/i*y*y,.2/i/d),_=Math.asin(Math.sqrt(c*(1-b*i*d)/d)),M=.6*_,S=A<M?A:M+(_-M)*Math.tanh((A-M)/(_-M)),T=h/g*(Math.sin(S)/A)**2;return[T,T*h*h/f,2*b*e/g]}function Lf(n,t=4){let e=[];for(let p=0;p<=t;p++)for(let A=0;A<=p;A++)e.push([p,A]);let i=e.length,s=24,r=[],o=[[],[],[]],a=[],l=(p,A)=>e.map(([g,d])=>{let m=(y,b)=>(y?2*Math.cos(y*p):1)*(b?2*Math.cos(b*A):1);return g===d?m(g,d):m(g,d)+m(d,g)}),c=[];for(let p=0;p<=s;p++)for(let A=0;A<=p;A++)c.push([ss*p/s,ss*A/s,p===A?.5:1]);for(let p of[106,80,60,45,35,28])for(let A of[0,.2,.4,.6,.785]){let g=2*ss*n.h/(p/1e3);g<.6&&c.push([g*Math.cos(A),g*Math.sin(A),1])}for(let[p,A,g]of c){let d=Math.hypot(p,A),m=cx(p,A,n);r.push(l(p,A));for(let y=0;y<3;y++)o[y].push(m[y]);a.push([g*(d<1e-6?400:1)/(.02+(d/ss)**2),g*(d<1e-6?400:1)/(.02+(d/ss)**2),d<1e-6?0:g/(m[2]*m[2]+1e-8)])}let h=(p,A)=>{let g=Array.from({length:i},()=>new Float64Array(i+1));for(let d=0;d<r.length;d++)for(let m=0;m<i;m++){let y=a[d][A]*r[d][m];for(let b=0;b<i;b++)g[m][b]+=y*r[d][b];g[m][i]+=y*p[d]}for(let d=0;d<i;d++){g[d][d]*=1+1e-10;let m=d;for(let y=d+1;y<i;y++)Math.abs(g[y][d])>Math.abs(g[m][d])&&(m=y);[g[d],g[m]]=[g[m],g[d]];for(let y=0;y<i;y++)if(y!==d){let b=g[y][d]/g[d][d];for(let _=d;_<=i;_++)g[y][_]-=b*g[d][_]}}return g.map((d,m)=>d[i]/d[m])},f=o.map(h),u=new Float32Array(i*3);for(let p=0;p<i;p++)for(let A=0;A<3;A++)u[p*3+A]=f[A][p];return{r:t,taps:e,w:u,at:(p,A)=>{let g=l(p,A);return[0,1,2].map(d=>g.reduce((m,y,b)=>m+y*f[d][b],0))}}}var Oe={points:48,frames:48,reach:.014,cases:[{name:"a20_140",r:2,v:1.4,t0:.006,step:.003},{name:"a20_115",r:2,v:1.15,t0:.006,step:.003},{name:"a16_115",r:1.6,v:1.15,t0:.006,step:.003},{name:"a12_115",r:1.2,v:1.15,t0:.006,step:.003}],data:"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"};var sc=9.81,lx=(n,t,e)=>Math.min(e,Math.max(t,n)),Uf={lite:{N:48,M:32,dt:1/60},low:{N:64,M:40,dt:1/120},medium:{N:96,M:64,dt:1/180},high:{N:128,M:80,dt:1/240},ultra:{N:128,M:80,dt:1/240}},oc=(n,t,e=2)=>{let i=[0];for(;i.length<n;){let s=i.length;i=i.flatMap(r=>[r,2*s-1-r])}return i.filter(s=>s<n).map(s=>1/((t+e)/2+(e-t)/2*Math.cos(Math.PI*(s+.5)/n)))},hx=oc(16,.02),ux=oc(2,1/3).reverse(),fx=oc(2,1/3),me=.0545,rs=`
uniform sampler2D uDropT; uniform vec4 uHit[2], uHit2[2]; const float DROP_P = ${Oe.points}.0, DROP_REACH = ${Oe.reach};
vec3 dropAt(int i, float k) { float f = clamp(uHit[i].z, 0.0, ${Oe.frames-1}.0), j = min(floor(f), ${Oe.frames-2}.0), a = clamp(k, 0.0, DROP_P - 1.001), b = floor(a); ivec2 c = ivec2(int(b), int(uHit2[i].x + j + 0.5)); return mix(mix(texelFetch(uDropT, c, 0).xyz, texelFetch(uDropT, c + ivec2(1, 0), 0).xyz, a - b), mix(texelFetch(uDropT, c + ivec2(0, 1), 0).xyz, texelFetch(uDropT, c + ivec2(1, 1), 0).xyz, a - b), f - j) * uHit[i].w; }
/** Height (m) of the drop's own surface at distance r. */
float dropHeight(int i, float r) { return dropAt(i, pow(clamp(r / (DROP_REACH * uHit[i].w), 1e-6, 1.0), 0.66667) * (DROP_P - 1.0)).z; }
float dropShare(int i, float r) { float R = DROP_REACH * uHit[i].w; return uHit2[i].y * (1.0 - smoothstep(0.62 * R, 0.96 * R, r)); }
`,Ff=`
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
`,Ks=`
uniform vec4 uA[2], uB[2]; uniform vec3 uVA[2], uVB[2]; // two capsules that push liquid: the rod, and the stream where it enters. Cells and m/s
float capsule(int i, vec3 p, out float s, out vec3 n) { vec3 a = uA[i].xyz, b = uB[i].xyz - a, q = p - a; s = clamp(dot(q, b) / dot(b, b), 0.0, 1.0); q -= s * b; float l = length(q); n = q / max(l, 1e-4); return l - uA[i].w; }
/** Part of a face (normal along axis k) that capsule i covers, and the capsule's speed there. */
float covered(int i, vec3 p, int k, out float v) { v = 0.0; if (uB[i].w < 0.5) return 0.0; float s; vec3 n; float d = capsule(i, p, s, n); if (d > 1.0) return 0.0; v = mix(uVA[i][k], uVB[i][k], s); vec3 m = abs(n); m[k] = 0.0; return clamp(0.5 - d / max(m.x + m.y + m.z, 0.4), 0.0, 1.0); }
const vec3 AX[3] = vec3[3](vec3(1, 0, 0), vec3(0, 1, 0), vec3(0, 0, 1)); const ivec3 IX[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1));
vec3 facePos(ivec3 c, int k) { return vec3(c) + 0.5 - 0.5 * AX[k]; }
/** Open part of the lower face k of cell c for liquid, and in f what the capsules carry through it. */
float open_(sampler2D wall, ivec3 c, int k, out float f) { float w = texelFetch(wall, at(c), 0)[k], v0, v1; if (w <= 0.0) { f = 0.0; return 0.0; } vec3 p = facePos(c, k); float a = covered(0, p, k, v0), b = covered(1, p, k, v1) * (1.0 - a); float g = 1.0 - a - b; if (g < 0.06 && a + b > 0.0) { a /= 1.0 - g; b /= 1.0 - g; g = 0.0; } f = w * (a * v0 + b * v1); return w * g; }
`,$s=`
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
`,Nf=`
bool wet(ivec3 c, float E) { return float(c.y) + 0.5 < E; }
const float NEAR = 0.04;
`,rc=class{constructor(t,e){let i=this.o={shape:"cup",cycles:2,precise:!0,fine:2,...e},{N:s,M:r}=i;this.g=t,this.N=s,this.M=r,this.dt=i.dt,this.h=2*me/s;let o=i.cup;this.Y0=o.floorY-(1+(i.sub??0))*this.h,this.rest=this.E0=(o.floorY+o.depth-this.Y0)/this.h,this.levels=[];for(let c=s,h=r;this.levels.push({N:c,M:h,w:c*8,h:c*Math.ceil(h/8)}),!(c%2||h%2||c<=8);c/=2,h/=2);let a=this.levels[0],l=i.precise&&t.linear32?"rgba32":"rgba16";this.wall=t.tex(a.w,a.h,"rgba16"),this.vel=t.pair(a.w,a.h,l,!0),this.tmp=t.tex(a.w,a.h,l,!0);for(let c of this.levels)c.phi=t.pair(c.w,c.h,c===a?"r32":"rg32"),c.rhs=t.tex(c.w,c.h,"r32"),c.coef=t.tex(c.w,c.h,"rgba16");this.none=t.tex(a.w,a.h,"rgba8"),this.height=t.pair(s,s,"rgba32"),this.surf=t.tex(s,s,"rgba32",!0),this.filtered=t.tex(s,s,"rgba32"),this.push=t.tex(s,s,"r32"),this.flux=t.tex(s,s,"rgba32"),this.column=t.tex(s,s,"rgba32"),this.sums=[];for(let c=s;c>1;)c=Math.ceil(c/4),this.sums.push(t.tex(c,c,"rg32"));this.A=new Float32Array(8),this.B=new Float32Array(8),this.VA=new Float32Array(6),this.VB=new Float32Array(6),this.shake=[0,0,0],this.hits=[];{let c=Oe.cases.length*Oe.frames,h=Uint8Array.from(atob(Oe.data),p=>p.charCodeAt(0)),f=new Int16Array(h.buffer),u=new Float32Array(Oe.points*c*4);for(let p=0;p<f.length/3;p++)for(let A=0;A<3;A++)u[p*4+A]=f[p*3+A]*1e-6;this.dropTex=t.tex(Oe.points,c,"rgba32",!1,u),this.uHits={uDropT:this.dropTex,uHit:new Float32Array(8),uHit2:new Float32Array(8)}}this.drops=[],this.clock=0,this.volume=0,this.steps=0,this.setLiquid(i.liquid||{rho:978,nu:42e-8,sigma:.052},i.film??1),this._programs(),i.lazy||this.reset()}setLiquid(t,e=1){this.liquid=t,this.film=e;let i=s=>Lf({h:this.h,dt:s,g:sc,st:t.sigma/t.rho,nu:t.nu,bulk:t.nu*s/(this.h*this.h)>.004?1:2,film:e,lim:this.o.lim??.5});this.filter=i(this.dt),this.filterFine=i(this.dt/this.o.fine)}_programs(){let{N:t,M:e,h:i,Y0:s,o:r}=this,o=this.g,a=r.cup,l=d=>{let m=String(d);return/[.e]/.test(m)?m:m+".0"},c=`const int N = ${t}, M = ${e}; const float H = ${l(i)}, Y0 = ${l(s)}, X0 = ${l(-me)};
${Ff}`,h=`uniform int uN, uM;
#define N uN
#define M uM
${Ff}`,f=this.p={},u=[];if(r.shape==="cylinder")u.push([0,0],[a.R,0],[a.R,1]);else{for(let m=0;m<=28;m++){let y=a.RIM_R*.93*m/28,b=0,_=a.INNER_H;for(let M=0;M<50;M++){let S=(b+_)/2;a.innerRadius(S)<y?b=S:_=S}u.push([y,b])}let d=u[28][1];for(let m=1;m<=18;m++){let y=d+(a.INNER_H-d)*m/18;u.push([a.innerRadius(y),y])}u.push([a.RIM_R,1])}f.wall=o.program("wall",`${c}
const int K = ${u.length}; const vec2 Q[K] = vec2[K](${u.map(d=>`vec2(${l(d[0])}, ${l(d[1])})`).join(", ")});
out vec4 o; float sd(vec3 p, out vec3 n) { vec2 q = vec2(length(p.xz), p.y - ${l(a.floorY)}); float best = 1e9, side = 1.0; vec2 m = vec2(0); for (int i = 0; i < K - 1; i++) { vec2 a = Q[i], b = Q[i + 1] - a, w = q - a; float t = clamp(dot(w, b) / dot(b, b), 0.0, 1.0); vec2 e = w - t * b; float d = dot(e, e); if (d < best) { best = d; m = e; side = b.x * w.y - b.y * w.x > 0.0 ? -1.0 : 1.0; } } float d = sqrt(best); m = d > 1e-7 ? m / d * side : vec2(0, -1); n = vec3(q.x > 1e-6 ? p.xz / q.x * m.x : vec2(0), m.y).xzy; return side * d / H; }
float part(vec3 p, int k) { vec3 n; float d = sd(p, n); vec3 m = abs(n); m[k] = 0.0; float f = clamp(0.5 - d / max(m.x + m.y + m.z, 0.15), 0.0, 1.0); return f < 0.03 ? 0.0 : f; }
void main() { ivec3 c = cell(); vec3 p = vec3(X0, Y0, X0) + (vec3(c) + 0.5) * H, n; if (c.y >= M) { o = vec4(0, 0, 0, 9); return; } float e = 0.5 * H; o = vec4(c.x == 0 ? 0.0 : part(p - vec3(e, 0, 0), 0), c.y == 0 ? 0.0 : part(p - vec3(0, e, 0), 1), c.z == 0 ? 0.0 : part(p - vec3(0, 0, e), 2), sd(p, n)); }`),f.surf=o.program("surf",`${c}${$s}
uniform sampler2D uE, uV, uC; uniform vec4 uA[2], uB[2]; uniform float uE0; out vec4 o;
float bil(vec2 q) { q = clamp(q - 0.5, vec2(0), vec2(float(N) - 1.001)); ivec2 i = ivec2(q); vec2 f = q - vec2(i); float s = 0.0, w = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1), j = i + d; float a = (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * (texelFetch(uC, j, 0).x > ${l(r.cut??.72)} ? 1.0 : 1e-5); s += a * texelFetch(uE, j, 0).x; w += a; } return s / w; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec2 p = gl_FragCoord.xy; float E = texelFetch(uE, c, 0).x; vec4 C = texelFetch(uC, c, 0); float inside = min(texelFetch(uE, c, 0).z, 0.45);
  if (C.x < ${l(r.cut??.72)}) { vec2 r = p - 0.5 * float(N); float l = length(r), R = C.y; float m = min(2.0 * R - l, R - 1.0); vec2 q = 0.5 * float(N) + r / l * m; E = bil(q); vec3 u = vel(uV, vec3(q.x, E - 0.75, q.y)); float U = dot(u.xz, vec2(-r.y, r.x)) / l; E += (l - m) * min(1.0, U * U / (${l(sc)} * R * H)); inside = 1.0; }
  for (int i = 0; i < 2; i++) if (uB[i].w > 0.5) { vec3 a = uA[i].xyz, b = uB[i].xyz - a; float t = clamp((E - a.y) / b.y, 0.0, 1.0); if (i == 0 && E < a.y) continue; vec2 m = (a + b * t).xz; float d = length(p - m), R = uA[i].w; if (d < R + 0.35) { float s = 0.0, w = 0.0; for (int k = 0; k < 12; k++) { float q = 6.2831853 * float(k) / 12.0; vec2 x = m + (R + 1.1) * vec2(cos(q), sin(q)); float z = 1.0 / (0.05 + dot(x - p, x - p)); z *= z; s += z * bil(x); w += z; } E = s / w; inside = 1.0; } }
  o = vec4(E, tri(uV, vec3(p.x, E + 0.5, p.y)).y, inside, texelFetch(uE, c, 0).y); }`);let p=this.filter.taps.map(([d,m],y)=>{let b=new Set;for(let[_,M]of[[d,m],[m,d]])for(let S of[1,-1])for(let T of[1,-1])b.add((_*S||0)+","+(M*T||0));return`s += uW[${y}] * (${[...b].map(_=>`f(ivec2(${_}))`).join(" + ")});`}).join(`
`);f.filter=o.program("filter",`${c} uniform sampler2D uS; uniform vec3 uW[${this.filter.taps.length}]; uniform float uE0; out vec4 o; ivec2 c; vec3 f(ivec2 d) { vec2 t = texelFetch(uS, clamp(c + d, ivec2(0), ivec2(N - 1)), 0).xy; return vec3(t.x - uE0, t.x - uE0, t.y); }
void main() { c = ivec2(gl_FragCoord.xy); vec3 s = vec3(0);
${p}
 o = vec4(s, 0); }`),f.push=o.program("push",`${c} uniform sampler2D uF; uniform float uSt, uDt; out vec4 o; float e(ivec2 c) { return texelFetch(uF, clamp(c, ivec2(0), ivec2(N - 1)), 0).y; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec3 f = texelFetch(uF, c, 0).xyz; float a[9]; for (int k = 0; k < 9; k++) a[k] = e(c + ivec2(k % 3 - 1, k / 3 - 1));
  vec4 g = vec4(a[5] - a[4], a[4] - a[3], a[7] - a[4], a[4] - a[1]), t = 0.25 * vec4(a[7] + a[8] - a[1] - a[2], a[7] + a[6] - a[1] - a[0], a[5] + a[8] - a[3] - a[6], a[5] + a[2] - a[3] - a[0]); vec4 q = g / sqrt(1.0 + g * g + t * t);
  o = vec4((${l(sc)} * H * f.x - uSt / H * (q.x - q.y + q.z - q.w) + f.z) * uDt / H, 0, 0, 0); }`);let A="uniform sampler2D uV; uniform float uDt; vec3 trace(vec3 p, float s) { vec3 a = vel(uV, p); return p - s * uDt / H * vel(uV, p - 0.5 * s * uDt / H * a); }";f.carry=o.program("carry",`${c}${$s}${A} uniform sampler2D uS, uWall; out vec4 o;
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 3.3 || float(c.y) > texelFetch(uS, c.xz, 0).x + 4.0) return; vec3 p = vec3(c) + 0.5; o.x = tri(uV, trace(p - vec3(0.5, 0, 0), 1.0) + vec3(0.5, 0, 0)).x; o.y = tri(uV, trace(p - vec3(0, 0.5, 0), 1.0) + vec3(0, 0.5, 0)).y; o.z = tri(uV, trace(p - vec3(0, 0, 0.5), 1.0) + vec3(0, 0, 0.5)).z; }`),f.sharpen=o.program("sharpen",`${c}${$s}${A} const ivec3 IX_[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1)); uniform sampler2D uS, uWall, uV1; uniform float uSharp, uSmooth, uTurb; uniform vec2 uTop; out vec4 o;
float near(vec3 p) { ivec3 c = clamp(ivec3(floor(p)), ivec3(0), ivec3(N, M, N) - 1); return clamp(1.5 - texelFetch(uWall, at(c), 0).w, 0.0, 1.0) * clamp((texelFetch(uS, c.xz, 0).x - p.y + uTop.x) * uTop.y, 0.0, 1.0); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 v = texelFetch(uV, at(c), 0).xyz; o.xyz = v; if (uSharp <= 0.0 || texelFetch(uWall, at(c), 0).w > 2.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 3.0) return; vec4 S = texelFetch(uS, c.xz, 0); float breaks = S.z < 0.5 ? S.z / 0.45 * exp(-max(0.0, S.x - float(c.y)) * H / 0.004) : 0.0;
  for (int k = 0; k < 3; k++) { vec3 e = 0.5 * vec3(k == 0, k == 1, k == 2), p = vec3(c) + 0.5 - e; float here = near(p); if (here <= 0.0) continue; vec3 q = trace(p, -1.0); o[k] += 0.5 * uSharp * (1.0 - breaks) * here * near(q) * (v[k] - tri(uV1, q + e)[k]); }
  if (uSmooth > 0.0 && texelFetch(uWall, at(c), 0).w < 1.0) { vec3 d = vec3(0), t = vec3(0); for (int k = 0; k < 3; k++) { ivec3 e = 2 * IX_[k]; if (any(lessThan(c - e, ivec3(0))) || any(greaterThanEqual(c + e, ivec3(N, M, N)))) continue; vec3 near2 = texelFetch(uV, at(c + IX_[k]), 0).xyz + texelFetch(uV, at(c - IX_[k]), 0).xyz; t += near2 - 2.0 * v; d += 6.0 * v - 4.0 * near2 + texelFetch(uV, at(c + e), 0).xyz + texelFetch(uV, at(c - e), 0).xyz; } o.xyz += uTurb * breaks * t - uSmooth / 16.0 * d; } /* eddies two or three cells wide are noise of the grid and only wrinkle the surface: they fade, larger ones do not notice */ }`),f.force=o.program("force",`${c}${$s}${A}${Ks} uniform sampler2D uS, uWall, uVs, uMix; uniform vec3 uShake, uPull; uniform vec4 uJet; uniform float uNu, uFriction, uCling, uLead; out vec4 o;
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float sd = texelFetch(uWall, at(c), 0).w, E = texelFetch(uS, c.xz, 0).x, Em = max(E, max(texelFetch(uS, max(c.xz - ivec2(1, 0), ivec2(0)), 0).x, texelFetch(uS, max(c.xz - ivec2(0, 1), ivec2(0)), 0).x)); if (sd > 2.5 || float(c.y) > Em + 4.0) return;
  for (int k = 0; k < 3; k++) { vec3 p = facePos(c, k), q = trace(p, 1.0); float a = tri(uVs, q + 0.5 * AX[k])[k];
    { vec3 g = q + 0.5 * AX[k] - 0.5; ivec3 b = ivec3(floor(g)); float lo = 1e9, hi = -1e9; for (int i = 0; i < 8; i++) { float s = texelFetch(uV, at(clamp(b + ivec3(i & 1, (i >> 1) & 1, i >> 2), ivec3(0), ivec3(N, M, N) - 1)), 0)[k]; lo = min(lo, s); hi = max(hi, s); } a = clamp(a, lo, hi); }
    a += uShake[k]; if (k == 1 && uLead > 0.0) a += clamp(uLead * texelFetch(uS, c.xz, 0).w, -0.4, 0.4) * exp(-max(0.0, E - p.y) * H / 0.004); if (k == 1 && c.y > 0) a -= uDt * 9.81 * dot(uPull, 0.5 * (texelFetch(uMix, at(c), 0).xyz + texelFetch(uMix, at(c - IX[1]), 0).xyz));
    if (k == 1 && uJet.w > 0.0 && length(p.xz - uJet.xy) < uJet.z && p.y < E - 1.5 && p.y > E - 7.5) a -= uJet.w; /* a stream widened to fit the grid falls slower: this makes up for its lost push */
    // the thin layer that clings to the wall is far too fine for the grid, so its drag is a formula: laminar when slow, turbulent when fast
    float d = texelFetch(uWall, at(c), 0).w; if (d > -max(1.3, 0.008 / H)) { vec3 u = vel(uV, p); float U = length(u), r = max(6.0, length(p.xz - 0.5 * float(N))) * H; float s = d > -1.3 ? max(0.773 * sqrt(uNu * U / r), uFriction * U) / H : 0.0; a /= 1.0 + uDt * s;
      // the line where the surface meets the wall sticks and slips. That is what calms a rocking cup
      if (k == 1 && uCling > 0.0) a /= 1.0 + uDt * uCling * exp(-max(0.0, -d) * H / 0.002) * smoothstep(E - 0.005 / H, E - 0.001 / H, p.y); }
    for (int i = 0; i < 2; i++) { float v, f = covered(i, p, k, v); a = mix(a, v, f); } o[k] = a; } }`),f.thick=o.program("thick",`${c}${Ks} uniform sampler2D uB_, uX, uWall, uS; uniform float uA_, uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 b = texelFetch(uB_, at(c), 0), x = texelFetch(uX, at(c), 0); o = x; if (texelFetch(uWall, at(c), 0).w > 1.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 1.0) { o = b; return; } vec3 s = vec3(0), n = vec3(0); for (int i = 0; i < 6; i++) { ivec3 d = c + ((i & 1) == 0 ? IX[i >> 1] : -IX[i >> 1]); if (any(lessThan(d, ivec3(0))) || any(greaterThanEqual(d, ivec3(N, M, N)))) { n += 1.0; continue; } if (float(d.y) > texelFetch(uS, d.xz, 0).x + 0.5) continue; n += 1.0; float w = texelFetch(uWall, at(d), 0).w; if (w < 0.7) s += texelFetch(uX, at(d), 0).xyz; }
  o.xyz = x.xyz + uOmega * ((b.xyz + uA_ * s) / (1.0 + uA_ * n) - x.xyz); for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); if (f > 0.5) o[k] = v; } }`),f.build=o.program("build",`${c}${Ks}${Nf} uniform sampler2D uV, uWall, uS, uP; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec3 c = cell(); o0 = vec4(0); o1 = vec4(0); if (c.y >= M) return; float E = texelFetch(uS, c.xz, 0).x; if (!wet(c, E) || texelFetch(uWall, at(c), 0).w > 1.0) return; float y = float(c.y) + 0.5, D = 0.0, r = 0.0, top = 0.0, P = texelFetch(uP, c.xz, 0).x;
  for (int k = 0; k < 3; k++) for (int s = 0; s < 2; s++) { ivec3 f = c + s * IX[k], n = c + (2 * s - 1) * IX[k]; if (any(lessThan(f, ivec3(0))) || any(greaterThanEqual(f, ivec3(N, M, N)))) continue; float carry, a = open_(uWall, f, k, carry); r -= float(2 * s - 1) * (a * texelFetch(uV, at(f), 0)[k] + carry); if (a <= 0.0) continue;
    if (k == 1) { if (s == 1 && !wet(n, E)) { float t = max(E - y, NEAR); D += a / t; top += a / t * P; } else if (s == 0) o0.y = a; }
    else { float En = texelFetch(uS, n.xz, 0).x; if (!wet(n, En)) { float t = max((E - y) / (E - En), NEAR); D += a / t; top += a / t * mix(P, texelFetch(uP, n.xz, 0).x, t); } else if (s == 0) o0[k] = a; } }
  o0.w = unpackHalf2x16(packHalf2x16(vec2(D, 0.0))).x; o1.x = D > 0.0 ? r + top * o0.w / D : r; }`),f.coarsen=o.program("coarsen",`${h} uniform sampler2D uC; uniform int uFine; out vec4 o; ivec2 fine(ivec3 c) { return ivec2(c.x + uFine * (c.y & 7), c.z + uFine * (c.y >> 3)); } float half_(float b, float a) { return b >= a ? 0.5 / b : 0.5 * b / (a * a); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t[8]; for (int i = 0; i < 8; i++) t[i] = texelFetch(uC, fine(c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2)), 0);
  for (int k = 0; k < 3; k++) for (int i = 0; i < 8; i++) { if (((i >> k) & 1) == 1) continue; float a = t[i][k]; if (a <= 0.0) continue; ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); e[k] -= 1; float down = e[k] < 0 ? 0.0 : texelFetch(uC, fine(e), 0)[k]; o[k] += 1.0 / (1.0 / a + half_(t[i | (1 << k)][k], a) + half_(down, a)); }
  for (int i = 0; i < 8; i++) { float d = t[i].w, b = (i & 2) != 0 ? t[i].y : 0.0; if (d > 0.0) o.w += b > 0.0 ? 1.0 / (1.0 / d + 0.5 / b) : d; } }`);let g=`uniform sampler2D uC, uX, uR; uniform float uKeep; /* 0: start from nothing */ float X(ivec3 c) { return uKeep * texelFetch(uX, at(c), 0).x; }
/** Sum of the links, and in q the pull of the neighbours. */
float row(ivec3 c, out float q) { vec4 a = texelFetch(uC, at(c), 0); q = 0.0; float d = a.w; if (a.x > 0.0) { q += a.x * X(c - ivec3(1, 0, 0)); d += a.x; } if (a.y > 0.0) { q += a.y * X(c - ivec3(0, 1, 0)); d += a.y; } if (a.z > 0.0) { q += a.z * X(c - ivec3(0, 0, 1)); d += a.z; }
  if (c.x < N - 1) { float b = texelFetch(uC, at(c + ivec3(1, 0, 0)), 0).x; if (b > 0.0) { q += b * X(c + ivec3(1, 0, 0)); d += b; } } if (c.y < M - 1) { float b = texelFetch(uC, at(c + ivec3(0, 1, 0)), 0).y; if (b > 0.0) { q += b * X(c + ivec3(0, 1, 0)); d += b; } } if (c.z < N - 1) { float b = texelFetch(uC, at(c + ivec3(0, 0, 1)), 0).z; if (b > 0.0) { q += b * X(c + ivec3(0, 0, 1)); d += b; } } return d; }`;f.smooth=o.program("smooth",`${h}${g} uniform float uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, d = row(c, q); if (d <= 1e-4) return; float x = X(c), w = mix(uOmega, 1.0, texelFetch(uC, at(c), 0).w / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),f.smooth2=o.program("smooth2",`${h}${g} uniform vec2 uPair; out vec4 o; float one(ivec3 c) { float q, d = row(c, q); if (d <= 1e-4) return 0.0; float x = X(c), w = mix(uPair.x, 1.0, texelFetch(uC, at(c), 0).w / d); return x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 a = texelFetch(uC, at(c), 0); float d = a.w, q = 0.0; for (int k = 0; k < 3; k++) { ivec3 e = ivec3(k == 0, k == 1, k == 2); if (a[k] > 0.0) { d += a[k]; q += a[k] * one(c - e); } ivec3 n = c + e; if (n[k] < (k == 1 ? M : N)) { float b = texelFetch(uC, at(n), 0)[k]; if (b > 0.0) { d += b; q += b * one(n); } } } if (d <= 1e-4) return; float x = one(c), w = mix(uPair.y, 1.0, a.w / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),f.restrict=o.program("restrict",`uniform int uFine, uFineM, uN, uM;
#define N uFine
#define M uFineM
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
${g} out vec4 o; void main() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / uN; ivec3 c = ivec3(f.x - t.x * uN, t.y * 8 + t.x, f.y - t.y * uN); o = vec4(0); if (c.y >= uM) return; for (int i = 0; i < 8; i++) { ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); float q, d = row(e, q); if (d > 1e-4) o.x += texelFetch(uR, at(e), 0).x + q - d * X(e); } }`),f.prolong=o.program("prolong",`${h} uniform sampler2D uX, uY; uniform int uCoarse, uCoarseM; out vec4 o; ivec2 big(ivec3 e) { return ivec2(e.x + uCoarse * (e.y & 7), e.z + uCoarse * (e.y >> 3)); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; o.x = texelFetch(uX, at(c), 0).x; ivec3 b = c / 2, d = 2 * (c & 1) - 1; vec2 own = texelFetch(uY, big(b), 0).xy; if (own.y < 0.5) return; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 z = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = clamp(b + z * d, ivec3(0), ivec3(uCoarse, uCoarseM, uCoarse) - 1); vec2 v = texelFetch(uY, big(e), 0).xy; if (v.y < 0.5) v.x = own.x; vec3 w = mix(vec3(0.75), vec3(0.25), vec3(z)); s += w.x * w.y * w.z * v.x; } o.x += s; o.y = 1.0; }`),f.project=o.program("project",`${c}${Ks}${Nf} uniform sampler2D uV, uWall, uS, uP, uX; out vec4 o;
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 v = texelFetch(uV, at(c), 0).xyz; float E = texelFetch(uS, c.xz, 0).x, P = texelFetch(uP, c.xz, 0).x, y = float(c.y) + 0.5, x = texelFetch(uX, at(c), 0).x, ok = 0.0; bool me = wet(c, E);
  for (int k = 0; k < 3; k++) { ivec3 n = c - IX[k]; if (n[k] < 0) continue; float carry, a = open_(uWall, c, k, carry); if (a <= 0.0) continue; float En = k == 1 ? E : texelFetch(uS, n.xz, 0).x; bool it = wet(n, En); if (!me && !it) continue; float xn = texelFetch(uX, at(n), 0).x;
    if (me && it) v[k] -= x - xn; else if (k == 1) v.y -= (P - xn) / max(E - (y - 1.0), NEAR); else { float Pn = texelFetch(uP, n.xz, 0).x; if (me) { float t = max((E - y) / (E - En), NEAR); v[k] -= (x - mix(P, Pn, t)) / t; } else { float t = max((En - y) / (En - E), NEAR); v[k] -= (mix(Pn, P, t) - xn) / t; } }
    ok += float(1 << k); }
  o = vec4(clamp(v, vec3(-1.6), vec3(1.6)), ok); /* nothing in a cup is faster. A gap thinner than the grid would otherwise squirt */ }`),f.extend=o.program("extend",`${c}${Ks} uniform sampler2D uV, uWall, uS; out vec4 o;
float look(int k, vec3 q, out float w) { vec3 g = q - 0.5 + 0.5 * AX[k]; ivec3 b = ivec3(floor(g)); vec3 f = g - vec3(b); w = 0.0; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 d = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = b + d; if (any(lessThan(e, ivec3(0))) || any(greaterThanEqual(e, ivec3(N, M, N)))) continue; vec4 t = texelFetch(uV, at(e), 0); if (((int(t.w + 0.5) >> k) & 1) == 0) continue; vec3 z = mix(1.0 - f, f, vec3(d)); float a = z.x * z.y * z.z + 1e-4; s += a * t[k]; w += a; } return w > 0.0 ? s / w : 0.0; }
float dist(ivec3 c) { return texelFetch(uWall, at(clamp(c, ivec3(0), ivec3(N, M, N) - 1)), 0).w; }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t = texelFetch(uV, at(c), 0); int ok = int(t.w + 0.5); o = vec4(t.xyz, 0); if (ok == 7) { for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); o[k] = mix(o[k], v, f); } return; } float sd = dist(c); if (sd > 4.0 || float(c.y) > texelFetch(uS, c.xz, 0).x + 7.0) { o = vec4(t.xyz * vec3(ok & 1, (ok >> 1) & 1, (ok >> 2) & 1), 0); return; } vec3 n = vec3(dist(c + IX[0]) - dist(c - IX[0]), dist(c + IX[1]) - dist(c - IX[1]), dist(c + IX[2]) - dist(c - IX[2])); n /= max(length(n), 0.1);
  for (int k = 0; k < 3; k++) { vec3 p = facePos(c, k); float v0, v1, f0 = covered(0, p, k, v0), f1 = covered(1, p, k, v1); if (((ok >> k) & 1) == 1) { o[k] = mix(mix(t[k], v0, f0), v1, f1); continue; } if (f0 > 0.5) { o[k] = v0; continue; } if (f1 > 0.5) { o[k] = v1; continue; } vec3 q = p; if (sd > -0.7) q -= n * (sd + 0.7); ivec2 i = clamp(ivec2(floor(q.xz)), ivec2(0), ivec2(N - 1)); float E = texelFetch(uS, i, 0).x; q.y = min(q.y, k == 1 ? E : E - 0.5); float w, s = look(k, q, w); if (w <= 0.0) { q.y -= 1.0; q.xz = 0.5 * float(N) + (q.xz - 0.5 * float(N)) * (1.0 - 1.2 / max(4.0, length(q.xz - 0.5 * float(N)))); s = look(k, q, w); } if (k != 1) s *= clamp(length(p.xz - 0.5 * float(N)) / max(length(q.xz - 0.5 * float(N)), 4.0), 1.0, 1.2); o[k] = s; } }`),f.flux=o.program("flux",`${c}${Ks} uniform sampler2D uV, uWall, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = texelFetch(uS, c, 0).x; o0 = vec4(0); o1 = vec4(0); for (int k = 0; k < 3; k += 2) { ivec2 n = c - IX[k].xz; if (min(n.x, n.y) < 0) continue; float e = 0.5 * (E + texelFetch(uS, n, 0).x), s = 0.0, u = 0.0; int top = min(M, int(ceil(e))); for (int j = 0; j < top; j++) { ivec2 q = at(ivec3(c.x, j, c.y)); u = texelFetch(uWall, q, 0)[k] * texelFetch(uV, q, 0)[k]; s += u * min(1.0, e - float(j)); } /* uV already holds the rod's and the stream's share of each face */ if (k == 0) o0.xy = vec2(s, u); else o0.zw = vec2(s, u); }
  int j = clamp(int(floor(E)) + 1, 0, M - 1); float carry, a = open_(uWall, ivec3(c.x, j, c.y), 1, carry); o1 = vec4(a, -carry, 0, 0); }`),f.lift=o.program("lift",`${c}${$s} uniform sampler2D uS, uF, uC, uCol, uSum, uV; uniform float uDt, uLift, uArea; out vec4 o; float E0; float side(ivec2 c, ivec2 d, vec2 f, float me) { float ref = 0.5 * (texelFetch(uS, c, 0).x + texelFetch(uS, c - d, 0).x); return f.x - f.y * (ref - me); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec4 S = texelFetch(uS, c, 0); float C = texelFetch(uC, c, 0).x, E = S.x; o = vec4(E, 0, S.z < 0.5 ? S.z : 0.0, 0); if (S.z < 0.5) { float d = 0.0; vec4 f = texelFetch(uF, c, 0); if (c.x < N - 1) d += side(c + ivec2(1, 0), ivec2(1, 0), texelFetch(uF, c + ivec2(1, 0), 0).xy, E); if (c.y < N - 1) d += side(c + ivec2(0, 1), ivec2(0, 1), texelFetch(uF, c + ivec2(0, 1), 0).zw, E); d -= side(c, ivec2(1, 0), f.xy, E) + side(c, ivec2(0, 1), f.zw, E); vec2 K = texelFetch(uCol, c, 0).xy; float k = uDt / H, up = -k * (d - K.y) / max(C, ${l(r.cut??.72)});
  /* on a steep front the sum over the column's sides overshoots. The surface cannot rise much faster than the liquid at the surface does; where a wave breaks, that speed alone decides. Next to the rod and the stream only a wide limit holds */
  if (abs(K.y) > 1e-4 || K.x < C - 0.04) up = clamp(up, -k, k); else { float w = k * tri(uV, vec3(gl_FragCoord.x, E + 0.5, gl_FragCoord.y)).y, room = 0.25 * k * (1.0 - S.z / 0.45); up = clamp(up, w - room, w + room); } o.x += up; } o.x = clamp(o.x + clamp(uLift - texelFetch(uSum, ivec2(0), 0).x / uArea, -0.5, 0.5), 2.0, float(M) - 2.5); }`),f.drift=o.program("drift",`${c}${$s}${rs} uniform sampler2D uE, uS, uV; uniform float uDt, uSteep; out vec4 o; float topple(ivec2 c, out float mark) { mark = 0.0; if (texelFetch(uS, c, 0).z > 0.5) return 0.0; vec4 e = texelFetch(uE, c, 0); float s = 0.0, m = 0.0, free_ = 1.0; for (int i = 0; i < 4; i++) { ivec2 n = c + ivec2(i == 0 ? 1 : i == 1 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (min(n.x, n.y) < 0 || max(n.x, n.y) >= N || texelFetch(uS, n, 0).z > 0.5) continue; float g = texelFetch(uE, n, 0).x - e.x, x = abs(g) - uSteep; if (x > 0.0) { s += sign(g) * 0.15 * x; m = max(m, x); } }
  if (m > 0.0) for (int i = 0; i < 2; i++) if (uHit[i].w > 0.0) free_ -= dropShare(i, length((vec2(c) + 0.5) * H + X0 - uHit[i].xy)); free_ = max(free_, 0.0); mark = max(0.45 * min(m, 1.0) * free_, e.z * exp(-uDt / 0.04)); return s * free_; } vec2 us(vec2 p) { ivec2 c = clamp(ivec2(p), ivec2(0), ivec2(N - 1)); vec3 q = vec3(p.x, texelFetch(uS, c, 0).x - 0.25, p.y); return vec2(tri(uV, q + vec3(0.5, 0, 0)).x, tri(uV, q + vec3(0, 0, 0.5)).z); }
vec4 w4(float t) { return vec4(t * (-0.5 + t * (1.0 - 0.5 * t)), 1.0 + t * t * (-2.5 + 1.5 * t), t * (0.5 + t * (2.0 - 1.5 * t)), t * t * (-0.5 + 0.5 * t)); }
void main() { vec2 p = gl_FragCoord.xy, k = us(p) * uDt / H; float mark, slide = topple(ivec2(p), mark); if (dot(k, k) < 1e-10) { o = vec4(texelFetch(uE, ivec2(p), 0).x + slide, 0, mark, 0); return; } vec2 q = clamp(p - uDt / H * us(p - 0.5 * k), vec2(0.5), vec2(float(N) - 0.5)) - 0.5, b = floor(q), f = q - b; vec4 X = w4(f.x), Y = w4(f.y); float s = 0.0, lo = 1e9, hi = -1e9; for (int j = 0; j < 4; j++) { float r = 0.0; for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; r += X[i] * e; if (i > 0 && i < 3 && j > 0 && j < 3) { lo = min(lo, e); hi = max(hi, e); } } s += Y[j] * r; } float slack = 0.25 * min(hi - lo, 1.0) * (1.0 - mark / 0.45); o = vec4(clamp(s, lo - slack, hi + slack) + slide, 0, mark, 0); }`),f.guide=o.program("guide",`${c}${rs} uniform sampler2D uE; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = texelFetch(uE, c, 0); float was = o.x; vec2 xz = gl_FragCoord.xy * H + X0; for (int i = 0; i < 2; i++) { if (uHit[i].w <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 g = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (length(q) > 0.0515) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; g += h * d; } if (n < 1.0) continue; m /= n; g = n > 11.0 ? g / 6.0 / R : vec2(0);
  float z = 0.0; for (int k = 0; k < 4; k++) z += 0.25 * dropHeight(i, length(e + (vec2(k & 1, k >> 1) - 0.5) * 0.5 * H)); o.x = mix(o.x, m + dot(g, e) + clamp(z, -0.0075, 0.0055) / H, w); } o.y = o.x - was; /* how far the flow is behind; force() makes it catch up, or the pressure under a shape that cannot give way would build up speed without end */ }`),f.column=o.program("column",`${c} uniform sampler2D uWall; uniform float uE0, uR; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); int j = int(uE0); o = vec4(mix(texelFetch(uWall, at(ivec3(c.x, j, c.y)), 0).y, texelFetch(uWall, at(ivec3(c.x, j + 1, c.y)), 0).y, 0.5), uR, 0, 0); }`),f.sum=o.program("sum","uniform sampler2D uX, uC; uniform int uFirst; uniform float uE0; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); vec2 s = vec2(0); for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x >= z.x || q.y >= z.y) continue; vec2 t = texelFetch(uX, q, 0).xy; if (uFirst == 1) { float a = texelFetch(uC, q, 0).x; t = vec2((t.x - uE0) * a, a); } s += t; } o = vec4(s, 0, 0); }"),f.drop=o.program("drop",`${c} uniform sampler2D uE; uniform vec4 uDrop, uDrop2; out vec4 o; void main() { o = texelFetch(uE, ivec2(gl_FragCoord.xy), 0); vec2 e = gl_FragCoord.xy - uDrop.xy; float s = 0.0, R = uDrop.z, a = sqrt(R * R - uDrop.w * uDrop.w); for (int i = 0; i < 9; i++) { float r = length(e + vec2(i % 3 - 1, i / 3 - 1) / 3.0); s += r < a ? uDrop.w - sqrt(R * R - r * r) : uDrop2.z * a * a * a / (r * r * r); } o.x += uDrop2.w * s / 9.0; }`),f.strike=o.program("strike",`${c} uniform sampler2D uV, uE; uniform vec4 uDrop, uDrop2, uDrop3; out vec4 o; void main() { ivec3 c = cell(); o = texelFetch(uV, at(c), 0); if (c.y >= M) return; vec3 C = vec3(uDrop.x, uDrop3.x + uDrop.w, uDrop.y);
  for (int k = 0; k < 3; k++) { vec3 p = vec3(c) + 0.5 - 0.5 * vec3(k == 0, k == 1, k == 2) - C; float r = max(length(p), 0.01); vec3 n = p / r; r = max(r / uDrop.z, 0.85); vec3 u = uDrop2.x * n / (r * r) + 0.5 * uDrop2.y * (3.0 * -n.y * n + vec3(0, 1, 0)) / (r * r * r); o[k] += u[k] + (k == 0 ? uDrop3.y : k == 2 ? uDrop3.z : 0.0) / (r * r * r); } }`),f.scale=o.program("scale","uniform sampler2D uX; uniform float uK; out vec4 o; void main() { o = uK * texelFetch(uX, ivec2(gl_FragCoord.xy), 0); }"),f.fill=o.program("fill","uniform vec4 uValue; out vec4 o; void main() { o = uValue; }"),f.spin=o.program("spin",`${c} uniform float uSpin; uniform sampler2D uWall; out vec4 o; void main() { ivec3 c = cell(); vec3 p = (vec3(c) + 0.5 - 0.5 * float(N)) * H; o = vec4(-uSpin * p.z, 0, uSpin * p.x, 0); if (c.y >= M) o = vec4(0); }`),f.shape=o.program("shape",`${c} uniform sampler2D uE; uniform vec4 uWave; uniform float uE0; uniform int uKind; out vec4 o; void main() { vec2 p = (gl_FragCoord.xy - 0.5 * float(N)) * H; float r = length(p); float z = uKind == 0 ? uWave.x * cos(uWave.y * p.x + uWave.z * p.y) : uKind == 1 ? uWave.x * p.x / 0.053 : uWave.x * exp(-r * r / (uWave.y * uWave.y)); o = vec4(texelFetch(uE, ivec2(gl_FragCoord.xy), 0).x + z / H, 0, 0, 0); }`),f.residual=o.program("residual",`${h}${g} out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, d = row(c, q); if (d > 1e-4) o = vec4(texelFetch(uR, at(c), 0).x + q - d * X(c), 1, X(c), d); }`)}reset(){let t=this.g,e=this.p;t.begin(),t.run(e.wall,this.wall,{}),t.run(e.column,this.column,{uWall:this.wall,uE0:this.E0,uR:(this.o.shape==="cylinder"?this.o.cup.R:this.o.cup.innerRadius(this.o.cup.depth))/this.h}),t.clear(this.vel.r,this.vel.w,this.tmp,this.surf,...this.sums);for(let i of this.levels)t.clear(i.phi.r,i.phi.w,i.rhs,i.coef);t.run(e.fill,this.height.r,{uValue:[this.E0,0,0,0]}),t.run(e.fill,this.height.w,{uValue:[this.E0,0,0,0]}),this._sum(),this.volume=0,this.steps=0,this.B[3]=this.B[7]=0,this.look(),t.end(),this.hits=[],this.uHits.uHit.fill(0),this.lastDt=this.dt,this.calm=0,this.area=null,this.jet=null,this.drops.length=0}look(){this.g.run(this.p.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:this.A,uB:this.B,uE0:this.E0})}get rise(){return this.area?this.volume/this.area*this.h:0}_sum(){let t=this.g,e=this.height.r;this.sums.forEach((i,s)=>{t.run(this.p.sum,i,{uX:e,uC:this.column,uFirst:s===0?1:0,uE0:this.E0}),e=i})}solid(t,e){let{A:i,B:s,VA:r,VB:o,h:a,Y0:l}=this;if(!e){s[t*4+3]=0,t===1&&(this.jet=null);return}let c=h=>[(h[0]+me)/a,(h[1]-l)/a,(h[2]+me)/a];i.set([...c(e.a),Math.max(e.r/a,.75)],t*4),s.set([...c(e.b),1],t*4),r.set(e.va,t*3),o.set(e.vb,t*3)}stream(t){let{h:e}=this;if(!t){this.solid(1,null),this.jet=null;return}let i=.9*e,s=Math.max(t.r,i),r=t.flow??Math.PI*t.r*t.r*t.v,o=r/(Math.PI*s*s),a=(t.wobble??.12)*o,l=6.2832*.3*o/(2*s),c=this.clock+=this.dt,h=a*(Math.sin(l*c)+.7*Math.sin(.61*l*c+1)),f=a*(Math.cos(.83*l*c)+.7*Math.sin(.47*l*c+2));t={...t,vx:(t.vx||0)+h,vz:(t.vz||0)+f},this.jet=[(t.x+me)/e,(t.z+me)/e,s/e,Math.max(0,t.v-o)*r/(Math.PI*s*s*6*e)],this.solid(1,{a:[t.x,t.y-2.5*e,t.z],b:[t.x+(t.lx||0),t.y+6*e,t.z+(t.lz||0)],r:s,va:[t.vx||0,-o,t.vz||0],vb:[t.vx||0,-o,t.vz||0]}),this.volume+=r*this.dt/e**3}step(){let t=this.calm>0?this.o.fine:1;for(let e=0;e<t;e++)this._step(this.dt/t,t>1?this.filterFine:this.filter);this.calm-=this.dt}_strike(t){let e=this.g,i=this.p,s=this.h,{rho:r,sigma:o}=this.liquid,a=4/3*Math.PI*t.r**3,l=Math.max(2*t.r,2.3*s),c=1.11*l,h=.23*l,f=Math.sqrt(c*c-h*h),u=Math.PI*(c-h)**2*(2*c+h)/3,p=.5*r*a*t.v*t.v,A=Math.PI*f*f*(r*sc*c*c/4+o),g=Math.PI*r*c**3*(.17*.17+.27*.27/6)*t.v*t.v,d=lx(Math.sqrt(.8*p/(A+g)||0),.02,1),m=t.y!==void 0?this.E0+t.y/s:e.read(this.height.r,Math.floor((t.x+me)/s),Math.floor((t.z+me)/s),1,1)[0],y=[(t.x+me)/s,(t.z+me)/s,c/s,h/s],b=[.17*t.v*d,.27*t.v*d,(u+a/d)/(2*Math.PI*f*f)/s,d],_=[m,(t.vx||0)*a/u,(t.vz||0)*a/u,0];if(e.run(i.drop,this.height.w,{uE:this.height.r,uDrop:y,uDrop2:b}),this.height.swap(),this.volume+=a/s**3,e.run(i.strike,this.vel.w,{uV:this.vel.r,uE:this.height.r,uDrop:y,uDrop2:b,uDrop3:_}),this.vel.swap(),this.calm=Math.max(this.calm,.07),this.hits.length<2&&this.liquid.nu<1e-5&&t.v>.8&&Math.hypot(t.x,t.z)<.045){let M=0,S=9;Oe.cases.forEach((x,E)=>{let R=Math.abs(Math.log(x.r*x.v**.5/(t.r*1e3*t.v**.5)))+.4*Math.abs(Math.log(x.v/t.v));R<S&&(S=R,M=E)});let T=t.r*1e3/Oe.cases[M].r;this.hits.push({x:t.x,z:t.z,k:M,size:T,slow:Math.sqrt(T),t:Oe.cases[M].t0,kind:t.kind||0}),this._hits()}}_step(t,e){let i=this.g,s=this.p,r=this.levels,o=r[0],{A:a,B:l,VA:c,VB:h,E0:f,liquid:u,o:p}=this,A={uA:a,uB:l,uVA:c,uVB:h};if(this.area===null){let d=i.read(this.sums.at(-1),0,0,1,1);this.area=d[1]}for(;this.drops.length;)this._strike(this.drops.shift());let g=u.nu*t/(this.h*this.h);if(g>.004){let d=1/(1+6*g),m=oc(g>.3?6:2,d,2-d),y=this.vel.r,b=this.tmp,_=this.vel.w;for(let M of g>.3?[...m,...m]:m)i.run(s.thick,b,{uB_:this.vel.r,uX:y,uWall:this.wall,uS:this.surf,uA_:g,uOmega:M,...A}),y=b,[b,_]=[_,b];y===this.tmp?[this.tmp,this.vel.r]=[this.vel.r,this.tmp]:this.vel.swap()}i.run(s.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:a,uB:l,uE0:f}),i.run(s.filter,this.filtered,{uS:this.surf,uW:e.w,uE0:f}),i.run(s.push,this.push,{uF:this.filtered,uSt:u.sigma/u.rho,uDt:t}),t!==this.lastDt&&(i.run(s.scale,o.phi.w,{uX:o.phi.r,uK:t/this.lastDt}),o.phi.swap(),this.lastDt=t),i.run(s.build,[o.coef,o.rhs],{uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,...A});for(let d=1;d<r.length;d++)i.run(s.coarsen,r[d].coef,{uC:r[d-1].coef,uFine:r[d-1].N,uN:r[d].N,uM:r[d].M});for(let d=this.settle>0?(this.settle--,-4):0;d<p.cycles;d++)this._cycle();if(i.run(s.project,this.tmp,{uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,uX:o.phi.r,...A}),i.run(s.extend,this.vel.w,{uV:this.tmp,uWall:this.wall,uS:this.surf,...A}),i.run(s.carry,this.tmp,{uV:this.vel.w,uDt:t,uS:this.surf,uWall:this.wall}),i.run(s.sharpen,this.vel.r,{uV:this.vel.w,uV1:this.tmp,uDt:t,uS:this.surf,uWall:this.wall,uSharp:p.sharp??1,uSmooth:p.smooth??Math.min(.25,24*t),uTurb:p.turb??.12,uTop:[p.top??-.5,p.ramp??.5]}),i.run(s.force,this.tmp,{uV:this.vel.w,uVs:this.vel.r,uDt:t,uS:this.surf,uWall:this.wall,uShake:this.shake,uJet:this.jet?[this.jet[0],this.jet[1],this.jet[2],this.jet[3]*t]:[0,0,0,0],uMix:this.mix||this.none,uPull:this.mix?this.pull:[0,0,0],uNu:u.nu,uFriction:p.friction??.003,uCling:p.cling??65,uLead:this.hits.length?(p.lead??.6)*this.h/t:0,...A}),[this.tmp,this.vel.r]=[this.vel.r,this.tmp],this.shake=[0,0,0],i.run(s.flux,[this.flux,this.filtered],{uV:this.vel.w,uWall:this.wall,uS:this.surf,...A}),i.run(s.lift,this.height.w,{uV:this.vel.w,uS:this.surf,uF:this.flux,uC:this.column,uCol:this.filtered,uSum:this.sums.at(-1),uDt:t,uLift:this.volume/this.area,uArea:this.area}),i.run(s.drift,this.height.r,{uE:this.height.w,uS:this.surf,uV:this.vel.w,uDt:t,uSteep:p.steep??1.3,...this.uHits}),this.hits.length){for(let d of this.hits)d.t+=t;this._hits(),p.guide!==0&&(i.run(s.guide,this.height.w,{uE:this.height.r,...this.uHits}),this.height.swap())}this._sum(),this.steps++}_smooth(t,e,i=1){let s=this.g,r=t.N<=16,o=this.pair||=[0,0];for(let a=0;a<e.length;a+=r?2:1)o[0]=e[a],o[1]=e[a+1],s.run(r?this.p.smooth2:this.p.smooth,t.phi.w,{uC:t.coef,uX:t.phi.r,uR:t.rhs,uOmega:e[a],uPair:o,uKeep:i,uN:t.N,uM:t.M}),t.phi.swap(),i=1}_cycle(){let t=this.levels,e=this.g,i=this.p,s=t.length-1;for(let r=0;r<s;r++){let o=t[r],a=t[r+1];this._smooth(o,ux,r?0:1),e.run(i.restrict,a.rhs,{uKeep:1,uC:o.coef,uX:o.phi.r,uR:o.rhs,uFine:o.N,uFineM:o.M,uN:a.N,uM:a.M})}this._smooth(t[s],hx,0);for(let r=s-1;r>=0;r--){let o=t[r],a=t[r+1];e.run(i.prolong,o.phi.w,{uX:o.phi.r,uY:a.phi.r,uN:o.N,uM:o.M,uCoarse:a.N,uCoarseM:a.M}),o.phi.swap(),this._smooth(o,fx)}}_hits(){let t=Oe.cases,e=this.uHits.uHit,i=this.uHits.uHit2;this.hits=this.hits.filter(s=>(s.t-t[s.k].t0)/(t[s.k].step*s.slow)<Oe.frames),e.fill(0),i.fill(0),this.hits.forEach((s,r)=>{let o=(s.t-t[s.k].t0)/(t[s.k].step*s.slow);e.set([s.x,s.z,o,s.size],r*4),i.set([s.k*Oe.frames,Math.min(1,Math.max(0,o/2+.5))*Math.min(1,(Oe.frames-o)/12),s.kind,0],r*4)})}get flow(){return this.vel.w}run(t){this.g.begin();for(let e=0;e<t;e++)this.step();this.g.end()}};var dx={lite:{n:160,l:32,map:224,glow:40,gl:12,skin:192},low:{n:192,l:40,map:256,glow:48,gl:16,skin:256},medium:{n:256,l:48,map:384,glow:56,gl:24,skin:384},high:{n:384,l:72,map:512,glow:64,gl:32,skin:512},ultra:{n:512,l:88,map:768,glow:80,gl:40,skin:768}},Ht=n=>{let t=String(n);return/[.e]/.test(t)?t:t+".0"},zf=.058,kf=2.2,Un=64,We=16,fh=1024,An=6,ac=8,px=[.72,1.45,.86,1.18],os=`
uniform vec4 uDyeN; const float DYE_HALF = ${Ht(me)};
float layerOf(vec4 P, float d) { return P.y * log(1.0 + max(d, 0.0) * P.w) / P.z; }
float depthOf(vec4 P, float l) { return (exp(P.z * l / P.y) - 1.0) / P.w; }
vec2 tileOf(vec4 P, float j, vec2 q) { float row = floor((j + 0.5) / 8.0); return (q + vec2(j - 8.0 * row, row) * P.x) / vec2(8.0 * P.x, ceil((P.y - 0.5) / 8.0) * P.x); }
vec2 cellOf(vec4 P, vec2 xz) { return clamp((xz / DYE_HALF * 0.5 + 0.5) * P.x, vec2(0.5), vec2(P.x - 0.5)); }
float slotOf(vec4 P, float d) { return clamp(layerOf(P, d) - 0.5, 0.0, P.y - 1.001); }
`,as=`
#define layered(S_, P_, XZ_, D_) mix(textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)), cellOf(P_, XZ_)), 0.0), textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)) + 1.0, cellOf(P_, XZ_)), 0.0), fract(slotOf(P_, D_)))
#define dyeAt(S_, XZ_, D_) layered(S_, uDyeN, XZ_, D_)
`,cs=`
uniform vec4 uBaseA, uBaseS, uPourA, uPourS, uInkA, uInkS;
vec4 absorbs(vec2 m) { return mix(uBaseA, uPourA, m.x) + uInkA * m.y; }
vec4 scatters(vec2 m) { return mix(uBaseS, uPourS, m.x) + uInkS * m.y; }
`,Gr=class{constructor(t,{tier:e="high",liquid:i,film:s=1,spread:r=kf,lazy:o=!1,...a}){let l=Uf[e],c=this.D=dx[e];this.tier=e;let h=this.g=new nc(t);this.flow=new rc(h,{...l,cup:{R:nt.R,RIM_R:nt.RIM_R,INNER_H:nt.INNER_H,depth:nt.DEPTH,floorY:nt.FLOOR_Y,innerRadius:Oi},liquid:i,film:s,lazy:o,...a});let{N:f,M:u}=this.flow,p=f*8,A=f*Math.ceil(u/8);this.dye=h.pair(c.n*8,c.n*Math.ceil(c.l/8),"rg16",!0),this.path=h.pair(p,A,"rgba16",!0),this.top=h.tex(f,f,"rgba16",!0),this.slope=h.tex(f,f,"rgba16",!0),this.mix=h.pair(p,A,"rgba16",!0),this.even=h.tex(f,f,"r32",!1),this.map=h.tex(c.map,c.map,h.linear32?"rgba32":"rgba16",!0),this.drift=h.tex(Un,Un,"rgba32"),this.even2=h.tex(f,f,"rg32"),this.dents=h.tex(c.map,c.map,"rgba16",!0),this.list=h.tex(64,fh/64,"rgba32"),this.listed=new Float32Array(fh*4),this.floats=0;{let g=c.glow,d=c.gl,m=g*8,y=g*Math.ceil(d/8);this.uGlowN=[g,d,3.6,(Math.exp(3.6)-1)/zf],this.thin=h.tex(m,y,"rg16",!0),this.load=h.tex(g,g,"rg16",!0),this.beam=h.tex(m,y,"rgba16",!0),this.phi=h.pair(m,y,"rgba16",!0),this.glow=h.tex(m,y,"rgba16",!0),this.turn=0}this.skin=h.pair(c.skin,c.skin,"rgba16",!0),this.leaf=h.pair(We,We,"rgba32");{let g=new Float32Array(We*We*4);for(let d=0;d<g.length;d++)g[d]=Math.random();this.seed=h.tex(We,We,"rgba32",!1,g)}this.leaves=0,this.dust=[],this.optics={uBaseA:[.87,.29,.147,.076],uBaseS:[.0038,.0035,.0034,.0031],uPourA:[.0579,.0295,.0215,.016],uPourS:[6.87,5.86,5.44,5.07],uInkA:[0,0,0,0],uInkS:[0,0,0,0],uSunIn:[0,1,0],uWallLoss:.04,uSide:0},this.sums=[];for(let g=c.n/4;g>1;)g=Math.ceil(g/4),this.sums.push(h.tex(g,g,"rg32"));this.columns=h.tex(c.n/4,c.n/4,"rg32"),this.weight=[0,0],this.heatPull=0,this.spread=r,this.near=new Float32Array(Un*Un*4),this.sources=[],this.cream=0,this.time=0,this.activity=0,this._programs(),o||this.reset()}set spread(t){let e=this.D;this.uDyeN=[e.n,e.l,t,(Math.exp(t)-1)/zf]}_programs(){let{N:t,M:e,h:i,Y0:s}=this.flow,r=this.g,o=this.D,a=this.p={},l=`const int N = ${t}, M = ${e}; const float H = ${Ht(i)}, Y0 = ${Ht(s)}, X0 = ${Ht(-me)}, FLOOR = ${Ht(nt.FLOOR_Y)};
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); } ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
`,c=`const int D = ${o.n}, L = ${o.l};
${os}${as}`;a.path=r.program("path",`${l} uniform sampler2D uV, uS, uWall, uWas; uniform float uDt, uMore; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 3.0 || float(c.y) > texelFetch(uS, c.xz, 0).x + 2.5) return; vec3 p = vec3(c) + 0.5, q = p; float s = uDt / H / 3.0; for (int i = 0; i < 3; i++) q -= s * vel(uV, q - 0.5 * s * vel(uV, q)); o = vec4(q - p, 0); if (uMore > 0.5) o.xyz += tri(uWas, q).xyz; }`),a.top=r.program("top",`${l} uniform sampler2D uX, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = e(c); o0 = vec4(tri(uX, vec3(gl_FragCoord.x, E, gl_FragCoord.y)).xyz, 0); o1 = vec4(E - ${Ht(this.flow.E0)}, 0.5 * (e(c + ivec2(1, 0)) - e(c - ivec2(1, 0))), 0.5 * (e(c + ivec2(0, 1)) - e(c - ivec2(0, 1))), 0); }`),a.dye=r.program("dye",`${l}${c}${Hi} uniform sampler2D uX, uTop, uSlope, uC, uEven, uSkin; uniform sampler2D uLeaf; uniform vec4 uSrc[${An}], uSrc2[${An}], uSeep; uniform vec2 uFix, uWet; out vec4 o;
vec2 look(float j, vec2 q) { q = clamp(q, vec2(0.5), vec2(uDyeN.x - 0.5)); vec2 b = floor(q - 0.5) + 0.5, f = q - b, f2 = f * f, f3 = f2 * f, w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, s = w1 + w2, m = b + w2 / s, a = b - 1.0, z = b + 2.0; vec2 lim = vec2(uDyeN.x - 0.5); a = clamp(a, vec2(0.5), lim); z = clamp(z, vec2(0.5), lim); m = clamp(m, vec2(0.5), lim);
  float k0 = s.x * w0.y, k1 = w0.x * s.y, k2 = s.x * s.y, k3 = w3.x * s.y, k4 = s.x * w3.y; vec2 mid = textureLod(uC, tileOf(uDyeN, j, m), 0.0).xy, v = (k0 * textureLod(uC, tileOf(uDyeN, j, vec2(m.x, a.y)), 0.0).xy + k1 * textureLod(uC, tileOf(uDyeN, j, vec2(a.x, m.y)), 0.0).xy + k2 * mid + k3 * textureLod(uC, tileOf(uDyeN, j, vec2(z.x, m.y)), 0.0).xy + k4 * textureLod(uC, tileOf(uDyeN, j, vec2(m.x, z.y)), 0.0).xy) / (k0 + k1 + k2 + k3 + k4);
  ivec2 t = ivec2(b - 0.5) + ivec2(int(j) & 7, int(j) >> 3) * D, u = min(ivec2(b + 0.5), ivec2(D - 1)) + ivec2(int(j) & 7, int(j) >> 3) * D; vec2 p = texelFetch(uC, t, 0).xy, r = texelFetch(uC, ivec2(u.x, t.y), 0).xy, x = texelFetch(uC, ivec2(t.x, u.y), 0).xy, y = texelFetch(uC, u, 0).xy; return clamp(v, min(min(p, r), min(x, y)), max(max(p, r), max(x, y))); }
void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / D; int l = t.y * 8 + t.x; o = vec4(0); if (l >= L) return; vec2 q = vec2(g - t * D) + 0.5; float d = depthOf(uDyeN, float(l) + 0.5); vec2 xz = (q / uDyeN.x * 2.0 - 1.0) * DYE_HALF, uv = q / uDyeN.x; vec4 S = textureLod(uSlope, uv, 0.0); float E = S.x + ${Ht(this.flow.E0)}, y = Y0 + E * H - d - FLOOR, r = length(xz);
  // outside the wall the volume repeats what is just inside, so that nothing false bleeds in
  float R = cupInnerRadius(max(y, 0.0008)) - 0.0002; if (r > R + 0.004) return; vec2 in_ = r > R ? xz * R / r : xz; vec3 p = vec3((in_.x - X0) / H, max(E - d / H, (FLOOR + 0.0003 - Y0) / H), (in_.y - X0) / H), a = tri(uX, p).xyz, s = textureLod(uTop, uv, 0.0).xyz; vec2 e = p.xz + a.xz; float dd = d + H * (s.y - a.y + dot(S.yz, a.xz - s.xz)), k = slotOf(uDyeN, dd), j = floor(k);
  vec2 c = clamp((e * H + X0) / DYE_HALF * 0.5 + 0.5, 0.0, 1.0) * uDyeN.x; float f = k - j, f2 = f * f, f3 = f2 * f; vec2 A = look(j, c), B = look(j + 1.0, c), v = clamp((1.5 * f3 - 2.5 * f2 + 1.0) * A + (0.5 * f + 2.0 * f2 - 1.5 * f3) * B + (f2 - 0.5 * (f3 + f)) * textureLod(uC, tileOf(uDyeN, max(j - 1.0, 0.0), c), 0.0).xy + 0.5 * (f3 - f2) * textureLod(uC, tileOf(uDyeN, min(j + 2.0, uDyeN.y - 1.0), c), 0.0).xy, min(A, B), max(A, B)); v.x *= uFix.x * texelFetch(uEven, ivec2(0), 0).x; v.y = v.y * uFix.y;
  for (int i = 0; i < ${An}; i++) if (uSrc[i].w > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, d - uSrc[i].y, xz.y - uSrc[i].z); z.y = max(abs(z.y) - uSrc2[i].x, 0.0) * uSrc2[i].w; float w = uSrc2[i].z > 0.5 ? exp(-dot(z, z) / (uSrc[i].w * uSrc[i].w)) : 1.0 - smoothstep(uSrc[i].w - 0.0002, uSrc[i].w + 0.0002, length(z)); if (uSrc2[i].y >= 0.0) v.x = max(v.x, w * uSrc2[i].y); else v.y += w * -uSrc2[i].y; }
  if (uSeep.z > 0.0) for (int i = 0; i < 2; i++) { int k = int(uSeep[i] + 0.5); vec4 T = texelFetch(uLeaf, ivec2(k % ${We}, k / ${We}), 0); if (T.w > 0.0) { vec3 z = vec3(xz.x, y, xz.y) - T.xyz; v.y += uSeep.z * exp(-dot(z, z) / (uSeep.w * uSeep.w)); } } /* colour seeps out of the leaves, right where they are */
  if (uWet.x > 0.0 && d < 0.0015) v.y += (uWet.x + uWet.y * length(s.xz)) * textureLod(uSkin, uv, 0.0).x;
  o = vec4(clamp(v.x, 0.0, 1.0), clamp(v.y, 0.0, 4.0), 0, 0); }`),a.mix=r.program("mix",`${l}${c} uniform sampler2D uC, uS, uX, uT, uWall; uniform vec4 uHeat; uniform vec4 uSrc[${An}], uSrc2[${An}]; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 1.5) return; float E = texelFetch(uS, c.xz, 0).x; vec3 p = vec3(c) + 0.5; if (p.y > E + 2.0) return; vec2 xz = p.xz * H + X0; float d = max((E - p.y) * H, 0.0); vec2 s = vec2(0); for (int i = 0; i < 4; i++) s += 0.25 * dyeAt(uC, xz + (vec2(i & 1, i >> 1) - 0.5) * 0.5 * H, max(0.0, d + (float(i == 1 || i == 2) - 0.5) * 0.5 * H)).xy;
  float T = tri(uT, p + tri(uX, p).xyz).z; for (int i = 0; i < ${An}; i++) if (uSrc[i].w > 0.0 && uSrc2[i].y > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, max(abs(d - uSrc[i].y) - uSrc2[i].x, 0.0), xz.y - uSrc[i].z); T = mix(T, uHeat.x, clamp(1.5 - length(z) / uSrc[i].w, 0.0, 1.0)); }
  if (p.y > E - 1.0) T -= uHeat.y; T *= uHeat.z; o = vec4(s, T, 0); }`),a.columns=r.program("columns",`${l}${c}${Hi} uniform sampler2D uC, uSlope; uniform vec4 uPick; out vec4 o; void main() { vec2 uv = gl_FragCoord.xy / float(D / 4), xz = (uv * 2.0 - 1.0) * DYE_HALF; float E = textureLod(uSlope, uv, 0.0).x + ${Ht(this.flow.E0)}, y = Y0 + E * H - FLOOR, r = length(xz), s = 0.0; for (int l = 0; l < L; l++) { float a = depthOf(uDyeN, float(l)), b = depthOf(uDyeN, float(l) + 1.0); if (cupInnerRadius(max(0.0, y - 0.5 * (a + b))) < r || y < a) break; vec4 t = vec4(0); for (int i = 0; i < 4; i++) t += textureLod(uC, tileOf(uDyeN, float(l), uv * uDyeN.x + 2.0 * vec2(i & 1, i >> 1) - 1.0), 0.0); s += (min(b, y) - a) * 0.25 * dot(uPick, t); } o = vec4(s * 1000.0, 0, 0, 0); }`),a.sum=r.program("sum","uniform sampler2D uX; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); float s = 0.0; for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x < z.x && q.y < z.y) s += texelFetch(uX, q, 0).x; } o = vec4(s, 0, 0, 0); }"),a.even=r.program("even","uniform sampler2D uX; uniform float uWant, uUnit, uTicks; out vec4 o; void main() { float have = texelFetch(uX, ivec2(0), 0).x * uUnit; o = vec4(uWant < 0.02 || have < 0.01 ? 1.0 : 1.0 + uTicks * clamp(0.2 * (uWant / have - 1.0), -0.015, 0.015), 0, 0, 0); }"),a.coef=r.program("coef",`${l} uniform sampler2D uS; out vec4 o; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x - ${Ht(this.flow.E0)}; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); const float W[5] = float[5](-0.1041667, 0.25, 0.7083333, 0.25, -0.1041667); float m = 0.0; for (int j = 0; j < 5; j++) for (int i = 0; i < 5; i++) m += W[i] * W[j] * e(c + ivec2(i - 2, j - 2)); o = vec4(m, texelFetch(uS, c, 0).y, 0, 0); }`),a.map=r.program("map",`${l}${rs} uniform sampler2D uE, uDents; uniform float uDented; uniform vec4 uRise, uPin; out vec4 o; void main() { vec2 xz = (gl_FragCoord.xy / float(${o.map}) - 0.5) * ${Ht(2.06*nt.R)}, q = (xz - X0) / H - 0.5, b = floor(q), f = q - b, g = 1.0 - f; vec4 X = vec4(g.x * g.x * g.x, 4.0 - 6.0 * f.x * f.x + 3.0 * f.x * f.x * f.x, 4.0 - 6.0 * g.x * g.x + 3.0 * g.x * g.x * g.x, f.x * f.x * f.x) / 6.0, Y = vec4(g.y * g.y * g.y, 4.0 - 6.0 * f.y * f.y + 3.0 * f.y * f.y * f.y, 4.0 - 6.0 * g.y * g.y + 3.0 * g.y * g.y * g.y, f.y * f.y * f.y) / 6.0, dX = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, 1.0 + 2.0 * f.x - 3.0 * f.x * f.x, f.x * f.x) * 0.5, dY = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, 1.0 + 2.0 * f.y - 3.0 * f.y * f.y, f.y * f.y) * 0.5; vec3 s = vec3(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; s += e * vec3(X[i] * Y[j], dX[i] * Y[j], X[i] * dY[j]); }
  // around a drop, the exact curve: laid on the level the liquid has there
  for (int i = 0; i < 2; i++) { if (uHit[i].w <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 t = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (length(q) > 0.0515) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; t += h * d; } if (n < 1.0) continue; m /= n; t = n > 11.0 ? t / 6.0 / R : vec2(0); float z = dropHeight(i, r), l = 0.00012, dz = (dropHeight(i, r + l) - dropHeight(i, max(0.0, r - l))) / (r < l ? r + l : 2.0 * l); s = mix(s, vec3(m + dot(t, e) + z / H, t * H + e / max(r, 1e-5) * dz), w); }
  // surface tension pulls the edge of the liquid up the wall
  float r = length(xz), w = max(0.0, uRise.y - r); vec2 n = xz / max(r, 1e-5); // the edge sticks: it stands taller while the liquid sinks away from it, and flattens while the liquid climbs
  vec2 k = clamp((n * (uRise.y - 0.001) - X0) / H - 0.5, vec2(0.0), vec2(float(N) - 1.001)), k0 = floor(k); k -= k0; ivec2 i0 = ivec2(k0); float up = mix(mix(texelFetch(uE, i0, 0).y, texelFetch(uE, i0 + ivec2(1, 0), 0).y, k.x), mix(texelFetch(uE, i0 + ivec2(0, 1), 0).y, texelFetch(uE, i0 + ivec2(1, 1), 0).y, k.x), k.y), c = uRise.x * (1.0 - 0.45 * up / (0.012 + abs(up))) * exp(-w / uRise.z); vec2 g_ = s.yz + n * c / uRise.z;
  if (uPin.w > 0.0) { vec2 e = xz - uPin.xy; float d = max(length(e), 1e-5), q = 0.75 * uRise.x * uPin.w * exp(-max(0.0, d - uPin.z) / 0.0014); c += q; if (d > uPin.z) g_ -= e / d * q / 0.0014; } o = vec4((s.x * H + c) * 1000.0, g_, 0.0); if (uDented > 0.5) o.xyz += texelFetch(uDents, ivec2(gl_FragCoord.xy), 0).xyz; }`),a.dent=r.program("dent","in vec2 vP; flat in vec4 vA; out vec4 o; void main() { vec2 q = vec2(max(abs(vP.x) - vA.y, 0.0) * sign(vP.x), vP.y); float l = max(length(q), 1e-6), d = l - vA.x; vec2 n = q / l; float e = vA.z * exp(-max(d, 0.0) / 0.0015); vec2 g = d > 0.0 ? -n * e / 0.0015 : vec2(0.0); float c = cos(vA.w), s = sin(vA.w); o = vec4(e * 1000.0, g.x * c + g.y * s, g.y * c - g.x * s, 0.0); }",`uniform sampler2D uList, uSeed; uniform float uLeaf; out vec2 vP; flat out vec4 vA; void main() { /* vA: radius, half length, height, turn */
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0; vec2 at; if (uLeaf > 0.5) { ivec2 g = ivec2(gl_InstanceID % ${We}, gl_InstanceID / ${We}); vec4 q = texelFetch(uList, g, 0), s = texelFetch(uSeed, g, 0); float L = mix(0.0016, 0.0058, s.z * s.z), up = q.w > 0.0 ? 1.0 - smoothstep(0.0005, 0.0014, ${Ht(nt.DEPTH)} - q.y) : 0.0; at = q.xz; vA = vec4(L * mix(0.10, 0.16, s.w), L * 0.36, mix(-0.00021, 0.00010, s.w) * up, s.y * 6.2832 + q.w * 0.15 * (s.x - 0.5)); }
  else { vec4 q = texelFetch(uList, ivec2(gl_InstanceID & 63, gl_InstanceID >> 6), 0); at = q.xy; vA = vec4(q.z, 0.0, q.w, 0.0); } vP = c * (vA.x + 0.006 + vec2(vA.y, 0.0)); if (abs(vA.z) < 2e-6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } float a = cos(vA.w), b = sin(vA.w); vec2 p = at + vec2(vP.x * a + vP.y * b, vP.y * a - vP.x * b); gl_Position = vec4(p / ${Ht(1.03*nt.R)}, 0.0, 1.0); }`),a.skin=r.program("skin",`${l} uniform sampler2D uSkin, uTop, uSlope; uniform vec4 uPuff[${ac}]; uniform float uDt, uSoak, uMist, uSeed; out vec4 o; const float SN = ${Ht(o.skin)};
float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() { vec2 uv = gl_FragCoord.xy / SN, xz = (uv * 2.0 - 1.0) * ${Ht(me)}; o = vec4(0); if (length(xz) > 0.0545) return; float e = 1.0 / float(N); vec2 a = textureLod(uTop, uv, 0.0).xz, dx = textureLod(uTop, uv + vec2(e, 0), 0.0).xz - textureLod(uTop, uv - vec2(e, 0), 0.0).xz, dz = textureLod(uTop, uv + vec2(0, e), 0.0).xz - textureLod(uTop, uv - vec2(0, e), 0.0).xz; float squeeze = clamp((1.0 + 0.5 * dx.x) * (1.0 + 0.5 * dz.y) - 0.25 * dx.y * dz.x, 0.7, 1.4); /* how much the patch of surface it came from has shrunk: a turning drink shrinks nothing */
  vec2 q = uv * SN + a * SN / float(N), b = floor(q - 0.5) + 0.5, f = q - b, f2 = f * f, f3 = f2 * f, w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, s = w1 + w2, m = (b + w2 / s) / SN, l = (b - 1.0) / SN, z = (b + 2.0) / SN; vec2 mid = textureLod(uSkin, m, 0.0).xy; float k0 = s.x * w0.y, k1 = w0.x * s.y, k2 = s.x * s.y, k3 = w3.x * s.y, k4 = s.x * w3.y;
  vec2 v = dot(a, a) < 1e-7 ? texelFetch(uSkin, ivec2(gl_FragCoord.xy), 0).xy : (k0 * textureLod(uSkin, vec2(m.x, l.y), 0.0).xy + k1 * textureLod(uSkin, vec2(l.x, m.y), 0.0).xy + k2 * mid + k3 * textureLod(uSkin, vec2(z.x, m.y), 0.0).xy + k4 * textureLod(uSkin, vec2(m.x, z.y), 0.0).xy) / (k0 + k1 + k2 + k3 + k4); v = max(v, 0.0); v.x *= squeeze;
  for (int i = 0; i < ${ac}; i++) if (uPuff[i].w > 0.0) { float r = length(xz - uPuff[i].xy) / uPuff[i].z; v.x += uPuff[i].w * exp(-r * r) * (0.35 + 1.3 * h2(gl_FragCoord.xy + uSeed)); }
  float speed = length(a) * H / uDt; if (h2(gl_FragCoord.yx + uSeed * 1.7) < 0.1) v.x *= max(0.0, 1.0 - 10.0 * uDt * uSoak * (1.0 + 150.0 * speed)); /* a moving drink soon swallows a thin film of powder */ /* one texel in ten, ten times as much: smaller changes would vanish in 16-bit numbers */ v.y += (uMist * exp(-speed * 14.0) - v.y) * min(1.0, uDt * (0.35 + 20.0 * speed)); o = vec4(min(v.x, 1.6), v.y, 0, 0); }`);let h=`const int GN = ${o.glow}, GL = ${o.gl}; uniform vec4 uGlowN; ivec3 gcell() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / GN; return ivec3(g.x - t.x * GN, t.y * 8 + t.x, g.y - t.y * GN); } ivec2 gat(ivec3 c) { return ivec2(c.x + GN * (c.y & 7), c.z + GN * (c.y >> 3)); } vec2 gxz(ivec3 c) { return ((vec2(c.xz) + 0.5) / float(GN) * 2.0 - 1.0) * DYE_HALF; }`;a.thin=r.program("thin",`${l}${c}${h} uniform sampler2D uC; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c), s = vec2(0); float w = 2.0 * DYE_HALF / float(GN); for (int j = 0; j < 2; j++) { float d = depthOf(uGlowN, float(c.y) + 0.25 + 0.5 * float(j)); for (int i = 0; i < 9; i++) s += dyeAt(uC, xz + w * vec2(i % 3 - 1, i / 3 - 1) / 3.0, d).xy; } o = vec4(s / 18.0, 0, 0); }`),a.load=r.program("load",`${l}${c}${h}${Hi} uniform sampler2D uThin; out vec4 o; void main() { ivec2 p = ivec2(gl_FragCoord.xy); float r = length(gxz(ivec3(p.x, 0, p.y))), far = 0.0; vec2 s = vec2(0), low = vec2(0); for (int j = 0; j < GL; j++) { float a = depthOf(uGlowN, float(j)), b = depthOf(uGlowN, float(j + 1)); if (0.5 * (a + b) > ${Ht(nt.DEPTH)} || r > cupInnerRadius(${Ht(nt.DEPTH)} - 0.5 * (a + b))) break; low = texelFetch(uThin, gat(ivec3(p.x, j, p.y)), 0).xy; s += low * (b - a) * 1000.0; far = b * 1000.0; } o = vec4(max(s - low * far, 0.0), 0, 0); /* what floats on top, over and above what is stirred in down to the floor */ }`),a.beam=r.program("beam",`${l}${c}${h}${cs}${Hi} uniform sampler2D uThin, uLit; uniform vec3 uSunIn; uniform float uSide; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c), lean = uSunIn.xz / uSunIn.y; float l = float(c.y), d = depthOf(uGlowN, l + 0.5), top = depthOf(uGlowN, l), a = 0.0; vec4 tau = vec4(0), sky = vec4(0); /* along the sun's path; the light of the room comes from all sides, in a cone that the surface narrows */
  if (c.y > 0) for (int i = 0; i < 6; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 6.0), m = 0.5 * (a + b); vec2 q = layered(uThin, uGlowN, xz + lean * (d - m), m).xy; tau += (absorbs(q) + scatters(q)) * (b - a) * 1000.0 * (uSide > 0.5 ? step(length(xz + lean * (d - m)), cupInnerRadius(max(0.0, ${Ht(nt.DEPTH)} - m)) + 0.0005) : 1.0) /* sun that comes in through the side of a glass cup starts at the wall */; a = b; }
  for (int j = 0; j < 4; j++) { vec2 g = 0.55 * vec2(j == 0 ? 0.92 : j == 1 ? -0.92 : j == 2 ? 0.39 : -0.39, j == 0 ? 0.39 : j == 1 ? -0.39 : j == 2 ? -0.92 : 0.92), e = xz + g * d; vec4 t = vec4(0); a = 0.0; e *= min(1.0, ${Ht(nt.R-.001)} / max(length(e), 1e-4)); if (c.y > 0) for (int i = 0; i < 4; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 4.0), m = 0.5 * (a + b); vec2 z = layered(uThin, uGlowN, mix(e, xz, m / d), m).xy; t += (absorbs(z) + scatters(z)) * (b - a) * 1000.0; a = b; } sky += 0.25 * textureLod(uLit, e / DYE_HALF * 0.5 + 0.5, 0.0).y * exp(-1.25 * t); }
  vec2 in_ = xz + lean * d, L = textureLod(uLit, in_ / DYE_HALF * 0.5 + 0.5, 0.0).xy * max(uSide, 1.0 - smoothstep(${Ht(nt.R-.001)}, ${Ht(nt.R+.001)}, length(in_))), h = texelFetch(uThin, gat(c), 0).xy; vec4 own = max((absorbs(h) + scatters(h)) * (depthOf(uGlowN, l + 1.0) - top) * 1000.0, 1e-3), s1 = own / uSunIn.y, s2 = 1.25 * own;
  o = L.x / uSunIn.y * exp(-tau / uSunIn.y) * (1.0 - exp(-s1)) / s1 + 1.3 * sky * (1.0 - exp(-s2)) / s2; /* the mean over the layer, so that thick layers on small machines come out as bright as thin ones */ }`),a.phi=r.program("phi",`${l}${c}${h}${cs}${Hi} uniform sampler2D uThin, uBeam, uPhi; uniform float uOmega, uWallLoss, uFill; out vec4 o; const float W = ${Ht(2e3*me/o.glow)};
bool in_(ivec3 c) { return c.x >= 0 && c.z >= 0 && c.y >= 0 && c.x < GN && c.z < GN && c.y < GL && length(gxz(c)) < cupInnerRadius(max(0.0, ${Ht(nt.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) + 0.0004; } vec4 st(ivec3 c) { vec2 m = texelFetch(uThin, gat(c), 0).xy; return max(absorbs(m) + scatters(m), 0.02); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; if (!in_(c)) { float n = 0.0; for (int i = 0; i < 5; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.x < 0 || q.z < 0 || q.y < 0 || q.x >= GN || q.z >= GN) continue; vec4 v = texelFetch(uPhi, gat(q), 0); if (v.w > 0.0) { o += v; n += 1.0; } } o /= max(n, 1.0); return; }
  vec2 m = texelFetch(uThin, gat(c), 0).xy; vec4 A = absorbs(m), S = scatters(m), T = max(A + S, 0.02), x = texelFetch(uPhi, gat(c), 0); float l = float(c.y), t = 1000.0 * (depthOf(uGlowN, l + 1.0) - depthOf(uGlowN, l)), y = 1000.0 * depthOf(uGlowN, l + 0.5); vec4 num = S * texelFetch(uBeam, gat(c), 0) * t, den = A * t;
  for (int i = 0; i < 6; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? 1 : i == 5 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.y < 0) { den += 1.0 / (5.7 + 1.5 * t * T); continue; } float dist = i < 4 ? W : abs(1000.0 * depthOf(uGlowN, float(q.y) + 0.5) - y), area = i < 4 ? t / W : 1.0; if (!in_(q)) { den += area * uWallLoss * (i < 4 ? 1.0 : 1.0); continue; } vec4 v = texelFetch(uPhi, gat(q), 0), s = 0.5 * (T + st(q)), R = abs(v - x) / (dist * s * max(0.5 * (v + x), 1e-4)), D_ = 2.0 / (3.0 + sqrt(9.0 + 4.0 * R * R)) / s, w = area * D_ / dist * (i < 4 ? 1.0 : 1.0); num += w * v; den += w; }
  o = max(mix(x, num / den, uOmega), 1e-6); }`),a.glow=r.program("glow",`${l}${c}${h}${Hi} uniform sampler2D uPhi, uBeam; uniform float uFill; out vec4 o; float wall(ivec3 c) { return cupInnerRadius(max(0.0, ${Ht(nt.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) - length(gxz(c)); } vec4 all_(ivec3 c) { ivec2 p = gat(c); return texelFetch(uPhi, p, 0) + texelFetch(uBeam, p, 0); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; const float W = 2.0 * DYE_HALF / float(GN); if (wall(c) > W) { o = all_(c); return; }
  vec4 here = vec4(0), up = vec4(0); float n = 0.0, m = 0.0; for (int i = 0; i < 25; i++) { ivec3 e = ivec3(i % 5 - 2, 0, i / 5 - 2), q = clamp(c + e, ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float a = wall(q), w = a >= 0.0 && a <= 1.5 * W ? exp(-0.35 * float(e.x * e.x + e.z * e.z)) : 0.0; here += w * all_(q); n += w; }
  for (int i = 0; i < 27; i++) { ivec3 q = clamp(c + ivec3(i % 3 - 1, -1 - i / 9, i / 3 % 3 - 1), ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float w = wall(q) >= 0.0 ? (i < 9 ? 1.0 : i < 18 ? 0.01 : 0.0001) : 0.0; up += w * all_(q); m += w; } /* under a wall that slants away, the layers above */
  o = n > 0.0 ? here / n : m > 0.0 ? up / m : texelFetch(uPhi, gat(c), 0); }`),a.leaf=r.program("leaf",`${l}${Hi} uniform sampler2D uPos, uSeed, uV, uS; uniform vec4 uDrop; uniform float uDt; out vec4 o; void main() { ivec2 g = ivec2(gl_FragCoord.xy); float id = float(g.y * ${We} + g.x); vec4 p = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0); const float R = ${Ht(nt.R)};
  if (id >= uDrop.z && id < uDrop.w) { float a = s.x * 6.2832, r = sqrt(s.y) * 0.020; o = vec4(uDrop.x + cos(a) * r, ${Ht(nt.DEPTH-3e-4)}, uDrop.y + sin(a) * r, 0.001); float l = length(o.xz); if (l > R * 0.88) o.xz *= R * 0.88 / l; return; } if (p.w <= 0.0) { o = vec4(0); return; }
  vec3 q = vec3((p.x - X0) / H, (p.y + FLOOR - Y0) / H, (p.z - X0) / H); float top = ${Ht(nt.DEPTH)} + (texelFetch(uS, clamp(ivec2(q.xz), ivec2(0), ivec2(N - 1)), 0).x - ${Ht(this.flow.E0)}) * H; q.y = min(q.y, (top + FLOOR - Y0) / H - 0.3); vec3 v = vel(uV, q); p.w += uDt; float soak = smoothstep(1.5 + 5.0 * s.z, 4.0 + 8.0 * s.z, p.w), low = 1.0 - smoothstep(0.0008, 0.0035, p.y);
  // the thin layer over the floor turns slower than the drink above, so it is pressed inward: this is what heaps tea leaves in the middle
  float r = length(p.xz); vec2 out_ = p.xz / max(r, 1e-4); float turn = abs(dot(v.xz, vec2(-out_.y, out_.x))); v.xz = mix(v.xz, 0.45 * v.xz - 0.30 * turn * out_, low); v.y = mix(v.y, max(v.y, 0.0), low) - (0.003 + 0.005 * s.w) * soak + (1.0 - soak) * 0.012; vec3 n = p.xyz + v * uDt; n.y = clamp(n.y, 0.0007, top - 0.0003); r = length(n.xz); float lim = max(0.004, cupInnerRadius(max(n.y, 0.0006)) - 0.0008); if (r > lim) n.xz *= lim / r; o = vec4(n, p.w); }`),a.view=r.program("view",`${l} uniform sampler2D uV, uS; out vec4 o; void main() { vec2 p = gl_FragCoord.xy; vec3 u = vel(uV, vec3(p.x, texelFetch(uS, ivec2(p), 0).x - 1.0, p.y)); o = vec4(u.x, u.z, 0, 0); }`),a.near=r.program("near",`${l} uniform sampler2D uV, uS; out vec4 o; void main() { vec2 p = gl_FragCoord.xy / float(${Un}) * float(N); float E = texelFetch(uS, ivec2(p), 0).x; vec3 u = vel(uV, vec3(p.x, E - 1.0, p.y)); o = vec4(u.x, u.z, (E - ${Ht(this.flow.E0)}) * H, u.y); }`)}setLiquid(t,e,{spread:i=kf,weight:s=[0,0],heat:r=0}={}){this.flow.setLiquid(t,e),this.spread=i,this.weight=s,this.heatPull=r}reset(){this.flow.reset();let t=this.g;t.begin(),t.clear(this.dye.r,this.dye.w,this.path.r,this.path.w,this.top,this.slope,this.mix.r,this.mix.w,this.drift,this.skin.r,this.skin.w,this.leaf.r,this.leaf.w,this.phi.r,this.phi.w),this.fresh=!0,this.dusty=!1,this.haze=0,this.leaves=0,this.next=0,this.fall=null,this.dust=[],this.seep=0,this.moved=0,t.run(this.flow.p.fill,this.even,{uValue:[1,0,0,0]}),t.end(),this.cream=0,this.sources=[],this.near.fill(0),this.pending=null}add(t){this.sources.length<An&&this.sources.push(t)}sift(t){return this.dust.length<ac&&!!this.dust.push(t)}move(t,e){let i=this.g,s=this.flow;i.begin(),s.mix=this.mix.r,s.pull=[this.weight[0],this.weight[1],this.heatPull];for(let r=0;r<t;r++)e?.(r),s.step();i.run(this.p.path,this.path.w,{uV:s.flow,uS:s.surf,uWall:s.wall,uWas:this.path.r,uDt:t*s.dt,uMore:this.moved?1:0}),this.path.swap(),this.moved=(this.moved||0)+t,i.end()}carry(){let t=this.moved||0;if(!t)return;this.moved=0;let e=this.g,i=this.p,s=this.flow,r=this.sources,o=new Float32Array(4*An),a=new Float32Array(4*An),l=new Float32Array(4*ac),c=t*s.dt,h=this.uDyeN;r.forEach((u,p)=>{o.set([u.x,u.d||0,u.z,u.r],p*4),a.set([u.tall||0,u.amount,u.soft?1:0,u.flat||1],p*4)}),this.dust.forEach((u,p)=>l.set([u.x,u.z,u.r,u.amount],p*4)),e.begin(),e.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:s.surf}),this.haze=this.mist>0?20:Math.max(0,(this.haze||0)-c),(this.dusty||l[3]||this.haze>0)&&(e.run(i.skin,this.skin.w,{uSkin:this.skin.r,uTop:this.top,uPuff:l,uDt:c,uSoak:this.soak??.012,uMist:this.mist||0,uSeed:Math.random()*97}),this.skin.swap(),l[3]&&(this.dusty=!0));let f=[0,0,0,.0042];if(this.seep>0&&this.leaves){let u=this.leaves;this.nth=((this.nth||0)+37)%u,f[0]=this.nth,f[1]=(this.nth+101)%u,f[2]=this.seep}if(this.seep=0,e.run(i.dye,this.dye.w,{uDyeN:h,uSeep:f,uLeaf:this.leaf.r,uX:this.path.r,uTop:this.top,uSlope:this.slope,uC:this.dye.r,uEven:this.even,uSkin:this.skin.r,uWet:this.dusty?[c*(this.soak??.012)*6,(this.soak??.012)*6*150*s.h]:[0,0],uSrc:o,uSrc2:a,uFix:[1,1]}),this.dye.swap(),this.sources=[],this.dust=[],e.run(i.mix,this.mix.w,{uDyeN:h,uC:this.dye.r,uS:s.surf,uX:this.path.r,uT:this.mix.r,uWall:s.wall,uHeat:[this.pourHeat??-60,(this.cooling||0)*c,1,0],uSrc:o,uSrc2:a}),this.mix.swap(),this.cream>0){e.run(i.columns,this.columns,{uPick:[1,0,0,0],uDyeN:h,uC:this.dye.r,uSlope:this.slope});let u=this.columns;for(let p of this.sums)e.run(i.sum,p,{uX:u}),u=p;e.run(i.even,this.even,{uX:u,uWant:this.cream,uUnit:(2*me/(this.D.n/4))**2*1e3,uTicks:Math.min(4,c*60)})}(this.leaves||this.fall)&&(e.run(i.leaf,this.leaf.w,{uPos:this.leaf.r,uSeed:this.seed,uV:s.flow,uS:s.surf,uDt:c,uDrop:this.fall||[0,0,-1,-1]}),this.leaf.swap(),this.fall&&(this.leaves=Math.max(this.leaves,this.fall[3]),this.fall=null)),this.time+=c,e.end()}step(t){this.move(t),this.carry()}dropLeaves(t,e,i=86){let s=We*We,r=this.next||0;this.fall=[t,e,r,Math.min(s,r+i)],this.next=r+i>=s?0:r+i}shine(t,e=4){let i=this.g,s=this.p,r=this.optics,o=this.uDyeN,a=this.uGlowN;i.begin(),i.run(s.thin,this.thin,{uDyeN:o,uGlowN:a,uC:this.dye.r}),this.wantLoad&&i.run(s.load,this.load,{uGlowN:a,uThin:this.thin}),i.run(s.beam,this.beam,{uGlowN:a,uThin:this.thin,uLit:t,...r}),this.fresh&&(e=60,this.fresh=!1,i.run(s.glow,this.phi.r,{uGlowN:a,uPhi:this.beam,uBeam:this.beam,uFill:this.flow.rise}));for(let l=0;l<e;l++)i.run(s.phi,this.phi.w,{uGlowN:a,uThin:this.thin,uBeam:this.beam,uPhi:this.phi.r,uOmega:px[this.turn++&3],uFill:this.flow.rise,...r}),this.phi.swap();i.run(s.glow,this.glow,{uGlowN:a,uPhi:this.phi.r,uBeam:this.beam,uFill:this.flow.rise}),i.end()}float(t,e,i,s){this.floats<fh&&this.listed.set([t,e,i,s],this.floats++*4)}show(t=.0016,e=null){let i=this.g,s=this.p,r=this.flow,o=this.floats,a=o||this.leaves?1:0;i.begin(),a&&(i.clear(this.dents),o&&(i.fill(this.list,this.listed,Math.ceil(o/64)),i.splat(s.dent,this.dents,{uList:this.list,uSeed:this.seed,uLeaf:0},o)),this.leaves&&i.splat(s.dent,this.dents,{uList:this.leaf.r,uSeed:this.seed,uLeaf:1},this.leaves),this.floats=0),i.run(s.coef,this.even2,{uS:r.surf}),i.run(s.map,this.map,{uDents:this.dents,uDented:a,uE:this.even2,...r.uHits,uRise:[t,Oi(nt.DEPTH),.0019,0],uPin:e?[e.x,e.z,e.r,e.on]:[0,0,0,0]}),this._drift(),i.end()}_drift(){let t=this.g,e=t.gl;if(this.pending){if(e.clientWaitSync(this.pending,0,0)===e.TIMEOUT_EXPIRED)return;e.deleteSync(this.pending),this.pending=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.near),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let s=0;for(let r=3;r<this.near.length;r+=28)s=Math.max(s,Math.abs(this.near[r]));this.activity=s}t.run(this.p.near,this.drift,{uV:this.flow.flow,uS:this.flow.surf}),this.pbo||=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.bufferData(e.PIXEL_PACK_BUFFER,this.near.byteLength,e.STREAM_READ),t._fbo([this.drift]),e.readPixels(0,0,Un,Un,e.RGBA,e.FLOAT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.pending=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0)}sample(t,e,i){let s=Un,r=Math.min(s-1.001,Math.max(0,(t/me*.5+.5)*s-.5)),o=Math.min(s-1.001,Math.max(0,(e/me*.5+.5)*s-.5)),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,f=this.near;for(let u=0;u<4;u++){let p=(l*s+a)*4+u;i[u]=(f[p]*(1-c)+f[p+4]*c)*(1-h)+(f[p+s*4]*(1-c)+f[p+s*4+4]*c)*h}return i}heightAt(t,e){return this.sample(t,e,this._s||=[0,0,0,0])[2]}measure(){let t=this.g,e=this.flow,i=this.p,s=(2*me/(this.D.n/4))**2*1e3;t.begin(),t.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:e.surf});let r=f=>{t.run(i.columns,this.columns,{uPick:f,uDyeN:this.uDyeN,uC:this.dye.r,uSlope:this.slope});let u=this.columns;for(let p of this.sums)t.run(i.sum,p,{uX:u}),u=p;return t.read(u,0,0,1,1)[0]*s},o=r([1,0,0,0]),a=r([0,1,0,0])/(mn+e.volume*e.h**3*1e6),l=t.read(e.surf),c=t.read(e.vel.w),h={cream:o,ink:a,top:0,low:1/0,high:-1/0,bad:Number.isFinite(o+a)?0:1};for(let f=0;f<e.N*e.N;f++){let u=(f%e.N+.5)*e.h-me,p=(Math.floor(f/e.N)+.5)*e.h-me,A=(l[f*4]-e.E0)*e.h*1e3;Number.isFinite(A)?Math.hypot(u,p)<nt.R*.97&&(h.low=Math.min(h.low,A),h.high=Math.max(h.high,A)):h.bad++}for(let[f,u]of[[c,3],[t.read(this.glow),4],[t.read(this.skin.r),2]])for(let p=0;p<f.length;p+=4){let A=Math.hypot(f[p],f[p+1],u>2?f[p+2]:0);Number.isFinite(A)?f===c&&(h.top=Math.max(h.top,A)):h.bad++}return t.end(),h}view(){let t=this.g;return this.speed||=t.tex(this.flow.N,this.flow.N,"rgba16",!0),t.begin(),t.run(this.p.view,this.speed,{uV:this.flow.flow,uS:this.flow.surf}),t.end(),this.speed}async ready(){let t=this.g.gl,e=t.getExtension("KHR_parallel_shader_compile");if(e)for(let i of this.g.programs)for(;!this.gone&&!t.getProgramParameter(i.id,e.COMPLETION_STATUS_KHR);)await new Promise(s=>setTimeout(s,8))}from(t){let e=this.g,i=this.flow,s=t.flow,r=this.D,o=A=>`const int N = ${A.N}, M = ${A.M}; const float H = ${Ht(A.h)}, Y0 = ${Ht(A.Y0)}, X0 = ${Ht(-me)};`,a="vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }",l=`const int NN = ${i.N}, MM = ${i.M}; const float K = ${Ht(i.h/s.h)}; ivec2 f = ivec2(gl_FragCoord.xy), t = f / NN; ivec3 c = ivec3(f.x - t.x * NN, t.y * 8 + t.x, f.y - t.y * NN); vec3 p = (vec3(${Ht(-me)}, ${Ht(i.Y0)}, ${Ht(-me)}) + (vec3(c) + 0.5) * ${Ht(i.h)} - vec3(X0, Y0, X0)) / H; o = vec4(0); if (c.y >= MM) return;`,c=e.program("adopt-vel",`${o(s)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${l} float e = 0.5 - 0.5 * K; o = vec4(tri(uX, p + vec3(e, 0, 0)).x, tri(uX, p + vec3(0, e, 0)).y, tri(uX, p + vec3(0, 0, e)).z, 0); }`),h=e.program("adopt-mix",`${o(s)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${l} o = tri(uX, p); }`),f=e.program("adopt-height",`uniform sampler2D uX; out vec4 o; void main() { vec2 q = gl_FragCoord.xy / ${Ht(i.N)} * ${Ht(s.N)} - 0.5; ivec2 i = ivec2(floor(q)); vec2 f = q - vec2(i); float s = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1); s += (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * texelFetch(uX, clamp(i + d, ivec2(0), ivec2(${s.N-1})), 0).x; } o = vec4(${Ht(i.E0)} + (s - ${Ht(s.E0)}) * ${Ht(s.h/i.h)}, 0, 0, 0); }`),u=e.program("adopt-dye",`${os}${as} uniform sampler2D uX; uniform vec4 uNew; out vec4 o; void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / ${r.n}; int l = t.y * 8 + t.x; o = vec4(0); if (l >= ${r.l}) return; vec2 xz = ((vec2(g - t * ${r.n}) + 0.5) / ${Ht(r.n)} * 2.0 - 1.0) * DYE_HALF; for (int k = 0; k < 27; k++) o += dyeAt(uX, xz + vec2(k % 3 - 1, k / 3 % 3 - 1) * ${Ht(2*me/r.n/3)}, depthOf(uNew, float(l) + (float(k / 9) + 0.5) / 3.0)) / 27.0; }`),p=e.program("adopt-copy","uniform sampler2D uX; uniform vec2 uSize; out vec4 o; void main() { o = textureLod(uX, gl_FragCoord.xy / uSize, 0.0); }");this.take={old:t,height:f,vel:c,mix_:h,dye:u,copy:p}}adopt(t){this.take?.old!==t&&this.from(t);let{height:e,vel:i,mix_:s,dye:r,copy:o}=this.take,a=this.g,l=this.flow,c=t.flow,h=this.D;this.take=null,a.begin(),a.run(e,l.height.r,{uX:c.height.r}),a.run(i,l.vel.r,{uX:c.vel.r}),a.run(i,l.vel.w,{uX:c.vel.w}),a.run(s,this.mix.r,{uX:t.mix.r}),a.run(r,this.dye.r,{uDyeN:t.uDyeN,uNew:this.uDyeN,uX:t.dye.r}),a.run(o,this.skin.r,{uX:t.skin.r,uSize:[h.skin,h.skin]}),a.run(o,this.leaf.r,{uX:t.leaf.r,uSize:[We,We]}),a.run(o,this.seed,{uX:t.seed,uSize:[We,We]}),l._sum(),l.look(),a.end(),l.volume=c.volume*(c.h/l.h)**3,l.hits=c.hits,l.hits.length&&l._hits(),l.settle=3,l.calm=c.calm,l.clock=c.clock,l.drops=c.drops,l.shake=c.shake;for(let f of["cream","dusty","leaves","next","activity","mist","cooling","pourHeat","soak","haze","seep","nth","fall","sources","dust"])this[f]=t[f];this.near.set(t.near),Object.assign(this.optics,t.optics),this.fresh=!0}dispose(){this.gone=!0;let t=this.g.gl;this.pbo&&t.deleteBuffer(this.pbo),this.pending&&t.deleteSync(this.pending),this.g.dispose()}};var cc={a:[.018,.003,.0016,.001],s:[6.874,5.859,5.436,5.067]},lc={coffee:{a:[.866,.29,.147,.0763],s:[.0038,.0035,.0034,.0031],ior:1.335,pour:cc},water:{a:[0,0,1e-4,3e-4],s:[0,0,0,0],ior:1.333,pour:cc},honey:{a:[.064,.019,.0085,.004],s:[.004,.004,.004,.004],ior:1.49,pour:cc},cream:{a:[.02,.0033,.0016,.001],s:cc.s,ior:1.35,pour:{a:[5.77,1.94,.98,.51],s:[.9,.8,.75,.7]}}},mx={a:[.76,.37,.23,.135],s:[.012,.01,.009,.008]},Ax={a:[2.6,.98,.58,.34],s:[1.11,.9,.76,.65]},dh=(n,t)=>{let e=n+t||1,i=s=>mx[s].map((r,o)=>(r*(n||(t?0:1))+Ax[s][o]*t)/e);return{a:i("a"),s:i("s")}},ph=[[.0372,-.6312,1.0243,.5697],[-.0488,.8098,.2734,-.0344],[1.057,.0166,-.0668,-.0068]],Vr=(n,t)=>ph.map(e=>Math.max(0,e.reduce((i,s,r)=>i+s*Math.exp(-n[r]*t),0))),Wr=(n,t)=>{let e=n.map((i,s)=>{i+=.002;let r=Math.sqrt(i/(i+t[s])),o=(1-r)*(1-.139*r)/(1+1.17*r);return .52*o/(1-.48*o)});return ph.map(i=>Math.max(0,i.reduce((s,r,o)=>s+r*e[o],0)))};var tr=`
vec4 gridGain(vec4 w, vec4 x, float n) { return (1.0 + smoothstep(0.15, 0.5, x) * (-0.081 + 1.136 * w - 0.704 * w * w)) * (1.0 + smoothstep(2.5, 5.0, x) * (0.0075 * n - 0.51)); } // see gridGain above; w: root of the share that is swallowed, x: extinction per mm
vec3 bandsToRGB(vec4 t) { return max(vec3(${ph.map(n=>`dot(vec4(${n.map(t=>t.toFixed(4)).join(", ")}), t)`).join(", ")}), 0.0); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`;var Of="uniform vec3 uCupSky; vec3 cupSky(vec2 xz) { vec2 p = xz / R_CUP; p *= min(1.0, 0.97 / max(length(p), 1e-4)); float r = dot(p, p), q = r * r; return uCupSky * (vec3(1.380, 1.057, 0.696) + p.x * (vec3(0.181, 0.218, 0.258) + q * vec3(-0.072, -0.052, -0.056)) + p.y * (vec3(0.066, 0.084, 0.106) + q * vec3(0.128, 0.147, 0.173)) + r * vec3(-0.040, -0.129, -0.225) + p.x * p.y * vec3(0.125, 0.155, 0.181) - (p.y * p.y - p.x * p.x) * vec3(0.063, 0.061, 0.059) + r * q * vec3(-0.168, -0.030, 0.122)); }",mh=`
${os}${as}${cs}${tr}
uniform sampler2D uDye, uGlow, uWander, uSkin, uSurf, uSpark, uLit; uniform vec4 uGlowN; uniform float uSteps, uIor, uGlassCup, uAmb;
uniform sampler2D uCupLight; uniform float uClear, uOpen; uniform vec3 uMeanTint; vec2 wallUv(vec3 q) { return vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)); }
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; } vec2 gridUv(vec2 p) { return p / DYE_HALF * 0.5 + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
float gTop = H_CUP; // height of the liquid where this pixel looks, above the inner floor
/** Light from the room that reaches the drink inside the cup, with everything that stands around it: a fit to a Cycles measurement, good to 6 %. */
${Of}
struct March { vec4 light, left, fog, turned; float haze; }; // light sent towards the eye per unit of sunlight, share of the background that gets through, mean extinction per mm, share of the light coming in along the ray that is thrown back; how often light is knocked off its straight way (reduced depth)
float wallSlope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 wallNormal(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, wallSlope(q.y))).xzy); }
/** Share of the light falling on a deep liquid that comes back out: Hapke-like closed form for four bands. A absorbs, S scatters. */
vec4 bodyReflects(vec4 A, vec4 S) { vec4 w = sqrt(A / max(A + S, vec4(1e-5))), r = (1.0 - w) * (1.0 - 0.139 * w) / (1.0 + 1.17 * w); return 0.52 * r / (1.0 - 0.48 * r); }
/** Follows a ray from p (cup metres, floor centre at 0) along d for len metres. more: extra cream near the start, from a drop. */
March marchDrink(vec3 p, vec3 d, float len, float jitter, float more) {
  March m; m.light = vec4(0.0); m.left = vec4(1.0); m.fog = vec4(0.0); m.turned = vec4(0.0); m.haze = 0.0; vec4 in4 = vec4(1.0); float n = floor(uSteps * (1.0 + 0.9 * uOpen)), t0 = 0.0, seen = 0.0; /* clear drinks show cream at every depth, so they get finer samples */
  for (float i = 0.0; i < n; i++) {
    float q = (i + 1.0) / n, t1 = len * mix(0.10 * q + 0.90 * q * q * q, 0.60 * q + 0.40 * q * q * q, uOpen) /* a clear drink is seen right down to the floor */, dt = t1 - t0; vec3 s = p + d * (t0 + dt * jitter); t0 = t1; float down = max(0.0, H_CUP + surf(s.xz).x * 0.001 - s.y);
    vec2 c = dyeAt(uDye, s.xz, down).xy; c.x = max(c.x, more * exp(-t1 * 700.0)); vec4 A = absorbs(c), S = scatters(c), X = max(A + S, 1e-6), e = exp(-X * dt * 1000.0), G = layered(uGlow, uGlowN, s.xz, down);
    vec4 k = m.left * (1.0 - e), w = A / X; in4 *= exp(-A * w * dt * 1000.0); /* clear liquid in front dims the light once more on its way in; what is mixed with cream is already in the cream's own reflectance */ m.turned += k * in4 * bodyReflects(A, S); m.light += k * (1.0 - w) * G * gridGain(sqrt(w), X, uGlowN.x) * 0.0795775; m.left *= e; m.fog += X * dt; m.haze += dot(scatters(vec2(c.x, 0.2 * c.y)), vec4(250.0)) * dt; /* tea is clear: it colours more than it clouds */ seen = t1; if (max(m.left.w, m.left.z) < 0.004) break;
  }
  m.fog /= max(seen, 1e-6); return m;
}
/** Four neighbouring pixels take their samples a quarter of a step apart; the mean of the four has four times as many samples and no grain. */
float fourth(vec2 px) { ivec2 i = ivec2(px) & 1; return 0.125 + 0.5 * float(i.x) + 0.25 * float(i.y); }
vec4 ofFour(vec4 v, vec2 e) { vec4 o = v + dFdx(v) * e.x; return max(vec4(0.0), o + dFdy(v) * e.y); }
void ofFour(inout March m, vec2 px) { vec2 e = 0.5 - vec2(ivec2(px) & 1); m.light = ofFour(m.light, e); m.left = ofFour(m.left, e); m.fog = ofFour(m.fog, e); m.turned = ofFour(m.turned, e); }
`,Ah=`
uniform mat4 uVP; const float FLOOR_CUP = ${nt.FLOOR_Y.toFixed(4)};
// the rod: uRodA is its tip in cup metres, w: 1 while it is in the drink; uRodD the way it points up
uniform vec4 uRodA; uniform vec3 uRodD;
vec3 drawn(vec3 h, vec3 far, vec3 o, float lod) {
  if (uRodA.w > 0.5) { // on screen the rod stands in front of the saucer, but light from the saucer does not know that: look just beside it
    vec3 v = h - cameraPosition, n = cross(v, uRodD), g = uRodA.xyz + vec3(0.0, FLOOR_CUP, 0.0) - cameraPosition; float l = length(n), z = length(v); if (l > 1e-4 * z) { n /= l; float d = dot(g, n), c = dot(v, uRodD) / z, a = dot(g, uRodD), b = dot(g, v) / z, along = (c * b - a) / max(1e-4, 1.0 - c * c), near = (b - a * c) / max(1e-4, 1.0 - c * c);
      float room_ = (along > 0.114 || along < 0.012 ? 0.0060 : 0.0034) + 0.0004 * exp2(lod); if (along > -0.004 && along < 0.137 && near > 0.0 && near < z && abs(d) < room_) h += n * (d > 0.0 ? d - room_ : d + room_) * z / near; } }
  vec4 c = uVP * vec4(h, 1.0); vec2 s = c.xy / c.w * 0.5 + 0.5, e = min(s, 1.0 - s); float in_ = c.w > 0.0 ? smoothstep(0.0, 0.04, min(e.x, e.y)) : 0.0;
  vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(h)); return mix(mix(wood, textureLod(uBack, s, lod).rgb, in_), far, smoothstep(-0.10, -0.03, o.y));
}
vec3 beyond(vec3 w, vec3 o, float lod) {
  vec3 far = room(o, lod + 1.0), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y, g = w + o * w.y / -o.y; float off = smoothstep(0.0780, 0.0800, length(h.xz)); vec3 a = off < 1.0 ? drawn(h, far, o, lod) : vec3(0.0), b = off > 0.0 ? drawn(g, far, o, lod) : vec3(0.0); c = mix(a, b, off); } // the saucer, then the table past its edge
  return c;
}
/** The same as it looks through a thin haze: spread is the angle, in radians, over which the light has been scattered. */
vec3 beyondSoft(vec3 w, vec3 o, float spread) {
  float a = log2(max(2.0, spread * float(textureSize(uRoom, 0).x) * 0.16)); vec3 far = room(o, a), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y; if (length(h.xz) > 0.079) h = w + o * w.y / -o.y; float px = 0.5 * float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1])) / max(0.05, length(cameraPosition - h)); c = drawn(h, far, o, min(5.0, log2(max(1.0, spread * length(h - w) * px)))); }
  return c;
}
`,gh=Ah+`
/** Share of the light inside that the wall mirrors back, for the cosine it arrives at. */
float mirrored(float ci) { float s2 = uIor * uIor * (1.0 - ci * ci); if (s2 >= 0.9999) return 1.0; float ct = sqrt(1.0 - s2), rs = (uIor * ci - ct) / (uIor * ci + ct), rp = (uIor * ct - ci) / (uIor * ct + ci); return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0); }
struct Out { vec4 light; vec3 far; }; // light picked up inside after the first wall, in bands; what is seen beyond the cup
/** A ray inside the drink reaches its side at q (cup metres) with this much of it left: part passes through bent, the rest is mirrored back in and goes on through the drink. */
Out outside(vec3 q, vec3 t, float lod, vec4 left, float haze) {
  Out r; r.light = vec4(0.0); r.far = vec3(0.0); float sight = exp(-10.0 * haze), spread = min(0.9, sqrt(2.0 * haze)); /* fat and fine grounds nudge light forward about ten times before it has turned round: what is seen through them blurs first and fades later */
  for (int b = 0; b < 3; b++) {
    vec3 n = q.y > gTop - 0.0004 ? vec3(0.0, -1.0, 0.0) : wallNormal(q), w = vec3(q.x, q.y + FLOOR_CUP, q.z); float ci = abs(dot(t, n)), F = mirrored(ci), Fw = F;
    if (F < 0.9999) r.far += bandsToRGB(left) * beyond(w, refract(t, n, uIor), lod) * (1.0 - F) * sight;
    if (sight < 0.97) { float d = spread * sqrt(max(0.0, 1.0 - ci * ci)) + 0.5 * spread * spread, cc = sqrt(1.0 - 1.0 / (uIor * uIor)) + 0.08; Fw = 0.0; for (int k = 0; k < 5; k++) Fw += 0.2 * mirrored(clamp(ci + d * (float(k) - 2.0) * 0.6, 0.02, 1.0)); if (Fw < 0.9999) r.far += bandsToRGB(left) * beyondSoft(w, refract(ci < cc ? normalize(t - n * (cc - ci)) : t, n, uIor), spread) * (1.0 - Fw) * (1.0 - sight); }
    left *= mix(Fw, F, sight); if (b == 2 || max(left.w, left.z) < 0.006) break;
    t = reflect(t, n); q += n * 0.0003; float lo = 0.0, hi = 0.14, t0 = 0.0; for (int i = 0; i < 12; i++) { float md = 0.5 * (lo + hi); vec3 e = q + t * md; if (e.y > 0.0 && e.y < gTop && length(e.xz) < cupInnerRadius(e.y)) lo = md; else hi = md; }
    for (int i = 0; i < 7; i++) { float u = float(i + 1) / 7.0, t1 = lo * u * (0.35 + 0.65 * u), dt = t1 - t0; vec3 s = q + t * (t0 + 0.5 * dt); t0 = t1; float down = max(0.0, gTop - s.y); vec2 c = dyeAt(uDye, s.xz, down).xy; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * dt * 1000.0); r.light += left * (1.0 - e) * S / X * layered(uGlow, uGlowN, s.xz, down) * 0.0795775; left *= e; }
    q += t * lo;
  }
  return r;
}
// --- the rod below the surface
uniform vec3 uFloorColor;
/** How far along the ray the rod is, how much of the pixel (px metres wide) it covers, and its normal there. */
float rodHit(vec3 p, vec3 t, float len, float px, out vec3 n, out float cover) {
  n = vec3(0.0, 1.0, 0.0); cover = 0.0; float best = len; if (uRodA.w < 0.5) return best;
  vec3 o = p - uRodA.xyz; float td = dot(t, uRodD), od = dot(o, uRodD); vec3 a = t - td * uRodD, b = o - od * uRodD; const float R = 0.0019, B = 0.0036;
  float A = max(dot(a, a), 1e-8), m = dot(a, b), far = sqrt(max(0.0, dot(b, b) - m * m / A)), c = clamp((R - far) / px + 0.5, 0.0, 1.0); if (c > 0.0) { float s = (-m - sqrt(max(0.0, A * (R * R - far * far)))) / A, h = od + td * s; if (s > -0.0005 && s < best && h > 0.0058) { best = max(s, 0.0); cover = c; n = normalize(b + a * s); } }
  vec3 e = o - uRodD * B; m = dot(t, e); far = sqrt(max(0.0, dot(e, e) - m * m)); c = clamp((B - far) / px + 0.5, 0.0, 1.0); if (c > 0.0) { float s = -m - sqrt(max(0.0, B * B - far * far)); if (s > 0.0 && s < best) { best = s; cover = c; n = normalize(e + t * s); } }
  return best;
}
/** What the brass at h shows: the sky through the surface where it faces up, the inside of the cup elsewhere, both dimmed by the drink. */
vec3 rodLooks(vec3 h, vec3 n, vec3 t, vec3 amb) {
  vec3 r = reflect(t, n), gold = vec3(0.86, 0.63, 0.30), o = refract(r, vec3(0.0, -1.0, 0.0), uIor); float up = dot(o, o) > 0.1 ? smoothstep(0.02, 0.25, o.y) : 0.0, down = max(0.0, gTop - h.y);
  // the floor is dark right under the tip, the wall brightest near the surface; and the ball mirrors its own shaft
  float foot = r.y < -0.02 ? length(h.xz + r.xz * h.y / -r.y - uRodA.xz) : 1.0, shade = (0.22 + 0.78 * smoothstep(0.001, 0.013, foot)) * (0.72 + 0.38 * smoothstep(-0.5, 0.5, r.y)); vec3 side = (uGlassCup > 0.5 ? room(normalize(vec3(r.x, max(r.y, -0.2), r.z)), 4.0) : uFloorColor * 0.31830989 * amb * 0.9) * shade;
  vec3 b = h - uRodA.xyz - uRodD * 0.0036; if (dot(b, uRodD) < 0.0040 && dot(b, b) < 0.0000150) { vec3 a = r - dot(r, uRodD) * uRodD, c = b - dot(b, uRodD) * uRodD; float A = max(dot(a, a), 1e-6), m = -dot(a, c) / A; float miss = m > 0.0 ? length(c + a * m) : 1.0; if (dot(b + r * max(m, 0.0), uRodD) > 0.002) { float hit = 1.0 - smoothstep(0.0014, 0.0022, miss); gold *= mix(vec3(1.0), gold * 0.75, hit); } }
  vec4 A = absorbs(dyeAt(uDye, h.xz, down).xy) * 1000.0; return gold * (mix(side * bandsToRGB(exp(-A * 0.022)), up > 0.0 ? room(o, 3.0) * bandsToRGB(exp(-A * down / max(0.3, r.y))) : vec3(0.0), up) + 0.06 * amb * bandsToRGB(exp(-A * down * 1.3)));
}
float pixelAt(vec3 w) { return 2.0 * length(cameraPosition - w) / (float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1]))); }`,gx=`
uniform sampler2D uSurf; uniform vec3 uShift; centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
${en}
${rs}
float mapAt(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; }
#ifdef PATCH
uniform int uPatch;
void main() { // the exact shape of a drop's crater and jet: position.x runs along the curve, position.z around it
  vec4 h = uHit[uPatch]; float R = DROP_REACH * h.w, a = position.z, share = uHit2[uPatch].y; vec2 dir = vec2(cos(a), sin(a)); vec3 c = dropAt(uPatch, position.x), n = dropAt(uPatch, position.x + 0.5), b = dropAt(uPatch, max(0.0, position.x - 0.5));
  float m = 0.0, far = dropHeight(uPatch, R); vec2 g = vec2(0.0); float k = 0.0; for (int i = 0; i < 12; i++) { float t = 6.2831853 * float(i) / 12.0; vec2 d = vec2(cos(t), sin(t)), q = h.xy + d * R; if (length(q) > 0.0515) continue; float z = mapAt(q) - far; m += z; g += z * d; k += 1.0; } m /= max(k, 1.0); g = k > 11.5 ? g / 6.0 / R : vec2(0.0);
  vec2 e = dir * c.x, p = h.xy + e; float level = m + dot(g, e), y = mix(mapAt(p), level + c.y, share); vec2 T = n.xy - b.xy; vec3 nn = normalize(vec3(-T.y * dir.x, max(T.x, -T.x * 0.0) , -T.y * dir.y) + vec3(-g.x, 0.0, -g.y) * abs(T.x)); if (T.x < 0.0) nn = normalize(vec3(-T.y * dir.x, T.x, -T.y * dir.y)); if (position.x < 0.25) nn = vec3(0.0, 1.0, 0.0);
  vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vN = normalize(mix(normalize(vec3(-s.y, 1.0, -s.z)), nn, share)); vDrop = vec4(c.x / R, y - level, c.x, uHit2[uPatch].z * share); vEdge = R_CUP - length(p); vWP = vec3(p.x, ${Ut.toFixed(5)} + y, p.y); vClip = projectionMatrix * viewMatrix * vec4(vWP + uShift, 1.0); gl_Position = share > 0.001 ? vClip : vec4(2.0, 2.0, 2.0, 1.0);
}
#else
void main() {
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP; float h = mapAt(p), wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${nt.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${Ut.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vDrop = vec4(0.0); vN = vec3(0.0, 1.0, 0.0); vClip = projectionMatrix * viewMatrix * vec4(w + uShift, 1.0); gl_Position = vClip;
}
#endif`,xx=`
centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
uniform int uPatch; uniform float uLensR, uTime, uMirrorOn, uMicro, uRim, uProc, uCaustics, uNormals, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform float uFloat; uniform vec2 uTexel;
${en}
${li}
${tc}
${Nn}
${ki}
${mh}
${gh}
${rs}
// very fine wind and convection ripples riding on the simulated waves: a sum of Gerstner (trochoidal) waves
vec2 gerstnerSlope(vec2 p) {
  vec2 g = vec2(0.0); float a = 0.10 + 0.25 * uActivity;
  for (int i = 0; i < 6; i++) { float f = float(i), th = f * 2.4 + 0.7, k = 6.2832 / (0.0052 + 0.0041 * f), w = sqrt(9.81 * k + 5.3e-5 * k * k * k); vec2 d = vec2(cos(th), sin(th)); float amp = 0.0000016 * a * (1.0 + 0.4 * f), ph = k * dot(d, p) - w * uTime * 0.35; float s = sin(ph), Q = 0.55; g -= d * k * amp * s / max(0.35, 1.0 - Q * k * amp * cos(ph) * 40.0); }
  return g * uMicro;
}
float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }
/** The mist that floats a hair above a hot drink: droplets a hundredth of a millimetre wide, in drifting patches with soft, ragged gaps. */
float mistVeil(vec2 xz) {
  vec2 a = xz * 34.0 + uTime * vec2(0.020, -0.013), w = vec2(fbm(vec3(xz * 48.0, uTime * 0.05)), fbm(vec3(xz * 48.0 + 7.0, uTime * 0.05))) - 0.5; float patch_ = fbm(vec3(a + 1.6 * w, uTime * 0.035)), fine = fbm(vec3(xz * 160.0 + 3.0 * w, uTime * 0.08));
  return smoothstep(0.30, 0.62, patch_ + 0.22 * (fine - 0.5)) * (0.55 + 0.9 * fine);
}
/** What a ray sees that leaves a jet or a bulge of liquid at (q, y) above the level: the cup's wall, the room over the rim, or the dark drink. */
vec3 around(vec2 q, float y, vec3 o, vec3 amb) { float a = dot(o.xz, o.xz) + 1e-6, b = dot(q, o.xz), t = (-b + sqrt(max(0.0, b * b - a * (dot(q, q) - BOX * BOX)))) / a, up = ${Ut.toFixed(5)} + y + o.y * t; vec3 wp = vec3(q + o.xz * t, up).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wall = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * mix(0.35, 1.05, uClear) /* light goes around many times in a white cup of clear liquid */ + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); return up > ${ri.toFixed(5)} ? min(room(o, 2.0), vec3(12.0)) : up > ${Ut.toFixed(5)} ? mix(wall, room(o, 2.0), 0.8 * uGlassCup) : wall * mix(0.10, 0.85, uClear); }
void main() {
  vec2 xz = vWP.xz; vec4 s = surf(xz); gTop = H_CUP + surf(xz * 0.9).x * 0.001; vec4 skin = textureLod(uSkin, gridUv(xz), 0.0); vec3 V = normalize(cameraPosition - vWP);
#ifdef PATCH
  if (vDrop.x > 0.600) discard; vec3 N = normalize(vN); if (!gl_FrontFacing && dot(N, V) < 0.0) N = -N; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec2 slope = -N.xz / max(0.25, N.y);
#else
  for (int i = 0; i < 2; i++) if (uHit2[i].y > 0.001 && uHit[i].w > 0.0 && length(xz - uHit[i].xy) < 0.596 * DROP_REACH * uHit[i].w) discard;
  vec2 slope = s.yz + gerstnerSlope(xz); if (uFloat > 0.0) { vec2 g = vec2(0.0); float w = 0.0; for (int i = 0; i < 16; i++) { float a = 2.3999632 * float(i), q = sqrt((float(i) + 0.5) / 16.0); vec2 d = vec2(cos(a), sin(a)) * q; float k = 1.0 - q * q; g += d * k * min(1.0, dyeAt(uDye, xz + d * 0.0018, 0.0004).x * 1.5); w += k * q * q * 0.5; } slope += uFloat * g / (w * 0.0018); } /* cream on honey stands a millimetre proud, with a round shoulder finer than the grid */ vec3 N = normalize(vec3(-slope.x * uNormals, 1.0, -slope.y * uNormals)); if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V)));
#endif
  // cocoa: dry grains that clump, blended to their average where they are smaller than a pixel
  float grain = 0.5, dust = skin.x, dustMask = 0.0, px = max(length(dFdx(xz)), length(dFdy(xz))); if (dust > 0.004) {
    float d = dust * (0.55 + 0.9 * fbm(vec3(xz * 420.0, 4.0))) * 2.1; for (int i = 0; i < 2; i++) { float f = i == 0 ? 3000.0 : 6100.0; vec2 c = cells(vec3(xz * f, 2.0 + float(i) * 7.0)); float have = step(c.y, d), m = have * (1.0 - smoothstep(0.34, 0.50, c.x * (0.8 + 0.5 * c.y))); m = mix(m, clamp(d, 0.0, 1.0) * 0.66, smoothstep(0.5, 1.6, px * f)); dustMask = max(dustMask, m); grain = mix(grain, c.y / max(d, 0.05), 0.5); } dustMask = max(dustMask, smoothstep(0.75, 1.25, d)); }
  vec2 stepX = dFdx(xz), stepY = dFdy(xz); float phi = ign(gl_FragCoord.xy) * 6.2832; float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP, vec3(0.0, 1.0, 0.0), phi);
  float r = length(xz) / R_CUP; vec3 amb = cupSky(xz);
  amb += SUN_E / lum(SUN_E) * textureLod(uLit, gridUv(xz), 0.0).z; /* light from the cup's white wall */
  float cosI = max(0.0, dot(N, SUN_DIR)); vec3 sun = SUN_E * sunV * cosI; vec4 spark = textureLod(uWall, filmUv(xz), 0.0); vec3 wallGlow = SUN_E * uSun * spark.x * uCaustics * windowLight(vWP);
  vec3 arrive = sun + wallGlow + amb, tint = arrive / max(lum(arrive), 1e-4); float NV = max(0.02, dot(N, V)), F = fresnel(NV, uIor), out_ = (1.0 - F) / (uIor * uIor);
  // --- what comes up from inside
  vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(xz.x, vWP.y - FLOOR_CUP, xz.y), col = vec3(0.0); float len = 0.0, lens = 0.0;
#ifdef PATCH
  { // a jet is a thin clear column: follow the bent ray through its real shape. Either it leaves again and shows the cup beyond, tinted by the few millimetres it crossed, or it goes down into the drink
    float rise = vDrop.y; if (rise > 0.0002) {
      vec2 c0 = uHit[uPatch].xy, q = xz; float base = dropHeight(uPatch, 0.95 * DROP_REACH * uHit[uPatch].w), go = 0.0, y = rise; bool out_ = false; for (int k = 0; k < 20; k++) { go += 0.0005; q = xz + T.xz * go; y = rise + T.y * go; if (y < -0.0002) break; if (y > dropHeight(uPatch, length(q - c0)) - base) { out_ = true; break; } }
      if (out_) for (int k = 0, n = 6; k < n; k++) { float b = 0.00025 / float(1 << k); vec2 q1 = xz + T.xz * (go - b); if (rise + T.y * (go - b) > dropHeight(uPatch, length(q1 - c0)) - base) go -= b; q = xz + T.xz * go; y = rise + T.y * go; }
      if (out_) { float r = length(q - c0), h1 = dropHeight(uPatch, r + 0.0004), h0 = dropHeight(uPatch, max(0.0, r - 0.0004)); vec3 n2 = normalize(vec3((q - c0) / max(r, 1e-5) * (h0 - h1) / 0.0008, 1.0).xzy), o = refract(T, -n2, uIor); float leaves = dot(o, o) < 0.01 ? 0.0 : 1.0 - fresnel(max(0.001, dot(o, n2)), uIor); /* light that meets the far side too flat is mirrored down into the drink */ if (leaves <= 0.0) o = T; vec2 m = vec2(max(vDrop.w, dyeAt(uDye, xz, 0.0003).x), 0.0); vec4 A = absorbs(m), S = scatters(m), X = A + S + 1e-5, e = exp(-X * go * 1000.0);
        lens = smoothstep(0.0010, 0.0024, rise) * smoothstep(0.0, 0.0016, y) * leaves; col = lens * (around(q, y, o, amb) * bandsToRGB(e) + bandsToRGB((1.0 - e) * S / X) * arrive * 0.31830989 * 0.8); } } }
#endif
  if (lens < 0.99) {
    { float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; } len = lo; }
    March m = marchDrink(p, T, len, mix(0.5, fourth(gl_FragCoord.xy), smoothstep(8.0, 20.0, uSteps) * mix(1.0, 0.45, uOpen)), vDrop.w);
#ifndef PATCH
    ofFour(m, gl_FragCoord.xy);
#endif
    vec3 body = bandsToRGB(m.light) * tint;
    // very milky liquid: light turns back within a fraction of a millimetre, finer than the light grid, so the formula for deep liquid takes over
    { vec2 c = dyeAt(uDye, xz, 0.0004).xy; c.x = max(c.x, vDrop.w); vec4 A = absorbs(c), S = scatters(c), Rd = bodyReflects(A, S); float k = smoothstep(0.7, 2.6, S.y); if (k > 0.0) { // a thin veil lets part of the light through to what lies below
        float t = 0.8 * S.y; for (int i = 0; i < 2; i++) { vec2 b = dyeAt(uDye, xz, i == 0 ? 0.0014 : 0.0030).xy; b.x = max(b.x, vDrop.w); t += scatters(b).y * (i == 0 ? 1.2 : 2.0); } t *= 0.75; body = mix(body, bandsToRGB(Rd) * arrive * 0.31830989 * uIor * uIor, k * t / (1.0 + t)); } }
    if (max(m.left.w, m.left.z) > 0.004) { // the porcelain shows wherever the drink is thin or clear: at the rim, and down to the floor in water and tea
      vec3 q = p + T * len; float down = max(0.0, H_CUP + s.x * 0.001 - q.y), mm = down * 1000.0, sight = exp(-10.0 * m.haze); vec3 si = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor); vec2 e = q.xz + si.xz * down / si.y; float net = mix(1.0, textureLod(uSpark, filmUv(q.xz), 0.0).x, uCaustics * smoothstep(0.0, 0.004, down) * (0.25 + 0.75 * sight)); vec3 fn = wallNormal(q);
      float lit = length(e) < R_CUP ? textureLod(uLit, gridUv(e), 0.0).x / max(SUN_DIR.y * lum(SUN_E), 1e-3) : 0.0; float clear = uClear; vec4 again = 1.0 / (1.0 - 0.40 * exp(-m.fog * mm * 2.4)), there = again * exp(-m.fog * mm / si.y), sky = again * exp(-m.fog * mm * 1.25); /* again: light the surface throws back down for another go */ float across = max(0.0, dot(fn, si)); net = mix(1.0, clamp(net / max(0.1, across / max(0.05, fn.y * si.y)), 0.0, 5.0), smoothstep(0.30, 0.55, fn.y)); vec3 beam = SUN_E * lit * (SUN_DIR.y / si.y) * net * across;
      vec3 E = beam * bandsToRGB(m.left * mix(there, exp(-m.fog * length(q - vec3(e.x, H_CUP, e.y)) * 1000.0), clear)) + (amb * (0.55 + 0.35 * fn.y) + SUN_E * lit * 0.06) * bandsToRGB(m.left * sky) * (1.0 - clear);
      E += (1.0 - clear) * 0.27 * bandsToRGB(m.left * layered(uWander, uGlowN, q.xz, down)) * tint; /* light that cream has scattered is not lost: it wanders on and reaches the wall from all sides */
      if (clear > 0.01) E += clear * bandsToRGB(m.left * textureLod(uCupLight, wallUv(q), 0.0)) * uMeanTint;
      vec3 glaze = uFloorColor; if (uProc > 0.0) { vec3 g = vec3(q.x, q.y + FLOOR_CUP, q.z); float fp = px * len / max(0.02, length(cameraPosition - vWP)) + px; vec2 c1 = cells(g * 760.0), c2 = cells(g * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c1.x)) * step(0.80, c1.y) * 0.75 * (1.0 - smoothstep(0.0003, 0.0009, fp)) + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y) * (1.0 - smoothstep(0.0008, 0.0022, fp)); glaze = mix(glaze * mix(vec3(1.0), vec3(0.965, 0.955, 0.93), fbm(g * 95.0) * uProc), vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc * sight); } /* the same glaze as above the drink, bent by its surface */ vec3 seen = glaze * 0.31830989 * E; if (uGlassCup > 0.5) { Out o;
#ifndef PATCH
        if (vEdge < 0.006 && uSteps > 14.0) { o.far = vec3(0.0); o.light = vec4(0.0); for (int i = 0; i < 4; i++) { // at the wall the surface curls up within a pixel or two, and what is seen through it flips from the table to the inside of the cup: four looks per pixel
            vec2 e = vec2(i == 0 ? -0.125 : i == 1 ? 0.375 : i == 2 ? -0.375 : 0.125, i == 0 ? -0.375 : i == 1 ? -0.125 : i == 2 ? 0.125 : 0.375), x = xz + stepX * e.x + stepY * e.y; vec4 s1 = surf(x); vec3 N1 = normalize(vec3(-s1.y * uNormals, 1.0, -s1.z * uNormals)), V1 = normalize(cameraPosition - vec3(x.x, vWP.y, x.y)); if (dot(N1, V1) < 0.02) N1 = normalize(N1 + V1 * (0.02 - dot(N1, V1))); vec3 T1 = refract(-V1, N1, 1.0 / uIor), p1 = vec3(x.x, p.y, x.y); float lo = 0.0, hi = 0.14; for (int k = 0; k < 11; k++) { float md = 0.5 * (lo + hi); vec3 z = p1 + T1 * md; if (z.y > 0.0 && length(z.xz) < cupInnerRadius(z.y)) lo = md; else hi = md; }
            Out o1 = outside(p1 + T1 * lo, T1, 0.8, m.left, m.haze); o.far += 0.25 * o1.far; o.light += 0.25 * o1.light; } } else
#endif
        o = outside(q, T, 0.8, m.left, m.haze); seen = o.far * 0.92 * uIor * uIor + bandsToRGB(o.light) * tint; }
      body += seen; }
#ifndef PATCH
    if (uRodA.w > 0.5) { vec3 n; float cover, at = rodHit(p, T, len, pixelAt(vWP), n, cover); if (cover > 0.0) { March k = marchDrink(p, T, at, 0.5, 0.0); body = mix(body, bandsToRGB(k.light) * tint + bandsToRGB(k.left) * rodLooks(p + T * at, n, T, amb) * uIor * uIor, cover * smoothstep(0.0, 0.06, max(k.left.w, k.left.z))); } }
#endif
    col += (1.0 - lens) * body * out_ / max(1e-3, 1.0 - F);
  }
  if (uFlowView > 0.0) { // vorticity of the surface flow: amber turns one way, blue the other
    vec2 u = gridUv(xz); float e = 1.0 / uFlowN; vec2 a = textureLod(uFlowTex, u + vec2(e, 0.0), 0.0).xy, b = textureLod(uFlowTex, u - vec2(e, 0.0), 0.0).xy, c = textureLod(uFlowTex, u + vec2(0.0, e), 0.0).xy, d = textureLod(uFlowTex, u - vec2(0.0, e), 0.0).xy; float w = ((a.y - b.y) - (c.x - d.x)) / (4.0 * DYE_HALF * e), k = 1.0 - exp(-abs(w) / 9.0);
    vec3 tone = w > 0.0 ? mix(vec3(0.95, 0.50, 0.10), vec3(1.0, 0.86, 0.45), k * k) : mix(vec3(0.05, 0.32, 0.85), vec3(0.45, 0.85, 1.0), k * k); col = mix(col, tone * (0.25 + 1.6 * k), uFlowView * k * 0.92); }
  if (dustMask > 0.0) { vec3 dc = mix(vec3(0.072, 0.042, 0.026), vec3(0.122, 0.071, 0.045), grain) * mix(0.42, 1.0, smoothstep(0.15, 0.80, dust)); /* a thin streak is wet through, and wet cocoa is dark */ col = mix(col, dc * 0.31830989 * (sun + amb), dustMask * 0.93); }
  // --- reflections: the mirrored scene close by, the cup's own wall, then the room
  vec3 R = reflect(-V, N); if (R.y < 0.0) R.y = -0.3 * R.y; float rl = log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.12)); float cone = uLensR / max(0.05, length(cameraPosition - vWP)); vec3 refl = uSteps > 14.0 ? roomLens(R, rl, cone) : room(R, max(rl, log2(max(1.0, cone * float(textureSize(uRoom, 0).x) * 0.22))));
  vec2 su = vClip.xy / vClip.w * 0.5 + 0.5; vec2 mu = vec2(1.0 - su.x, su.y) + vec2(dot(slope, normalize(vec2(V.z, -V.x) + 1e-6)), -dot(slope, normalize(-V.xz + 1e-6))) * vec2(0.45, 0.60) * uNormals; float ml = log2(max(1.0, max(length(dFdx(mu)), length(dFdy(mu))) * float(textureSize(uMirror, 0).x))) + 0.7; vec4 mir = textureLod(uMirror, mu, ml);
  { // analytic wall for when the mirror pass is off
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(nt.RIM_R*nt.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wp = vec3(xz + d * t, y).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wc = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * 0.35 + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); float inWall = (1.0 - smoothstep(${(ri-.0012).toFixed(4)}, ${(ri+8e-4).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); vec3 alt = mix(refl, wc, inWall); float steep = smoothstep(0.35, 0.9, length(slope)); refl = mix(alt, mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a), uMirrorOn * (1.0 - steep));
  }
  // the sun's own mirror image, spread over the size of the sun and over the slopes that one pixel covers
  vec3 H = normalize(V + SUN_DIR), nx = dFdx(N), ny = dFdy(N); float a2 = 0.0000025 + min(0.25 * (dot(nx, nx) + dot(ny, ny)), 0.02), nh = max(0.05, dot(N, H)); vec3 nhx = cross(N, H); float t2 = dot(nhx, nhx) / (nh * nh), D = exp(-min(t2 / a2, 60.0)) / (3.14159265 * a2 * nh * nh * nh * nh); /* a bell curve, not the usual long-tailed one: still liquid is a true mirror and has no haze around the sun */ vec3 glint = SUN_E * sunV * D * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * smoothstep(0.0, 0.04, cosI);
  float gloss = 1.0 - 0.97 * sqrt(dustMask), veil = skin.y > 0.01 ? skin.y * mistVeil(xz) * uProc * (1.0 - dustMask) : 0.0;
  col = col * (1.0 - F * gloss) + (refl * F * (1.0 - 0.25 * veil) + min(glint, vec3(90.0))) * gloss; float ahead = max(0.0, dot(-V, SUN_DIR)); col += veil * 0.31830989 * (amb * 0.009 + SUN_E * sunV * (0.003 + 0.030 * ahead * ahead)) / max(0.30, NV);
  gl_FragColor = vec4(col, 1.0);
}`;function Hf(n=176,t=.2){let e=new Float32Array(n*n),i=420,s=120,r=Me,o=nt.DEPTH,a=nt.INNER_H;for(let A=0;A<i*4;A++)for(let g=0;g<s;g++){let d=2*Math.PI*(A+Math.random())/(i*4),m=o+(a-o)*(g+Math.random())/s,y=Oi(m),b=-Math.cos(d),_=-Math.sin(d),S=(Oi(m+1e-4)-Oi(m-1e-4))/2e-4,T=Math.hypot(1,S),x=[b/T,S/T,_/T],E=x[0]*r.x+x[1]*r.y+x[2]*r.z;if(E<=0)continue;let R=-b*y,L=-_*y,N=R*r.x+L*r.z,z=r.x*r.x+r.z*r.z,P=(-N+Math.sqrt(Math.max(0,N*N-z*(y*y-nt.RIM_R*nt.RIM_R))))/z;if(m+r.y*P<a)continue;let H=.04+.96*(1-E)**5,Q=E*y*(H+t*.12),V=[2*E*x[0]-r.x,2*E*x[1]-r.y,2*E*x[2]-r.z];for(let q=0;q<3;q++)V[q]+=(Math.random()+Math.random()-1)*.035;if(V[1]>=-.02)continue;let Z=(m-o)/-V[1],X=R+V[0]*Z,K=L+V[2]*Z;if(Math.hypot(X,K)>nt.R)continue;let et=(X/(2*Zs)+.5)*n-.5,bt=(K/(2*Zs)+.5)*n-.5,vt=Math.floor(et),te=Math.floor(bt),Gt=et-vt,Jt=bt-te;for(let[q,tt,At]of[[0,0,(1-Gt)*(1-Jt)],[1,0,Gt*(1-Jt)],[0,1,(1-Gt)*Jt],[1,1,Gt*Jt]]){let Nt=(te+tt)*n+vt+q;Nt>=0&&Nt<e.length&&(e[Nt]+=Q*At)}}let l=2*Math.PI/(i*4)*((a-o)/s),c=(2*Zs/n)**2,h=[.06,.24,.4,.24,.06],f=new Float32Array(e.length);for(let[A,g,d]of[[e,f,1],[f,e,n]])for(let m=0;m<e.length;m++){let y=0;for(let b=-2;b<=2;b++)y+=h[b+2]*(A[m+b*d]||0);g[m]=y}let u=new Uint16Array(e.length);for(let A=0;A<e.length;A++)u[A]=gr.toHalfFloat(Math.min(8,e[A]*l/c));let p=new pn(u,n,n,In,Pe);return p.minFilter=p.magFilter=ce,p.needsUpdate=!0,p}function vx(n=96,t=192){let e=[0,0,0],i=[];for(let r=1;r<=n;r++){let o=1-Math.pow(1-r/n,1.35);for(let a=0;a<t;a++){let l=2*Math.PI*a/t;e.push(o*Math.cos(l),0,o*Math.sin(l))}}for(let r=0;r<t;r++)i.push(0,1+(r+1)%t,1+r);for(let r=0;r<n-1;r++)for(let o=0;o<t;o++){let a=1+r*t+o,l=1+r*t+(o+1)%t;i.push(a,l,a+t,l,l+t,a+t)}let s=new ye;return s.setAttribute("position",new we(e,3)),s.setIndex(i),s.boundingSphere=new gi(new B(0,Ut,0),.08),s}function yx(n=2*Oe.points-1,t=72){let e=[],i=[];for(let r=0;r<n;r++)for(let o=0;o<=t;o++)e.push(r/(n-1)*(Oe.points-1),0,2*Math.PI*o/t);for(let r=0;r<n-1;r++)for(let o=0;o<t;o++){let a=r*(t+1)+o,l=a+t+1;i.push(a,a+1,l,a+1,l+1,l)}let s=new ye;return s.setAttribute("position",new we(e,3)),s.setIndex(i),s}var ls=()=>{let n=new Yn;return n.colorSpace=ke,n};function Gf(n){let t=()=>({value:new Ft}),e=()=>({value:ls()}),i=()=>({value:[new Ft,new Ft]}),s={...n,uDye:e(),uGlow:e(),uWander:e(),uSkin:e(),uSurf:e(),uDropT:e(),uFlowTex:e(),uSpark:{value:null},uWall:{value:null},uLit:{value:null},uDyeN:t(),uGlowN:t(),uHit:i(),uHit2:i(),uBaseA:t(),uBaseS:t(),uPourA:t(),uPourS:t(),uInkA:t(),uInkS:t(),uSteps:{value:20},uIor:{value:1.335},uGlassCup:{value:0},uAmb:{value:.88},uCupLight:{value:null},uClear:{value:0},uOpen:{value:0},uFloat:{value:0},uRodA:t(),uRodD:{value:new B(0,1,0)},uMeanTint:{value:new B(...(()=>{let c=Ka?[1.1,.98,.83]:[1,1,1],h=.2126*c[0]+.7152*c[1]+.0722*c[2];return c.map(f=>f/h)})())},uMirrorOn:{value:1},uMirror:{value:null},uBack:{value:null},uLensR:{value:0},uMicro:{value:1},uActivity:{value:0},uFlowView:{value:0},uFlowN:{value:128},uFloorColor:{value:new B(.8,.775,.73)}},r=(c,h,f)=>new le({name:c,uniforms:h,defines:f,vertexShader:gx,fragmentShader:xx,side:Be}),o=new ie(vx(),r("drink",s,{}));o.frustumCulled=!1,o.name="drink";let a=yx(),l=[0,1].map(c=>{let h=new ie(a,r("drink-drop",{...s,uPatch:{value:c}},{PATCH:1}));return h.frustumCulled=!1,h.visible=!1,h.name="drink-drop",h});return{mesh:o,drops:l,u:s}}var Vf=`
#define texture2D texture
${en}${li}${tc}${tr} uniform sampler2D uWall, uSurf; uniform float uCaustics, uMilk, uPorcelain; ${Of} void main() { vec2 xz = (vUv * 2.0 - 1.0) * ${me.toFixed(5)}; float r = length(xz); if (r > R_CUP) { xz *= R_CUP / r; r = R_CUP; } vec4 s = textureLod(uSurf, xz / (2.06 * R_CUP) + 0.5, 0.0); vec3 p = vec3(xz.x, ${Ut.toFixed(5)} + s.x * 0.001, xz.y), N = normalize(vec3(-s.y, 1.0, -s.z)); float v = uSun * windowLight(p); if (v > 0.001) v *= softShadow(p, vec3(0.0, 1.0, 0.0), ign(gl_FragCoord.xy) * 6.2832);
  // the wall above the drink: lit by the sun and by the drink itself, and white enough to matter within a finger's width of it
  float wall = 0.0, high = max(0.001, ${ri.toFixed(5)} - p.y), pool = lum(SUN_E) * uSun * SUN_DIR.y * 0.8; for (int i = 0; i < 16; i++) { float a = 6.2831853 * (float(i) + 0.5) / 16.0; vec2 d = vec2(cos(a), sin(a)); float b = dot(xz, d), t = -b + sqrt(max(0.0, b * b + R_CUP * R_CUP - r * r)); vec3 q = vec3(xz.x + d.x * t, p.y + 0.5 * high, xz.y + d.y * t), n = normalize(vec3(-q.x, 0.0, -q.z)); wall += high * high / (high * high + t * t) * (lum(SUN_E) * uSun * windowLight(q) * max(0.0, dot(n, SUN_DIR)) + 0.45 * uMilk * pool); } wall *= 0.5 * 6.2831853 / 16.0 * 0.68 * 0.31830989 * uPorcelain;
  o0 = vec4(lum(SUN_E) * (v * max(0.0, dot(N, SUN_DIR)) + uSun * textureLod(uWall, xz / (2.0 * BOX) + 0.5, 0.0).x * uCaustics * windowLight(p)) * 0.97, lum(cupSky(xz)) * 0.93 + wall * 0.93, wall, 1.0); }`,hc=class{constructor(t,e=256,i=300){this.renderer=t;let s=()=>new Re(e,e,{type:Pe,format:Ye,minFilter:di,magFilter:ce,generateMipmaps:!0,depthBuffer:!1,colorSpace:ke});this.rt=s();let r=i*i,o=new Float32Array(r*3*2),a=0,l=0;for(let u=0;u<i;u++)for(let p=0;p<i;p++){let A=(p+.5)/i*2-1,g=(u+.5)/i*2-1;if(!(A*A+g*g>1)){l++;for(let d=0;d<2;d++)o[a++]=A,o[a++]=g,o[a++]=d}}let c=new ye;c.setAttribute("position",new de(o.slice(0,a),3));let h=nt.R*nt.R*Math.PI/l/(2*Zs/e)**2;this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:2.4},uGain:{value:h/4.2}};let f=new le({uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:vi,blendSrc:fi,blendDst:fi,blendEquation:Ni,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${en} const vec3 L = vec3(${Me.x.toFixed(5)}, ${Me.y.toFixed(5)}, ${Me.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,fragmentShader:"uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }"});this.points=new qn(c,f),this.points.frustumCulled=!1,this.scene=new Ei,this.scene.add(this.points),this.cam=new Jn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let s=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=s,i.setRenderTarget(null)}get tex(){return this.rt.texture}},Wf=`${en}${os}${as}${cs} uniform sampler2D uLit, uWas, uThin, uLoad, uGlow; uniform vec4 uGlowN; uniform vec3 uSunIn; uniform float uIor, uWhite; const float HALF_ = ${me.toFixed(5)};
float slope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 norm(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, slope(q.y))).xzy); }
vec3 trace(vec3 p, vec3 d) { float lo = 0.0, hi = 0.14; for (int i = 0; i < 12; i++) { float m = 0.5 * (lo + hi); vec3 q = p + d * m; if (q.y > 0.0 && q.y < H_CUP && length(q.xz) < cupInnerRadius(q.y)) lo = m; else hi = m; } return p + d * lo; }
/** Light L that sets out from b, as it arrives at a: what the drink takes away is missing, and what cream along the way scatters in is added. */
vec4 fogged(vec3 a, vec3 b, vec4 L) { float l = length(a - b) * 1000.0; vec3 m = 0.5 * (a + b); vec2 c = layered(uThin, uGlowN, m.xz, max(0.0, H_CUP - m.y)).xy; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * l); m = mix(a, b, clamp(0.7 / max(X.y * l, 1e-3), 0.04, 0.5)); return L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, m.xz, max(0.0, H_CUP - m.y)) * 0.0795775; }
/** The same for light L that comes in through the surface at p, where cream may float on top. */
vec4 fromTop(vec3 q, vec3 p, vec4 L) { float up = max(0.12, (p.y - q.y) / max(1e-5, length(p - q))); vec2 c = textureLod(uLoad, p.xz / HALF_ * 0.5 + 0.5, 0.0).xy / up; vec4 S = uPourS * c.x + uInkS * c.y, X = max(uPourA * c.x + uInkA * c.y + S, 1e-6), e = exp(-X); return fogged(q, p, L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, p.xz, 0.002) * 0.0795775); }
vec4 glows(vec3 q) { vec3 n = norm(q); vec2 e = q.xz + uSunIn.xz * (H_CUP - q.y) / uSunIn.y; vec3 up = vec3(e.x, H_CUP, e.y); float sun = length(e) < R_CUP ? textureLod(uLit, e / HALF_ * 0.5 + 0.5, 0.0).x / uSunIn.y * max(0.0, dot(n, uSunIn)) : 0.0; vec2 c = textureLod(uLoad, e / HALF_ * 0.5 + 0.5, 0.0).xy / uSunIn.y, d = layered(uThin, uGlowN, 0.5 * (q.xz + e), max(0.0, 0.5 * (H_CUP - q.y))).xy; vec4 X = (absorbs(d) + scatters(d)) * length(up - q) * 1000.0 + (uPourA + uPourS) * c.x + (uInkA + uInkS) * c.y;
  return uWhite * 0.31830989 * (sun * exp(-X) + textureLod(uWas, vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)), 0.0)); }
void main() { float th = (vUv.x - 0.5) * 6.2831853, t = vUv.y * (R_CUP + H_CUP), lo = 0.0, hi = H_CUP; vec3 q; float r0 = cupInnerRadius(0.0); if (t < r0) q = vec3(cos(th) * t, 0.00012, sin(th) * t); else { for (int i = 0; i < 14; i++) { float m = 0.5 * (lo + hi); if (cupInnerRadius(m) + m < t) lo = m; else hi = m; } float r = cupInnerRadius(lo); q = vec3(cos(th) * r, lo, sin(th) * r); }
  vec3 n = norm(q), a = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0))), b = cross(n, a); q += n * 0.0004; vec4 sum = vec4(0.0); const float K = 56.0;
  for (float i = 0.0; i < K; i++) { float u = (i + 0.5) / K, f = i * 2.39996323, s = sqrt(u); vec3 d = a * (cos(f) * s) + b * (sin(f) * s) + n * sqrt(1.0 - u), p = trace(q, d); vec4 L;
    if (p.y > H_CUP - 0.0004 && d.y > 0.0) { if (uIor * uIor * (1.0 - d.y * d.y) < 1.0) L = fromTop(q, p, vec4(textureLod(uLit, p.xz / HALF_ * 0.5 + 0.5, 0.0).y * 0.31830989 * uIor * uIor)); else { vec3 p2 = trace(vec3(p.x, H_CUP - 0.0006, p.z), vec3(d.x, -d.y, d.z)); L = fogged(q, p, fogged(p, p2, glows(p2))); } }
    else L = fogged(q, p, glows(p)); sum += L; }
  o0 = sum / K * 3.14159265; }`;var er="float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }",xh="vec3 glint(vec3 N, vec3 V, float al, float sv, float n) { vec3 H = normalize(V + SUN_DIR); float nh = min(1.0, max(0.0, dot(N, H))), d = nh * nh * (al * al - 1.0) + 1.0, D = al * al / (3.14159265 * d * d); return SUN_E * sv * D * 0.25 * fresnel(max(0.02, dot(V, H)), n) / max(0.12, dot(N, V)) * smoothstep(0.0, 0.05, dot(N, SUN_DIR)); }",Xf=`varying vec3 vWP, vWN, vLP; void main() { vec4 p = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
p = modelMatrix * p; vWP = p.xyz; vLP = position; vWN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`,_x=Xf.replace("varying","centroid varying");function Qf(n,t,{tint:e=[.985,.995,.99],thick:i=.0022,frost:s=0,glow:r=0,solid:o="0.0",card:a=!1}={}){let l={...n,uBack:{value:null},uTint:{value:new B(...e)},uThick:{value:i},uGlow:{value:r},uFrost:{value:s}},c=A=>`centroid varying vec3 vWP, vWN, vLP; uniform sampler2D uBack; uniform vec3 uTint; uniform vec2 uTexel; uniform float uThick, uGlow, uFrost, uRim, uTime, uProc; uniform vec4 uCandle;
    ${li} ${zi} ${ki} ${Nn} ${er} ${xh} ${Hi} ${A?Ah:""}
    void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float c = max(0.03, dot(N, V)), F = fresnel(c, 1.5); F = mix(0.04, F, uRim); vec3 R = reflect(-V, N); float sv = uSun * windowLight(vWP); if (sv > 0.0) sv *= mix(1.0, softShadow(vWP, SUN_DIR * 3.0, 0.0), 0.7);
      vec3 refl = min(room(R, log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(14.0)); if (R.y < 0.0) refl = mix(refl, vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10 * windowLight(vWP - vec3(0.0, vWP.y, 0.0))), smoothstep(0.0, 0.25, -R.y)); ${a?"refl += cardSeen(R);":""} vec3 spec = refl * F * (1.0 - 0.45 * smoothstep(0.62, 0.95, 1.0 - c) * uRim) + min(glint(N, V, sqrt(0.0009 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, 1.5), vec3(16.0)) /* a tight edge inside one pixel spreads its glint, or the rim turns into a row of dots */;
      spec += vec3(1.0, 0.45, 0.12) * uGlow * uCandle.w * 26.0 * exp(-abs(vWP.y - 0.026) / 0.018) * (0.4 + 0.6 * (1.0 - c));
      ${A?`float path = uThick / max(0.16, c); vec3 absorb = pow(uTint, vec3(path * 420.0)); vec2 uv = gl_FragCoord.xy * uTexel; vec3 vn = (viewMatrix * vec4(N, 0.0)).xyz; float edge = pow(max(1e-6, 1.0 - c), 2.2), rod = ${o}; vec2 off = vn.xy * vec2(uTexel.x / uTexel.y, 1.0) * -(0.0025 + 0.030 * edge * edge); // walls bend light most near their silhouette
        vec3 back = textureLod(uBack, uv + off, uFrost + edge * 1.5).rgb; if (rod > 0.0) { vec3 t = refract(-V, N, 1.0 / 1.5); vec3 n2 = normalize(N + 2.0 * max(0.0, -dot(t, N)) * t), o = refract(t, -n2, 1.5); if (dot(o, o) < 0.1) o = reflect(t, -n2); back = mix(back, beyond(vWP, normalize(o), 0.6), rod); } /* a round rod: in through the front, out through the back, as a thick lens turns the picture over */ float smear = uProc * 0.012 * smoothstep(0.52, 0.8, fbm(vLP * vec3(120.0, 40.0, 120.0))); back = mix(back, skyIrradiance(N) * 0.31830989, smear) * (1.0 - mix(0.93, 0.25, rod) * smoothstep(0.42, 0.88, 1.0 - c) * uRim); gl_FragColor = vec4(back * absorb * (1.0 - F) + spec, 1.0);`:"float dark = 0.05 + 0.72 * pow(max(1e-6, 1.0 - c), 2.2) * uRim; gl_FragColor = vec4(spec * 0.8, dark);"} }`,h={uniforms:l,vertexShader:_x,depthWrite:!1},f=new ie(t,new le({...h,name:"glass-far",fragmentShader:c(!1),side:Ze,transparent:!0,premultipliedAlpha:!0,blending:vi,blendSrc:fi,blendDst:Kn})),u=new ie(t,new le({...h,name:"glass-near",fragmentShader:c(!0),side:Zi})),p=new ie(t,new Qn({colorWrite:!1}));return p.name="glass-depth",{back:f,front:u,depth:p,u:l}}var Sx=`
vec3 saucerBounce(vec3 p) {
  float a = atan(p.z, p.x), r = length(p.xz), h = max(0.002, p.y - 0.0095); vec3 E = vec3(0.0), sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75;
  for (int i = 0; i < 8; i++) { float t = a + (float(i & 3) - 1.5) * 0.42, b = i < 4 ? 0.057 : 0.071; vec3 w = vec3(cos(t) * b, 0.0100, sin(t) * b), q = shadowUv(w); float sun = uSun * windowLight(w) * (uShadowSet.z < 0.5 || textureLod(uShadowMap, q.xy, 0.0).x < q.z + 0.003 ? 1.0 : 0.0); E += (sky + SUN_E * SUN_DIR.y * sun) * 0.125; }
  float d = max(0.0, 0.078 - r); return vec3(0.80, 0.775, 0.73) * E * 0.5 * (1.0 - h / sqrt(h * h + d * d)); /* the share of what this side sees that is saucer */
}`;function qf(n,t){let s=[],r=[];for(let c=0;c<=48;c++)for(let h=0;h<=128;h++)s.push(c/48,0,2*Math.PI*h/128);for(let c=0;c<48;c++)for(let h=0;h<128;h++){let f=c*129+h;r.push(f,f+128+1,f+1,f+1,f+128+1,f+128+2)}let o=new ye;o.setAttribute("position",new we(s,3)),o.setIndex(r),o.boundingSphere=new gi(new B(0,.045,0),.08);let a=new le({name:"drink-body",uniforms:t,side:Be,vertexShader:`uniform sampler2D uSurf; uniform vec3 uShift; centroid varying vec3 vWP, vWN; ${en}
      void main() { float t = position.x, a = position.z; vec2 d = vec2(cos(a), sin(a)); float h = textureLod(uSurf, d * R_CUP / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, y = (1.0 - pow(max(1e-6, 1.0 - t), 1.6)) * (H_CUP + h), r = cupInnerRadius(y); float s = (cupInnerRadius(y + 0.0003) - cupInnerRadius(max(0.0, y - 0.0003))) / 0.0006; vWN = normalize(vec3(d.x, -min(s, 30.0), d.y)); r += 0.0001; vWP = vec3(d.x * r, ${nt.FLOOR_Y.toFixed(4)} + y, d.y * r); gl_Position = projectionMatrix * viewMatrix * vec4(vWP + uShift, 1.0); }`,fragmentShader:`centroid varying vec3 vWP, vWN; uniform float uCaustics; uniform sampler2D uBack; uniform vec2 uTexel; ${en} ${li} ${zi} ${ki} ${mh} ${gh} ${Sx} ${er}
      void main() { vec3 V = normalize(cameraPosition - vWP); float y = clamp(vWP.y - FLOOR_CUP, 0.0002, H_CUP + 0.008); vec2 d2 = normalize(vWP.xz + 1e-6); gTop = H_CUP + surf(d2 * R_CUP * 0.9).x * 0.001; vec3 N = normalize(vec3(d2.x, -min(30.0, wallSlope(y)), d2.y)); if (dot(normalize(vWN), V) < 0.0) discard; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(d2.x, 0.0, d2.y) * (cupInnerRadius(y) - 0.00025) + vec3(0.0, min(y, gTop - 0.0002), 0.0); float phi = fourth(gl_FragCoord.xy); // the wall's exact shape, so the mesh never shows
        float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && q.y < gTop && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; }
        vec3 amb = skyIrradiance(N) * uAmb; March m = marchDrink(p, T, lo, mix(0.5, phi, smoothstep(8.0, 20.0, uSteps) * mix(1.0, 0.45, uOpen)), 0.0); ofFour(m, gl_FragCoord.xy); Out o = outside(p + T * lo, T, 1.0, m.left, m.haze);
        // light from inside (the sun, from above and through the side, is already in it), the room's light that comes in through this side, and what stands behind the cup
        vec4 R = m.turned; vec3 E = (amb + saucerBounce(vWP) + cardLight(N)) * 0.92, top = skyIrradiance(vec3(0.0, 1.0, 0.0)) * uAmb; for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + 0.4; top += SUN_E * uSun * SUN_DIR.y / 6.0 * windowLight(vec3(cos(a) * 0.034, H_CUP + FLOOR_CUP, sin(a) * 0.034)); } /* the sun as the whole cup gets it: a window bar may shade any one spot */
        vec3 col = (bandsToRGB(m.light + o.light) * top / max(lum(top), 1e-4) * 0.96 / (uIor * uIor) + bandsToRGB(R) * E * 0.31830989 + o.far * 0.95); if (uRodA.w > 0.5) { vec3 n; float cover, at = rodHit(p, T, lo, pixelAt(vWP), n, cover); if (cover > 0.0) { March k = marchDrink(p, T, at, 0.5, 0.0); col = mix(col, bandsToRGB(k.light) * top / max(lum(top), 1e-4) * 0.96 / (uIor * uIor) + bandsToRGB(k.turned) * E * 0.31830989 + bandsToRGB(k.left) * rodLooks(p + T * at, n, T, amb) * 0.95, cover * smoothstep(0.0, 0.06, max(k.left.w, k.left.z))); } }
        gl_FragColor = vec4(col, 1.0); }`}),l=new ie(o,a);return l.name="drink-body",l.frustumCulled=!1,l}var Yf=(n,t)=>`varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uTintB; uniform float uMilky, uSSS; ${n} ${li} ${zi} ${ki} ${er} ${xh}
void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.004, SUN_DIR, 0.0), nl = dot(N, SUN_DIR); vec3 tint = uTintA; ${t}
  vec3 wrap = max(vec3(0.0), (nl + vec3(0.55, 0.42, 0.30) * uSSS) / (1.0 + vec3(0.55, 0.42, 0.30) * uSSS)); vec3 col = tint * 0.31830989 * (SUN_E * sv * wrap + (skyIrradiance(N) + vec3(0.80, 0.775, 0.73) * (skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75 + SUN_E * SUN_DIR.y * 0.35 * uSun) * (0.5 - 0.5 * N.y) * 0.175) * 0.92 /* the white cup and saucer below throw light up */ + skyIrradiance(-N) * 0.10 * uSSS + SUN_E * sv * max(0.0, -nl) * vec3(0.42, 0.37, 0.29) * uSSS); float F = fresnel(max(0.10, dot(N, V)), 1.35); vec3 R = reflect(-V, N); gl_FragColor = vec4(col * (1.0 - F) + min(room(R, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(5.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)), 1.0); }`,uc=class{constructor(t){this.lead=16,this.n=64+this.lead,this.seg=20;let e=[],i=[];for(let a=0;a<this.n;a++)for(let l=0;l<=this.seg;l++)e.push(a/(this.n-1),2*Math.PI*l/this.seg,0);for(let a=0;a<this.n-1;a++)for(let l=0;l<this.seg;l++){let c=this.seg+1,h=a*c+l,f=a*c+(l+1)%this.seg;i.push(h,f,h+c,f,f+c,h+c)}let s=new ye;s.setAttribute("position",new we(e,3)),s.setIndex(i),this.path=new Float32Array(this.n*4),this.tex=new pn(this.path,this.n,1,Ye,ni),this.tex.minFilter=this.tex.magFilter=Ce,this.u={...t,uPath:{value:this.tex},uHead:{value:1},uTail:{value:0},uWave:{value:0},uSheet:{value:1},uTintA:{value:new B(.95,.915,.85)},uTintB:{value:new B},uMilky:{value:1}};let r=`uniform sampler2D uPath; uniform float uHead, uTail, uWave, uSheet, uTime; varying vec3 vWP, vWN, vLP; vec4 at(float t) { float x = clamp(t, 0.0, 1.0) * ${(this.n-1).toFixed(1)}, i = min(floor(x), ${(this.n-2).toFixed(1)}); return mix(texelFetch(uPath, ivec2(int(i), 0), 0), texelFetch(uPath, ivec2(int(i) + 1, 0), 0), x - i); }
      void main() { float x = 1.0 - pow(1.0 - position.x, 1.5), t = mix(uTail, uHead, x), a = position.y; vec4 q = at(t); float fall = clamp((t * ${(this.n-1).toFixed(1)} - ${this.lead.toFixed(1)}) / 63.0, 0.0, 1.0); vec3 d = at(t + 0.01).xyz - at(t - 0.01).xyz; d = normalize(d + vec3(0.0, -1e-6, 0.0)); vec3 s = normalize(cross(d, vec3(0.031, 0.02, 1.0))), b = cross(s, d);
        float end = sqrt(clamp(x / 0.035, 0.0, 1.0)); if (uHead < 0.999) { vec4 tip = at(uHead); float R = tip.w * (1.35 + 0.45 * uHead), far = length(tip.xyz - q.xyz), ball = sqrt(max(0.0, R * R - (far - R) * (far - R))); end *= far < R ? ball / q.w : 1.0 + (R / q.w - 1.0) * exp(-pow((far - R) / (1.15 * R), 2.0)); } /* surface tension pulls the front of the stream into a round drop */ float wob = 1.0 + uWave * fall * fall * (0.20 * sin(fall * 46.0 - uTime * 52.0) + 0.10 * sin(fall * 77.0 - uTime * 71.0)); float oval = 1.0 + uSheet * (0.18 * exp(-fall * 2.5) * sin(fall * 34.0) - 0.70 * exp(-fall * 11.0)) * cos(2.0 * a); // a sheet leaves the lip and swings between two flat shapes as it falls
        float foot = uHead > 0.999 ? 1.0 + 0.30 * exp(-(1.0 - t) * 42.0) : 1.0; if (uHead > 0.999) q.y -= 0.007 * smoothstep(0.975, 1.0, t); /* the jet dents the surface and goes on below it */ q.xz += uSheet * smoothstep(0.02, 0.9, fall) * 0.00055 * vec2(sin(uTime * 7.3 - fall * 3.1) + 0.6 * sin(uTime * 17.9 - fall * 7.7 + 1.3), cos(uTime * 6.1 - fall * 2.7) + 0.6 * sin(uTime * 15.1 - fall * 6.9)); /* a hand is never quite still */ vec3 n = s * cos(a) + b * sin(a); vWN = n; vWP = q.xyz + n * q.w * end * wob * oval * foot * (1.0 + uSheet * smoothstep(0.0, 0.25, fall) * (0.060 * sin(fall * 9.0 - uTime * 23.0) + 0.050 * sin(fall * 21.0 - uTime * 41.0 + 2.0) + 0.035 * sin(fall * 37.0 - uTime * 67.0 + 3.0 * sin(uTime * 2.3)))); vLP = vec3(t, a, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`;this.mesh=new ie(s,new le({name:"stream",uniforms:this.u,vertexShader:r,fragmentShader:Yf("","")})),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let o=new ie(s,new le({name:"stream-shade",uniforms:{...this.u,uSunDir:{value:Me}},vertexShader:r,fragmentShader:"varying vec3 vWP; uniform vec3 uSunDir; void main() { gl_FragColor = vec4(dot(vWP, uSunDir), 0.0, 0.0, 1.0); }",side:Be}));o.frustumCulled=!1,this.shade=new Ei,this.shade.add(o)}set(t,e,i,s){let r=this.lead,o=this.path,a=Math.cos(s),l=Math.sin(s),c=t[3],h=f=>f<=0?0:(r+63*f)/(this.n-1);o.set(t,r*4);for(let f=0;f<r;f++){let u=1-f/r,p=.021*u;o[f*4]=t[0]-a*p,o[f*4+1]=t[1]-2e-4-.0026*u,o[f*4+2]=t[2]+l*p,o[f*4+3]=c*(1+.6*u)}this.tex.needsUpdate=!0,this.u.uTail.value=h(i),this.u.uHead.value=e>=1?1:Math.max(h(e),(r+1)/(this.n-1))}},wx=`
  if (vKind < 0.5 && uClear > 0.5) { vec3 T = refract(-V, N, 0.75); float half_ = max(0.0, dot(-N, T)); vec3 N2 = normalize(N + 2.0 * half_ * T), O = refract(T, -N2, 1.333); if (dot(O, O) < 0.01) O = reflect(T, -N2);
    vec3 seen = O.y > 0.0 ? min(room(O, 2.0), vec3(12.0)) : mix(vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10), uBounce.rgb * 0.62, 1.0 - smoothstep(0.044, 0.050, length(vWP.xz))); /* below it: the drink, or the table beside the cup */ seen *= bandsToRGB(exp(-uAbs * 2000.0 * vR * half_));
    gl_FragColor.rgb = seen * (1.0 - F) + min(room(R, 2.0), vec3(8.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)); } }`,fc=class{constructor(t,e){this.mesh=new Tn(new Os(1,14,10),new le({name:"drops",uniforms:{...t,uTintA:{value:new B(.95,.915,.85)},uTintB:{value:new B(.2,.08,.025)},uMilky:{value:1},uAbs:{value:new Ft},uClear:{value:1}},vertexShader:Xf.replace("varying vec3 vWP","attribute float aKind; varying float vKind, vR; varying vec3 vWP").replace("void main() {","void main() { vKind = aKind; vR = length(instanceMatrix[0].xyz);"),fragmentShader:Yf("varying float vKind, vR; uniform vec4 uAbs, uBounce; uniform float uClear;"+tr,"tint = mix(uTintB, uTintA, vKind);").replace(/\}$/,wx)}),e),this.kind=new Fi(new Float32Array(e),1),this.mesh.geometry.setAttribute("aKind",this.kind),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new kt,this.q=new bi,this.v=new B,this.up=new B(0,1,0),this.p=new B,this.s=new B}update(t){for(let e=0;e<t.n;e++){let i=e*8,s=t.d,r=Math.hypot(s[i+4],s[i+5],s[i+6]),o=1+Math.min(.8,r*.35),a=s[i+3];this.v.set(s[i+4],s[i+5],s[i+6]).normalize(),this.q.setFromUnitVectors(this.up,this.v),this.m.compose(this.p.set(s[i],s[i+1],s[i+2]),this.q,this.s.set(a/Math.sqrt(o),a*o,a/Math.sqrt(o))),this.mesh.setMatrixAt(e,this.m),this.kind.array[e]=s[i+7]}this.mesh.count=t.n,t.n&&(this.mesh.instanceMatrix.needsUpdate=this.kind.needsUpdate=!0)}},dc=class{constructor(t,e,i){let s=new Os(1,20,10,0,2*Math.PI,0,Math.PI/2),r=new Zn;r.index=s.index,r.setAttribute("position",s.attributes.position),this.at=new Fi(new Float32Array(i*4),4),r.setAttribute("aAt",this.at),r.instanceCount=0,this.g=r,this.mesh=new ie(r,new le({name:"bubbles",uniforms:{...t,uSurf:e.uSurf,uFilmC:{value:new B(.55,.36,.2)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:vi,blendSrc:fi,blendDst:Kn,vertexShader:`attribute vec4 aAt; uniform sampler2D uSurf; uniform vec3 uShift; varying vec3 vWP, vWN; varying float vA; void main() { float h = textureLod(uSurf, aAt.xy / ${(2.06*nt.R).toFixed(5)} + 0.5, 0.0).x * 0.001; vA = aAt.w; vWN = position; vWP = vec3(aAt.x, ${Ut.toFixed(4)} + h - aAt.z * 0.12, aAt.y) + position * aAt.z * vec3(1.0, 0.86, 1.0) * (0.7 + 0.3 * aAt.w); gl_Position = projectionMatrix * viewMatrix * vec4(vWP + uShift, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN; varying float vA; uniform vec3 uFilmC; ${li} ${zi} ${ki} ${er} ${xh} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float c = max(0.05, dot(N, V)), F = min(1.0, fresnel(c, 1.33) * 1.9), sv = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0), foot = (1.0 - smoothstep(0.0, 0.17, N.y)); float px = length(fwidth(N)); vec3 R = reflect(-V, N), L = min(room(R, 1.0 + log2(max(1.0, px * float(textureSize(uRoom, 0).x) * 0.30))), vec3(6.0)) * F + min(glint(N, V, 0.05 + 0.35 * px, sv, 1.34), vec3(14.0)); float ring = foot * 0.50 + 0.015; L += uFilmC * 0.31830989 * (SUN_E * sv * 0.7 + skyIrradiance(N)) * ring; gl_FragColor = vec4(L, clamp(F + ring * 0.8, 0.0, 1.0)) * smoothstep(0.0, 0.3, vA); }`})),this.mesh.frustumCulled=!1}update(t){this.g.instanceCount=t.n,t.n&&(this.at.array.set(t.d.subarray(0,t.n*4)),this.at.needsUpdate=!0),this.mesh.visible=t.n>0}},pc=class{constructor(t,e,i){let s=new _r(1,3),r=new Zn;r.setAttribute("position",s.attributes.position),this.at=new Fi(new Float32Array(i*4),4),this.seed=new Fi(new Float32Array(i),1),r.setAttribute("aAt",this.at),r.setAttribute("aSeed",this.seed),r.instanceCount=0,this.g=r,this.mesh=new ie(r,new le({name:"cocoa",uniforms:{...t,uSurf:e.uSurf},vertexShader:`attribute vec4 aAt; attribute float aSeed; uniform sampler2D uSurf; uniform vec3 uShift; varying vec3 vWP, vWN, vLP; varying float vWet, vUp; vec3 lump(vec3 p) { float s = aSeed * 61.0; vec3 q = p + vec3(s, s * 1.7, -s); float n = sin(q.x * 2.3 + sin(q.z * 1.9)) * cos(q.z * 2.6 + q.y) + 0.55 * sin(q.x * 5.1 + q.y * 3.7) * sin(q.z * 4.7 - q.x) + 0.28 * sin(q.x * 11.0 + q.z * 9.0) * sin(q.y * 12.0 + s); p *= 1.0 + 0.30 * n; float a = aSeed * 40.0; p.xz *= vec2(1.0 + 0.30 * sin(a), 1.0 - 0.30 * sin(a)); p.y *= 0.62; return p; }
        void main() { vec3 p = lump(position), t = normalize(cross(position, abs(position.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), u = cross(position, t), a = lump(normalize(position + 0.06 * t)) - p, c = lump(normalize(position + 0.06 * u)) - p; vWN = normalize(cross(a, c)); if (dot(vWN, position) < 0.0) vWN = -vWN; vWet = aAt.w; vUp = p.y; vLP = p + aSeed * 19.0; float h = textureLod(uSurf, aAt.xy / ${(2.06*nt.R).toFixed(5)} + 0.5, 0.0).x * 0.001; vWP = vec3(aAt.x, ${Ut.toFixed(4)} + h + aAt.z * (0.22 - 1.1 * smoothstep(0.72, 1.0, aAt.w)), aAt.y) + p * aAt.z; gl_Position = projectionMatrix * viewMatrix * vec4(vWP + uShift, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN, vLP; varying float vWet, vUp; ${li} ${zi} ${ki} ${Nn} ${er} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN + 0.55 * (vec3(vnoise(vLP * 7.0), vnoise(vLP * 7.0 + 5.0), vnoise(vLP * 7.0 + 9.0)) - 0.5)); float sv = uSun * windowLight(vWP) * softShadow(vWP + vec3(0.0, 0.001, 0.0), SUN_DIR, 0.0), w = smoothstep(0.15, 0.8, vWet), low = smoothstep(-0.05, 0.42, vUp), g = fbm(vLP * 5.0); vec3 c = mix(mix(vec3(0.078, 0.040, 0.024), vec3(0.150, 0.086, 0.054), g), vec3(0.030, 0.014, 0.008), max(w, 0.75 * (1.0 - low))); /* the foot is soaked first */
        vec3 L = c * 0.31830989 * (SUN_E * sv * max(0.0, dot(N, SUN_DIR)) + skyIrradiance(N) * mix(0.40, 0.95, low)); float F = fresnel(max(0.08, dot(N, V)), 1.33) * (0.15 + 0.85 * w); L = L * (1.0 - F) + min(room(reflect(-V, N), 4.0), vec3(5.0)) * F; gl_FragColor = vec4(L, 1.0); }`})),this.mesh.frustumCulled=!1,this.mesh.name="cocoa"}update(t){let e=this.g.instanceCount=t.n;if(this.mesh.visible=e>0,!e)return;let i=this.at.array,s=this.seed.array;for(let r=0,o=0;r<e;r++,o+=7)i[r*4]=t.d[o],i[r*4+1]=t.d[o+1],i[r*4+2]=t.d[o+2],i[r*4+3]=t.d[o+3],s[r]=t.d[o+6];this.at.needsUpdate=this.seed.needsUpdate=!0}};function jf(n,t=420){let e=new Float32Array(t*4);for(let r=0;r<e.length;r++)e[r]=Math.random();let i=new ye;i.setAttribute("position",new de(new Float32Array(t*3),3)),i.setAttribute("aR",new de(e,4));let s=new qn(i,new le({name:"dust",uniforms:{...n,uPx:{value:1e3}},transparent:!0,depthWrite:!1,blending:vi,blendSrc:fi,blendDst:fi,vertexShader:`attribute vec4 aR; uniform float uTime, uPx; varying float vB; ${li} void main() { vec3 p = vec3(-0.32, 0.01, -0.30) + aR.xyz * vec3(0.66, 0.34, 0.62); float t = uTime * 0.05; p += vec3(sin(t * (1.0 + aR.w) + aR.y * 40.0), 0.6 * sin(t * 1.3 + aR.x * 50.0), cos(t * (0.8 + aR.z) + aR.x * 30.0)) * 0.035; p.x = mod(p.x + 0.33 + t * 0.10 * aR.w, 0.66) - 0.33; vec4 q = viewMatrix * vec4(p, 1.0); float tw = 0.35 + 0.65 * pow(max(0.0, 0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * aR.w) + aR.z * 90.0)), 3.0); float r = 0.00006 + 0.00009 * aR.w; float px = r / -q.z * uPx; gl_PointSize = max(1.6, px * 2.0); vB = uSun * windowLight(p) * tw * min(1.0, px * px * 1.2) * smoothstep(0.08, 0.2, -q.z); gl_Position = projectionMatrix * q; }`,fragmentShader:"varying float vB; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.60) * vB * w * 0.85, 0.0); }"}));return s.frustumCulled=!1,s.name="dust",s}function Jf(n,t,e){let i=new ie(new jn(.012,.024),new le({name:"flame",uniforms:{uTime:n.uTime,uCandle:n.uCandle,uAt:{value:new B(t,.0365,e)}},transparent:!0,depthWrite:!1,blending:vi,blendSrc:fi,blendDst:Kn,vertexShader:"uniform vec3 uAt; varying vec2 vU; void main() { vU = uv; vec3 f = normalize(cameraPosition - uAt), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uAt + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:"uniform float uTime; uniform vec4 uCandle; varying vec2 vU; void main() { vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); p.x += (0.16 * sin(uTime * 7.0 + p.y * 3.0) + 0.09 * sin(uTime * 17.0)) * p.y * p.y; float w = 0.42 * sqrt(max(0.0, p.y)) * pow(max(0.0, 1.0 - p.y), 0.62) * 1.75, d = abs(p.x) / max(w, 1e-3); float body = (1.0 - smoothstep(0.45, 1.0, d)), core = (1.0 - smoothstep(0.1, 0.9, d)) * smoothstep(0.02, 0.30, p.y); vec3 c = vec3(0.10, 0.18, 0.75) * body * (1.0 - smoothstep(0.02, 0.30, p.y)) * 1.4 + mix(vec3(9.0, 3.4, 0.5), vec3(15.0, 9.5, 3.6), core) * body * smoothstep(0.06, 0.32, p.y); gl_FragColor = vec4(c * step(0.0001, uCandle.w), body * 0.35); }"}));return i.frustumCulled=!1,i.name="flame",i}var mc=class{constructor(t,e=We){this.n=e*e;let i=new Zn,s=7,r=3,o=[],a=[];for(let c=0;c<=s;c++)for(let h=0;h<=r;h++)o.push(c/s-.5,0,h/r-.5);for(let c=0;c<s;c++)for(let h=0;h<r;h++){let f=c*(r+1)+h;a.push(f,f+1,f+r+1,f+1,f+r+2,f+r+1)}i.setAttribute("position",new we(o,3)),i.setIndex(a);let l=new Float32Array(this.n);for(let c=0;c<this.n;c++)l[c]=c;i.setAttribute("aId",new Fi(l,1)),i.instanceCount=this.n,this.u={...t,uInk:{value:0},uPos:{value:ls()},uSeed:{value:ls()}},this.mesh=new ie(i,new le({name:"tea",uniforms:this.u,side:Be,vertexShader:`attribute float aId; uniform sampler2D uPos, uSeed, uSurf; uniform vec3 uShift; uniform float uIor; varying vec3 vWP, vWN; varying float vDeep, vS; varying vec2 vAt; ${en}
        // How far from the middle something in a round glass appears, seen from the side (all in shares of the radius). side: how far it really is,
        // toward: how much nearer to the eye than the middle. The full glass is a lens: it spreads things out to its edge and never past it. Above 1: out of sight
        float spread(float side, float toward) { float b0 = 0.0, f0 = 0.0; for (int i = 1; i <= 14; i++) { float b = float(i) / 14.0, t = b / uIor, ci = sqrt(1.0 - b * b), ct = sqrt(1.0 - t * t), f = (t + toward * (b * ct - ci * t)) / (ci * ct + b * t); if (f >= side) return mix(b0, b, clamp((side - f0) / max(f - f0, 1e-5), 0.0, 1.0)); b0 = b; f0 = f; } return 2.0; }
        void main() { ivec2 g = ivec2(int(aId) % ${e}, int(aId) / ${e}); vec4 q = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0); vS = s.x; float L = mix(0.0016, 0.0058, s.z * s.z), W = L * mix(0.26, 0.42, s.w); vec3 p = position * vec3(L, 1.0, W * (1.0 - 1.3 * position.x * position.x * 2.0)); p.y += sin(position.x * 5.0 + s.y * 6.0) * L * 0.09 + position.z * W * 0.5 * sin(s.x * 20.0); vec3 n = normalize(vec3(-cos(position.x * 5.0 + s.y * 6.0) * 0.45, 1.0, -0.5 * sin(s.x * 20.0)));
          float a = s.y * 6.2832 + q.w * 0.15 * (s.x - 0.5), t = (s.w - 0.5) * 1.1 * smoothstep(0.0, 0.004, H_CUP - q.y); mat3 Y = mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)), X = mat3(1.0, 0.0, 0.0, 0.0, cos(t), sin(t), 0.0, -sin(t), cos(t)); p = Y * X * p; vWN = Y * X * n; vec3 w = q.xyz + p; w.y = max(w.y, 0.0003); float h = textureLod(uSurf, w.xz / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, down = max(0.0, H_CUP + h - w.y); vDeep = down; w.y += ${nt.FLOOR_Y.toFixed(4)}; vWP = w;
          // seen from above, water lifts the picture of what lies in it: move the leaf up to where it appears
          vec3 V = normalize(cameraPosition - w); if (V.y > 0.05 && uGlassOff > 0.5) { float c = V.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); vec2 dir = normalize(V.xz + 1e-6); w.xz += dir * (down * sqrt(max(0.0, 1.0 - ct * ct)) / ct); h = textureLod(uSurf, w.xz / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; w.y = ${Ut.toFixed(4)} + h + 0.00012 + 0.00015 * exp(-down * 300.0); }
          vec3 V2 = normalize(cameraPosition - vec3(q.x, q.y + ${nt.FLOOR_Y.toFixed(4)}, q.z)); /* one direction for the whole leaf, or half of it would be out of sight and the rest stretched after it */ float near = 0.0; if (uGlassCup > 0.5) { near = 0.115; vec2 up2 = q.xz + V2.xz / max(0.02, V2.y) * max(0.0, H_CUP - q.y); if (length(up2) < R_CUP * 0.98) { float c = V2.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); w.y += down * (1.0 - c / ct) * 0.9; } else { vec2 to = normalize(V2.xz), side = vec2(to.y, -to.x); float R = cupInnerRadius(max(0.0002, q.y)), s = dot(w.xz, side) / R; if (spread(abs(dot(q.xz, side)) / R, dot(q.xz, to) / R) > 1.0) q.w = 0.0; w.xz += side * (sign(s) * min(0.995, spread(abs(s), dot(w.xz, to) / R)) - s) * R; } }
          vAt = w.xz; gl_Position = q.w > 0.0 ? projectionMatrix * viewMatrix * vec4(w + uShift, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); if (near > 0.0) { vec4 n4 = projectionMatrix * viewMatrix * vec4(w + V2 * near, 1.0); gl_Position.z = n4.z / n4.w * gl_Position.w; } }`.replace("uniform float uIor;",`uniform float uIor; uniform float uGlassCup;
#define uGlassOff (1.0 - uGlassCup)
`),fragmentShader:`varying vec3 vWP, vWN; varying float vDeep, vS; varying vec2 vAt; uniform float uGlassCup, uIor; uniform sampler2D uDye; uniform vec3 uFloorColor; ${os}${as}${cs} ${tr} ${li} ${zi} ${ki} ${er} void main() { if (uGlassCup < 0.5 && length(vAt) > ${(nt.R-3e-4).toFixed(4)}) discard; /* the wall of the cup hides it */ vec3 N = normalize(vWN); if (N.y < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vec3(vWP.x, ${Ut.toFixed(4)}, vWP.z), vec3(0.0, 1.0, 0.0), 0.0); vec2 mx = 0.5 * (dyeAt(uDye, vWP.xz, vDeep * 0.25).xy + dyeAt(uDye, vWP.xz, vDeep * 0.75).xy); vec3 path = bandsToRGB(exp(-(absorbs(mx) + scatters(mx)) * vDeep * 2400.0)); vec3 c = mix(vec3(0.016, 0.010, 0.006), vec3(0.052, 0.030, 0.014), vS); vec3 L = c * 0.31830989 * (SUN_E * sv * (0.25 + 0.75 * max(0.0, dot(N, SUN_DIR))) + skyIrradiance(N)) * path; /* a soaked leaf is thin: brown light from the white cup below comes through it */ L += mix(vec3(0.150, 0.066, 0.018), vec3(0.230, 0.112, 0.034), vS) * smoothstep(0.0, 0.002, vDeep) * vec3(0.80, 0.775, 0.73) * 0.31830989 * (SUN_E * sv * SUN_DIR.y * 0.6 + skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.8) * path * path; float a = max(path.r, max(path.g, path.b)); if (a < 0.02) discard;
        { vec3 V = normalize(cameraPosition - vec3(vAt.x, ${Ut.toFixed(4)}, vAt.y)); vec2 d = -V.xz; float F = fresnel(max(0.05, V.y), uIor), k = dot(d, d) + 1e-6, h = dot(vAt, d), t = (-h + sqrt(max(0.0, h * h - k * (dot(vAt, vAt) - ${(nt.R*nt.R).toFixed(7)})))) / k; vec3 seen = V.y * t > ${(nt.INNER_H-nt.DEPTH).toFixed(4)} ? min(room(vec3(d.x, V.y, d.y), 1.0), vec3(12.0)) : uFloorColor * 0.4;
          L = mix(L, L * (1.0 - F) / (uIor * uIor) + seen * F, smoothstep(0.0003, 0.0012, vDeep) * (1.0 - uGlassCup)); } /* the surface above a sunken leaf still mirrors the window */ gl_FragColor = vec4(L, smoothstep(0.02, 0.45, a)); }`,transparent:!0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(t,e){this.mesh.visible=t.leaves>0,this.u.uPos.value.sourceTexture=t.leaf.r.id,this.u.uSeed.value.sourceTexture=t.seed.id,this.u.uInk.value=e}};var vh=`
uniform sampler2D uDepth; uniform mat4 uInvProj, uCam; uniform vec2 uNF;
float rawZ(vec2 uv) { return textureLod(uDepth, uv, 0.0).x; }
float viewZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }  // distance in front of the camera
vec3 viewPos(vec2 uv, float d) { vec4 p = uInvProj * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`,yh="float ign2(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function Mx(n=32){let t=new Uint8Array(n*n*n*4),e=(s,r,o)=>{let a=Math.min(1,Math.max(0,(o-s)/(r-s)));return a*a*(3-2*a)};for(let s=0;s<n;s++)for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=[o,r,s].map(A=>A/(n-1)),l=.2126*a[0]+.7152*a[1]+.0722*a[2],c=e(.45,1,l),h=1-e(0,.42,l);a=a.map((A,g)=>A+c*[.012,.003,-.012][g]+h*[-.004,-.002,.003][g]),a=a.map(A=>{let g=A*A*(3-2*A);return A+.22*(g-A)});let f=.2126*a[0]+.7152*a[1]+.0722*a[2],u=1.07-.1*c;a=a.map(A=>f+(A-f)*u);let p=((s*n+r)*n+o)*4;for(let A=0;A<3;A++)t[p+A]=Math.round(255*Math.min(1,Math.max(0,a[A])));t[p+3]=255}let i=new Ls(t,n,n,n);return i.minFilter=i.magFilter=ce,i.wrapS=i.wrapT=i.wrapR=ze,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ac=class{constructor(t,e){this.renderer=t,this.shared=e,this.on={ao:!0,fog:!0,dof:!0,bloom:!0,tone:!0,grade:!0,grain:!0},this.focus=.5,this.aperture=5.6,this.exposure=1,this.lut=Mx();let i={uDepth:null,uInvProj:new kt,uCam:new kt,uNF:new Rt};this.pAO=new Ie("gtao",vh+yh+`
      uniform vec2 uTexel; uniform float uRadius, uProjY, uSlices;
      void main() {
        float d0 = rawZ(vUv); if (d0 >= 1.0) { o0 = vec4(1.0, 0.0, 0.0, 1.0); return; } vec3 P = viewPos(vUv, d0);
        vec2 e = uTexel; vec3 r = viewPos(vUv + vec2(e.x, 0), rawZ(vUv + vec2(e.x, 0))) - P, l = P - viewPos(vUv - vec2(e.x, 0), rawZ(vUv - vec2(e.x, 0))), t = viewPos(vUv + vec2(0, e.y), rawZ(vUv + vec2(0, e.y))) - P, b = P - viewPos(vUv - vec2(0, e.y), rawZ(vUv - vec2(0, e.y)));
        vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)), V = normalize(-P); float vis = 0.0, phi = ign2(gl_FragCoord.xy), pr = min(uRadius * uProjY / -P.z, 0.22);
        for (float s = 0.0; s < uSlices; s++) {
          float a = (s + phi) * 3.14159265 / uSlices; vec2 w = vec2(cos(a), sin(a)); vec3 D = vec3(w, 0.0), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pn = N - ax * dot(N, ax); float pl = length(pn), n = sign(dot(oD, pn)) * acos(clamp(dot(pn, V) / max(pl, 1e-4), -1.0, 1.0)); vec2 h = vec2(-1.0);
          for (int k = 0; k < 2; k++) for (float i = 0.0; i < 5.0; i++) { float q = (i + fract(phi * 7.13 + s * 0.37)) / 5.0; q = q * q + 0.012; vec2 o = w * q * pr * vec2(e.x / e.y, 1.0) * (k == 0 ? 1.0 : -1.0); vec3 S = viewPos(vUv + o, rawZ(vUv + o)) - P; float L = length(S), fall = clamp(1.0 - L * L / (uRadius * uRadius), 0.0, 1.0); h[k] = max(h[k], mix(-1.0, dot(S / max(L, 1e-6), V), fall)); }
          float h1 = n + max(-acos(clamp(h.y, -1.0, 1.0)) - n, -1.5708), h2 = n + min(acos(clamp(h.x, -1.0, 1.0)) - n, 1.5708); vis += pl * 0.25 * (-cos(2.0 * h1 - n) + cos(n) + 2.0 * h1 * sin(n) - cos(2.0 * h2 - n) + cos(n) + 2.0 * h2 * sin(n));
        }
        o0 = vec4(clamp(vis / uSlices, 0.0, 1.0), -P.z, 0.0, 1.0);
      }`,{...i,uTexel:new Rt,uRadius:.035,uProjY:1,uSlices:3}),this.pBlur=new Ie("depth-blur",`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`,{uSrc:null,uStep:new Rt,uKeep:260}),this.pAir=new Ie("air",vh+li+zi+Nn+`
      uniform float uTime, uSteam, uHaze, uSteps, uAirOn, uStir; uniform vec3 uEye;
      float steamAt(vec3 p) {
        float y = p.y - ${(Ut+.001).toFixed(4)}; if (y < 0.0 || y > 0.24) return 0.0;
        float t = uTime; vec3 q = p; vec2 sway = vec2(sin(y * 19.0 - t * 0.62) + 0.6 * sin(y * 37.0 - t * 1.05 + 1.0), cos(y * 16.0 - t * 0.50) + 0.5 * sin(y * 43.0 - t * 0.9 + 4.0)) * 0.0095 * smoothstep(0.0, 0.11, y) * (0.6 + 4.0 * y); q.xz -= sway;
        float r = length(q.xz), rad = mix(0.044, 0.017, smoothstep(0.0, 0.045, y)) + 0.16 * max(0.0, y - 0.05); float env = exp(-r * r / (rad * rad)) * smoothstep(0.0, 0.014, y) * (1.0 - smoothstep(0.08, 0.235, y)); if (env < 0.004) return 0.0;
        vec3 u = vec3(q.x, y - t * 0.072, q.z) * vec3(62.0, 24.0, 62.0); float tw = y * 26.0 - t * 0.7; u.xz = mat2(cos(tw * 0.35), sin(tw * 0.35), -sin(tw * 0.35), cos(tw * 0.35)) * u.xz; vec3 w = vec3(vnoise(u * 0.7 + 3.0), vnoise(u * 0.7 + 19.0), vnoise(u * 0.7 + 47.0)) - 0.5; float n = fbm(u + w * 2.6);
        float sheet = 1.0 - abs(2.0 * n - 0.94) * 3.6; return env * (pow(max(1e-6, sheet), 2.2) * 1.0 + 0.10 * smoothstep(0.3, 0.7, n));
      }
      float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
      void main() {
        float d = rawZ(vUv); vec3 vp = viewPos(vUv, min(d, 0.9999)); vec3 end = (uCam * vec4(vp, 1.0)).xyz, D = end - uEye; float far = length(D); D /= far; far = min(far, 1.7); float jit = ign(gl_FragCoord.xy), T = 1.0; vec3 L = vec3(0.0); float c = dot(D, SUN_DIR); vec3 sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.0796;
        if (uSteam > 0.001) { // the column above the cup
          vec2 o = uEye.xz, v = D.xz; float R = 0.075, a = dot(v, v) + 1e-6, b = dot(o, v), q = b * b - a * (dot(o, o) - R * R);
          if (q > 0.0) { float s = sqrt(q), t0 = max(0.0, (-b - s) / a), t1 = (-b + s) / a; float y0 = (${Ut.toFixed(4)} - uEye.y) / D.y, y1 = (${(Ut+.24).toFixed(4)} - uEye.y) / D.y; t0 = max(t0, min(y0, y1)); t1 = min(min(t1, max(y0, y1)), far); if (t1 > t0) { float dt = (t1 - t0) / uSteps; for (float i = 0.0; i < uSteps; i++) { vec3 p = uEye + D * (t0 + dt * (i + jit)); float k = steamAt(p) * uSteam * 5.4; if (k > 0.001) { float sv = uSun * windowLight(p) * softOne(p); vec3 l = SUN_E * sv * (0.72 * hg(c, 0.62) + 0.28 * hg(c, -0.15)) + sky; float e = exp(-k * dt); L += T * (1.0 - e) * l; T *= e; } } } }
        }
        if (uAirOn > 0.5) { // dust and moisture in the window light
          float dt = far / 14.0; vec3 s = vec3(0.0); for (float i = 0.0; i < 14.0; i++) { vec3 p = uEye + D * dt * (i + jit); s += SUN_E * uSun * windowLight(p) * softOne(p) * (0.65 + 0.7 * vnoise(p * 13.0 + vec3(uTime * 0.05, -uTime * 0.03, 0.0))); } L += s * dt * uHaze * hg(c, 0.55) * T;
        }
        o0 = vec4(L, T);
      }`.replace("float steamAt",`float softOne(vec3 p) { vec3 q = shadowUv(p); if (uShadowSet.z < 0.5 || any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0; return textureLod(uShadowMap, q.xy, 0.0).x > q.z + 0.002 ? 0.0 : 1.0; }
      float steamAt`),{...i,uTime:0,uSteam:1,uHaze:.013,uSteps:26,uAirOn:1,uStir:0,uEye:new B,uShadowMap:null,uShadowSpan:null,uShadowSet:null,uSun:1,uSH:null});for(let r of["uShadowMap","uShadowSpan","uShadowSet","uSun","uSH"])this.pAir.u[r]=this.pAir.material.uniforms[r]=e[r];this.pApply=new Ie("apply",vh+`uniform sampler2D uSrc, uAO, uAir; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        vec4 a = textureLod(uAir, vUv, 0.0); o0 = vec4(c * m * a.a + a.rgb, z); }`,{...i,uSrc:null,uAO:null,uAir:null,uAOk:.75,uHalf:new Rt});let s="uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }";this.pCoc=new Ie("coc",s+`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec3 s = vec3(0.0); float w = 0.0, c0 = 0.0, near = 0.0; for (int i = 0; i < 4; i++) { vec4 q = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); float c = coc(q.w), k = 1.0 / (1.0 + max(q.r, max(q.g, q.b)) * 0.25); s += q.rgb * k; w += k; c0 += c * 0.25; near = min(near, c); } o0 = vec4(s / w, near < -0.0008 ? near : c0); }`,{uSrc:null,uTexel:new Rt,uLens:new Ft}),this.pBokeh=new Ie("bokeh",yh+`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; float phi = ign2(gl_FragCoord.xy) * 6.2832, mine = abs(c.a); float reach = uMax, tall = float(textureSize(uSrc, 0).y), gap = 6.2832 * reach * tall * tall / uTaps / 1.7;
        for (float i = 1.0; i <= uTaps; i++) { float t = (i - 0.5) / uTaps, area = 2.0 * t, r = t * reach /* closer together near the middle, or a barely blurred bright rim grows hairs */, a = i * 2.39996323 + phi; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, max(0.0, 0.5 * log2(r * gap))); /* each look is as wide as the gap to the next, or a thin bright line shows once per look, as a row of hairs */ float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = area * min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += area * step(r, size); }
        o0 = vec4(s / w, max(smoothstep(0.0009, 0.0026, mine), clamp(fg / uTaps * 5.0, 0.0, 1.0))); }`,{uSrc:null,uAspect:1,uMax:.02,uTaps:56}),this.pTent=new Ie("bokeh-smooth","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec4 s = vec4(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel * 0.8, 0.0) * float((2 - abs(x)) * (2 - abs(y))); o0 = s / 16.0; }",{uSrc:null,uTexel:new Rt}),this.pDown=new Ie("bloom-down",`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`,{uSrc:null,uTexel:new Rt,uFirst:0}),this.pUp=new Ie("bloom-up","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }",{uSrc:null,uTexel:new Rt},{blending:vi}),this.pFinal=new Ie("final",yh+`
      uniform sampler2D uSrc, uBokeh, uBloom; uniform highp sampler3D uLut; uniform vec4 uOn; uniform vec4 uOn2; uniform float uExposure, uSeed, uAspect; uniform vec2 uTexel;
      // Filmic tone curve in the AgX style: mix the channels a little, bend them, unmix. tools/fit-tone.py fitted these numbers to Blender's own AgX view (mean error 0.2 of 255).
      const float K[17] = float[17](0.00001, 0.00083, 0.00447, 0.01379, 0.03910, 0.08479, 0.15003, 0.24525, 0.38260, 0.55054, 0.69443, 0.80376, 0.88491, 0.94508, 0.99011, 1.02099, 1.02192);
      float bend(float x) { float t = clamp(x, 0.0, 1.0) * 16.0; int i = min(int(t), 15); float f = t - float(i), b = K[i], c = K[i + 1], a = i > 0 ? K[i - 1] : 2.0 * b - c, d = i < 15 ? K[i + 2] : 2.0 * c - b; return b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))); }
      vec3 filmic(vec3 v) {
        const mat3 A = mat3(0.735930, 0.081514, 0.069946, 0.209031, 0.810121, 0.126262, 0.055039, 0.108365, 0.803792), B = mat3(1.326814, -0.095331, -0.104852, -0.251724, 1.120458, -0.166260, -0.075091, -0.025127, 1.271112);
        v = (log2(max(A * v, 1e-9)) + 12.0) / 18.0; return clamp(B * vec3(bend(v.r), bend(v.g), bend(v.b)), 0.0, 1.0); // display-encoded
      }
      void main() {
        vec2 uv = vUv; vec4 s = textureLod(uSrc, uv, 0.0); vec3 c = s.rgb;
        if (uOn.x > 0.5) { vec4 b = textureLod(uBokeh, uv, 0.0); c = mix(c, b.rgb, b.a); }
        if (uOn.y > 0.5) c += textureLod(uBloom, uv, 0.0).rgb * 0.024;
        c *= uExposure; vec2 q = (uv - 0.5) * vec2(uAspect, 1.0); if (uOn2.x > 0.5) c *= 1.0 / pow(1.0 + dot(q, q) * 0.30, 2.0);
        c = uOn.z > 0.5 ? filmic(c) : pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); if (uOn.w > 0.5) c = texture(uLut, c * (31.0 / 32.0) + 0.5 / 32.0).rgb;
        float g = ign2(gl_FragCoord.xy + uSeed * 61.7) + ign2(gl_FragCoord.yx * 1.31 + uSeed * 37.1 + 11.0) - 1.0; c += g * (uOn2.y > 0.5 ? 0.013 * (1.0 - 0.6 * c.g) : 0.003); o0 = vec4(c, 1.0);
      }`,{uSrc:null,uBokeh:null,uBloom:null,uLut:this.lut,uOn:new Ft(1,1,1,1),uOn2:new Ft(1,1,0,0),uExposure:1,uSeed:0,uAspect:1,uTexel:new Rt})}resize(t,e){for(let r of this.targets||[])r.dispose();let i=Math.max(1,t>>1),s=Math.max(1,e>>1);this.w=t,this.h=e,this.hw=i,this.hh=s,this.ao=je(i,s),this.ao2=je(i,s),this.air=je(i,s),this.air2=je(i,s),this.main=je(t,e),this.coc=je(i,s,{mip:!0}),this.bokeh=je(i,s),this.bokeh2=je(i,s),this.mips=[];for(let r=0,o=i,a=s;r<6&&Math.min(o,a)>6;r++,o>>=1,a>>=1)this.mips.push(je(o,a));this.targets=[this.ao,this.ao2,this.air,this.air2,this.main,this.coc,this.bokeh,this.bokeh2,...this.mips]}run(t,e,i,{time:s,steam:r,out:o=null,taps:a=56,airSteps:l=26,slices:c=3}){let h=this.renderer,f=this.on,u=this.w/this.h,p=[i.near,i.far];for(let g of[this.pAO,this.pAir,this.pApply])g.u.uDepth.value=e,g.u.uInvProj.value.copy(i.projectionMatrixInverse),g.u.uCam.value.copy(i.matrixWorld),g.u.uNF.value.set(...p);if(f.ao&&(this.pAO.u.uTexel.value.set(1/this.w,1/this.h),this.pAO.set({uProjY:.5/Math.tan(i.fov*Math.PI/360),uSlices:c}).render(h,this.ao),this.pBlur.set({uKeep:260}),this.pBlur.u.uStep.value.set(1/this.hw,0),this.pBlur.set({uSrc:this.ao.texture}).render(h,this.ao2),this.pBlur.u.uStep.value.set(0,1/this.hh),this.pBlur.set({uSrc:this.ao2.texture}).render(h,this.ao)),this.pAir.u.uEye.value.setFromMatrixPosition(i.matrixWorld),this.pAir.set({uTime:s,uSteam:f.steam===!1?0:r,uAirOn:f.fog?1:0,uSteps:l}).render(h,this.air),this.pBlur.set({uKeep:0,uSrc:this.air.texture}),this.pBlur.u.uStep.value.set(.75/this.hw,0),this.pBlur.render(h,this.air2),this.pBlur.u.uStep.value.set(0,.75/this.hh),this.pBlur.set({uSrc:this.air2.texture}).render(h,this.air),this.pApply.u.uHalf.value.set(1/this.hw,1/this.hh),this.pApply.set({uSrc:t,uAO:this.ao.texture,uAir:this.air.texture,uAOk:f.ao?.75:0}).render(h,this.main),f.dof){let g=.012/Math.tan(i.fov*Math.PI/360),d=g*g/(this.aperture*Math.max(.02,this.focus-g))/.024*.5,m=.021;this.pCoc.u.uLens.value.set(d,this.focus,m,0),this.pCoc.u.uTexel.value.set(1/this.w,1/this.h),this.pCoc.set({uSrc:this.main.texture}).render(h,this.coc),this.pBokeh.set({uSrc:this.coc.texture,uAspect:u,uMax:m,uTaps:a}).render(h,this.bokeh2),this.pTent.u.uTexel.value.set(1/this.hw,1/this.hh),this.pTent.set({uSrc:this.bokeh2.texture}).render(h,this.bokeh)}if(f.bloom){let g=this.main;this.mips.forEach((d,m)=>{this.pDown.u.uTexel.value.set(1/g.width,1/g.height),this.pDown.set({uSrc:g.texture,uFirst:m?0:1}).render(h,d),g=d});for(let d=this.mips.length-1;d>0;d--)this.pUp.u.uTexel.value.set(1/this.mips[d].width,1/this.mips[d].height),this.pUp.set({uSrc:this.mips[d].texture}).render(h,this.mips[d-1])}let A=this.pFinal.u;A.uOn.value.set(f.dof?1:0,f.bloom?1:0,f.tone?1:0,f.grade?1:0),A.uOn2.value.set(f.grain?1:0,f.grain?1:0,0,0),this.pFinal.set({uSrc:this.main.texture,uBokeh:this.bokeh.texture,uBloom:this.mips[0].texture,uExposure:this.exposure,uSeed:f.grain?s*60%64|0:0,uAspect:u}).render(h,o),h.setRenderTarget(null)}};var xc={low:{label:"Low",scale:.8,maxPx:75e4,msaa:0,liquid:"low",shadow:1024,taps:8,steps:12,air:12,slices:2,bokeh:24,mirror:0,tableMirror:0,post:{ao:!1,dof:!1,fog:!0,bloom:!0}},medium:{label:"Medium",scale:1,maxPx:14e5,msaa:4,liquid:"medium",shadow:1536,taps:12,steps:16,air:18,slices:2,bokeh:36,mirror:.4,tableMirror:0,post:{ao:!0,dof:!0,fog:!0,bloom:!0}},high:{label:"High",scale:1,maxPx:24e5,msaa:4,liquid:"high",shadow:2048,taps:28,steps:22,air:26,slices:3,bokeh:56,mirror:.5,tableMirror:.5,post:{ao:!0,dof:!0,fog:!0,bloom:!0}},ultra:{label:"Ultra",scale:2,maxPx:83e5,msaa:4,liquid:"ultra",shadow:4096,taps:32,steps:30,air:40,slices:4,bokeh:90,mirror:.75,tableMirror:.6,post:{ao:!0,dof:!0,fog:!0,bloom:!0}}},_h=["low","medium","high","ultra"];function Zf(n,t){let e=n.getExtension("WEBGL_debug_renderer_info"),i=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):"");return/swiftshader|llvmpipe|software|basic render/i.test(i)?"low":t||Math.min(screen.width,screen.height)<700?/apple/i.test(i)&&Math.min(screen.width,screen.height)>=700?"medium":"low":/intel|uhd|iris|mali|adreno|powervr/i.test(i)?"medium":"high"}var gc=class{constructor(){this.reset()}reset(){this.t=[],this.sum=0,this.cool=1}tick(t){if(this.off)return 0;if(t>1.5)return this.reset(),0;if((this.cool-=t)>0||(this.t.push(t),this.sum+=t,this.t.length<90&&(this.sum<1.5||this.t.length<9)))return 0;let e=[...this.t].sort((s,r)=>s-r),i=e[e.length>>1];return this.t.length=this.sum=0,this.mid=i,i>1/44?(this.cool=1,i>1/22?-2:-1):0}};var Kf=(n,t,e,i=.012)=>Math.log(1/i)/(.34*Math.sqrt(e/(t*n*n*n)));function $f(n,t,e,i,s,r){let o=t[1],a=(o+Math.sqrt(Math.max(0,o*o+2*Fn*(n[1]-s))))/Fn,l=Math.hypot(t[0],t[1],t[2]);for(let c=0;c<i;c++){let h=a*c/(i-1),f=Math.hypot(t[0],o-Fn*h,t[2]);r[c*4]=n[0]+t[0]*h,r[c*4+1]=n[1]+o*h-.5*Fn*h*h,r[c*4+2]=n[2]+t[2]*h,r[c*4+3]=e*Math.sqrt(l/f)}return{time:a,across:Math.hypot(t[0],t[2])*a,speed:Math.hypot(t[0],o-Fn*a,t[2]),vy:o-Fn*a}}var vc=class{constructor(t=160){this.max=t,this.n=0,this.d=new Float32Array(t*8)}add(t,e,i,s,r,o,a,l){this.n>=this.max||this.d.set([t,e,i,s,r,o,a,l],this.n++*8)}step(t,e){let i=this.d,s=0;for(let r=0;r<this.n;r++){let o=r*8,a=i[o+3],l=Math.hypot(i[o+4],i[o+5],i[o+6]),c=.5*1.2*.6*l/(990*4/3*a);i[o+4]-=i[o+4]*c*t,i[o+5]-=(Fn+i[o+5]*c)*t,i[o+6]-=i[o+6]*c*t;let h=i[o+1];if(i[o]+=i[o+4]*t,i[o+1]+=i[o+5]*t,i[o+2]+=i[o+6]*t,Math.hypot(i[o],i[o+2])<nt.R&&h>=Ut&&i[o+1]<Ut){e(i[o],i[o+2],a,i[o+5],i[o+7],"cup");continue}if(i[o+1]<a){e(i[o],i[o+2],a,i[o+5],i[o+7],"table");continue}s!==r&&i.copyWithin(s*8,o,o+8),s++}this.n=s}},yc=class{constructor(t=260,e=Math.random){this.max=t,this.rnd=e,this.n=0,this.d=new Float32Array(t*4),this.life=new Float32Array(t)}add(t,e,i,s){this.n>=this.max&&(this.n--,this.d.copyWithin(0,4,this.max*4),this.life.copyWithin(0,1)),this.d.set([t,e,i,0],this.n*4),this.life[this.n++]=s}_merge(t){let e=this.d;for(let i=0;i<this.n;i++)for(let s=i+1;s<this.n;s++){let r=i*4,o=s*4,a=e[r+2],l=e[o+2];if(Math.abs(e[r]-e[o])>a+l||Math.hypot(e[r]-e[o],e[r+1]-e[o+1])>(a+l)*1.02||this.rnd()>t*.4)continue;let c=a**3+l**3;if(c>58e-10)continue;let h=l**3/c;e[r]+=(e[o]-e[r])*h,e[r+1]+=(e[o+1]-e[r+1])*h,e[r+2]=Math.cbrt(c),this.life[i]=Math.max(this.life[i],this.life[s]),this.life[s]=0}}step(t,e){this._merge(t);let i=this.d,s=[0,0],r=.008,o=new Map,a=0;for(let l=0;l<this.n;l++){let c=Math.floor(i[l*4]/r)*4096+Math.floor(i[l*4+1]/r),h=o.get(c);h||o.set(c,h=[]),h.push(l)}for(let l=0;l<this.n;l++){let c=l*4;e(i[c],i[c+1],s);let h=0,f=0,u=Math.floor(i[c]/r),p=Math.floor(i[c+1]/r);for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){let _=o.get((u+y)*4096+p+b);if(_)for(let M of _){if(M===l)continue;let S=i[M*4]-i[c],T=i[M*4+1]-i[c+1],x=Math.hypot(S,T)||1e-6,E=x-(i[c+2]+i[M*4+2]),R=E>0?.0065*Math.exp(-E/.0023):Math.max(-.05,E*22);h+=S/x*R,f+=T/x*R}}let A=Math.hypot(i[c],i[c+1]),g=nt.R-i[c+2]-A;if(g<.012){let y=.008*Math.exp(-Math.max(0,g)/.0023);h+=i[c]/A*y,f+=i[c+1]/A*y}i[c]+=(s[0]+h)*t,i[c+1]+=(s[1]+f)*t;let d=Math.hypot(i[c],i[c+1]),m=nt.R-i[c+2];d>m&&(i[c]*=m/d,i[c+1]*=m/d)}for(let l=0;l<this.n;l++)this.life[l]-=t,!(this.life[l]<=0)&&(a!==l&&(i.copyWithin(a*4,l*4,l*4+4),this.life[a]=this.life[l]),i[a*4+3]=Math.min(1,this.life[a]*6),a++);this.n=a}};var _c=.0032,hs=Math.ceil(.112/_c),td=n=>Math.min(hs-1,Math.max(0,Math.floor((n+.056)/_c))),Sc=class{constructor(t=700,e=Math.random){this.max=t,this.rnd=e,this.n=0,this.d=new Float32Array(t*7),this.head=new Int16Array(hs*hs),this.next=new Int16Array(t),this.pull=new Float32Array(t*5),this.gone=[]}add(t,e,i){this.n>=this.max&&(this.gone.push([this.d[0],this.d[1],this.d[2]]),this.n--,this.d.copyWithin(0,7,this.max*7)),this.d.set([t,e,i,0,0,0,this.rnd()],this.n++*7)}step(t,e,i,s){let r=this.d,o=this.n,{head:a,next:l,pull:c}=this,h=[0,0,0,0];if(!o)return;a.fill(-1),c.fill(0,0,o*5);for(let u=0;u<o;u++){let p=u*7,A=u*5,g=r[p],d=r[p+1],m=r[p+2],y=td(g),b=td(d),_=Math.min(hs-1,b+1),M=Math.max(0,y-1),S=Math.min(hs-1,y+1);for(let x=Math.max(0,b-1);x<=_;x++)for(let E=M;E<=S;E++)for(let R=a[x*hs+E];R>=0;R=l[R]){let L=R*7,N=r[L]-g,z=r[L+1]-d,P=N*N+z*z;if(P>_c*_c)continue;let H=Math.sqrt(P)||1e-6,Q=H-.86*(m+r[L+2]),V=Q/.0011,Z=(Q>0?.01/(1+V+.5*V*V+.1667*V*V*V):Math.max(-.05,Q*24))/H,X=R*5;c[A]+=N*Z,c[A+1]+=z*Z,c[X]-=N*Z,c[X+1]-=z*Z,Q<5e-4&&(c[A+2]+=r[L+4],c[A+3]+=r[L+5],c[A+4]++,c[X+2]+=r[p+4],c[X+3]+=r[p+5],c[X+4]++)}let T=b*hs+y;l[u]=a[T],a[T]=u}for(let u=0;u<o;u++){let p=u*7,A=u*5,g=r[p],d=r[p+1],m=r[p+2],y=c[A+4],b=c[A],_=c[A+1];e(g,d,h);let M=Math.sqrt(b*b+_*_);M>.05&&(b*=.05/M,_*=.05/M);let S=y?.78*Math.min(1,y/3):0,T=h[0]*(1-S)+(y?c[A+2]/y:0)*S,x=h[1]*(1-S)+(y?c[A+3]/y:0)*S,E=Math.sqrt((h[0]-T)**2+(h[1]-x)**2),R=i*(.4+1.2*r[p+6])+9*E+.9*Math.max(0,Math.sqrt(h[0]*h[0]+h[1]*h[1])-.04);if(s){let z=Math.sqrt((g-s.x)**2+(d-s.z)**2);z<.0075&&(R+=1.6),z<.0036+m&&(b+=(g-s.x)/(z||1e-6)*.12,_+=(d-s.z)/(z||1e-6)*.12)}r[p+3]+=R*t,r[p+4]=T,r[p+5]=x,r[p]+=(T+b)*t,r[p+1]+=(x+_)*t;let L=Math.sqrt(r[p]*r[p]+r[p+1]*r[p+1]),N=nt.R-.7*m;L>N&&(r[p]*=N/L,r[p+1]*=N/L)}let f=0;for(let u=0;u<o;u++){if(r[u*7+3]>=1){this.gone.push([r[u*7],r[u*7+1],r[u*7+2]]);continue}f!==u&&r.copyWithin(f*7,u*7,u*7+7),f++}this.n=f}};var Sh=.016666666666666666,wc=class{constructor(){this.acc=0,this.reset()}reset(){this.room=void 0,this.n=this.sum=this.before=this.free=0}steps(t,e,i){this.room=this._room(t,e,i),this.acc=Math.min(this.acc+t,(Math.floor(this.room)+.01)*Sh);let s=this.acc/Sh,r=Math.abs(s-1)<.75?1:Math.max(0,Math.round(s));return this.acc-=r*Sh,r}_room(t,e,i){let s=this.room??i;if(this.free>0)return this.free--,i;if(s>=i-.5&&(this.before=this.before?this.before+(e-this.before)*.2:e),s>3.6)this.n=this.sum=0;else if(this.sum+=e,++this.n===12){let r=this.sum/12;if(this.n=this.sum=0,r>.14&&r>.75*this.before)return this.free=600,i}return t>.149?Math.max(3,s-2):Math.min(i,s+.1)}};var Mc=class{constructor(){this.room=21,this.set("hot")}set(t){this.state=t,this.T=t==="hot"?78:5}step(t,e=1){this.T+=(this.room-this.T)*(1-Math.exp(-t*e/1500))}addCream(t,e=320){this.T+=(6-this.T)*t/(e+t)}get steam(){let t=e=>6.112*Math.exp(17.62*e/(243.12+e));return Math.max(0,(t(this.T)-t(this.room))/(t(78)-t(21)))}get skin(){return Math.max(0,(this.T-this.room)/57)}};var ir=.0032,wh=.007,us=nt.DEPTH-wh,Xr=nt.INNER_H-nt.DEPTH,ed=(n,t)=>{let e=Math.hypot(n[0],n[1]);return e>t?[n[0]*t/e,n[1]*t/e]:n};function id(n){let t=.3+n.x*5+n.vx*.16,e=.42+n.z*4+n.vz*.16,i=Math.min(1,Math.max(0,(n.in-.5)/.5)),s=.088*(1-i*i*(3-2*i)),r=ed([n.x-t*us,n.z-e*us],Oi(wh)-ir-.003),o=ed([n.x+t*Xr,n.z+e*Xr],nt.RIM_R-ir-.0012),a=[o[0]-r[0],us+Xr,o[1]-r[1]],l=Math.hypot(...a),c=a.map(h=>h/l);return{tip:[r[0]+c[0]*s,nt.FLOOR_Y+wh+c[1]*s,r[1]+c[2]*s],dir:c,x:r[0]+a[0]*us/(us+Xr),z:r[1]+a[2]*us/(us+Xr)}}var $t=1/60,nn=nt.R,zn=Le.jug.park,Qr=(n,t,e)=>Math.min(e,Math.max(t,n)),bx=n=>n*n*(3-2*n),Ex=48,nd=56,Mh=6,nr=(...n)=>n.every(Number.isFinite),sr=new B(.036,.087,0),sd=[[-.048,.047,0],[-.04,.033,0]];for(let[n,t]of[[.0255,0],[.0318,.008],[.0322,.018],[.0312,.032],[.0272,.047],[.0232,.058]])for(let e=0;e<16;e++)sd.push([n*Math.cos(e*Math.PI/8),t,n*Math.sin(e*Math.PI/8)]);var Tx={coffee:[.0174,4e-4],water:[.019,.001],honey:[-.27,0],cream:[.01,0]},Cx={hot:28,chilled:83},bh={coffee:.75,water:.25,honey:1,cream:.95},rr=class{static prepare(t,e,i){let s=new Gr(t.getContext(),{tier:e.liquid,liquid:$a.coffee,film:bh.coffee,lazy:!0});return s.from(i.drink),t.resetState(),s}constructor(t,e,i){this.renderer=t,this.liquid="coffee",this.heat=new Mc,this.rnd=Math.random,this.clock=0,this.pace=new wc,this.frame=0,this.events=[],this.drink=i||new Gr(t.getContext(),{tier:e.liquid,liquid:$a.coffee,film:bh.coffee,lazy:!0}),this.drink.g.onEnd=()=>t.resetState(),t.resetState(),this.sub=Math.max(1,Math.round($t/this.drink.flow.dt)),this.drops=new vc(160),this.bubbles=new yc(260),this.clumps=new Sc(e.liquid==="high"||e.liquid==="ultra"?740:e.liquid==="medium"?520:320),this.spots=Array.from({length:12},()=>({x:0,z:0,r:0,a:0,kind:1})),this.spot=0,this.rod={x:.024,z:.03,vx:0,vz:0,in:0,tx:.024,tz:.03,held:!1,tilt:0},this.rebound=[],this.jug={t:0,tilt:0,x:.012,z:-.006,tx:.012,tz:-.006,on:!1,head:0,tail:1,flowing:0,rate:0,used:0,out:.026,shut:!1,pos:new B(...zn),swing:0},this.path=new Float32Array(256),this.nudge={x:0,z:0,vx:0,vz:0},this.shoves=[],this.creamMl=0,this.wet=0,this.pourKind="cream",this.setLiquid("coffee")}get activity(){return this.drink.activity}setLiquid(t){this.liquid=t,this.pourKind=t==="cream"?"espresso":"cream",this.props=$a[t],this._thermal(!0),this.reset()}adopt(t){for(let e of["liquid","pourKind","props","heat","clock","frame","events","drops","bubbles","clumps","spots","spot","rod","rebound","jug","path","jet","nudge","shoves","pace","jolt","prong","at","hang","thread","strand","creamMl","brew","powder","wet","leaves","tilt","yaw","fill","breakup","each","hit"])this[e]=t[e];this._thermal(!0),this.drink.adopt(t.drink),this.sunk=(t.sunk||0)*(t.drink.flow.h/this.drink.flow.h)**3}setHeat(t){this.heat.set(t),this._thermal(!0)}_thermal(t){let e=this.heat.state==="hot",i=this.drink,s=this.liquid;t&&i.setLiquid({...this.props,nu:this.props.nu*(e?1:s==="honey"?3:2.9)},bh[s],{weight:Tx[s],heat:-56e-5}),i.pourHeat=s==="cream"?Cx[e?"hot":"chilled"]:e?6-this.heat.T:0,i.cooling=e&&s!=="honey"?.55*this.heat.skin:0,i.mist=e&&s==="coffee"?.85*Math.min(1,this.heat.steam*1.2):0,i.soak=e?.012:.004}reset(){this.drink.reset(),this.bubbles.n=this.clumps.n=0,this.clumps.gone.length=0,this.drops.n=0,this.creamMl=this.brew=this.powder=0,this.rebound.length=0,Object.assign(this.jug,{on:!1,head:0,tail:1,flowing:0,used:0,shut:!0}),Object.assign(this.nudge,{x:0,z:0,vx:0,vz:0}),this.shoves=[],this.jolt=this.prong=this.thread=null,this.hang=0,this.leaves=[],this.wet=0,this.hit=null,this.sunk=0;let t=this.heat.state;this.heat.set(t),this._thermal(),this.liquid==="coffee"&&this._crema()}_crema(){for(let t=0;t<26;t++){let e=this.rnd()*6.2832,i=nn*(.9+.07*this.rnd());this.bubbles.add(Math.cos(e)*i,Math.sin(e)*i,4e-4+9e-4*this.rnd()**2,25+90*this.rnd())}}get poured(){let t=this.drink.flow;return t.volume*t.h**3*1e6}stirTo(t,e){if(!nr(t,e))return;let i=Math.hypot(t,e),s=nn*.8;i>s&&(t*=s/i,e*=s/i),this.rod.tx=t,this.rod.tz=e,this.rod.held=!0}stirEnd(){this.rod.held=!1}pourAt(t,e,i){if(!nr(t,e))return;let s=Math.hypot(t,e),r=nn*.72;s>r&&(t*=r/s,e*=r/s),this.jug.tx=t,this.jug.tz=e,this.jug.on=i}cocoa(t,e,i=1){if(nr(t,e,i))for(let s=0;s<3;s++){let r=this.rnd()*6.2832,o=.009*Math.sqrt(this.rnd()),a=t+Math.cos(r)*o,l=e+Math.sin(r)*o;if(!(Math.hypot(a,l)>nn*.96)){this.drink.sift({x:a,z:l,r:.004+.003*this.rnd(),amount:.035*i})&&(this.powder+=77e-6*i);for(let c=0;c<2;c++){let h=this.rnd()*6.2832,f=.0045*Math.sqrt(-Math.log(1-.95*this.rnd())),u=a+Math.cos(h)*f,p=l+Math.sin(h)*f;this.rnd()<.85*i&&Math.hypot(u,p)<nn*.95&&this.clumps.add(u,p,34e-5+92e-5*this.rnd()**2.2)}}}}dropTea(t,e){nr(t,e)&&(this.drink.dropLeaves(t,e),this.leaves.push({age:0}),this.leaves.length>4&&this.leaves.shift(),this.events.push(["tea"]))}tap(t,e){nr(t,e)&&this.poured<nd&&this.drops.add(t,ri+.09,e,.0021,0,0,0,0)}bump(t,e){nr(t,e)&&this.shoves.push({t:0,ax:t,az:e})}advance(t){let e=this.pace.steps(t,this.took??t,this.sub>2?6:9);return e&&this.step(e),e}step(t=1){for(let e=0;e<t;e++)this.each?.(),this._tick(),this.drink.move(this.sub,i=>this._drive((i+1)/this.sub)),e%4===3&&e+1<t&&this.drink.carry();this.drink.carry(),this.solves=(this.solves||0)+1}_drive(t){let e=this.drink.flow,i=e.dt,s=this.prong,r=this.hit;if(s){let o=l=>[l[0]+(l[3]-l[0])*t,l[1]+(l[4]-l[1])*t,l[2]+(l[5]-l[2])*t],a=l=>[(l[3]-l[0])/$t,(l[4]-l[1])/$t,(l[5]-l[2])/$t];e.solid(0,{a:o(s.a),b:o(s.b),r:ir,va:a(s.a),vb:a(s.b)})}else e.solid(0,null);r?e.stream(r):e.solid(1,null),this.jolt&&(e.shake[0]-=this.jolt[0]*i,e.shake[2]-=this.jolt[1]*i)}_tick(){this.clock+=$t,this.heat.step($t,6),++this.frame%30===0&&this._thermal(),this._rod(),this._jug(),this._cup(),this._brew(),this.bubbles.step($t,(t,e,i)=>this.drink.sample(t,e,i)),this._cocoa();for(let t=this.rebound.length-1;t>=0;t--){let e=this.rebound[t];(e.t-=$t)<=0&&(this.drops.add(e.x,Ut+.0092,e.z,.00125,(this.rnd()-.5)*.03,e.v,(this.rnd()-.5)*.03,e.kind),this.drink.flow.volume-=4.18879*.00125**3/this.drink.flow.h**3,this.rebound.splice(t,1))}this.drops.step($t,(t,e,i,s,r,o)=>this._land(t,e,i,s,r,o));for(let t of this.spots)t.a>0&&(t.a=Math.max(0,t.a-$t/240));if(this.frame%4===0){let t=0;for(let e=0;e<16;e++)t=Math.max(t,this.drink.heightAt(nn*.96*Math.cos(e*.3927),nn*.96*Math.sin(e*.3927)));this.wet=Math.max(this.wet-$t*24e-5,Math.min(.0095,t+2e-4))}}_rod(){let t=this.rod;t.in=Qr(t.in+(t.held?$t/.3:-$t/(this.liquid==="honey"?1.7:.85)),0,1);let e=this.prong;if(this.prong=null,this._drip(),t.in<=0){t.vx=t.vz=0,t.x=t.tx,t.z=t.tz,this._pose(),this._sink(0);return}let i=26,s=(t.tx-t.x)*i*i-2*i*t.vx,r=(t.tz-t.z)*i*i-2*i*t.vz;t.vx+=s*$t,t.vz+=r*$t;let o=Math.hypot(t.vx,t.vz),a=.62;o>a&&(t.vx*=a/o,t.vz*=a/o),t.x+=t.vx*$t,t.z+=t.vz*$t;let l=Math.hypot(t.x,t.z),c=nn*.82;l>c&&(t.x*=c/l,t.z*=c/l);let h=this._pose(),f=Ut-h.tip[1];if(f<-.004){e&&!t.held&&(this.liquid==="honey"?(this.thread={t:0,tail:0},this._drip()):this.hang=.075),this._sink(0);return}let u=Math.max(.03,(f+.018)/h.dir[1]),p=h.tip,A=p.map((d,m)=>d+h.dir[m]*u),g=e||{a:[0,0,0,...p],b:[0,0,0,...A]};this.prong={a:[g.a[3],g.a[4],g.a[5],...p],b:[g.b[3],g.b[4],g.b[5],...A]},this._sink(Math.max(0,f)/h.dir[1]),o>.45&&this.rnd()<(o-.42)*1.2&&this.bubbles.add(t.x-t.vx/o*.004+(this.rnd()-.5)*.003,t.z-t.vz/o*.004+(this.rnd()-.5)*.003,4e-4+8e-4*this.rnd()**2,1.5+6*this.rnd())}_drip(){let t=this.at?.tip;if(!t)return;let e=Math.hypot(t[0],t[2])<nn*.9&&this.rod.in>.5;if(this.hang>0&&(this.hang-=$t)<=0&&e&&t[1]>Ut+.006){let c=this.drink.flow;this.drops.add(t[0],t[1]-.001,t[2],.00148,0,0,0,Math.min(.5,7*this.creamMl/(mn+this.poured))),c.volume-=4.18879*.00148**3/c.h**3}let i=this.thread;if(!i)return;i.t+=$t;let s=this.strand||(this.strand=new Float32Array(256));if(i.tail>0||!e||i.t>1.1){if(i.tail+=$t/.13,i.tail>=1){this.thread=null;return}}else i.at=[...t];let r=i.at,o=Ut-5e-4,a=16e-5+.0013*Math.exp(-i.t/.22);for(let l=0;l<64;l++){let c=l/63;s[l*4]=r[0],s[l*4+1]=r[1]+.001+(o-r[1]-.001)*c,s[l*4+2]=r[2],s[l*4+3]=a+.0014*Math.exp(-c*14)+.0016*Math.exp(-(1-c)*16)*Math.exp(-i.t/.5)}}_sink(t){let e=this.drink.flow,i=Math.PI*ir*ir*t/e.h**3;e.volume+=i-(this.sunk||0),this.sunk=i}_pose(){return this.at=id(this.rod)}_jug(){let t=this.jug,e=1-Math.exp(-$t*9);t.x+=(t.tx-t.x)*e,t.z+=(t.tz-t.z)*e;let i=t.on?1:0;t.t=Qr(t.t+(i?$t/.75:t.tail<1?0:-$t/.95),0,1);let s=bx(t.t);t.shut&&t.tilt<.7&&(t.shut=!1);let r=t.used>=Ex||this.poured>nd,o=t.on&&!t.shut&&!r&&t.t>.72?1:0;this.full=r&&t.on,t.tilt+=(o-t.tilt)*(1-Math.exp(-$t*(o?4.2:6.5)));let a=this.fill=Math.max(.036,.07-t.used/2640),l=Math.atan2(sr.y-a,sr.x);this.tilt=t.tilt*(l/.8+.1)+s*.05;let c=this.yaw=Math.PI*0+.52*s+(1-s)*Math.atan2(zn[2],-zn[0]),h=Math.cos(this.tilt),f=Math.sin(this.tilt),u=sr.x*h+sr.y*f,p=-sr.x*f+sr.y*h,A=t.out,g=Ut+.066,d=t.x-A*Math.cos(c),m=t.z+A*Math.sin(c),y=t.pos,b=Math.sin(s*Math.PI)*.045;if(y.set(zn[0]+(d-u*Math.cos(c)-zn[0])*s,zn[1]+(g-p)*s+b,zn[2]+(m+u*Math.sin(c)-zn[2])*s),t.e=s,s>0){let L=Math.cos(c),N=Math.sin(c),z=0;for(let[P,H,Q]of sd){let V=P*h+H*f,Z=y.x+V*L+Q*N,X=y.z-V*N+Q*L;z=Math.max(z,ri+.006-3*Math.max(0,Math.hypot(Z,X)-nt.RIM_R-.01)-(y.y-P*f+H*h))}y.y+=z}t.level=y.y+Math.min(a*h,p-4e-4);let _=[y.x+u*Math.cos(c),y.y+p,y.z-u*Math.sin(c)],M=t.shut?0:Qr((t.tilt-.8)/.16,0,1);t.rate=M;let S=.2+.13*M,T=.0014+.0017*M,x=$f(_,[Math.cos(c)*S,-.12,-Math.sin(c)*S],T,64,Ut-5e-4,this.path);this.jet=x,t.out+=(x.across-t.out)*(1-Math.exp(-$t*6));let E=$t/x.time;M>.02?(t.flowing||(t.flowing=1,t.head=0,t.tail=0),t.head=Math.min(1,t.head+E)):t.flowing&&(t.tail=Math.min(1,t.tail+E),t.head=Math.min(1,t.head+E),t.tail>=1&&(t.flowing=0,t.tail=1,this.rnd()<.9&&this.drops.add(_[0],_[1],_[2],.0016,0,0,0,1)));let R=t.flowing&&t.head>=1&&t.tail<1;if(this.hit=null,this.breakup=Qr(x.time/Kf(T,1010,.045),0,1.4),R){let N=this.path[252],z=this.path[254],P=this.path[255],H=-x.vy,Q=Math.PI*T*T*Math.hypot(S,.12),V=Q*$t*1e6;if(t.used+=V,t.hit=[N,z,P,H],Math.hypot(N,z)<nn*.97){let Z=this.drink,X=Ut+Z.heightAt(N,z),K=Math.cos(c)*S,et=-Math.sin(c)*S;this.hit={x:N,z,y:X,r:P,v:H,flow:Q,vx:K,vz:et,lx:-K/H*6*Z.flow.h,lz:-et/H*6*Z.flow.h},this.heat.addCream(V,mn+this.poured),this.creamMl+=V,Z.cream+=V;let bt=Math.max(P,.9*Z.flow.h)+.35*Z.flow.h;if(Z.add({x:N,z,d:.001,tall:.004,r:bt,amount:1}),this.rnd()<.2){let vt=this.rnd()*6.2832,te=5e-4+.0021*this.rnd()**2.8,Gt=P+te+.004*this.rnd();this.bubbles.add(N+Gt*Math.cos(vt),z+Gt*Math.sin(vt),te,te>.0014?.6+4*this.rnd():2+16*this.rnd())}}}}_cocoa(){let t=this.clumps,e=this.prong&&this.at;t.step($t,(i,s,r)=>this.drink.sample(i,s,r),this.heat.state==="hot"?.014:.004,e&&this.rod.in>.9?e:null);for(let i=0;i<2&&t.gone.length;i++){let[s,r,o]=t.gone.pop(),a=.0024+o,l=.0012,c=Math.PI*a*a*2*l+5.568*a**3,h=.42*(o/7e-4)**3*.25;this.powder+=h/(mn+this.poured),this.drink.add({x:s,z:r,d:.0025,tall:l,r:a,amount:-Math.min(3,h/(c*1e6)),soft:!0})}}_brew(){let t=this.leaves;if(!t.length)return;let e=0;for(let i of t)i.age+=$t,e+=.1*(this.heat.state==="hot"?1:.25)*Math.min(1,i.age/1.5)*Math.exp(-i.age/26)/26*$t;this.brew+=e,this.drink.seep+=e*mn/.6}_cup(){let t=this.nudge,e=0,i=0;for(let l of this.shoves){let c=(1-Math.cos(2*Math.PI*(l.t+.5)/Mh))/Mh/$t;e+=l.ax*c,i+=l.az*c,l.t++}if(this.shoves.length)this.shoves=this.shoves.filter(l=>l.t<Mh);else if(Math.abs(t.vx)+Math.abs(t.vz)+Math.abs(t.x)+Math.abs(t.z)<1e-5){t.x=t.z=t.vx=t.vz=0,this.jolt=null;return}let s=24,r=.55,o=e-s*s*t.x-2*r*s*t.vx,a=i-s*s*t.z-2*r*s*t.vz;t.vx+=o*$t,t.vz+=a*$t,t.x+=t.vx*$t,t.z+=t.vz*$t,this.jolt=[o,a]}_land(t,e,i,s,r,o){if(o==="cup"){let c=this.drink,h=-s,f=4.18879*i**3;i>6e-4&&(c.flow.drops.push({x:t,z:e,r:i,v:h,vx:0,vz:0,y:c.heightAt(t,e),kind:r}),r>.9&&(this.creamMl+=f*1e6,c.cream+=f*1e6,c.add({x:t,z:e,d:.0022,tall:.0015,r:i*1.7,amount:Math.min(1,154*i),soft:!1}))),i>.0015&&h>1&&this.liquid!=="honey"&&(this.rebound.push({t:.072,x:t,z:e,v:.1,kind:r*.8}),this.rnd()<.12&&this.bubbles.add(t,e,i*.7,1+3*this.rnd())),this.events.push([i>.0019&&h>.9?"tap":"plip",h*i*1e3]);return}if(Math.hypot(t,e)<.083)return;let l=this.spots[this.spot++%12];l.x=t,l.z=e,l.r=Qr(i*2.6,.0012,.006),l.a=1,l.kind=r}dispose(){this.drink.dispose()}};var Ot={solid:0,shadow:1,mirror:2,table:3,drink:4,far:5,near:6,glow:7},Rx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+n)),i.decoding="async",i.src=n}),fs=[["hdri","Room light (HDRI)","light"],["shadows","Soft sun shadows","light"],["ao","Ambient occlusion","light"],["gi","Baked bounce light","light"],["sss","Subsurface scattering","surface"],["rim","Fresnel edges","surface"],["normals","Normal maps","surface"],["noise","Procedural detail","surface"],["decals","Decals","surface"],["caustics","Caustics","light"],["mirror","Planar reflections","light"],["ripples","Gerstner ripples","motion"],["wind","Breeze","motion"],["particles","Particles","motion"],["steam","Steam","motion"],["fog","Light shaft","camera"],["dof","Depth of field","camera"],["bloom","Bloom","camera"],["tone","Filmic tone curve","camera"],["grade","Color grade","camera"],["damping","Camera damping","camera"]],bc=class n{static async load(t,e,i,s=()=>{}){let r=0,o=["scene",i==="low"?"room-small":"room","walnut-color","walnut-detail","linen-color","linen-detail","lm-table","lm-table-jug","lm-objects","photons","mark"],a=h=>h.then(f=>(s(++r/(o.length+1)),f)),l=await Promise.all(o.map(h=>a(h==="scene"?fetch(e.scene).then(f=>{if(!f.ok)throw new Error("Could not load the scene");return f.arrayBuffer()}):Rx(e[h])))),c=new n(t,l,e.range,i);return await c.warm(),c}constructor(t,[e,i,s,r,o,a,l,c,h,f,u],p,A){let g=this.renderer=new Qa({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});g.setPixelRatio(1),g.autoClear=!1,g.info.autoReset=!1,g.toneMapping=yi,g.outputColorSpace=Xn,g.debug.onShaderError=(y,b,_,M)=>{this.shaderError=(y.getProgramInfoLog(b)+`
`+y.getShaderInfoLog(_)+`
`+y.getShaderInfoLog(M)).slice(0,1500),console.error("Shader Error "+this.shaderError)},this.images={room:i},this.room=ch(g,i),this.on=Object.fromEntries(fs.map(([y])=>[y,!0])),this.time=0,this.cupKind="ceramic";let d=(y,{srgb:b=!1,wrap:_=!1,aniso:M=1}={})=>{let S=new qe(y);return S.colorSpace=b?ai:ke,S.wrapS=S.wrapT=_?Xi:ze,S.anisotropy=Math.min(M,g.capabilities.getMaxAnisotropy()),S.needsUpdate=!0,S},m={lmTable:d(l),lmJug:d(c),lmObjects:d(h),range:p,walnutColor:d(s,{srgb:!0,wrap:!0,aniso:8}),walnutDetail:d(r,{wrap:!0,aniso:8}),linenColor:d(o,{srgb:!0,wrap:!0,aniso:8}),linenDetail:d(a,{wrap:!0,aniso:8}),photons:d(f),mark:d(u,{aniso:8})};this.shadow=new Za(g,xc[A].shadow,uh),this.shared=Df(this.room,this.shadow,m),this.shared.uShift={value:new B},this.post=new Ac(g,this.shared),this.M=If(this.shared,m),this.scene=new Ei,this.scene.environment=this.room.env,this.scene.matrixWorldAutoUpdate=!0,this.sunLight=new Mr(new Bt(...Le.sun.color),Le.sun.irradiance),this.sunLight.position.copy(Me),this.scene.add(this.sunLight,this.sunLight.target);for(let y of[this.sunLight])y.layers.enableAll();this.camera=new Je(Le.fov,1,.02,12),this.virtual=new Je(Le.fov,1,.02,12),this._build(Bf(e)),this.sky=new Ie("room",ki+"uniform mat4 uInv; uniform vec3 uEye; uniform float uDim; void main() { vec4 p = uInv * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); o0 = vec4(room(normalize(p.xyz / p.w - uEye), 0.6) * uDim, 1.0); }",{uRoom:this.room.texture,uInv:new kt,uEye:new B,uDim:1}),this.copy=new Ie("copy","uniform sampler2D uSrc; void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; o0 = vec4(min(c, vec3(60.0)), 1.0); }",{uSrc:null}),this.setTier(A)}_mesh(t,e,i,s){let r=new ie(t,e);r.name=s,r.layers.disableAll();for(let o of i)r.layers.enable(o);return this.scene.add(r),r}_build({geo:t,beans:e,leaves:i,candle:s}){let r=this.M,o=this.shared,a=[Ot.solid,Ot.shadow,Ot.mirror,Ot.table],l=new kt,c=(d,m,y,b,_,M,S)=>l.makeTranslation(d,m,y).multiply(new kt().makeRotationY(b)).multiply(new kt().makeRotationX(_)).multiply(new kt().makeRotationZ(M)).multiply(new kt().makeScale(S,S,S)),h=(d,m)=>{let y=d.attributes.position,b=d.attributes.uv,_=new Float32Array(y.count);for(let M=0;M<y.count;M++)_[M]=m(y,b,M);d.setAttribute("aBend",new de(_,1))};h(t.leaf,()=>1),h(t.stems,()=>.85),h(t.napkin,(d,m,y)=>{let b=Math.min(m.getX(y),.6383-m.getX(y),m.getY(y),1.5089-m.getY(y)),_=d.getY(y);return 2.0001+Math.max(0,1-b/.1)*Math.min(1,Math.max(0,(_-.003)/.01))}),this.table=this._mesh(t.table,r.table,[Ot.solid],"table"),this.saucer=this._mesh(t.saucer,r.saucer,[Ot.solid,Ot.shadow,Ot.table],"saucer"),this.cup=this._mesh(t.cup,r.cup,a,"cup"),this._mesh(t.napkin,r.napkin,[Ot.solid,Ot.shadow,Ot.table],"napkin"),this._mesh(t.pot,r.pot,a,"pot"),this._mesh(t.soil,r.soil,[Ot.solid],"soil"),this._mesh(t.stems,r.stems,a,"stems"),this._mesh(t.wax,r.wax,[Ot.solid,Ot.shadow,Ot.table],"wax"),this.rod=this._mesh(t.rod,r.rod,a,"rod"),this.jug=new hn,this.jug.rotation.order="YXZ",this.scene.add(this.jug),this.cream=this._mesh(t.creamfull,r.cream,[Ot.solid,Ot.mirror,Ot.table],"cream"),this.creamShade=this._mesh(t.cream,r.cream,[Ot.shadow],"cream-shade"),this.jug.add(this.cream,this.creamShade);let f=new Bt,u=new Tn(t.bean,r.bean,e.length);e.forEach((d,m)=>{u.setMatrixAt(m,c(...d.slice(0,7))),u.setColorAt(m,f.setRGB(.75+.6*d[7],.75+.55*d[7],.75+.5*d[7]))});let p=new Tn(t.leaf,r.leaf,i.length);i.forEach((d,m)=>{p.setMatrixAt(m,c(...d.slice(0,7)));let y=d[7],b=d[8];p.setColorAt(m,f.setRGB(.8+.5*b+.2*y,.85+.35*b,.8+.2*y))});for(let[d,m,y]of[[u,"beans",[Ot.solid,Ot.shadow,Ot.table]],[p,"leaves",a]])d.name=m,d.frustumCulled=!1,d.layers.disableAll(),y.forEach(b=>d.layers.enable(b)),this.scene.add(d);let A=(d,m,y=this.scene)=>{let b=Qf(o,d,m);return b.back.layers.set(Ot.far),b.front.layers.set(Ot.near),b.depth.layers.set(Ot.glow),b.back.name=b.front.name="glass",y.add(b.back,b.front,b.depth),b};this.gJug=A(t.jug,{solid:"(1.0 - smoothstep(-0.0345, -0.0325, vLP.x))"},this.jug),this.gCup=A(t.glasscup,{card:!0,solid:"step(0.8, dot(normalize(vLP.xz + 1e-6), vec2(0.883, 0.469))) * smoothstep(0.0050, 0.0066, length(vLP.xz) - cupInnerRadius(vLP.y - 0.0185)) * step(0.030, vLP.y)"}),this.gLight=A(t.tealight,{tint:[1,.94,.84],glow:1,frost:1.2}),this.glasses=[this.gJug,this.gCup,this.gLight];let g=Gf(o);this.liquid=g.mesh,this.LU=g.u,this.splash=g.drops;for(let d of[g.mesh,...g.drops])d.layers.set(Ot.drink),this.scene.add(d);this.tea=new mc(this.LU),this.tea.mesh.layers.set(Ot.near),this.scene.add(this.tea.mesh),this.LU.uWall.value=Hf(),this.floor=new hc(this.renderer),this.LU.uSpark.value=this.floor.tex,this.litRT=je(64,64),this.lit=new Ie("drink-lit",Vf,{uWall:this.LU.uWall.value,uSurf:this.LU.uSurf.value,uCaustics:1,uMilk:0,uPorcelain:1});for(let d in o)this.lit.u[d]=o[d];this.LU.uLit.value=this.litRT.texture,this.cupRT=new ja(96,48,{wrap:Xi});for(let d of[this.cupRT.r,this.cupRT.w])d.texture.wrapT=ze;this.cupLight=new Ie("cup-light",Wf,{uLit:this.litRT.texture,uWas:null,uThin:null,uLoad:null,uGlow:null,uGlowN:null,uSunIn:new B,uIor:1.33,uWhite:.8}),this.thinTex=ls(),this.loadTex=ls();for(let d of["uBaseA","uBaseS","uPourA","uPourS","uInkA","uInkS","uGlowN"])this.cupLight.u[d]=this.cupLight.material.uniforms[d]=this.LU[d];this.body=qf(o,this.LU),this.body.layers.set(Ot.drink),this.scene.add(this.body),this.stream=new uc(o),this.drops=new fc(o,160),this.bub=new dc(o,this.LU,260),this.lumps=new pc(o,this.LU,740),this.lumps.mesh.layers.set(Ot.near),this.scene.add(this.lumps.mesh),this.motes=jf(o),this.fire=Jf(o,s[0],s[1]);for(let[d,m]of[[this.stream.mesh,[Ot.solid,Ot.mirror]],[this.drops.mesh,[Ot.solid,Ot.mirror]],[this.bub.mesh,[Ot.near]],[this.motes,[Ot.near]],[this.fire,[Ot.near]]])d.layers.disableAll(),m.forEach(y=>d.layers.enable(y)),this.scene.add(d);this.bub.mesh.renderOrder=2,this.motes.renderOrder=5,this.fire.renderOrder=1,o.uCandle.value.set(s[0],.034,s[1],.0011),this.M.photons.uJugAt.value.set(Le.jug.park[0],Le.jug.park[2]),this.setCup("ceramic")}setCup(t){this.cupKind=t;let e=t==="glass";this.cup.visible=!e,this.gCup.back.visible=this.gCup.front.visible=this.gCup.depth.visible=this.body.visible=e,this.LU.uGlassCup.value=e?1:0,this.sim&&Object.assign(this.sim.drink.optics,{uWallLoss:e?.18:.055,uSide:e?1:0}),this._photons()}_photons(){let t=this.cupKind==="glass",e=this.simLiquid==="water"||this.simLiquid==="honey";this.M.photons.uPhotonOn.value.set(1,t&&e?1:0,t&&!e?1:0,0)}setLiquid(t){this.simLiquid=t,this.LU.uFloat.value=t==="honey"?9e-4:0;let e=lc[t],i=this.LU,s=this.sim.drink.optics,r=Math.sin(Math.acos(Me.y))/e.ior,o=Math.hypot(Me.x,Me.z);Object.assign(s,{uBaseA:e.a,uBaseS:e.s,uPourA:e.pour.a,uPourS:e.pour.s,uSunIn:[Me.x/o*r,Math.sqrt(1-r*r),Me.z/o*r],uWallLoss:this.cupKind==="glass"?.18:.055,uSide:this.cupKind==="glass"?1:0});for(let h of["uBaseA","uBaseS","uPourA","uPourS"])i[h].value.set(...s[h]);i.uIor.value=e.ior,this.bub.mesh.material.uniforms.uFilmC.value.set(...t==="coffee"?[.5,.31,.16]:t==="cream"?[.9,.84,.74]:t==="honey"?[.8,.5,.15]:[.35,.38,.38]);let a=t==="cream",l=[.86,.825,.76],c=[.1,.038,.013];this.pourTint=a?c:l;{let h=this.drops.mesh.material.uniforms;h.uTintA.value.set(...a?c:l),h.uAbs.value.set(...e.a),h.uClear.value=a?0:1,h.uTintB.value.set(...l)}this.M.cream.color.setRGB(...a?[.075,.028,.01]:[.86,.825,.76]),this.M.rodState.uFilmTint.value.set(...{coffee:[.3,.14,.05],water:[.45,.45,.45],honey:[.45,.28,.06],cream:[.9,.85,.75]}[t]),this.M.photons&&this._photons()}setTier(t){let e=this.T=xc[t];this.tier=t,this.sim?this._swap(e):(this.sim=new rr(this.renderer,e),this._sim()),this.LU.uSteps.value=e.steps;let i=this.shadow.rt;i.width!==e.shadow&&(i.setSize(e.shadow,e.shadow),this.shared.uShadowSpan.value.w=2*this.shadow.half/e.shadow),this.shared.uShadowSet.value.x=e.taps,this.cw&&this.resize(this.cw,this.ch,this.dpr),this.sync()}setLite(t){this.lite=t,this._swap(this.T)}_sim(){let t=this.sim.drink;this.LU.uDyeN.value.set(...t.uDyeN),this.LU.uGlowN.value.set(...t.uGlowN),this.setLiquid(this.sim.liquid)}async _swap(t){this.coming?.dispose(),this.coming=null;let e=this.lite&&this.tier==="low"?"lite":t.liquid,i={liquid:e};if(this.sim.drink.tier===e)return;let s=this.coming=rr.prepare(this.renderer,i,this.sim);if(await s.ready(),this.coming!==s)return;this.coming=null;let r=this.sim,o=new rr(this.renderer,i,s);o.adopt(r),this.sim=o,r.dispose(),this.renderer.resetState(),this._sim()}resize(t,e,i=1){this.cw=t,this.ch=e,this.dpr=i;let s=this.T,r=this.renderer,o=Math.min(i,s.scale>=1?Math.max(1,s.scale):1)*(s.scale<1?s.scale:1)*(this.squeeze||1);o=Math.min(o,Math.sqrt(s.maxPx/(t*e)));let a=Math.max(16,Math.round(t*o)),l=Math.max(16,Math.round(e*o));this.w=a,this.h=l,r.setSize(a,l,!1),this.hdr?.depthTexture?.dispose(),this.hdr?.dispose(),this.hdr=new Re(a,l,{type:Pe,colorSpace:ke,samples:s.msaa,depthBuffer:!0,minFilter:ce,magFilter:ce}),this.hdr.depthTexture=new ji(a,l,_i);let c=h=>new Re(Math.max(8,Math.round(a*h)),Math.max(8,Math.round(l*h)),{type:Pe,colorSpace:ke,samples:s.msaa,generateMipmaps:!0,minFilter:di,magFilter:ce});this.back?.dispose(),this.back=je(Math.ceil(a/2),Math.ceil(l/2),{mip:!0}),this.mirrorRT?.dispose(),this.tableRT?.dispose(),this.mirrorRT=s.mirror?c(s.mirror):null,this.tableRT=s.tableMirror?c(s.tableMirror):null;for(let h of this.glasses)h.u.uBack.value=this.back.texture;this.LU.uBack.value=this.back.texture,this.LU.uMirror.value=this.mirrorRT?.texture||null,this.M.tableMirror.uTableMirror.value=this.tableRT?.texture||null,this.shared.uTexel.value.set(1/a,1/l),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post.resize(a,l),this.motes.material.uniforms.uPx.value=l/(2*Math.tan(this.camera.fov*Math.PI/360))}async warm(){if(await this.sim.drink.ready(),this.renderer.resetState(),!this.renderer.extensions.has("KHR_parallel_shader_compile"))return;let t=this.camera.clone();t.layers.enableAll(),await Promise.all([this.renderer.compileAsync(Tf(),t),this.renderer.compileAsync(this.scene,t),this.renderer.compileAsync(this.stream.shade,t)])}sync(){let t=this.on,e=this.shared,i=this.T,s=this.post.on;if(e.uShadowSet.value.z=t.shadows?1:0,e.uGI.value=t.gi?1:0,e.uSSS.value=t.sss?1:0,e.uRim.value=t.rim?1:0,e.uNormals.value=t.normals?1:0,e.uProc.value=t.noise?1:0,e.uDecals.value=t.decals?1:0,e.uCaustics.value=t.caustics?1:0,e.uWind.value=t.wind?1:0,this.LU.uMicro.value=t.ripples?1:0,this.LU.uMirrorOn.value=t.mirror&&i.mirror?1:0,this.M.tableMirror.uTableMirrorOn.value=t.mirror&&i.tableMirror?1:0,this.motes.visible=t.particles,s.ao=t.ao&&i.post.ao,s.fog=t.fog&&i.post.fog,s.dof=t.dof&&i.post.dof,s.bloom=t.bloom&&i.post.bloom,s.tone=t.tone,s.grade=t.grade,s.steam=t.steam,s.grain=t.grade,this.scene.environmentIntensity=1,this._hdri!==t.hdri){this._hdri=t.hdri;let r=this.room.sh,o=t.hdri;if(!o&&!this.plain){let f=document.createElement("canvas");f.width=64,f.height=32;let u=f.getContext("2d");u.fillStyle="#8c8c8c",u.fillRect(0,0,64,32),this.plain=ch(this.renderer,f,null,0)}let a=o?this.room:this.plain,l=f=>[0,1,2].map(u=>f[0].getComponent(u)+f[1].getComponent(u)-f[6].getComponent(u)-f[8].getComponent(u)),c=l(a.sh),h=l(this.room.sh);e.uSH.value=a.sh,e.uCupSky.value.set(c[0]/h[0],c[1]/h[1],c[2]/h[2]),e.uRoom.value=a.texture,this.sky&&(this.sky.u.uRoom.value=a.texture),this.scene.environment=a.env}}_mirror(t,e,i){let s=this.camera,r=this.virtual,o=this.renderer,a=s.matrixWorld.elements,l=new B(-a[8],-a[9],-a[10]),c=new B(a[4],a[5],a[6]),h=new B(a[12],a[13],a[14]);if(h.y<=e+.002)return;h.y=2*e-h.y,l.y=-l.y,c.y=-c.y,r.position.copy(h),r.up.copy(c),r.lookAt(h.clone().add(l)),r.updateMatrixWorld(),r.projectionMatrix.copy(s.projectionMatrix);let f=new ci(new B(0,1,0),-(e+1e-4)).applyMatrix4(r.matrixWorldInverse),u=new Ft(f.normal.x,f.normal.y,f.normal.z,f.constant),p=r.projectionMatrix.elements,A=new Ft((Math.sign(u.x)+p[8])/p[0],(Math.sign(u.y)+p[9])/p[5],-1,(1+p[10])/p[14]);u.multiplyScalar(2/u.dot(A)),p[2]=u.x,p[6]=u.y,p[10]=u.z+1,p[14]=u.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(i),o.setRenderTarget(t),o.setClearColor(0,0),o.clear(!0,!0,!1),o.render(this.scene,r)}_pose(t){let e=this.sim,i=this.rod,s=e.rod.in,r=new B(-.03,.0296,.065),o=new B(.9432,-.2016,.2641).normalize(),a=e.at||e._pose(),l=new B(...a.dir),c=new B(...a.tip),h=Math.min(1,s/.5),f=h*h*(3-2*h);if(s>.5)i.position.copy(c);else{let M=new B(.01,.15,.115),S=1-f;i.position.set(0,0,0).addScaledVector(r,S*S).addScaledVector(M,2*S*f).addScaledVector(c,f*f)}let u=o.lerp(l,f).normalize();i.quaternion.setFromUnitVectors(new B(0,1,0),u),this.LU.uRodA.value.set(i.position.x,i.position.y-nt.FLOOR_Y,i.position.z,s>.5&&i.position.y<Ut+.012?1:0),this.LU.uRodD.value.copy(u),this.M.rodState.uDip.value=Math.max(this.M.rodState.uDip.value*(1-t*.02),s>.9?.047/a.dir[1]:0);let p=this.jug,A=e.jug,g=A.e||0;p.position.copy(A.pos),p.rotation.set(0,e.yaw??Math.atan2(Le.jug.park[2],-Le.jug.park[0]),-(e.tilt||0)),this.shared.uJugDown.value=1-Math.min(1,g*4),this.M.photons.uPhotonOn.value.x=1-Math.min(1,g*6),this.M.creamLevel.uLevel.value=A.level??1,this.LU.uLensR.value=this.on.dof?.012/Math.tan(this.camera.fov*Math.PI/360)/this.post.aperture/2:0;let d=e.nudge,m=this.shared;for(let M of[this.cup,this.saucer,this.gCup.back,this.gCup.front,this.gCup.depth])M.position.set(d.x,0,d.z);m.uShift.value.set(d.x,0,d.z);let y=this.stream,b=!A.flowing&&e.thread;y.mesh.visible=(A.flowing>0||!!b)&&this.on!==null,y.mesh.visible&&(b?y.set(e.strand,1,Math.max(.002,b.tail),0):y.set(e.path,A.head,A.tail,e.yaw),y.u.uSheet.value=b?0:1,y.u.uTintA.value.set(...b?[.8,.42,.07]:this.pourTint),y.u.uWave.value=b?0:Math.min(1,e.breakup||0)),this.drops.update(this.on.particles?e.drops:{n:0}),this.bub.update(this.on.particles?e.bubbles:{n:0}),this.lumps.update(e.clumps),this.M.wet.uWet.value=e.wet;{let M=this.film;if(M){let S=.05*M.s[1]*.75;this.M.wet.uWetColor.value.set(...Vr(M.a,.03)),this.M.wet.uWetMilk.value.set(...Wr(M.a,M.s),S/(1+S))}}let _=this.M.drops;e.spots.forEach((M,S)=>{_.uDrops.value[S].set(M.x,M.z,M.r,Math.min(1,M.a*6)),_.uDropTint.value[S].set(...M.kind>.5?e.pourKind==="espresso"?[.06,.024,.01,1.4]:[.93,.89,.82,2.6]:[.1,.04,.014,.8])})}frame(t,e=!0){let i=this.renderer,s=this.shared,r=this.sim,o=this.T;i.info.reset(),this.time+=t,s.uTime.value=this.time,e&&r.advance(t),this._pose(t);let a=this.LU,l=this.on,c=r.drink,h=r.rod;if(l.particles)for(let S=0,T=r.bubbles.d;S<r.bubbles.n*4;S+=4)T[S+2]>5e-4&&c.float(T[S],T[S+1],.94*T[S+2],Math.min(32e-5,1e-4*(T[S+2]*1e3)**2.6)*T[S+3]);for(let S=0,T=r.clumps.d;S<r.clumps.n*7;S+=7)c.float(T[S],T[S+1],.9*T[S+2],-5e-5*T[S+2]*1e3);{let S=r.at,T=S&&h.in>.5?Math.max(0,Math.min(1,(Ut+.002-S.tip[1])/.004)):0;c.show(r.liquid==="honey"?.0022:.0019,T>0?{x:S.x,z:S.z,r:.0032*Math.sqrt(.5+.5/S.dir[1]**2),on:T}:null)}for(let[S,T]of[["uDye",c.dye.r],["uGlow",c.glow],["uWander",c.phi.r],["uSkin",c.skin.r],["uSurf",c.map],["uDropT",c.flow.dropTex]])a[S].value.sourceTexture=T?.id||null;(this.flowView||a.uFlowView.value>.01)&&(a.uFlowTex.value.sourceTexture=c.view().id,a.uFlowN.value=c.flow.N),a.uFlowView.value+=((this.flowView?1:0)-a.uFlowView.value)*Math.min(1,t*6+(t===0?1:0)),a.uActivity.value+=(Math.min(1,r.activity*6)-a.uActivity.value)*.05;{let S=c.flow.uHits;this.splash.forEach((T,x)=>{a.uHit.value[x].fromArray(S.uHit,x*4),a.uHit2.value[x].fromArray(S.uHit2,x*4),T.visible=a.uHit2.value[x].y>.001&&a.uHit.value[x].w>0})}let f=dh(r.brew,r.powder);c.optics.uInkA=f.a,c.optics.uInkS=f.s,a.uInkA.value.set(...f.a),a.uInkS.value.set(...f.s);let u=Math.min(1,r.creamMl/(mn+r.poured)),p=(S,T,x)=>S.map((E,R)=>E*(1-u)+T[R]*u+x[R]*r.brew),A=lc[r.liquid],g=p(A.a,A.pour.a,f.a),d=p(A.s,A.pour.s,f.s);this.tea.update(c,r.brew);{let S=s.uBounce.value,T=Wr(g,d);if(S.set(...T,0).multiplyScalar(3.4),r.liquid==="water"||r.liquid==="honey"){let x=Vr(g,40);S.set(S.x+.9*x[0],S.y+.85*x[1],S.z+.8*x[2],0)}this.M.photons.uPhotonTint.value.set(...Vr(g.map((x,E)=>x+d[E]),60))}s.uCandle.value.w=.0011*(.92+.08*Math.sin(this.time*11)*Math.sin(this.time*7.3)),l.shadows&&(this.shadow.material.uniforms.uTime.value=this.time,this.shadow.material.uniforms.uWind.value=s.uWind.value,this.shadow.render(this.scene,Ot.shadow,this.stream.mesh.visible?this.stream.shade:null)),this.lit.set({uMilk:Wr(g,d).reduce((S,T,x)=>S+T*[.2126,.7152,.0722][x],0),uPorcelain:this.cupKind==="glass"?0:1}),this.lit.render(i,this.litRT),(t>0||c.fresh)&&c.shine({id:i.properties.get(this.litRT.texture).__webglTexture,n:"lit"});{this.film={a:g,s:d};let S=g.map((E,R)=>E+d[R]),T=Math.exp(-14*(r.liquid==="honey"?A.a[1]+A.s[1]+f.a[1]*r.brew:S[1])),x=this.cupKind==="glass"?0:Math.max(0,Math.min(1,(T-.02)/.1));a.uClear.value=x,a.uOpen.value=Math.max(0,Math.min(1,(Math.exp(-14*(A.a[1]+A.s[1]+f.a[1]*r.brew))-.02)/.1)),c.wantLoad=x>0,x&&(this.thinTex.sourceTexture=c.thin.id,this.loadTex.sourceTexture=c.load.id,this.cupLight.u.uSunIn.value.set(...c.optics.uSunIn),this.cupLight.set({uGlow:a.uGlow.value,uThin:this.thinTex,uLoad:this.loadTex,uIor:a.uIor.value,uWas:this.cupRT.tex}).render(i,this.cupRT.w),this.cupRT.swap(),a.uCupLight.value=this.cupRT.tex)}if(l.caustics&&this.floor.render(a.uSurf.value,a.uIor.value),this.camera.updateMatrixWorld(),s.uVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.mirrorRT&&l.mirror&&this._mirror(this.mirrorRT,Ut,Ot.mirror),this.tableRT&&l.mirror){let S=a.uMirrorOn.value;this._mirror(this.tableRT,0,Ot.table),a.uMirrorOn.value=S}let m=this.camera,y=this.sky.u;y.uInv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),y.uEye.value.setFromMatrixPosition(m.matrixWorld);let b=(...S)=>{m.layers.disableAll(),S.forEach(T=>m.layers.enable(T)),i.setRenderTarget(this.hdr),i.render(this.scene,m)},_=()=>this.copy.set({uSrc:this.hdr.texture}).render(i,this.back);i.setRenderTarget(this.hdr),i.setClearColor(0,1),i.clear(!0,!0,!1),this.sky.render(i,this.hdr);let M=this.cupKind==="glass";b(Ot.solid),M&&_(),b(Ot.drink),b(Ot.far),_(),b(Ot.near),b(Ot.glow),this.post.run(this.hdr.texture,this.hdr.depthTexture,m,{time:this.time,steam:l.steam&&r.heat.state==="hot"&&r.liquid!=="honey"?r.heat.steam:0,taps:o.bokeh,airSteps:o.air,slices:o.slices})}dispose(){this.sim.dispose(),this.renderer.dispose()}};var Ec=(n,t,e)=>Math.min(e,Math.max(t,n)),rd=n=>{let t=[0,1,2].map(i=>n.eye[i]-n.at[i]),e=Math.hypot(...t);return{r:e,yaw:Math.atan2(t[0],t[2]),pitch:Math.asin(t[1]/e),at:[...n.at],fstop:n.fstop}},Tc=class{constructor(t){this.camera=t,this.goal=rd(Le.views.hero),this.now=structuredClone(this.goal),this.damped=!0,this.view="hero",this.portrait=1,this.drift=0,this.apply()}to(t,e=!1){this.view=t,this.goal=rd(Le.views[t]);let i=this.goal.yaw-this.now.yaw;this.goal.yaw-=Math.round(i/(2*Math.PI))*2*Math.PI,e&&(this.now=structuredClone(this.goal),this.apply())}turn(t,e){this.view="",this.goal.yaw-=t,this.goal.pitch=Ec(this.goal.pitch+e,.045,1.5)}zoom(t){this.view="",this.goal.r=Ec(this.goal.r*t,.15,.95)}fit(t){this.portrait=t<1.2?Ec(1.2/t,1,1.9)**.85:1}update(t,e=0){let i=this.damped?1-Math.exp(-t*5.2):1,s=this.now,r=this.goal;for(let o of["r","yaw","pitch","fstop"])s[o]+=(r[o]-s[o])*i;for(let o=0;o<3;o++)s.at[o]+=(r.at[o]-s.at[o])*i;this.sway=this.drift?[.006*Math.sin(e*.31),.004*Math.sin(e*.23+1)]:[0,0],this.apply()}apply(){let t=this.now,e=t.r*this.portrait,[i,s]=this.sway||[0,0],r=t.yaw+i,o=Ec(t.pitch+s,.04,1.51),a=this.camera;a.position.set(t.at[0]+e*Math.sin(r)*Math.cos(o),Math.max(.012,t.at[1]+e*Math.sin(o)),t.at[2]+e*Math.cos(r)*Math.cos(o)),a.up.set(0,1,0),a.lookAt(t.at[0],t.at[1],t.at[2]),a.updateMatrixWorld()}};var Cc=class{constructor(t,e,{onTier:i,onState:s}={}){this.canvas=t,this.assets=e,this.onTier=i||(()=>{}),this.onState=s||(()=>{}),this.tool="stir",this.running=!1,this.paused=!1,this.last=0,this.auto=!0,this.gov=new gc,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.ray=new br,this.plane=new ci(new B(0,1,0),-Ut),this.v=new B,this.fps=0,this.pointers=new Map,this.quiet=0}async load(t,e){let i=document.createElement("canvas").getContext("webgl2");if(!i)throw Object.assign(new Error("no webgl2"),{code:"webgl2"});if(!i.getExtension("EXT_color_buffer_float"))throw Object.assign(new Error("no float targets"),{code:"float"});this.auto=!t||t==="auto";let s=this.auto?Zf(i,matchMedia("(pointer: coarse)").matches):t;return i.getExtension("WEBGL_lose_context")?.loseContext(),this.stage=await bc.load(this.canvas,this.assets,s,e),this.orbit=new Tc(this.stage.camera),this.orbit.drift=this.still?0:1,this.still&&(this.stage.on.wind=!1,this.stage.sync()),this._bind(),this.resize(),this.onTier(s,this.auto),this.canvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.stop(),this.onState("lost")}),this}get sim(){return this.stage.sim}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.orbit.fit(t/e),this.stage.resize(t,e,Math.min(devicePixelRatio||1,2)),this.dirty=!0,this.running&&this.stage.frame(0,!1)}setTier(t){this.auto=t==="auto";let e=this.auto?this.stage.tier:t;this.stage.squeeze=1,e!==this.stage.tier?this.stage.setTier(e):this.resize(),this.gov.reset(),this.gov.off=!1,this.first=null,this.onTier(e,this.auto)}setEffect(t,e){this.stage.on[t]=e,t==="damping"&&(this.orbit.damped=e),this.stage.sync(),this.dirty=!0}start(){if(this.running)return;this.running=!0,this.last=0;let t=0,e=0,i=s=>{if(!this.running)return;this.raf=requestAnimationFrame(i);let r=this.last?(s-this.last)/1e3:1/60;if(this.last=s,e+=r,t+=r,t<1/60-.003)return;t=Math.min(1/60,Math.max(-.002,t-1/60));let o=e;e=0,this.tick(o)};this.raf=requestAnimationFrame(i)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){let e=Math.min(t,.15),i=this.stage;this.fps+=(1/Math.max(t,.001)-this.fps)*.05,this.held&&!this.paused&&this._apply(),this.sim.each=this.keyStir,this.orbit.update(e,i.time);let s=i.post,r=this.focusAt?this.focusAt.distanceTo(i.camera.position):this.restFocus(),o=this.v.set(0,0,-1).applyQuaternion(i.camera.quaternion).normalize(),a=this.focusAt?o.dot(this.focusAt.clone().sub(i.camera.position)):r;if(s.focus+=(a-s.focus)*(1-Math.exp(-e*4)),s.aperture=this.orbit.now.fstop,this.sim.took=t,i.frame(e,!this.paused),this.auto&&!document.hidden){let l=this.gov.tick(t);l<0&&this._cheaper(l<-1)}this.after?.(e)}_cheaper(t){let e=this.stage,i=_h.indexOf(e.tier),s=this.first||={mid:this.gov.mid,tier:e.tier,squeeze:e.squeeze||1};i===0&&!e.lite?e.setLite(!0):i===0&&(e.squeeze||1)<=.75?(this.gov.off=!0,this.gov.mid>s.mid*.9&&(e.squeeze=s.squeeze,e.setLite(!1),s.tier!==e.tier&&e.setTier(s.tier),this.resize())):(e.squeeze||1)>.75&&!(t&&i>0)?(e.squeeze=(e.squeeze||1)*.84,this.resize()):i>0&&(e.squeeze=1,e.setTier(_h[i-1]),this.resize()),this.onTier(e.tier,!0)}_hit(t){let e=this.canvas.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2;return this.ray.setFromCamera({x:i,y:s},this.stage.camera),this.ray.ray.intersectPlane(this.plane,new B)}_onCup(t){return t&&Math.hypot(t.x,t.z)<nt.R*1.12&&this._seen(t)}_seen(t){let e=this.stage.camera.position,i=t.clone().sub(e),s=(ri-e.y)/i.y;if(e.y<ri)return!1;let r=e.x+i.x*s,o=e.z+i.z*s;return Math.hypot(r,o)<nt.RIM_R*1.04}_bind(){let t=this.canvas;t.style.touchAction="none",t.addEventListener("pointerdown",i=>{if(i.button>0&&i.pointerType==="mouse"){this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.mode="turn";return}if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.onState("touch"),this.pointers.size===2){this._end(),this.mode="pinch",this.pinch=0;return}let s=this._hit(i);this._onCup(s)&&!this.paused?(this.mode="tool",this.at=s,this.held=!0,this.first=!0,this.focusAt=new B(s.x,Ut,s.z),this._apply()):this.mode="turn"}),t.addEventListener("pointermove",i=>{let s=this.pointers.get(i.pointerId);if(!s){if(i.pointerType==="mouse"){let a=this._hit(i);t.style.cursor=this._onCup(a)?"crosshair":"grab"}return}let r=i.clientX-s[0],o=i.clientY-s[1];if(s[0]=i.clientX,s[1]=i.clientY,this.mode==="tool"){let a=this._hit(i);a&&(this.at=a,this.focusAt?.set(a.x,Ut,a.z).clampLength(0,.09))}else if(this.mode==="turn")this.orbit.turn(r*.0052,o*.0045);else if(this.pointers.size===2){let[a,l]=[...this.pointers.values()],c=Math.hypot(a[0]-l[0],a[1]-l[1]);this.pinch&&this.orbit.zoom(this.pinch/c),this.pinch=c,this.orbit.turn(r*.0026,o*.0022)}});let e=i=>{this.pointers.delete(i.pointerId),this.pointers.size?this.mode==="pinch"&&(this.mode="turn"):(this._end(),this.mode="")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("wheel",i=>{i.preventDefault(),this.orbit.zoom(Math.exp(Bx(i.deltaY*(i.deltaMode===1?18:1))*.0011))},{passive:!1}),t.addEventListener("dblclick",i=>{let s=this._hit(i);this._onCup(s)||this.orbit.to("hero")}),new ResizeObserver(()=>{this.stage&&this.resize()}).observe(t)}_apply(){let t=this.sim,e=this.at;if(!e)return;let i=performance.now();this.tool==="stir"?t.stirTo(e.x,e.z):this.tool==="pour"?(t.pourAt(e.x,e.z,!0),t.full&&this.onState("full")):this.tool==="cocoa"?i-(this.tSift||0)>40&&(this.tSift=i,t.cocoa(e.x,e.z,.8),this.onState("cocoa")):this.tool==="tea"?this.first&&t.dropTea(e.x,e.z):this.tool==="tap"&&this.first&&t.tap(e.x,e.z),this.first=!1,this.onState("use")}restFocus(){let t=this.stage.camera.position,e=this.v.set(0,.06,0).distanceTo(t),i=Math.hypot(t.x,t.z),s=this.stage.cupKind==="glass"?Math.min(1,Math.max(0,(.95-Math.atan2(t.y-.06,i))/.4)):0;return e*.955*(1-s)+s*this.v.set(t.x/i*.036,.05,t.z/i*.036).distanceTo(t)}_end(){this.held&&(this.held=!1,this.sim.stirEnd(),this.sim.pourAt(this.sim.jug.tx,this.sim.jug.tz,!1),setTimeout(()=>{this.held||(this.focusAt=null)},1200))}auto_(t,e){let i=this.sim,s=i.clock;t==="pour"&&i.pourAt(.012,-.004,!0),this.keyStir=()=>{let r=this.sim,o=r.clock-s;if(t==="stir"){let a=o*8.5,l=.028*Math.min(1,o*2);r.stirTo(l*Math.cos(a),l*Math.sin(a))}if(t==="cocoa"&&Math.random()<.5){let a=Math.random()*6.28,l=.03*Math.sqrt(Math.random());r.cocoa(l*Math.cos(a),l*Math.sin(a),.7)}o>e&&(this.keyStir=null,r.stirEnd(),t==="pour"&&r.pourAt(.012,-.004,!1))},t==="tea"&&(i.dropTea(.006,0),this.keyStir=null),t==="tap"&&(i.tap(0,.004),this.keyStir=null)}},Bx=n=>Math.min(240,Math.max(-240,n));var Rc=class{constructor(){this.on=!0,this.ctx=null}start(){if(this.ctx||!this.on){this.ctx?.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx,i=e.sampleRate*2,s=this.noise=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<i;h++)r[h]=Math.random()*2-1;this.out=e.createGain(),this.out.gain.value=.55;let o=e.createDynamicsCompressor();o.threshold.value=-14,this.out.connect(o).connect(e.destination);let a=e.createBuffer(2,e.sampleRate*.7,e.sampleRate);for(let h=0;h<2;h++){let f=a.getChannelData(h);for(let u=0;u<f.length;u++)f[u]=(Math.random()*2-1)*Math.exp(-u/e.sampleRate*9)*.5}let l=e.createConvolver();l.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.16,this.wet.connect(l).connect(this.out);let c=(h,f,u)=>{let p=e.createBufferSource();p.buffer=s,p.loop=!0;let A=e.createBiquadFilter();A.type=h,A.frequency.value=f,A.Q.value=u;let g=e.createGain();return g.gain.value=0,p.connect(A).connect(g),g.connect(this.out),g.connect(this.wet),p.start(0,Math.random()),{fl:A,g}};this.swirl=c("bandpass",420,.8),this.stream=c("bandpass",900,.9),this.sift=c("highpass",5200,.4)}set(t){this.on=t,t?(this.start(),this.out&&this.out.gain.setTargetAtTime(.55,this.ctx.currentTime,.05)):this.out&&this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}bubble(t,e=.1){let i=this.ctx;if(!i||!this.on)return;let s=i.currentTime+Math.random()*.02,r=Math.min(6e3,3.26/t),o=i.createOscillator(),a=i.createGain(),l=Math.min(.12,14/r);o.frequency.setValueAtTime(r,s),o.frequency.exponentialRampToValueAtTime(r*1.25,s+l),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(e,s+.002),a.gain.exponentialRampToValueAtTime(1e-4,s+l),o.connect(a),a.connect(this.out),a.connect(this.wet),o.start(s),o.stop(s+l+.02)}clink(t,e){let i=this.ctx;if(!i||!this.on)return;let s=i.currentTime;(e?[2650,4310,6920]:[1780,3120,5240]).forEach((r,o)=>{let a=i.createOscillator(),l=i.createGain();a.frequency.value=r*(1+(Math.random()-.5)*.01),l.gain.setValueAtTime(t*[.05,.03,.015][o],s),l.gain.exponentialRampToValueAtTime(1e-5,s+[.3,.18,.09][o]*(e?1.8:1)),a.connect(l),l.connect(this.out),l.connect(this.wet),a.start(s),a.stop(s+.7)})}update(t,e,i,s){let r=this.ctx;if(!r||!this.on){t.events.length=0;return}let o=r.currentTime,a=t.rod,l=a.in>.6?Math.hypot(a.vx,a.vz):0,c=t.jug,h=(A,g,d)=>{A.g.gain.setTargetAtTime(g,o,.06),d&&A.fl.frequency.setTargetAtTime(d,o,.06)};h(this.swirl,Math.min(.09,l*l*.5),300+l*900);let f=c.flowing&&c.head>=1&&c.tail<1;h(this.stream,f?.03:0,700+500*(t.breakup||0)),h(this.sift,i?.018:0),f&&Math.random()<e*26&&this.bubble(.0012+.0035*Math.random()**2,.05+.05*Math.random()),l>.35&&Math.random()<e*5&&this.bubble(.001+.0015*Math.random(),.03);let u=Math.hypot(a.x,a.z),p=u>.0405;p&&!this.wasWall&&l>.1&&o-(this.tc||0)>.16&&(this.clink(Math.min(1,l*2.2),s),this.tc=o),this.wasWall=p;for(let[A,g]of t.events.splice(0))if(A==="plip")this.bubble(9e-4+4e-4*Math.min(4,g),.1);else if(A==="tap")this.bubble(.0024,.12);else if(A==="tea")for(let d=0;d<9;d++)setTimeout(()=>this.bubble(5e-4+3e-4*Math.random(),.02),d*22+Math.random()*30)}};var Dt=n=>document.getElementById(n),ld="hsg-million-dollar-cup",od=new URLSearchParams(location.search),Dx=(()=>{try{return JSON.parse(localStorage.getItem(ld))||{}}catch{return{}}})(),be={q:"auto",sound:!0,liquid:"coffee",heat:"hot",cup:"ceramic",off:[],...Dx},gn=()=>{try{localStorage.setItem(ld,JSON.stringify({v:1,...be}))}catch{}},Ri=new Rc;Ri.on=be.sound!==!1;var Bc=0,qr=!1,Pc=!1,Th=n=>{Dt("say").textContent="",requestAnimationFrame(()=>{Dt("say").textContent=n})},Eh=n=>{let t=Dt("hint");t.textContent=n||"",t.style.opacity=n?1:0},ad={stir:"Drag across the drink to stir.",pour:"Press and hold over the drink to pour.",cocoa:"Hold and move to dust the surface.",tea:"Tap the drink to drop in loose leaves.",tap:"Tap the drink to let a drop fall."},St=window.app=new Cc(Dt("view"),se,{onTier:(n,t)=>{for(let e of Dt("s-q").children)e.setAttribute("aria-pressed",e.dataset.v===(t?"auto":n));Dt("s-q").title=t?`Auto is using ${n}`:""},onState:n=>{if(n==="lost")return Dc("The graphics card stopped this page.",!0);if(n==="touch"&&Ri.start(),n==="cocoa"&&(Bc=.15),n==="full")return Eh("The cup is full. Press Fresh cup to start again.");n==="use"&&!be.used?.includes(St.tool)&&(be.used=[...be.used||[],St.tool],setTimeout(()=>Eh(""),1600),gn())}}),Yr=(n,t)=>{for(let e of Dt(n).children)e.setAttribute("aria-pressed",e.dataset.v===t)};function jr(n,t){St.tool=n,document.querySelectorAll("[data-tool]").forEach(e=>{let i=e.dataset.tool===n;e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}),Eh(ad[n]),t||Th(ad[n])}function Ic(n){be.liquid=n,St.stage.setLiquid(n),St.sim.setLiquid(n),Yr("s-liquid",n),Dt("t-pour").textContent=n==="cream"?"Espresso":"Cream",gn()}function Lc(n){be.heat=n,St.sim.setHeat(n),Yr("s-heat",n),gn()}function Fc(n){be.cup=n,St.stage.setCup(n),Yr("s-cup",n),gn()}function Jr(n,t){St.setEffect(n,t);let e=Dt("fx-"+n);e&&(e.checked=t),be.off=fs.map(i=>i[0]).filter(i=>!St.stage.on[i]&&!(i==="wind"&&St.still)),gn()}function hd(){St.sim.reset(),Th("Fresh cup.")}function Nc(n,t=!!n&&Dt(n).hidden){for(let[e,i]of[["set","b-set"],["fx","b-fx"]]){let s=e===n&&t;Dt(e).hidden=!s,Dt(i).setAttribute("aria-expanded",s)}}function Uc(n){document.body.classList.toggle("photo",n),Dt("photo").hidden=!n,n?Dt("p-save").focus():Dt("b-photo").focus()}function ud(){return St.stage.frame(0,!1),new Promise(n=>Dt("view").toBlob(n,"image/png"))}function Dc(n,t){let e=Dt("load");e.hidden=!1,e.classList.remove("gone"),Dt("msg").textContent=n,Dt("bar").hidden=!0;let i=Dt("go");i.hidden=!t,i.textContent="Reload",i.onclick=()=>location.reload()}Dt("b-fx").onclick=()=>Nc("fx");Dt("b-set").onclick=()=>Nc("set");Dt("b-photo").onclick=()=>{Nc(""),Uc(!0)};Dt("p-hide").onclick=()=>Uc(!1);Dt("p-save").onclick=async()=>{let n=await ud(),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download="million-dollar-cup.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),Th("Picture saved.")};Dt("b-fresh").onclick=hd;Dt("b-nudge").onclick=()=>{let n=Math.random()*6.28;St.sim.bump(.1*Math.cos(n),.1*Math.sin(n)),Ri.start()};document.querySelector(".tools").onclick=n=>{let t=n.target.closest("[data-tool]");t&&jr(t.dataset.tool)};document.querySelector(".tools").onkeydown=n=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[n.key];if(!t)return;n.preventDefault(),n.stopPropagation();let e=[...document.querySelectorAll("[data-tool]")],i=e[(e.findIndex(s=>s.dataset.tool===St.tool)+t+e.length)%e.length];jr(i.dataset.tool),i.focus()};for(let[n,t]of[["s-liquid",Ic],["s-heat",Lc],["s-cup",Fc],["s-view",e=>St.orbit.to(e,St.still)],["s-q",e=>{be.q=e,St.setTier(e),gn()}]])Dt(n).onclick=e=>{let i=e.target.closest("button");i&&t(i.dataset.v)};Dt("c-sound").onchange=n=>{be.sound=n.target.checked,Ri.set(be.sound),gn()};Dt("c-flow").onchange=n=>{St.stage.flowView=n.target.checked};var Px={light:"Light and shadow",surface:"Surfaces",motion:"Movement",camera:"Camera and film"};Dt("fxlist").innerHTML=Object.entries(Px).map(([n,t])=>`<h3>${t}</h3>`+fs.filter(e=>e[2]===n).map(([e,i])=>`<label class="sw"><input type="checkbox" id="fx-${e}" checked><span>${i}</span></label>`).join("")).join("");Dt("fxlist").onchange=n=>Jr(n.target.id.slice(3),n.target.checked);Dt("fx-all").onclick=()=>fs.forEach(([n])=>Jr(n,!0));Dt("fx-none").onclick=()=>fs.forEach(([n])=>Jr(n,!1));addEventListener("keydown",n=>{if(!qr||n.ctrlKey||n.metaKey||n.altKey)return;if(n.key==="Escape"){if(document.body.classList.contains("photo"))Uc(!1);else{let i=Dt("fx").hidden?Dt("set").hidden?"":"b-set":"b-fx";Nc(""),i&&Dt(i).focus()}return}let t=n.target;if(t!==document.body&&t!==Dt("view"))return;let e={ArrowLeft:[.09,0],ArrowRight:[-.09,0],ArrowUp:[0,.07],ArrowDown:[0,-.07]}[n.key];if(e)St.orbit.turn(...e);else if(n.key==="+"||n.key==="=")St.orbit.zoom(.9);else if(n.key==="-")St.orbit.zoom(1.11);else if(/^[1-5]$/.test(n.key))jr(["stir","pour","cocoa","tea","tap"][n.key-1]);else if(n.key===" ")n.repeat||(Ri.start(),St.auto_(St.tool,St.tool==="pour"?2.2:2.6));else return;n.preventDefault()});document.addEventListener("visibilitychange",()=>{qr&&(document.hidden?(St.stop(),Ri.ctx?.suspend()):(St.start(),Ri.on&&Ri.ctx?.resume()))});var cd=0;St.after=n=>{Bc=Math.max(0,Bc-n),Ri.update(St.sim,n,Bc>0,be.cup==="glass"),(cd+=n)>.5&&!Dt("set").hidden&&(cd=0,Dt("fps").textContent=`${Math.round(St.fps)} fps`,Dt("temp").textContent=`${Math.round(St.sim.heat.T)} \xB0C`)};function Ch(){qr||!Pc||(qr=!0,Ri.start(),Dt("load").classList.add("gone"),setTimeout(()=>{Dt("load").hidden=!0},St.still?0:950),Dt("view").focus({preventScroll:!0}),St.start(),gn())}Dt("go").onclick=Ch;St.load(od.get("q")||be.q,n=>{Dt("bar").value=n}).then(()=>{Ic(be.liquid),Lc(be.heat),Fc(be.cup);for(let e of be.off||[])Jr(e,!1);if(St.still){let e=Dt("fx-wind");e&&(e.checked=!1)}Dt("c-sound").checked=Ri.on,jr("stir",!0),Yr("s-view","hero");let n=St.orbit.to.bind(St.orbit);St.orbit.to=(e,i)=>{n(e,i),Yr("s-view",e)},St.stage.frame(1/60),Pc=!0,Dt("bar").hidden=!0,Dt("msg").textContent="A cup of coffee you can stir, simulated live.";let t=Dt("go");t.hidden=!1,t.focus(),od.has("autostart")&&Ch()}).catch(n=>{n.code==="float"?Dc("This device's graphics chip is missing a feature that the liquid needs (rendering to 32-bit textures)."):n.code==="webgl2"?Dc("This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."):(console.error(n),Dc("The scene did not load. Check your connection.",!0))});window.__game={isIdle:()=>Pc,newGame:()=>(Ch(),!0),getState:()=>({ready:Pc,started:qr,tool:St.tool,tier:St.stage?.tier,liquid:be.liquid,heat:be.heat,cup:be.cup,creamMl:St.sim?.creamMl,time:St.sim?.clock,tempC:St.sim?.heat.T,activity:St.sim?.activity,effects:{...St.stage?.on},shaderError:St.stage?.shaderError||null,settings:{...be}}),setState:n=>{n.settings&&("sound"in n.settings&&(be.sound=n.settings.sound,Ri.set(be.sound),Dt("c-sound").checked=be.sound),n.settings.quality&&St.setTier(n.settings.quality),gn()),n.liquid&&Ic(n.liquid),n.heat&&Lc(n.heat),n.cup&&Fc(n.cup)},act:(n,...t)=>({tool:jr,liquid:Ic,heat:Lc,cup:Fc,effect:Jr,fresh:hd,photo:Uc,view:e=>St.orbit.to(e,!0),use:(e,i)=>St.auto_(e,i??2),nudge:(e=.1,i=0)=>St.sim.bump(e,i),stir:(e,i)=>St.sim.stirTo(e,i),rest:()=>St.sim.stirEnd(),pour:(e,i,s)=>St.sim.pourAt(e,i,s),lose:()=>St.stage.renderer.getContext().getExtension("WEBGL_lose_context").loseContext()})[n](...t),pause:()=>{St.paused=!0},resume:()=>{St.paused=!1},step:(n=60)=>{for(let t=0;t<n;t++)St.sim.each=St.keyStir,St.sim.step(),St.stage.time+=1/60;St.stage.frame(0,!1)},shot:ud};
