/*! Million-Dollar Cup, MIT. Includes three.js, MIT, (c) 2010-2026 three.js authors. */
var Yt={drops:"assets/drops.46f24ef8.z",jets:"assets/jets.3dfdc1bb.z","linen-color":"assets/linen-color.494fe0ab.webp","linen-detail":"assets/linen-detail.26371fcd.webp","lm-objects":"assets/lm-objects.c0c5557a.webp","lm-table-jug":"assets/lm-table-jug.f79dfb33.webp","lm-table":"assets/lm-table.b7e58a32.webp",mark:"assets/mark.9632692b.webp",photons:"assets/photons.50b7b847.webp","room-small":"assets/room-small.96dbc350.webp",room:"assets/room.08caf2dc.webp",scene:"assets/scene.2358e973.z",taps:"assets/taps.96efd9e5.z","walnut-color":"assets/walnut-color.5c902a8a.webp","walnut-detail":"assets/walnut-detail.689bec27.webp",range:{lm_table:1.0462,lm_table_jug:1.0222,lm_objects:2.9252}};var Pf=0,vh=1,If=2;var eo=1,Lf=2,cr=3,ln=0,ni=1,Fe=2,ki=0,lr=1,gh=2,xh=3,yh=4,fi=5;var zi=100,Ff=101,Nf=102,Df=103,Uf=104,kf=200,ei=201,zf=202,Of=203,_h=204,Nn=205,Bf=206,Hf=207,Vf=208,Gf=209,Wf=210,qf=211,Xf=212,$f=213,Yf=214,da=0,pa=1,ma=2,Zs=3,va=4,ga=5,xa=6,ya=7,wh=0,jf=1,Kf=2,Ii=0,bh=1,Mh=2,Sh=3,Eh=4,Th=5,Ah=6,Rh=7;var Ch=300,ts=301,xs=302,ys=303,Wa=304,io=306,sn=1e3,Ye=1001,_a=1002,Le=1003,Zf=1004;var no=1005;var ce=1006,qa=1007;var _i=1008;var Mi=1009,Ph=1010,Ih=1011,hr=1012,Xa=1013,Li=1014,di=1015,Ne=1016,$a=1017,Ya=1018,ur=1020,Lh=35902,Fh=35899,Nh=1021,Dh=1022,je=1023,rn=1026,es=1027,is=1028,ja=1029,ns=1030,Ka=1031;var Za=1033,so=33776,ro=33777,oo=33778,ao=33779,Ja=35840,Qa=35841,tc=35842,ec=35843,ic=36196,nc=37492,sc=37496,rc=37488,oc=37489,co=37490,ac=37491,cc=37808,lc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,vc=37816,gc=37817,xc=37818,yc=37819,_c=37820,wc=37821,bc=36492,Mc=36494,Sc=36495,Ec=36283,Tc=36284,lo=36285,Ac=36286;var Gr=2300,wa=2301,ua=2302,ah=2303,ch=2400,lh=2401,hh=2402;var Jf=3200;var Rc=0,Qf=1,Oe="",xi="srgb",ps="srgb-linear",Wr="linear",pe="srgb";var fa=7680;var t0=519,e0=512,i0=513,n0=514,Cc=515,s0=516,r0=517,Pc=518,o0=519,a0=35044;var ho="300 es",Ki=2e3,Js=2001;function kp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function c0(){let s=qr("canvas");return s.style.display="block",s}var nf={},Qs=null;function Uh(...s){let t="THREE."+s.shift();Qs?Qs("log",t,...s):console.log(t,...s)}function l0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=l0(s);let t="THREE."+s.shift();if(Qs)Qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=l0(s);let t="THREE."+s.shift();if(Qs)Qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ds(...s){let t=s.join(" ");t in nf||(nf[t]=!0,zt(...s))}function h0(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var u0={[da]:pa,[ma]:xa,[va]:ya,[Zs]:ga,[pa]:da,[xa]:ma,[ya]:va,[ga]:Zs},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,ba=180/Math.PI;function uo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[s&255]+li[s>>8&255]+li[s>>16&255]+li[s>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function Op(s,t){return(s%t+t)%t}function Ol(s,t,e){return(1-e)*s+e*t}function Ur(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function bi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var At=class s{static{s.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],v=r[o+2],g=r[o+3];if(u!==g||c!==f||l!==d||h!==v){let p=c*f+l*d+h*v+u*g;p<0&&(f=-f,d=-d,v=-v,g=-g,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),A=Math.sin(_);m=Math.sin(m*_)/A,a=Math.sin(a*_)/A,c=c*m+f*a,l=l*m+d*a,h=h*m+v*a,u=u*m+g*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+v*a,u=u*m+g*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*u+c*d-l*f,t[e+1]=c*v+h*f+l*u-a*d,t[e+2]=l*v+h*d+a*f-c*u,t[e+3]=h*v-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),d=c(n/2),v=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u+f*d*v;break;case"YZX":this._x=f*h*u+l*d*v,this._y=l*d*u+f*h*v,this._z=l*h*v-f*d*u,this._w=l*h*u-f*d*v;break;case"XZY":this._x=f*h*u-l*d*v,this._y=l*d*u-f*h*v,this._z=l*h*v+f*d*u,this._w=l*h*u+f*d*v;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{static{s.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new N,sf=new Di,qt=class s{static{s.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],v=i[8],g=n[0],p=n[3],m=n[6],_=n[1],A=n[4],x=n[7],E=n[2],w=n[5],b=n[8];return r[0]=o*g+a*_+c*E,r[3]=o*p+a*A+c*w,r[6]=o*m+a*x+c*b,r[1]=l*g+h*_+u*E,r[4]=l*p+h*A+u*w,r[7]=l*m+h*x+u*b,r[2]=f*g+d*_+v*E,r[5]=f*p+d*A+v*w,r[8]=f*m+d*x+v*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,v=e*u+i*f+n*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(n*l-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=f*g,t[4]=(h*e-n*c)*g,t[5]=(n*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new qt,rf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let s={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(n.r=Ks(n.r),n.g=Ks(n.g),n.b=Ks(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Oe?Wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return ds("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return ds("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ps]:{primaries:t,whitePoint:i,transfer:Wr,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:rf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),s}var ne=Bp();function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=qr("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rn(e[i]/255)*255):e[i]=Rn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Vl(n[o].image)):r.push(Vl(n[o]))}else r=Vl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ma.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Vp=0,Gl=new N,ti=class s extends on{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ye,n=Ye,r=ce,o=_i,a=je,c=Mi,l=s.DEFAULT_ANISOTROPY,h=Oe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=uo(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Ch;ti.DEFAULT_ANISOTROPY=1;var _t=class s{static{s.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],v=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(v+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,x=(d+1)/2,E=(m+1)/2,w=(h+f)/4,b=(u+g)/4,y=(v+p)/4;return A>x&&A>E?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=w/i,r=b/i):x>E?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=w/n,r=y/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=b/r,n=y/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _t(0,0,t,e),this.scissorTest=!1,this.viewport=new _t(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new ti(n),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends Sa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xr=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var er=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class s{static{s.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,c,l,h,u,f,d,v,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,d,v,g,p)}set(t,e,i,n,r,o,a,c,l,h,u,f,d,v,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+v*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=v+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,v=l*h,g=l*u;e[0]=f+g*a,e[4]=v*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,v=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,v=a*h,g=a*u;e[0]=c*h,e[4]=v*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=v*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+v,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*c,d=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Wp)}lookAt(t,e,i){let n=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Vn.crossVectors(i,Ti),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Vn.crossVectors(i,Ti)),Vn.normalize(),Go.crossVectors(Ti,Vn),n[0]=Vn.x,n[4]=Go.x,n[8]=Ti.x,n[1]=Vn.y,n[5]=Go.y,n[9]=Ti.y,n[2]=Vn.z,n[6]=Go.z,n[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],v=i[2],g=i[6],p=i[10],m=i[14],_=i[3],A=i[7],x=i[11],E=i[15],w=n[0],b=n[4],y=n[8],S=n[12],C=n[1],T=n[5],L=n[9],F=n[13],P=n[2],D=n[6],H=n[10],O=n[14],j=n[3],W=n[7],X=n[11],it=n[15];return r[0]=o*w+a*C+c*P+l*j,r[4]=o*b+a*T+c*D+l*W,r[8]=o*y+a*L+c*H+l*X,r[12]=o*S+a*F+c*O+l*it,r[1]=h*w+u*C+f*P+d*j,r[5]=h*b+u*T+f*D+d*W,r[9]=h*y+u*L+f*H+d*X,r[13]=h*S+u*F+f*O+d*it,r[2]=v*w+g*C+p*P+m*j,r[6]=v*b+g*T+p*D+m*W,r[10]=v*y+g*L+p*H+m*X,r[14]=v*S+g*F+p*O+m*it,r[3]=_*w+A*C+x*P+E*j,r[7]=_*b+A*T+x*D+E*W,r[11]=_*y+A*L+x*H+E*X,r[15]=_*S+A*F+x*O+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],g=t[7],p=t[11],m=t[15],_=c*d-l*f,A=a*d-l*u,x=a*f-c*u,E=o*d-l*h,w=o*f-c*h,b=o*u-a*h;return e*(g*_-p*A+m*x)-i*(v*_-p*E+m*w)+n*(v*A-g*E+m*b)-r*(v*x-g*w+p*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+n*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],g=t[13],p=t[14],m=t[15],_=e*a-i*o,A=e*c-n*o,x=e*l-r*o,E=i*c-n*a,w=i*l-r*a,b=n*l-r*c,y=h*g-u*v,S=h*p-f*v,C=h*m-d*v,T=u*p-f*g,L=u*m-d*g,F=f*m-d*p,P=_*F-A*L+x*T+E*C-w*S+b*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*F-c*L+l*T)*D,t[1]=(n*L-i*F-r*T)*D,t[2]=(g*b-p*w+m*E)*D,t[3]=(f*w-u*b-d*E)*D,t[4]=(c*C-o*F-l*S)*D,t[5]=(e*F-n*C+r*S)*D,t[6]=(p*x-v*b-m*A)*D,t[7]=(h*b-f*x+d*A)*D,t[8]=(o*L-a*C+l*y)*D,t[9]=(i*C-e*L-r*y)*D,t[10]=(v*w-g*x+m*_)*D,t[11]=(u*x-h*w-d*_)*D,t[12]=(a*S-o*T-c*y)*D,t[13]=(e*T-i*S+n*y)*D,t[14]=(g*A-v*E-p*_)*D,t[15]=(h*E-u*A+f*_)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,v=r*u,g=o*h,p=o*u,m=a*u,_=c*l,A=c*h,x=c*u,E=i.x,w=i.y,b=i.z;return n[0]=(1-(g+m))*E,n[1]=(d+x)*E,n[2]=(v-A)*E,n[3]=0,n[4]=(d-x)*w,n[5]=(1-(f+m))*w,n[6]=(p+_)*w,n[7]=0,n[8]=(v+A)*b,n[9]=(p-_)*b,n[10]=(1-(f+g))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ks.set(n[0],n[1],n[2]).length(),a=ks.set(n[4],n[5],n[6]).length(),c=ks.set(n[8],n[9],n[10]).length();r<0&&(o=-o),$i.copy(this);let l=1/o,h=1/a,u=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,r,o,a=Ki,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),v,g;if(c)v=r/(o-r),g=o*r/(o-r);else if(a===Ki)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Js)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ki,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),v,g;if(c)v=1/(o-r),g=o/(o-r);else if(a===Ki)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===Js)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new N,$i=new Bt,Gp=new N(0,0,0),Wp=new N(1,1,1),Vn=new N,Go=new N,Ti=new N,af=new Bt,cf=new Di,Cn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,lf=new N,zs=new Di,wn=new Bt,Wo=new N,kr=new N,Xp=new N,$p=new Di,hf=new N(1,0,0),uf=new N(0,1,0),ff=new N(0,0,1),df={type:"added"},Yp={type:"removed"},Os={type:"childadded",child:null},Wl={type:"childremoved",child:null},ui=class s extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Cn,i=new Di,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new qt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(kr,Wo,this.up):wn.lookAt(Wo,kr,this.up),this.quaternion.setFromRotationMatrix(wn),n&&(wn.extractRotation(n.matrixWorld),zs.setFromRotationMatrix(wn),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Os.child=t,this.dispatchEvent(Os),Os.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new N(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},qo={h:0,s:0,l:0};function ql(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=Op(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ql(o,r,t+1/3),this.g=ql(o,r,t),this.b=ql(o,r,t-1/3)}return ne.colorSpaceToWorking(this,n),this}setStyle(t,e=xi){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){let i=f0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return ne.workingToColorSpace(hi.copy(this),t),Math.round(ee(hi.r*255,0,255))*65536+Math.round(ee(hi.g*255,0,255))*256+Math.round(ee(hi.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=xi){ne.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(qo);let i=Ol(Gn.h,qo.h,e),n=Ol(Gn.s,qo.s,e),r=Ol(Gn.l,qo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ft;Ft.NAMES=f0;var Ri=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new N,bn=new N,Xl=new N,Mn=new N,Bs=new N,Hs=new N,pf=new N,$l=new N,Yl=new N,jl=new N,Kl=new _t,Zl=new _t,Jl=new _t,$n=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Yi.subVectors(n,e),bn.subVectors(i,e),Xl.subVectors(t,e);let o=Yi.dot(Yi),a=Yi.dot(bn),c=Yi.dot(Xl),l=bn.dot(bn),h=bn.dot(Xl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,v=(o*h-a*c)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(o,Mn.y),c.addScaledVector(a,Mn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return Kl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,i),Jl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector(Jl,r.z),o}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),bn.subVectors(t,e),Yi.cross(bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),Yi.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Bs.subVectors(n,i),Hs.subVectors(r,i),$l.subVectors(t,i);let c=Bs.dot($l),l=Hs.dot($l);if(c<=0&&l<=0)return e.copy(i);Yl.subVectors(t,n);let h=Bs.dot(Yl),u=Hs.dot(Yl);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Bs,o);jl.subVectors(t,r);let d=Bs.dot(jl),v=Hs.dot(jl);if(v>=0&&d<=v)return e.copy(r);let g=d*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(Hs,a);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return pf.subVectors(r,n),a=(u-h)/(u-h+(d-v)),e.copy(n).addScaledVector(pf,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(Bs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},an=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),$o.subVectors(this.max,zr),Vs.subVectors(t.a,zr),Gs.subVectors(t.b,zr),Ws.subVectors(t.c,zr),Wn.subVectors(Gs,Vs),qn.subVectors(Ws,Gs),ls.subVectors(Vs,Ws);let e=[0,-Wn.z,Wn.y,0,-qn.z,qn.y,0,-ls.z,ls.y,Wn.z,0,-Wn.x,qn.z,0,-qn.x,ls.z,0,-ls.x,-Wn.y,Wn.x,0,-qn.y,qn.x,0,-ls.y,ls.x,0];return!Ql(e,Vs,Gs,Ws,$o)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,Vs,Gs,Ws,$o))?!1:(Yo.crossVectors(Wn,qn),e=[Yo.x,Yo.y,Yo.z],Ql(e,Vs,Gs,Ws,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new N,new N,new N,new N,new N,new N,new N,new N],ji=new N,Xo=new an,Vs=new N,Gs=new N,Ws=new N,Wn=new N,qn=new N,ls=new N,zr=new N,$o=new N,Yo=new N,hs=new N;function Ql(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){hs.fromArray(s,r);let a=n.x*Math.abs(hs.x)+n.y*Math.abs(hs.y)+n.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Tn=Kp();function Kp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Zp(s){Math.abs(s)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),s=ee(s,-65504,65504),Tn.floatView[0]=s;let t=Tn.uint32View[0],e=t>>23&511;return Tn.baseTable[e]+((t&8388607)>>Tn.shiftTable[e])}function Jp(s){let t=s>>10;return Tn.uint32View[0]=Tn.mantissaTable[Tn.offsetTable[t]+(s&1023)]+Tn.exponentTable[t],Tn.floatView[0]}var $r=class{static toHalfFloat(t){return Zp(t)}static fromHalfFloat(t){return Jp(t)}},$e=new N,jo=new At,Qp=0,ve=class extends on{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=a0,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ur(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ur(e,this.array)),e}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ur(e,this.array)),e}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ur(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ur(e,this.array)),e}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),n=bi(n,this.array),r=bi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Yr=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jr=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ze=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=new an,Or=new N,th=new N,Ci=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Or,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(th)),this.expandByPoint(Or.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,Ni=new Bt,eh=new ui,qs=new N,Ai=new an,Br=new an,Qe=new N,Se=class s extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?jr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Ai.min,Br.min),Ai.expandByPoint(Qe),Qe.addVectors(Ai.max,Br.max),Ai.expandByPoint(Qe)):(Ai.expandByPoint(Br.min),Ai.expandByPoint(Br.max))}Ai.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(t,l),Qe.add(qs)),n=Math.max(n,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new N,c[y]=new N;let l=new N,h=new N,u=new N,f=new At,d=new At,v=new At,g=new N,p=new N;function m(y,S,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,S),v.fromBufferAttribute(r,C),h.sub(l),u.sub(l),d.sub(f),v.sub(f);let T=1/(d.x*v.y-v.x*d.y);isFinite(T)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(T),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(T),a[y].add(g),a[S].add(g),a[C].add(g),c[y].add(p),c[S].add(p),c[C].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let y=0,S=_.length;y<S;++y){let C=_[y],T=C.start,L=C.count;for(let F=T,P=T+L;F<P;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new N,x=new N,E=new N,w=new N;function b(y){E.fromBufferAttribute(n,y),w.copy(E);let S=a[y];A.copy(S),A.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(w,S);let T=x.dot(c[y])<0?-1:1;o.setXYZW(y,A.x,A.y,A.z,T)}for(let y=0,S=_.length;y<S;++y){let C=_[y],T=C.start,L=C.count;for(let F=T,P=T+L;F<P;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,v=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let m=0;m<h;m++)f[v++]=l[d++]}return new ve(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new N,im=new N,nm=new qt,yi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ih.subVectors(i,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(ih),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nm.getNormalMatrix(t),n=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Pn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=lr,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=Nn,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var En=new N,nh=new N,Ko=new N,Zo=new N,sr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){nh.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ko),a=Zo.dot(this.direction),c=-Zo.dot(Ko),l=Zo.lengthSq(),h=Math.abs(1-o*o),u,f,d,v;if(h>0)if(u=o*c-a,f=o*a-c,v=r*h,u>=0)if(f>=-v)if(f<=v){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(nh).addScaledVector(Ko,f),d}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let i=En.dot(this.direction),n=En.dot(En)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,v=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=i.x-o.x,_=i.y-o.y,A=i.z-o.z,x=Math.abs(c),E=Math.abs(l),w=Math.abs(h),b,y,S,C,T,L,F,P,D,H,O,j;if(x>=E&&x>=w?(S=c,L=u,D=v,j=m,c>=0?(b=l,y=h,C=f,T=d,F=g,P=p,H=_,O=A):(b=h,y=l,C=d,T=f,F=p,P=g,H=A,O=_)):E>=w?(S=l,L=f,D=g,j=_,l>=0?(b=h,y=c,C=d,T=u,F=p,P=v,H=A,O=m):(b=c,y=h,C=u,T=d,F=v,P=p,H=m,O=A)):(S=h,L=d,D=p,j=A,h>=0?(b=c,y=l,C=u,T=f,F=v,P=g,H=m,O=_):(b=l,y=c,C=f,T=u,F=g,P=v,H=_,O=m)),S===0)return null;let W=b/S,X=y/S,it=1/S,bt=C-W*L,dt=T-X*L,Ht=F-W*D,Nt=P-X*D,Wt=H-W*j,Y=O-X*j,Q=Wt*Nt-Y*Ht,rt=bt*Y-dt*Wt,Rt=Ht*dt-Nt*bt;if(n){if(Q<0||rt<0||Rt<0)return null}else if((Q<0||rt<0||Rt<0)&&(Q>0||rt>0||Rt>0))return null;let vt=Q+rt+Rt;if(vt===0)return null;let Dt=it*(Q*L+rt*D+Rt*j);return(vt>0?Dt<0:Dt>0)?null:this.at(Dt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mf=new Bt,us=new sr,Jo=new Ci,vf=new N,Qo=new N,ta=new N,ea=new N,sh=new N,ia=new N,gf=new N,na=new N,Qt=class extends ui{constructor(t=new Se,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(sh.fromBufferAttribute(u,t),o?ia.addScaledVector(sh,h):ia.addScaledVector(sh.sub(e),h))}e.add(ia)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Jo.containsPoint(us.origin)===!1&&(us.intersectSphere(Jo,vf)===null||us.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(mf.copy(r).invert(),us.copy(t.ray).applyMatrix4(mf),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],_=Math.max(p.start,d.start),A=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,E=A;x<E;x+=3){let w=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);n=sa(this,m,t,i,l,h,u,w,b,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let _=a.getX(p),A=a.getX(p+1),x=a.getX(p+2);n=sa(this,o,t,i,l,h,u,_,A,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],_=Math.max(p.start,d.start),A=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=_,E=A;x<E;x+=3){let w=x,b=x+1,y=x+2;n=sa(this,m,t,i,l,h,u,w,b,y),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let _=p,A=p+1,x=p+2;n=sa(this,o,t,i,l,h,u,_,A,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function rm(s,t,e,i,n,r,o,a){let c;if(t.side===ni?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===ln,a),c===null)return null;na.copy(a),na.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:s}}function sa(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,Qo),s.getVertexPosition(c,ta),s.getVertexPosition(l,ea);let h=rm(s,t,e,i,Qo,ta,ea,gf);if(h){let u=new N;$n.getBarycoord(gf,Qo,ta,ea,u),n&&(h.uv=$n.getInterpolatedAttribute(n,a,c,l,u,new At)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,c,l,u,new At)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};$n.getNormal(Qo,ta,ea,f.normal),h.face=f,h.barycoord=u}return h}var Ln=class extends ti{constructor(t=null,e=1,i=1,n,r,o,a,c,l=Le,h=Le,u,f){super(null,o,a,c,l,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Bt,xf=new Bt,ra=[],yf=new an,om=new Bt,Hr=new Qt,Vr=new Ci,Fn=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),yf.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Vr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Xs),xf.multiplyMatrices(i,Xs),Hr.matrixWorld=xf,Hr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(n*this.count),n,this.count,is,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new Ci,am=new At(.5,.5),oa=new N,rr=class{constructor(t=new yi,e=new yi,i=new yi,n=new yi,r=new yi,o=new yi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],g=r[9],p=r[10],m=r[11],_=r[12],A=r[13],x=r[14],E=r[15];if(n[0].setComponents(l-o,d-h,m-v,E-_).normalize(),n[1].setComponents(l+o,d+h,m+v,E+_).normalize(),n[2].setComponents(l+a,d+u,m+g,E+A).normalize(),n[3].setComponents(l-a,d-u,m-g,E-A).normalize(),i)n[4].setComponents(c,f,p,x).normalize(),n[5].setComponents(l-c,d-f,m-p,E-x).normalize();else if(n[4].setComponents(l-c,d-f,m-p,E-x).normalize(),e===Ki)n[5].setComponents(l+c,d+f,m+p,E+x).normalize();else if(e===Js)n[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=am.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(oa.x=n.normal.x>0?t.max.x:t.min.x,oa.y=n.normal.y>0?t.max.y:t.min.y,oa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ea=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_f=new Bt,uh=new sr,aa=new Ci,ca=new N,Yn=class extends ui{constructor(t=new Se,e=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(n),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;_f.copy(n).invert(),uh.copy(t.ray).applyMatrix4(_f);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=f,g=d;v<g;v++){let p=l.getX(v);ca.fromBufferAttribute(u,p),wf(ca,p,c,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=f,g=d;v<g;v++)ca.fromBufferAttribute(u,v),wf(ca,v,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wf(s,t,e,i,n,r,o){let a=uh.distanceSqToPoint(s);if(a<e){let c=new N;uh.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends ti{constructor(t=[],e=ts,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var cn=class extends ti{constructor(t,e,i=Li,n,r,o,a=Le,c=Le,l,h=rn,u=1){if(h!==rn&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends cn{constructor(t,e=Li,i=ts,n,r,o=Le,a=Le,c,l=rn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ms=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class s extends Se{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function v(g,p,m,_,A,x,E,w,b,y,S){let C=x/b,T=E/y,L=x/2,F=E/2,P=w/2,D=b+1,H=y+1,O=0,j=0,W=new N;for(let X=0;X<H;X++){let it=X*T-F;for(let bt=0;bt<D;bt++){let dt=bt*C-L;W[g]=dt*_,W[p]=it*A,W[m]=P,l.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/b),u.push(1-X/y),O+=1}}for(let X=0;X<y;X++)for(let it=0;it<b;it++){let bt=f+it+D*X,dt=f+it+D*(X+1),Ht=f+(it+1)+D*(X+1),Nt=f+(it+1)+D*X;c.push(bt,dt,Nt),c.push(dt,Ht,Nt),j+=6}a.addGroup(d,j,S),d+=j,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vs=class s extends Se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],v=[],g=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let A=0;A<l;A++){let x=A*u-r;v.push(x,-_,0),g.push(0,0,1),p.push(A/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let A=_+l*m,x=_+l*(m+1),E=_+1+l*(m+1),w=_+1+l*m;d.push(A,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class s extends Se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],v=[],g=[],p=[];for(let m=0;m<=i;m++){let _=[],A=m/i,x=o+A*a,E=t*Math.cos(x),w=Math.sqrt(t*t-E*E),b=0;m===0&&o===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let y=0;y<=e;y++){let S=y/e,C=n+S*r;u.x=-w*Math.cos(C),u.y=E,u.z=w*Math.sin(C),v.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(S+b,1-A),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=h[m][_+1],x=h[m][_],E=h[m+1][_],w=h[m+1][_+1];(m!==0||o>0)&&d.push(A,x,w),(m!==i-1||c<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(bf(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(bf(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function pi(s){let t={};for(let e=0;e<s.length;e++){let i=_s(s[e]);for(let n in i)t[n]=i[n]}return t}function bf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var d0={clone:_s,merge:pi},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new At().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Aa=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zr=class extends Aa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ra=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function rh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=t,a=2*e-i;break;case hh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=t,c=2*i-e;break;case hh:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(i-e)/(n-e),g=v*v,p=g*v,m=-f*p+2*f*g-f*v,_=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*v+1,A=(-1-d)*p+(1.5+d)*g+.5*v,x=d*p-d*g;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+A*o[c+E]+x*o[u+E];return r}},Ia=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},La=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Kn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(i-e)/(n-e),g=1-v;for(let p=0;p!==a;++p)r[p]=o[l+p]*g+o[c+p]*v;return r}let f=a*2,d=t-1;for(let v=0;v!==a;++v){let g=o[l+v],p=o[c+v],m=d*f+v*2,_=u[m],A=u[m+1],x=t*f+v*2,E=h[x],w=h[x+1],b=fm(i,e,_,E,n);r[v]=p0(b,g,A,w,p)}return r}};function p0(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function um(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function fm(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=p0(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let c=um(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Pi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),rh(t.settings)&&(i.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;rh(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ot("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&zp(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let v=0;v!==i;++v){let g=e[u+v];if(g!==e[f+v]||g!==e[d+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,rh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Mf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=wa;var Zn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Gr;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Na.prototype.ValueTypeName="color";var Da=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Da.prototype.ValueTypeName="number";var Ua=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)Di.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jr=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Gr;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};ka.prototype.ValueTypeName="vector";var za=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],v=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new za,Oa=class{constructor(t){this.manager=t!==void 0?t:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends ui{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oh=new Bt,Sf=new N,Ef=new N,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new N,ha=new Di,nn=new N,Qn=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ha,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(la,ha,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xn=new N,Tf=new At,Af=new At,ii=class extends Qn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ui=class extends Qn{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends Ha{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gs=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,js=1,Va=class extends ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ii(Ys,js,t,e);n.layers=this.layers,this.add(n);let r=new ii(Ys,js,t,e);r.layers=this.layers,this.add(r);let o=new ii(Ys,js,t,e);o.layers=this.layers,this.add(o);let a=new ii(Ys,js,t,e);a.layers=this.layers,this.add(a);let c=new ii(Ys,js,t,e);c.layers=this.layers,this.add(c);let l=new ii(Ys,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ga=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zh="\\[\\]\\.:\\/",dm=new RegExp("["+zh+"]","g"),Oh="[^"+zh+"]",pm="[^"+zh.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),vm=/(WCOD+)?/.source.replace("WCOD",pm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),ym=new RegExp("^"+mm+vm+gm+xm+"$"),_m=["material","materials","bones","map"],dh=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);_m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=dh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Rf=new Bt,to=class{constructor(t,e,i=0,n=1/0){this.ray=new sr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,i=[]){return ph(t,this,i,e),i.sort(Cf),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)ph(t[n],this,i,e);return i.sort(Cf),i}};function Cf(s,t){return s.distance-t.distance}function ph(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ph(r[o],t,e,!0)}}var mh=class s{static{s.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Bh(s,t,e,i){let n=wm(i);switch(e){case Nh:return s*t;case is:return s*t/n.components*n.byteLength;case ja:return s*t/n.components*n.byteLength;case ns:return s*t*2/n.components*n.byteLength;case Ka:return s*t*2/n.components*n.byteLength;case Dh:return s*t*3/n.components*n.byteLength;case je:return s*t*4/n.components*n.byteLength;case Za:return s*t*4/n.components*n.byteLength;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:case ec:return Math.max(s,16)*Math.max(t,8)/4;case Ja:case tc:return Math.max(s,8)*Math.max(t,8)/2;case ic:case nc:case rc:case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sc:case co:case ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bc:case Mc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ec:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case lo:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(s){switch(s){case Mi:case Ph:return{byteLength:1,components:1};case hr:case Ih:case Ne:return{byteLength:2,components:1};case $a:case Ya:return{byteLength:2,components:4};case Li:case Xa:case di:return{byteLength:4,components:1};case Lh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function k0(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mm(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],g=u[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let g=u[d];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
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
#endif`,bv=`uniform sampler2D dfgLUT;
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
}`,Mv=`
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#if defined( USE_POINTS_UV )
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
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$v=`#ifdef USE_NORMALMAP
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
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Sm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Fm,begin_vertex:Nm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:km,bumpmap_pars_fragment:zm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:$m,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:jm,displacementmap_pars_vertex:Km,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Qm,colorspace_fragment:tv,colorspace_pars_fragment:ev,envmap_fragment:iv,envmap_common_pars_fragment:nv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:vv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:cv,fog_fragment:lv,fog_pars_fragment:hv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:fv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:gv,lights_toon_pars_fragment:xv,lights_phong_fragment:yv,lights_phong_pars_fragment:_v,lights_physical_fragment:wv,lights_physical_pars_fragment:bv,lights_fragment_begin:Mv,lights_fragment_maps:Sv,lights_fragment_end:Ev,lightprobes_pars_fragment:Tv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Pv,map_fragment:Iv,map_pars_fragment:Lv,map_particle_fragment:Fv,map_particle_pars_fragment:Nv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Uv,morphinstance_vertex:kv,morphcolor_vertex:zv,morphnormal_vertex:Ov,morphtarget_pars_vertex:Bv,morphtarget_vertex:Hv,normal_fragment_begin:Vv,normal_fragment_maps:Gv,normal_pars_fragment:Wv,normal_pars_vertex:qv,normal_vertex:Xv,normalmap_pars_fragment:$v,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Zv,opaque_fragment:Jv,packing:Qv,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ig,dithering_pars_fragment:ng,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:vg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:_g,uv_pars_vertex:wg,uv_vertex:bg,worldpos_vertex:Mg,background_vert:Sg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Fg,equirect_vert:Ng,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:kg,meshbasic_vert:zg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Gg,meshnormal_vert:Wg,meshnormal_frag:qg,meshphong_vert:Xg,meshphong_frag:$g,meshphysical_vert:Yg,meshphysical_frag:jg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:Jg,points_frag:Qg,shadow_vert:tx,shadow_frag:ex,sprite_vert:ix,sprite_frag:nx},ft={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},un={basic:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:pi([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:pi([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:pi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:pi([ft.points,ft.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:pi([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:pi([ft.common,ft.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:pi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:pi([ft.sprite,ft.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:pi([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:pi([ft.lights,ft.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};un.physical={uniforms:pi([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Ic={r:0,b:0,g:0},sx=new Bt,z0=new qt;z0.set(-1,0,0,0,1,0,0,0,1);function rx(s,t,e,i,n,r){let o=new Ft(0),a=n===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let x=_.backgroundBlurriness>0;A=t.get(A,x)}return A}function v(_){let A=!1,x=d(_);x===null?p(o,a):x&&x.isColor&&(p(x,1),A=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,A){let x=d(A);x&&(x.isCubeTexture||x.mapping===io)?(l===void 0&&(l=new Qt(new jn(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:_s(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(z0),l.material.toneMapped=ne.getTransfer(x.colorSpace)!==pe,(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qt(new vs(2,2),new le({name:"BackgroundMaterial",uniforms:_s(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ne.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,A){_.getRGB(Ic,kh(s)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,A,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,A=1){o.set(_),a=A,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:v,addToRenderList:g,dispose:m}}function ox(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(T,L,F,P,D){let H=!1,O=u(T,P,F,L);r!==O&&(r=O,l(r.object)),H=d(T,P,F,D),H&&v(T,P,F,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(T,L,F,P),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function u(T,L,F,P){let D=P.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let O=T.isInstancedMesh===!0?T.id:0,j=H[O];j===void 0&&(j={},H[O]=j);let W=j[F.id];W===void 0&&(W={},j[F.id]=W);let X=W[D];return X===void 0&&(X=f(c()),W[D]=X),X}function f(T){let L=[],F=[],P=[];for(let D=0;D<e;D++)L[D]=0,F[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:T,attributes:{},index:null}}function d(T,L,F,P){let D=r.attributes,H=L.attributes,O=0,j=F.getAttributes();for(let W in j)if(j[W].location>=0){let it=D[W],bt=H[W];if(bt===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(bt=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(bt=T.instanceColor)),it===void 0||it.attribute!==bt||bt&&it.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function v(T,L,F,P){let D={},H=L.attributes,O=0,j=F.getAttributes();for(let W in j)if(j[W].location>=0){let it=H[W];it===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let bt={};bt.attribute=it,it&&it.data&&(bt.data=it.data),D[W]=bt,O++}r.attributes=D,r.attributesNum=O,r.index=P}function g(){let T=r.newAttributes;for(let L=0,F=T.length;L<F;L++)T[L]=0}function p(T){m(T,0)}function m(T,L){let F=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;F[T]=1,P[T]===0&&(s.enableVertexAttribArray(T),P[T]=1),D[T]!==L&&(s.vertexAttribDivisor(T,L),D[T]=L)}function _(){let T=r.newAttributes,L=r.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==T[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function A(T,L,F,P,D,H,O){O===!0?s.vertexAttribIPointer(T,L,F,D,H):s.vertexAttribPointer(T,L,F,P,D,H)}function x(T,L,F,P){g();let D=P.attributes,H=F.getAttributes(),O=L.defaultAttributeValues;for(let j in H){let W=H[j];if(W.location>=0){let X=D[j];if(X===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){let it=X.normalized,bt=X.itemSize,dt=t.get(X);if(dt===void 0)continue;let Ht=dt.buffer,Nt=dt.type,Wt=dt.bytesPerElement,Y=Nt===s.INT||Nt===s.UNSIGNED_INT||X.gpuType===Xa;if(X.isInterleavedBufferAttribute){let Q=X.data,rt=Q.stride,Rt=X.offset;if(Q.isInstancedInterleavedBuffer){for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt,Q.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<W.locationSize;vt++)p(W.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let vt=0;vt<W.locationSize;vt++)A(W.location+vt,bt/W.locationSize,Nt,it,rt*Wt,(Rt+bt/W.locationSize*vt)*Wt,Y)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q,X.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<W.locationSize;Q++)p(W.location+Q);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let Q=0;Q<W.locationSize;Q++)A(W.location+Q,bt/W.locationSize,Nt,it,bt*Wt,bt/W.locationSize*Q*Wt,Y)}}else if(O!==void 0){let it=O[j];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(W.location,it);break;case 3:s.vertexAttrib3fv(W.location,it);break;case 4:s.vertexAttrib4fv(W.location,it);break;default:s.vertexAttrib1fv(W.location,it)}}}}_()}function E(){S();for(let T in i){let L=i[T];for(let F in L){let P=L[F];for(let D in P){let H=P[D];for(let O in H)h(H[O].object),delete H[O];delete P[D]}}delete i[T]}}function w(T){if(i[T.id]===void 0)return;let L=i[T.id];for(let F in L){let P=L[F];for(let D in P){let H=P[D];for(let O in H)h(H[O].object),delete H[O];delete P[D]}}delete i[T.id]}function b(T){for(let L in i){let F=i[L];for(let P in F){let D=F[P];if(D[T.id]===void 0)continue;let H=D[T.id];for(let O in H)h(H[O].object),delete H[O];delete D[T.id]}}}function y(T){for(let L in i){let F=i[L],P=T.isInstancedMesh===!0?T.id:0,D=F[P];if(D!==void 0){for(let H in D){let O=D[H];for(let j in O)h(O[j].object),delete O[j];delete D[H]}delete F[P],Object.keys(F).length===0&&delete i[L]}}}function S(){C(),o=!0,r!==n&&(r=n,l(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:S,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function ax(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(b){return!(b!==je&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let y=b===Ne&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Mi&&b!==di&&!y&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:x,maxSamples:E,samples:w}}function lx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new yi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||v===null||v.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,A=_*4,x=m.clippingState||null;c.value=x,x=h(v,f,A,d);for(let E=0;E!==A;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,v){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,v!==!0||p===null){let m=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,x=d;A!==g;++A,x+=4)o.copy(u[A]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var dr=4,hx=6,ux=20,fx=256,fo=new Ui,v0=new Ft,Hh=null,Vh=0,Gh=0,Wh=!1,dx=new N,ws=new N,mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=dx}=r;Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Vh,Gh),this._renderer.xr.enabled=Wh,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),Gh=this._renderer.getActiveMipmapLevel(),Wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ce,minFilter:ce,generateMipmaps:!1,type:Ne,format:je,colorSpace:ps,depthBuffer:!1},n=g0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=px(r)),this._blurMaterial=vx(r,t,e),this._ggxMaterial=mx(r,t,e)}return n}_compileMaterial(t){let e=new Qt(new Se,t);this._renderer.compile(e,fo)}_sceneToCubeUV(t,e,i,n,r){let c=new ii(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(v0),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new jn,new In({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,p=g.material,m=!1,_=t.background;_?_.isColor&&(p.color.copy(_),t.background=null,m=!0):(p.color.copy(v0),m=!0);for(let A=0;A<6;A++){let x=A%3;x===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):x===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let E=this._cubeSize;fr(n,x*E,A>2?E:0,E,E),u.setRenderTarget(n),m&&u.render(g,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ts||t.mapping===xs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());let r=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;fr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,fo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:v}=this,g=this._sizeLods[i],p=3*g*(i>v-dr?i-v+dr:0),m=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=v-e,fr(r,p,m,3*g,2*g),n.setRenderTarget(r),n.render(a,fo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=v-i,fr(t,p,m,3*g,2*g),n.setRenderTarget(t),n.render(a,fo)}_blur(t,e,i,n){let r=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,n,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[n];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],u=3*h*(n>this._lodMax-dr?n-this._lodMax+dr:0),f=4*(this._cubeSize-h);fr(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(c,fo)}};function px(s){let t=[],e=[],i=s,n=s-dr+1+hx;for(let r=0;r<n;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,v=new Float32Array(d*f*u),g=new Float32Array(d*f*u);for(let m=0;m<u;m++){let _=m%3*2/3-1,A=m>2?0:-1,x=[_,A,0,_+2/3,A,0,_+2/3,A+1,0,_,A,0,_+2/3,A+1,0,_,A+1,0];v.set(x,d*f*m);for(let E=0;E<f;E++){let w=h[E*2]*2-1,b=h[E*2+1]*2-1;m===0?ws.set(1,b,w):m===1?ws.set(-w,1,-b):m===2?ws.set(-w,b,1):m===3?ws.set(-1,b,-w):m===4?ws.set(-w,-1,b):ws.set(w,b,-1),ws.toArray(g,(m*f+E)*d)}}let p=new Se;p.setAttribute("position",new ve(v,d)),p.setAttribute("outputDirection",new ve(g,d)),e.push(new Qt(p,null)),i>dr&&i--}return{lodMeshes:e,sizeLods:t}}function g0(s,t,e){let i=new Pe(s,t,e);return i.texture.mapping=io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function mx(s,t,e){return new le({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function vx(s,t,e){return new le({name:"SphericalGaussianBlur",defines:{SAMPLES:ux,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function x0(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function y0(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Dc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Fc=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Kr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new jn(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:ki});r.uniforms.tEquirect.value=e;let o=new Qt(n,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=ce),new Va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}};function gx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ys||d===Wa)if(t.has(f)){let v=t.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let g=new Fc(v.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",l),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,v=d===ys||d===Wa,g=d===ts||d===xs;if(v||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new mr(s)),p=v?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return v&&_&&_.height>0||g&&_&&c(_)?(i===null&&(i=new mr(s)),p=v?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===ys?f.mapping=ts:d===Wa&&(f.mapping=xs),f}function c(f){let d=0,v=6;for(let g=0;g<v;g++)f[g]!==void 0&&d++;return d===v}function l(f){let d=f.target;d.removeEventListener("dispose",l);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function xx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ds("WebGLRenderer: "+i+" extension not supported."),n}}}function yx(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,v=u.attributes.position,g=0;if(v===void 0)return;if(d!==null){let _=d.array;g=d.version;for(let A=0,x=_.length;A<x;A+=3){let E=_[A+0],w=_[A+1],b=_[A+2];f.push(E,w,w,b,b,E)}}else{let _=v.array;g=v.version;for(let A=0,x=_.length/3-1;A<x;A+=3){let E=A+0,w=A+1,b=A+2;f.push(E,w,w,b,b,E)}}let p=new(v.count>=65535?jr:Yr)(f,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function _x(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function bx(s,t,e){let i=new WeakMap,n=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;d===!0&&(A=1),v===!0&&(A=2),g===!0&&(A=3);let x=a.attributes.position.count*A,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*u),b=new Xr(w,x,E,u);b.type=di,b.needsUpdate=!0;let y=A*4;for(let C=0;C<u;C++){let T=p[C],L=m[C],F=_[C],P=x*E*4*C;for(let D=0;D<T.count;D++){let H=D*y;d===!0&&(n.fromBufferAttribute(T,D),w[P+H+0]=n.x,w[P+H+1]=n.y,w[P+H+2]=n.z,w[P+H+3]=0),v===!0&&(n.fromBufferAttribute(L,D),w[P+H+4]=n.x,w[P+H+5]=n.y,w[P+H+6]=n.z,w[P+H+7]=0),g===!0&&(n.fromBufferAttribute(F,D),w[P+H+8]=n.x,w[P+H+9]=n.y,w[P+H+10]=n.z,w[P+H+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:b,size:new At(x,E)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Mx(s,t,e,i,n){let r=new WeakMap;function o(l){let h=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Sx={[bh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function Ex(s,t,e,i,n,r){let o=new Pe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new Se;l.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ze([0,2,0,0,2,0],2));let h=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(l,h),f=new Ui(-1,1,1,-1,0,1),d=null,v=null,g=!1,p,m=null,_=[],A=!1;this.setSize=function(x,E){o.setSize(x,E),a!==null&&a.setSize(x,E),c!==null&&c.setSize(x,E);for(let w=0;w<_.length;w++){let b=_[w];b.setSize&&b.setSize(x,E)}},this.setEffects=function(x){_=x,A=_.length>0&&_[0].isRenderPass===!0;let E=o.width,w=o.height;_.length>0&&a===null&&(a=new Pe(E,w,{type:Ne,depthBuffer:!1,stencilBuffer:!1}),c=new Pe(E,w,{type:Ne,depthBuffer:!1,stencilBuffer:!1}));for(let b=0;b<_.length;b++){let y=_[b];y.setSize&&y.setSize(E,w)}},this.begin=function(x,E){if(g||x.toneMapping===Ii&&_.length===0)return!1;if(m=E,E!==null){let w=E.width,b=E.height;(o.width!==w||o.height!==b)&&this.setSize(w,b)}return A===!1&&x.setRenderTarget(o),p=x.toneMapping,x.toneMapping=Ii,!0},this.hasRenderPass=function(){return A},this.end=function(x,E){x.toneMapping=p,g=!0;let w=o,b=a;for(let y=0;y<_.length;y++){let S=_[y];S.enabled!==!1&&(S.render(x,b,w,E),S.needsSwap!==!1&&(w=b,b=b===a?c:a))}if(d!==x.outputColorSpace||v!==x.toneMapping){d=x.outputColorSpace,v=x.toneMapping,h.defines={},ne.getTransfer(d)===pe&&(h.defines.SRGB_TRANSFER="");let y=Sx[v];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(m),x.render(u,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var O0=new ti,$h=new cn(1,1),B0=new Xr,H0=new er,V0=new Kr,_0=[],w0=[],b0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);function vr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=_0[n];if(r===void 0&&(r=new Float32Array(n),_0[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Uc(s,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Tx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function Px(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;S0.set(i),s.uniformMatrix2fv(this.addr,!1,S0),Ze(e,i)}}function Ix(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;M0.set(i),s.uniformMatrix3fv(this.addr,!1,M0),Ze(e,i)}}function Lx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;b0.set(i),s.uniformMatrix4fv(this.addr,!1,b0),Ze(e,i)}}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function kx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Hx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?($h.compareFunction=e.isReversedDepthBuffer()?Pc:Cc,r=$h):r=O0,e.setTexture2D(t||r,n)}function Vx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||H0,n)}function Gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||V0,n)}function Wx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||B0,n)}function qx(s){switch(s){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Fx;case 35667:case 35671:return Nx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return kx;case 36294:return zx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Xx(s,t){s.uniform1fv(this.addr,t)}function $x(s,t){let e=vr(t,this.size,2);s.uniform2fv(this.addr,e)}function Yx(s,t){let e=vr(t,this.size,3);s.uniform3fv(this.addr,e)}function jx(s,t){let e=vr(t,this.size,4);s.uniform4fv(this.addr,e)}function Kx(s,t){let e=vr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zx(s,t){let e=vr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jx(s,t){let e=vr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qx(s,t){s.uniform1iv(this.addr,t)}function ty(s,t){s.uniform2iv(this.addr,t)}function ey(s,t){s.uniform3iv(this.addr,t)}function iy(s,t){s.uniform4iv(this.addr,t)}function ny(s,t){s.uniform1uiv(this.addr,t)}function sy(s,t){s.uniform2uiv(this.addr,t)}function ry(s,t){s.uniform3uiv(this.addr,t)}function oy(s,t){s.uniform4uiv(this.addr,t)}function ay(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=$h:o=O0;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function cy(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||H0,r[o])}function ly(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||V0,r[o])}function hy(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||B0,r[o])}function uy(s){switch(s){case 5126:return Xx;case 35664:return $x;case 35665:return Yx;case 35666:return jx;case 35674:return Kx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Qx;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return iy;case 5125:return ny;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return hy}}var Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function E0(s,t){s.seq.push(t),s.map[t.id]=t}function fy(s,t,e){let i=s.name,n=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),o=qh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){E0(e,l===void 0?new Yh(a,s,t):new jh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Kh(a),E0(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);fy(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function T0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var dy=37297,py=0;function my(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var A0=new qt;function vy(s){ne._getMatrix(A0,ne.workingColorSpace,s);let t=`mat3( ${A0.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Wr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function R0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+my(s.getShaderSource(t),a)}else return r}function gy(s,t){let e=vy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var xy={[bh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[Th]:"Custom"};function yy(s,t){let e=xy[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new N;function _y(){ne.getLuminanceCoefficients(Lc);let s=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function by(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function My(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function mo(s){return s!==""}function C0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function P0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(s){return s.replace(Sy,Ty)}var Ey=new Map;function Ty(s,t){let e=Kt[t];if(e===void 0){let i=Ey.get(t);if(i!==void 0)e=Kt[i],zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Zh(e)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(s){return s.replace(Ay,Ry)}function Ry(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function L0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Cy={[eo]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Py(s){return Cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iy={[ts]:"ENVMAP_TYPE_CUBE",[xs]:"ENVMAP_TYPE_CUBE",[io]:"ENVMAP_TYPE_CUBE_UV"};function Ly(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Iy[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Fy={[xs]:"ENVMAP_MODE_REFRACTION"};function Ny(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[wh]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Uy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[s.combine]||"ENVMAP_BLENDING_NONE"}function ky(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function zy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Py(e),l=Ly(e),h=Ny(e),u=Uy(e),f=ky(e),d=wy(e),v=by(r),g=n.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(p=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Zh(o),o=C0(o,e),o=P0(o,e),a=Zh(a),a=C0(a,e),a=P0(a,e),o=I0(o),a=I0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=_+p+o,x=_+m+a,E=T0(n,n.VERTEX_SHADER,A),w=T0(n,n.FRAGMENT_SHADER,x);n.attachShader(g,E),n.attachShader(g,w),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function b(T){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(E)||"",P=n.getShaderInfoLog(w)||"",D=L.trim(),H=F.trim(),O=P.trim(),j=!0,W=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,E,w);else{let X=R0(n,E,"vertex"),it=R0(n,w,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+X+`
`+it)}else D!==""?zt("WebGLProgram: Program Info Log:",D):(H===""||O==="")&&(W=!1);W&&(T.diagnostics={runnable:j,programLog:D,vertexShader:{log:H,prefix:p},fragmentShader:{log:O,prefix:m}})}n.deleteShader(E),n.deleteShader(w),y=new pr(n,g),S=My(n,g)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,dy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=py++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var Oy=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(s){return s===ns||s===co||s===lo}function Hy(s,t,e,i,n,r){let o=new ir,a=new Jh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,T,L,F){let P=T.fog,D=L.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=t.get(y.envMap||H,O),W=j&&j.mapping===io?j.image.height:null,X=d[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&zt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,bt=it!==void 0?it.length:0,dt=0;D.morphAttributes.position!==void 0&&(dt=1),D.morphAttributes.normal!==void 0&&(dt=2),D.morphAttributes.color!==void 0&&(dt=3);let Ht,Nt,Wt,Y;if(X){let Te=un[X];Ht=Te.vertexShader,Nt=Te.fragmentShader}else{Ht=y.vertexShader,Nt=y.fragmentShader;let Te=a.getVertexShaderStage(y),fe=a.getFragmentShaderStage(y);a.update(y,Te,fe),Wt=Te.id,Y=fe.id}let Q=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),Rt=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,Dt=!!y.map,we=!!y.matcap,Xt=!!j,Jt=!!y.aoMap,oe=!!y.lightMap,$t=!!y.bumpMap&&y.wireframe===!1,be=!!y.normalMap,We=!!y.displacementMap,oi=!!y.emissiveMap,Ie=!!y.metalnessMap,qe=!!y.roughnessMap,z=y.anisotropy>0,ai=y.clearcoat>0,me=y.dispersion>0,I=y.retroreflectivity>0,M=y.iridescence>0,B=y.sheen>0,q=y.transmission>0,K=z&&!!y.anisotropyMap,st=ai&&!!y.clearcoatMap,ot=ai&&!!y.clearcoatNormalMap,Z=ai&&!!y.clearcoatRoughnessMap,et=M&&!!y.iridescenceMap,at=M&&!!y.iridescenceThicknessMap,Ct=B&&!!y.sheenColorMap,ut=B&&!!y.sheenRoughnessMap,ct=!!y.specularMap,Pt=!!y.specularColorMap,kt=!!y.specularIntensityMap,jt=q&&!!y.transmissionMap,k=q&&!!y.thicknessMap,lt=!!y.gradientMap,tt=!!y.alphaMap,ht=y.alphaTest>0,gt=!!y.alphaHash,nt=!!y.extensions,It=Ii;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(It=s.toneMapping);let Et={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:Ht,fragmentShader:Nt,defines:y.defines,customVertexShaderID:Wt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&L.instanceColor!==null,instancingMorph:Rt&&L.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:we,envMap:Xt,envMapMode:Xt&&j.mapping,envMapCubeUVHeight:W,aoMap:Jt,lightMap:oe,bumpMap:$t,normalMap:be,displacementMap:We,emissiveMap:oi,normalMapObjectSpace:be&&y.normalMapType===Qf,normalMapTangentSpace:be&&y.normalMapType===Rc,packedNormalMap:be&&y.normalMapType===Rc&&By(y.normalMap.format),metalnessMap:Ie,roughnessMap:qe,anisotropy:z,anisotropyMap:K,clearcoat:ai,clearcoatMap:st,clearcoatNormalMap:ot,clearcoatRoughnessMap:Z,dispersion:me,retroreflection:I,iridescence:M,iridescenceMap:et,iridescenceThicknessMap:at,sheen:B,sheenColorMap:Ct,sheenRoughnessMap:ut,specularMap:ct,specularColorMap:Pt,specularIntensityMap:kt,transmission:q,transmissionMap:jt,thicknessMap:k,gradientMap:lt,opaque:y.transparent===!1&&y.blending===lr&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:ht,alphaHash:gt,combine:y.combine,mapUv:Dt&&v(y.map.channel),aoMapUv:Jt&&v(y.aoMap.channel),lightMapUv:oe&&v(y.lightMap.channel),bumpMapUv:$t&&v(y.bumpMap.channel),normalMapUv:be&&v(y.normalMap.channel),displacementMapUv:We&&v(y.displacementMap.channel),emissiveMapUv:oi&&v(y.emissiveMap.channel),metalnessMapUv:Ie&&v(y.metalnessMap.channel),roughnessMapUv:qe&&v(y.roughnessMap.channel),anisotropyMapUv:K&&v(y.anisotropyMap.channel),clearcoatMapUv:st&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(y.sheenRoughnessMap.channel),specularMapUv:ct&&v(y.specularMap.channel),specularColorMapUv:Pt&&v(y.specularColorMap.channel),specularIntensityMapUv:kt&&v(y.specularIntensityMap.channel),transmissionMapUv:jt&&v(y.transmissionMap.channel),thicknessMapUv:k&&v(y.thicknessMap.channel),alphaMapUv:tt&&v(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(be||z),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Dt||tt),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:oi&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===ni,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(S,y),_(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function A(y){let S=d[y.type],C;if(S){let T=un[S];C=d0.clone(T.uniforms)}else C=y.uniforms;return C}function x(y,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new zy(s,S,y,n),l.push(C),h.set(S,C)),C}function E(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:A,acquireProgram:x,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:b}}function Vy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Gy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function F0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function N0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,v,g,p,m){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:v,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=v,_.materialVariant=o(f),_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function c(f,d,v,g,p,m,_){_.reversedDepth===!0&&(p=-p);let A=a(f,d,v,g,p,m);v.transmission>0?i.push(A):v.transparent===!0?n.push(A):e.push(A)}function l(f,d,v,g,p,m){let _=a(f,d,v,g,p,m);v.transmission>0?i.unshift(_):v.transparent===!0?n.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Gy),i.length>1&&i.sort(d||F0),n.length>1&&n.sort(d||F0)}function u(){for(let f=t,d=s.length;f<d;f++){let v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function Wy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new N0,s.set(i,[o])):n>=r.length?(o=new N0,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function qy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Xy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $y=0;function Yy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jy(s){let t=new qy,e=Xy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let n=new N,r=new Bt,o=new Bt;function a(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,v=0,g=0,p=0,m=0,_=0,A=0,x=0,E=0,w=0,b=0,y=0,S=0,C=0;l.sort(Yy);for(let L=0,F=l.length;L<F;L++){let P=l[L],D=P.color,H=P.intensity,O=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ns?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*H,u+=D.g*H,f+=D.b*H;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],H);C++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,it=e.get(P);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[v]=it,i.sunShadowMap[v]=j;let bt=X.getViewportCount();for(let dt=0;dt<bt;dt++)i.sunShadowMatrix[g+dt]=X.getMatrix(dt),i.sunShadowCascade[g+dt]=X._cascadeData[dt];g+=bt,v++}i.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,it=e.get(P);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar(H),W.distance=O,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[_]=W;let X=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,X.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[_]=X.matrix,P.castShadow){let it=e.get(P);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,i.spotShadow[_]=it,i.spotShadowMap[_]=j,b++}_++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(D).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[A]=W,A++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let X=P.shadow,it=e.get(P);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H),W.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[x]=W,x++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==A||T.hemiLength!==x||T.numSunShadows!==v||T.numDirectionalShadows!==E||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==y||T.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+y-S,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,T.sunLength=d,T.directionalLength=p,T.pointLength=m,T.spotLength=_,T.rectAreaLength=A,T.hemiLength=x,T.numSunShadows=v,T.numDirectionalShadows=E,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=y,T.numLightProbes=C,i.version=$y++)}function c(l,h){let u=0,f=0,d=0,v=0,g=0,p=0,m=h.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let x=l[_];if(x.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),f++}else if(x.isSpotLight){let E=i.spot[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),v++}else if(x.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function D0(s){let t=new jy(s),e=[],i=[],n=[];function r(f){u.camera=f,e.length=0,i.length=0,n.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function c(f){n.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Ky(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new D0(s),t.set(n,[a])):r>=o.length?(a=new D0(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`,Qy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],t1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],U0=new Bt,po=new N,Xh=new N;function e1(s,t,e){let i=new rr,n=new At,r=new At,o=new _t,a=new Ra,c=new Ca,l={},h=e.maxTextureSize,u={[ln]:ni,[ni]:ln,[Fe]:Fe},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Se;v.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let m=this.type;this.render=function(w,b,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Lf&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);let S=s.getRenderTarget(),C=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=w.length;P<D;P++){let H=w[P],O=H.shadow;if(O===void 0){zt("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let j=O.getFrameExtents();n.multiply(j),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,O.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===cr){if(H.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pe(n.x,n.y,{format:ns,type:Ne,minFilter:ce,magFilter:ce,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new cn(n.x,n.y,di),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=rn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le}else H.isPointLight?(O.map=new Fc(n.x),O.map.depthTexture=new Ta(n.x,Li)):(O.map=new Pe(n.x,n.y),O.map.depthTexture=new cn(n.x,n.y,Li)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=rn,this.type===eo?(O.map.depthTexture.compareFunction=W?Pc:Cc,O.map.depthTexture.minFilter=ce,O.map.depthTexture.magFilter=ce):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,y);for(let it=0;it<X;it++){let bt=O.getCamera(it);if(H.isPointLight){let dt=O.camera,Ht=O.matrix,Nt=H.distance||dt.far;Nt!==dt.far&&(dt.far=Nt,dt.updateProjectionMatrix()),po.setFromMatrixPosition(H.matrixWorld),dt.position.copy(po),Xh.copy(dt.position),Xh.add(Qy[it]),dt.up.copy(t1[it]),dt.lookAt(Xh),dt.updateMatrixWorld(),Ht.makeTranslation(-po.x,-po.y,-po.z),U0.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(U0,dt.coordinateSystem,dt.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,it),s.clear();else{it===0&&(s.setRenderTarget(O.map),s.clear());let dt=O.getViewport(it);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),L.viewport(o)}i=O.getFrustum(it),x(b,y,bt,H,this.type)}O.isPointLightShadow!==!0&&this.type===cr&&_(O,y),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(S,C,T)};function _(w,b){let y=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pe(n.x,n.y,{format:ns,type:Ne}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,y,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,y,d,g,null)}function A(w,b,y,S){let C=null,T=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)C=T;else if(C=y.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=C.uuid,F=b.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let D=P[F];D===void 0&&(D=C.clone(),P[F]=D,b.addEventListener("dispose",E)),C=D}if(C.visible=b.visible,C.wireframe=b.wireframe,S===cr?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=s.properties.get(C);L.light=y}return C}function x(w,b,y,S,C){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===cr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=t.update(w),P=w.material;if(Array.isArray(P)){let D=F.groups;for(let H=0,O=D.length;H<O;H++){let j=D[H],W=P[j.materialIndex];if(W&&W.visible){let X=A(w,W,S,C);w.onBeforeShadow(s,w,b,y,F,X,j),s.renderBufferDirect(y,null,F,X,w,j),w.onAfterShadow(s,w,b,y,F,X,j)}}}else if(P.visible){let D=A(w,P,S,C);w.onBeforeShadow(s,w,b,y,F,D,null),s.renderBufferDirect(y,null,F,D,w,null),w.onAfterShadow(s,w,b,y,F,D,null)}}let L=w.children;for(let F=0,P=L.length;F<P;F++)x(L[F],b,y,S,C)}function E(w){w.target.removeEventListener("dispose",E);for(let y in l){let S=l[y],C=w.target.uuid;C in S&&(S[C].dispose(),delete S[C])}}}function i1(s,t){function e(){let k=!1,lt=new _t,tt=null,ht=new _t(0,0,0,0);return{setMask:function(gt){tt!==gt&&!k&&(s.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){k=gt},setClear:function(gt,nt,It,Et,Te){Te===!0&&(gt*=Et,nt*=Et,It*=Et),lt.set(gt,nt,It,Et),ht.equals(lt)===!1&&(s.clearColor(gt,nt,It,Et),ht.copy(lt))},reset:function(){k=!1,tt=null,ht.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,tt=null,ht=null,gt=null;return{setReversed:function(nt){if(lt!==nt){let It=t.get("EXT_clip_control");nt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),lt=nt;let Et=gt;gt=null,this.setClear(Et)}},getReversed:function(){return lt},setTest:function(nt){nt?Q(s.DEPTH_TEST):rt(s.DEPTH_TEST)},setMask:function(nt){tt!==nt&&!k&&(s.depthMask(nt),tt=nt)},setFunc:function(nt){if(lt&&(nt=u0[nt]),ht!==nt){switch(nt){case da:s.depthFunc(s.NEVER);break;case pa:s.depthFunc(s.ALWAYS);break;case ma:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case ga:s.depthFunc(s.GEQUAL);break;case xa:s.depthFunc(s.GREATER);break;case ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=nt}},setLocked:function(nt){k=nt},setClear:function(nt){gt!==nt&&(gt=nt,lt&&(nt=1-nt),s.clearDepth(nt))},reset:function(){k=!1,tt=null,ht=null,gt=null,lt=!1}}}function n(){let k=!1,lt=null,tt=null,ht=null,gt=null,nt=null,It=null,Et=null,Te=null;return{setTest:function(fe){k||(fe?Q(s.STENCIL_TEST):rt(s.STENCIL_TEST))},setMask:function(fe){lt!==fe&&!k&&(s.stencilMask(fe),lt=fe)},setFunc:function(fe,Xi,tn){(tt!==fe||ht!==Xi||gt!==tn)&&(s.stencilFunc(fe,Xi,tn),tt=fe,ht=Xi,gt=tn)},setOp:function(fe,Xi,tn){(nt!==fe||It!==Xi||Et!==tn)&&(s.stencilOp(fe,Xi,tn),nt=fe,It=Xi,Et=tn)},setLocked:function(fe){k=fe},setClear:function(fe){Te!==fe&&(s.clearStencil(fe),Te=fe)},reset:function(){k=!1,lt=null,tt=null,ht=null,gt=null,nt=null,It=null,Et=null,Te=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,v=[],g=null,p=!1,m=null,_=null,A=null,x=null,E=null,w=null,b=null,y=new Ft(0,0,0),S=0,C=!1,T=null,L=null,F=null,P=null,D=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=j>=2);let X=null,it={},bt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Ht=new _t().fromArray(bt),Nt=new _t().fromArray(dt);function Wt(k,lt,tt,ht){let gt=new Uint8Array(4),nt=s.createTexture();s.bindTexture(k,nt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<tt;It++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(lt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return nt}let Y={};Y[s.TEXTURE_2D]=Wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(Zs),$t(!1),be(vh),Q(s.CULL_FACE),Jt(ki);function Q(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function rt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Rt(k,lt){return f[k]!==lt?(s.bindFramebuffer(k,lt),f[k]=lt,k===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=lt),k===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function vt(k,lt){let tt=v,ht=!1;if(k){tt=d.get(lt),tt===void 0&&(tt=[],d.set(lt,tt));let gt=k.textures;if(tt.length!==gt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,It=gt.length;nt<It;nt++)tt[nt]=s.COLOR_ATTACHMENT0+nt;tt.length=gt.length,ht=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,ht=!0);ht&&s.drawBuffers(tt)}function Dt(k){return g!==k?(s.useProgram(k),g=k,!0):!1}let we={[zi]:s.FUNC_ADD,[Ff]:s.FUNC_SUBTRACT,[Nf]:s.FUNC_REVERSE_SUBTRACT};we[Df]=s.MIN,we[Uf]=s.MAX;let Xt={[kf]:s.ZERO,[ei]:s.ONE,[zf]:s.SRC_COLOR,[_h]:s.SRC_ALPHA,[Wf]:s.SRC_ALPHA_SATURATE,[Vf]:s.DST_COLOR,[Bf]:s.DST_ALPHA,[Of]:s.ONE_MINUS_SRC_COLOR,[Nn]:s.ONE_MINUS_SRC_ALPHA,[Gf]:s.ONE_MINUS_DST_COLOR,[Hf]:s.ONE_MINUS_DST_ALPHA,[qf]:s.CONSTANT_COLOR,[Xf]:s.ONE_MINUS_CONSTANT_COLOR,[$f]:s.CONSTANT_ALPHA,[Yf]:s.ONE_MINUS_CONSTANT_ALPHA};function Jt(k,lt,tt,ht,gt,nt,It,Et,Te,fe){if(k===ki){p===!0&&(rt(s.BLEND),p=!1);return}if(p===!1&&(Q(s.BLEND),p=!0),k!==fi){if(k!==m||fe!==C){if((_!==zi||E!==zi)&&(s.blendEquation(s.FUNC_ADD),_=zi,E=zi),fe)switch(k){case lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFunc(s.ONE,s.ONE);break;case xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",k);break}else switch(k){case lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xh:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",k);break}A=null,x=null,w=null,b=null,y.set(0,0,0),S=0,m=k,C=fe}return}gt=gt||lt,nt=nt||tt,It=It||ht,(lt!==_||gt!==E)&&(s.blendEquationSeparate(we[lt],we[gt]),_=lt,E=gt),(tt!==A||ht!==x||nt!==w||It!==b)&&(s.blendFuncSeparate(Xt[tt],Xt[ht],Xt[nt],Xt[It]),A=tt,x=ht,w=nt,b=It),(Et.equals(y)===!1||Te!==S)&&(s.blendColor(Et.r,Et.g,Et.b,Te),y.copy(Et),S=Te),m=k,C=!1}function oe(k,lt){k.side===Fe?rt(s.CULL_FACE):Q(s.CULL_FACE);let tt=k.side===ni;lt&&(tt=!tt),$t(tt),k.blending===lr&&k.transparent===!1?Jt(ki):Jt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ht=k.stencilWrite;a.setTest(ht),ht&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),oi(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $t(k){T!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),T=k)}function be(k){k!==Pf?(Q(s.CULL_FACE),k!==L&&(k===vh?s.cullFace(s.BACK):k===If?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):rt(s.CULL_FACE),L=k}function We(k){k!==F&&(O&&s.lineWidth(k),F=k)}function oi(k,lt,tt){k?(Q(s.POLYGON_OFFSET_FILL),(P!==lt||D!==tt)&&(P=lt,D=tt,o.getReversed()&&(lt=-lt),s.polygonOffset(lt,tt))):rt(s.POLYGON_OFFSET_FILL)}function Ie(k){k?Q(s.SCISSOR_TEST):rt(s.SCISSOR_TEST)}function qe(k){k===void 0&&(k=s.TEXTURE0+H-1),X!==k&&(s.activeTexture(k),X=k)}function z(k,lt,tt){tt===void 0&&(X===null?tt=s.TEXTURE0+H-1:tt=X);let ht=it[tt];ht===void 0&&(ht={type:void 0,texture:void 0},it[tt]=ht),(ht.type!==k||ht.texture!==lt)&&(X!==tt&&(s.activeTexture(tt),X=tt),s.bindTexture(k,lt||Y[k]),ht.type=k,ht.texture=lt)}function ai(){let k=it[X];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function me(){try{s.compressedTexImage2D(...arguments)}catch(k){Ot("WebGLState:",k)}}function I(){try{s.compressedTexImage3D(...arguments)}catch(k){Ot("WebGLState:",k)}}function M(){try{s.texSubImage2D(...arguments)}catch(k){Ot("WebGLState:",k)}}function B(){try{s.texSubImage3D(...arguments)}catch(k){Ot("WebGLState:",k)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Ot("WebGLState:",k)}}function K(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Ot("WebGLState:",k)}}function st(){try{s.texStorage2D(...arguments)}catch(k){Ot("WebGLState:",k)}}function ot(){try{s.texStorage3D(...arguments)}catch(k){Ot("WebGLState:",k)}}function Z(){try{s.texImage2D(...arguments)}catch(k){Ot("WebGLState:",k)}}function et(){try{s.texImage3D(...arguments)}catch(k){Ot("WebGLState:",k)}}function at(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function Ct(k,lt){u[k]!==lt&&(s.pixelStorei(k,lt),u[k]=lt)}function ut(k){Ht.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ht.copy(k))}function ct(k){Nt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Nt.copy(k))}function Pt(k,lt){let tt=l.get(lt);tt===void 0&&(tt=new WeakMap,l.set(lt,tt));let ht=tt.get(k);ht===void 0&&(ht=s.getUniformBlockIndex(lt,k.name),tt.set(k,ht))}function kt(k,lt){let ht=l.get(lt).get(k);c.get(lt)!==ht&&(s.uniformBlockBinding(lt,ht,k.__bindingPointIndex),c.set(lt,ht))}function jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,it={},f={},d=new WeakMap,v=[],g=null,p=!1,m=null,_=null,A=null,x=null,E=null,w=null,b=null,y=new Ft(0,0,0),S=0,C=!1,T=null,L=null,F=null,P=null,D=null,Ht.set(0,0,s.canvas.width,s.canvas.height),Nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:rt,bindFramebuffer:Rt,drawBuffers:vt,useProgram:Dt,setBlending:Jt,setMaterial:oe,setFlipSided:$t,setCullFace:be,setLineWidth:We,setPolygonOffset:oi,setScissorTest:Ie,activeTexture:qe,bindTexture:z,unbindTexture:ai,compressedTexImage2D:me,compressedTexImage3D:I,texImage2D:Z,texImage3D:et,pixelStorei:Ct,getParameter:at,updateUBOMapping:Pt,uniformBlockBinding:kt,texStorage2D:st,texStorage3D:ot,texSubImage2D:M,texSubImage3D:B,compressedTexSubImage2D:q,compressedTexSubImage3D:K,scissor:ut,viewport:ct,reset:jt}}function n1(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u=new Set,f,d=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return v?new OffscreenCanvas(I,M):qr("canvas")}function p(I,M,B){let q=1,K=me(I);if((K.width>B||K.height>B)&&(q=B/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(q*K.width),ot=Math.floor(q*K.height);f===void 0&&(f=g(st,ot));let Z=M?g(st,ot):f;return Z.width=st,Z.height=ot,Z.getContext("2d").drawImage(I,0,0,st,ot),zt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ot+")."),Z}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function m(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,M,B,q,K,st=!1){if(I!==null){if(s[I]!==void 0)return s[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot;q&&(ot=t.get("EXT_texture_norm16"),ot||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(B===s.FLOAT&&(Z=s.R32F),B===s.HALF_FLOAT&&(Z=s.R16F),B===s.UNSIGNED_BYTE&&(Z=s.R8),B===s.UNSIGNED_SHORT&&ot&&(Z=ot.R16_EXT),B===s.SHORT&&ot&&(Z=ot.R16_SNORM_EXT)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.R8UI),B===s.UNSIGNED_SHORT&&(Z=s.R16UI),B===s.UNSIGNED_INT&&(Z=s.R32UI),B===s.BYTE&&(Z=s.R8I),B===s.SHORT&&(Z=s.R16I),B===s.INT&&(Z=s.R32I)),M===s.RG&&(B===s.FLOAT&&(Z=s.RG32F),B===s.HALF_FLOAT&&(Z=s.RG16F),B===s.UNSIGNED_BYTE&&(Z=s.RG8),B===s.UNSIGNED_SHORT&&ot&&(Z=ot.RG16_EXT),B===s.SHORT&&ot&&(Z=ot.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RG8UI),B===s.UNSIGNED_SHORT&&(Z=s.RG16UI),B===s.UNSIGNED_INT&&(Z=s.RG32UI),B===s.BYTE&&(Z=s.RG8I),B===s.SHORT&&(Z=s.RG16I),B===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),B===s.UNSIGNED_INT&&(Z=s.RGB32UI),B===s.BYTE&&(Z=s.RGB8I),B===s.SHORT&&(Z=s.RGB16I),B===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),B===s.UNSIGNED_INT&&(Z=s.RGBA32UI),B===s.BYTE&&(Z=s.RGBA8I),B===s.SHORT&&(Z=s.RGBA16I),B===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGB16_EXT),B===s.SHORT&&ot&&(Z=ot.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let et=st?Wr:ne.getTransfer(K);B===s.FLOAT&&(Z=s.RGBA32F),B===s.HALF_FLOAT&&(Z=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Z=et===pe?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGBA16_EXT),B===s.SHORT&&ot&&(Z=ot.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function E(I,M){let B;return I?M===null||M===Li||M===ur?B=s.DEPTH24_STENCIL8:M===di?B=s.DEPTH32F_STENCIL8:M===hr&&(B=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===ur?B=s.DEPTH_COMPONENT24:M===di?B=s.DEPTH_COMPONENT32F:M===hr&&(B=s.DEPTH_COMPONENT16),B}function w(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Le&&I.minFilter!==ce?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function b(I){let M=I.target;M.removeEventListener("dispose",b),S(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function y(I){let M=I.target;M.removeEventListener("dispose",y),T(M)}function S(I){let M=i.get(I);if(M.__webglInit===void 0)return;let B=I.source,q=d.get(B);if(q){let K=q[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&C(I),Object.keys(q).length===0&&d.delete(B)}i.remove(I)}function C(I){let M=i.get(I);s.deleteTexture(M.__webglTexture);let B=I.source,q=d.get(B);delete q[M.__cacheKey],o.memory.textures--}function T(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let K=0;K<M.__webglFramebuffer[q].length;K++)s.deleteFramebuffer(M.__webglFramebuffer[q][K]);else s.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)s.deleteFramebuffer(M.__webglFramebuffer[q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=I.textures;for(let q=0,K=B.length;q<K;q++){let st=i.get(B[q]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(B[q])}i.remove(I)}let L=0;function F(){L=0}function P(){return L}function D(I){L=I}function H(){let I=L;return I>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),L+=1,I}function O(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function j(I,M){let B=i.get(I);if(I.isVideoTexture&&z(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let q=I.image;if(q===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,I,M);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function W(I,M){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){rt(B,I,M);return}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function X(I,M){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){rt(B,I,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function it(I,M){let B=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&B.__version!==I.version){Rt(B,I,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}let bt={[sn]:s.REPEAT,[Ye]:s.CLAMP_TO_EDGE,[_a]:s.MIRRORED_REPEAT},dt={[Le]:s.NEAREST,[Zf]:s.NEAREST_MIPMAP_NEAREST,[no]:s.NEAREST_MIPMAP_LINEAR,[ce]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},Ht={[e0]:s.NEVER,[o0]:s.ALWAYS,[i0]:s.LESS,[Cc]:s.LEQUAL,[n0]:s.EQUAL,[Pc]:s.GEQUAL,[s0]:s.GREATER,[r0]:s.NOTEQUAL};function Nt(I,M){if(M.type===di&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ce||M.magFilter===qa||M.magFilter===no||M.magFilter===_i||M.minFilter===ce||M.minFilter===qa||M.minFilter===no||M.minFilter===_i)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,bt[M.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,bt[M.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,bt[M.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,dt[M.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Le||M.minFilter!==no&&M.minFilter!==_i||M.type===di&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(I,M){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",b));let q=M.source,K=d.get(q);K===void 0&&(K={},d.set(q,K));let st=O(M);if(st!==I.__cacheKey){K[st]===void 0&&(K[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[st].usedTimes++;let ot=K[I.__cacheKey];ot!==void 0&&(K[I.__cacheKey].usedTimes--,ot.usedTimes===0&&C(M)),I.__cacheKey=st,I.__webglTexture=K[st].texture}return B}function Y(I,M,B){return Math.floor(Math.floor(I/B)/M)}function Q(I,M,B,q){let st=I.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,q,M.data);else{st.sort((Ct,ut)=>Ct.start-ut.start);let ot=0;for(let Ct=1;Ct<st.length;Ct++){let ut=st[ot],ct=st[Ct],Pt=ut.start+ut.count,kt=Y(ct.start,M.width,4),jt=Y(ut.start,M.width,4);ct.start<=Pt+1&&kt===jt&&Y(ct.start+ct.count-1,M.width,4)===kt?ut.count=Math.max(ut.count,ct.start+ct.count-ut.start):(++ot,st[ot]=ct)}st.length=ot+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ct=0,ut=st.length;Ct<ut;Ct++){let ct=st[Ct],Pt=Math.floor(ct.start/4),kt=Math.ceil(ct.count/4),jt=Pt%M.width,k=Math.floor(Pt/M.width),lt=kt,tt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(s.UNPACK_SKIP_ROWS,k),e.texSubImage2D(s.TEXTURE_2D,0,jt,k,lt,tt,B,q,M.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function rt(I,M,B){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);let K=Wt(I,M),st=M.source;e.bindTexture(q,I.__webglTexture,s.TEXTURE0+B);let ot=i.get(st);if(st.version!==ot.__version||K===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let tt=ne.getPrimaries(ne.workingColorSpace),ht=M.colorSpace===Oe?null:ne.getPrimaries(M.colorSpace),gt=M.colorSpace===Oe||tt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let et=p(M.image,!1,n.maxTextureSize);et=ai(M,et);let at=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),ut=x(M.internalFormat,at,Ct,M.normalized,M.colorSpace,M.isVideoTexture);Nt(q,M);let ct,Pt=M.mipmaps,kt=M.isVideoTexture!==!0,jt=ot.__version===void 0||K===!0,k=st.dataReady,lt=w(M,et);if(M.isDepthTexture)ut=E(M.format===es,M.type),jt&&(kt?e.texStorage2D(s.TEXTURE_2D,1,ut,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,ut,et.width,et.height,0,at,Ct,null));else if(M.isDataTexture)if(Pt.length>0){kt&&jt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,Pt[0].width,Pt[0].height);for(let tt=0,ht=Pt.length;tt<ht;tt++)ct=Pt[tt],kt?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,at,Ct,ct.data):e.texImage2D(s.TEXTURE_2D,tt,ut,ct.width,ct.height,0,at,Ct,ct.data);M.generateMipmaps=!1}else kt?(jt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,et.width,et.height),k&&Q(M,et,at,Ct)):e.texImage2D(s.TEXTURE_2D,0,ut,et.width,et.height,0,at,Ct,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){kt&&jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ut,Pt[0].width,Pt[0].height,et.depth);for(let tt=0,ht=Pt.length;tt<ht;tt++)if(ct=Pt[tt],M.format!==je)if(at!==null)if(kt){if(k)if(M.layerUpdates.size>0){let gt=Bh(ct.width,ct.height,M.format,M.type);for(let nt of M.layerUpdates){let It=ct.data.subarray(nt*gt/ct.data.BYTES_PER_ELEMENT,(nt+1)*gt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,nt,ct.width,ct.height,1,at,It)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,et.depth,at,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,ut,ct.width,ct.height,et.depth,0,ct.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,et.depth,at,Ct,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,ut,ct.width,ct.height,et.depth,0,at,Ct,ct.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{kt&&jt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,Pt[0].width,Pt[0].height);for(let tt=0,ht=Pt.length;tt<ht;tt++)ct=Pt[tt],M.format!==je?at!==null?kt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,at,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,ut,ct.width,ct.height,0,ct.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,at,Ct,ct.data):e.texImage2D(s.TEXTURE_2D,tt,ut,ct.width,ct.height,0,at,Ct,ct.data)}else if(M.isDataArrayTexture)if(kt){if(jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ut,et.width,et.height,et.depth),k)if(M.layerUpdates.size>0){let tt=Bh(et.width,et.height,M.format,M.type);for(let ht of M.layerUpdates){let gt=et.data.subarray(ht*tt/et.data.BYTES_PER_ELEMENT,(ht+1)*tt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,et.width,et.height,1,at,Ct,gt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,at,Ct,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,et.width,et.height,et.depth,0,at,Ct,et.data);else if(M.isData3DTexture)kt?(jt&&e.texStorage3D(s.TEXTURE_3D,lt,ut,et.width,et.height,et.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,at,Ct,et.data)):e.texImage3D(s.TEXTURE_3D,0,ut,et.width,et.height,et.depth,0,at,Ct,et.data);else if(M.isFramebufferTexture){if(jt)if(kt)e.texStorage2D(s.TEXTURE_2D,lt,ut,et.width,et.height);else{let tt=et.width,ht=et.height;for(let gt=0;gt<lt;gt++)e.texImage2D(s.TEXTURE_2D,gt,ut,tt,ht,0,at,Ct,null),tt>>=1,ht>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let tt=s.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),et.parentNode!==tt){tt.appendChild(et),u.add(M),tt.onpaint=ht=>{let gt=ht.changedElements;for(let nt of u)gt.includes(nt.image)&&(nt.needsUpdate=!0)},tt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,et);else{let gt=s.RGBA,nt=s.RGBA,It=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,gt,nt,It,et)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(kt&&jt){let tt=me(Pt[0]);e.texStorage2D(s.TEXTURE_2D,lt,ut,tt.width,tt.height)}for(let tt=0,ht=Pt.length;tt<ht;tt++)ct=Pt[tt],kt?k&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,at,Ct,ct):e.texImage2D(s.TEXTURE_2D,tt,ut,at,Ct,ct);M.generateMipmaps=!1}else if(kt){if(jt){let tt=me(et);e.texStorage2D(s.TEXTURE_2D,lt,ut,tt.width,tt.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Ct,et)}else e.texImage2D(s.TEXTURE_2D,0,ut,at,Ct,et);m(M)&&_(q),ot.__version=st.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Rt(I,M,B){if(M.image.length!==6)return;let q=Wt(I,M),K=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+B);let st=i.get(K);if(K.version!==st.__version||q===!0){e.activeTexture(s.TEXTURE0+B);let ot=ne.getPrimaries(ne.workingColorSpace),Z=M.colorSpace===Oe?null:ne.getPrimaries(M.colorSpace),et=M.colorSpace===Oe||ot===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,ut=[];for(let nt=0;nt<6;nt++)!at&&!Ct?ut[nt]=p(M.image[nt],!0,n.maxCubemapSize):ut[nt]=Ct?M.image[nt].image:M.image[nt],ut[nt]=ai(M,ut[nt]);let ct=ut[0],Pt=r.convert(M.format,M.colorSpace),kt=r.convert(M.type),jt=x(M.internalFormat,Pt,kt,M.normalized,M.colorSpace),k=M.isVideoTexture!==!0,lt=st.__version===void 0||q===!0,tt=K.dataReady,ht=w(M,ct);Nt(s.TEXTURE_CUBE_MAP,M);let gt;if(at){k&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,jt,ct.width,ct.height);for(let nt=0;nt<6;nt++){gt=ut[nt].mipmaps;for(let It=0;It<gt.length;It++){let Et=gt[It];M.format!==je?Pt!==null?k?tt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Et.width,Et.height,Pt,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,jt,Et.width,Et.height,0,Et.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Et.width,Et.height,Pt,kt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,jt,Et.width,Et.height,0,Pt,kt,Et.data)}}}else{if(gt=M.mipmaps,k&&lt){gt.length>0&&ht++;let nt=me(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Ct){k?tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ut[nt].width,ut[nt].height,Pt,kt,ut[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,ut[nt].width,ut[nt].height,0,Pt,kt,ut[nt].data);for(let It=0;It<gt.length;It++){let Te=gt[It].image[nt].image;k?tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Te.width,Te.height,Pt,kt,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,jt,Te.width,Te.height,0,Pt,kt,Te.data)}}else{k?tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt,kt,ut[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Pt,kt,ut[nt]);for(let It=0;It<gt.length;It++){let Et=gt[It];k?tt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Pt,kt,Et.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,jt,Pt,kt,Et.image[nt])}}}m(M)&&_(s.TEXTURE_CUBE_MAP),st.__version=K.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function vt(I,M,B,q,K,st){let ot=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),et=x(B.internalFormat,ot,Z,B.normalized,B.colorSpace),at=i.get(M),Ct=i.get(B);if(Ct.__renderTarget=M,!at.__hasExternalTextures){let ut=Math.max(1,M.width>>st),ct=Math.max(1,M.height>>st);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,st,et,ut,ct,M.depth,0,ot,Z,null):e.texImage2D(K,st,et,ut,ct,0,ot,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,K,Ct.__webglTexture,0,Ie(M)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,K,Ct.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(I,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,I),M.depthBuffer){let q=M.depthTexture,K=q&&q.isDepthTexture?q.type:null,st=E(M.stencilBuffer,K),ot=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;qe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(M),st,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(M),st,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,I)}else{let q=M.textures;for(let K=0;K<q.length;K++){let st=q[K],ot=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),et=x(st.internalFormat,ot,Z,st.normalized,st.colorSpace);qe(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(M),et,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(M),et,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,et,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(I,M,B){let q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(M.depthTexture);if(K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q){if(K.__webglInit===void 0&&(K.__webglInit=!0,M.depthTexture.addEventListener("dispose",b)),K.__webglTexture===void 0){K.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,M.depthTexture);let at=r.convert(M.depthTexture.format),Ct=r.convert(M.depthTexture.type),ut;M.depthTexture.format===rn?ut=s.DEPTH_COMPONENT24:M.depthTexture.format===es&&(ut=s.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ut,M.width,M.height,0,at,Ct,null)}}else j(M.depthTexture,0);let st=K.__webglTexture,ot=Ie(M),Z=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,et=M.depthTexture.format===es?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===rn)qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Z,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,et,Z,st,0);else if(M.depthTexture.format===es)qe(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Z,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,et,Z,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(I){let M=i.get(I),B=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=q}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let q=0;q<6;q++)we(M.__webglFramebuffer[q],I,q);else{let q=I.texture.mipmaps;q&&q.length>0?we(M.__webglFramebuffer[0],I,0):we(M.__webglFramebuffer,I,0)}else if(B){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=s.createRenderbuffer(),Dt(M.__webglDepthbuffer[q],I,!1);else{let K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,st)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Dt(M.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(I,M,B){let q=i.get(I);M!==void 0&&vt(q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Xt(I)}function oe(I){let M=I.texture,B=i.get(I),q=i.get(M);I.addEventListener("dispose",y);let K=I.textures,st=I.isWebGLCubeRenderTarget===!0,ot=K.length>1;if(ot||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,o.memory.textures++),st){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let et=0;et<M.mipmaps.length;et++)B.__webglFramebuffer[Z][et]=s.createFramebuffer()}else B.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)B.__webglFramebuffer[Z]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ot)for(let Z=0,et=K.length;Z<et;Z++){let at=i.get(K[Z]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&qe(I)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let et=K[Z];B.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let at=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),ut=x(et.internalFormat,at,Ct,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),ct=Ie(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,ut,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(B.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)vt(B.__webglFramebuffer[Z][et],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et);else vt(B.__webglFramebuffer[Z],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(M)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let Z=0,et=K.length;Z<et;Z++){let at=K[Z],Ct=i.get(at),ut=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Ct.__webglTexture),Nt(ut,at),vt(B.__webglFramebuffer,I,at,s.COLOR_ATTACHMENT0+Z,ut,0),m(at)&&_(ut)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,q.__webglTexture),Nt(Z,M),M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)vt(B.__webglFramebuffer[et],I,M,s.COLOR_ATTACHMENT0,Z,et);else vt(B.__webglFramebuffer,I,M,s.COLOR_ATTACHMENT0,Z,0);m(M)&&_(Z),e.unbindTexture()}I.depthBuffer&&Xt(I)}function $t(I){let M=I.textures;for(let B=0,q=M.length;B<q;B++){let K=M[B];if(m(K)){let st=A(I),ot=i.get(K).__webglTexture;e.bindTexture(st,ot),_(st),e.unbindTexture()}}}let be=[],We=[];function oi(I){if(I.samples>0){if(qe(I)===!1){let M=I.textures,B=I.width,q=I.height,K=s.COLOR_BUFFER_BIT,st=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(I),Z=M.length>1;if(Z)for(let at=0;at<M.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let et=I.texture.mipmaps;et&&et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let at=0;at<M.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[at]);let Ct=i.get(M[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,K,s.NEAREST),c===!0&&(be.length=0,We.length=0,be.push(s.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(be.push(st),We.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,We)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<M.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,ot.__webglColorRenderbuffer[at]);let Ct=i.get(M[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ie(I){return Math.min(n.maxSamples,I.samples)}function qe(I){let M=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function z(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function ai(I,M){let B=I.colorSpace,q=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==ps&&B!==Oe&&(ne.getTransfer(B)===pe?(q!==je||K!==Mi)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",B)),M}function me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=it,this.rebindTextures=Jt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=oi,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function s1(s,t){function e(i,n=Oe){let r,o=ne.getTransfer(n);if(i===Mi)return s.UNSIGNED_BYTE;if(i===$a)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return s.BYTE;if(i===Ih)return s.SHORT;if(i===hr)return s.UNSIGNED_SHORT;if(i===Xa)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===Ne)return s.HALF_FLOAT;if(i===Nh)return s.ALPHA;if(i===Dh)return s.RGB;if(i===je)return s.RGBA;if(i===rn)return s.DEPTH_COMPONENT;if(i===es)return s.DEPTH_STENCIL;if(i===is)return s.RED;if(i===ja)return s.RED_INTEGER;if(i===ns)return s.RG;if(i===Ka)return s.RG_INTEGER;if(i===Za)return s.RGBA_INTEGER;if(i===so||i===ro||i===oo||i===ao)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Qa||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===nc||i===sc||i===rc||i===oc||i===co||i===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===nc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===co)return r.COMPRESSED_RG11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===lc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===vc||i===gc||i===xc||i===yc||i===_c||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Tc||i===lo||i===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ms(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new le({vertexShader:r1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends on{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,v=null,g=typeof XRWebGLBinding<"u",p=new tu,m={},_=e.getContextAttributes(),A=null,x=null,E=[],w=[],b=new At,y=null,S=null,C=new ii;C.viewport=new _t;let T=new ii;T.viewport=new _t;let L=[C,T],F=new Ga,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=E[Y];return Q===void 0&&(Q=new nr,E[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=E[Y];return Q===void 0&&(Q=new nr,E[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=E[Y];return Q===void 0&&(Q=new nr,E[Y]=Q),Q.getHandSpace()};function H(Y){let Q=w.indexOf(Y.inputSource);if(Q===-1)return;let rt=E[Q];rt!==void 0&&(rt.update(Y.inputSource,Y.frame,l||o),rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){let Q=w[Y];Q!==null&&(w[Y]=null,E[Y].disconnect(Q))}P=null,D=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(A),d=null,f=null,u=null,n=null,x=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),S!==null){let Y=S.camera;Y.fov=S.fov,Y.zoom=S.zoom,Y.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",O),n.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Rt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?es:rn,Rt=_.stencil?ur:Li);let Dt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Dt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Pe(f.textureWidth,f.textureHeight,{format:je,type:Mi,depthTexture:new cn(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Pe(d.framebufferWidth,d.framebufferHeight,{format:je,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Y){for(let Q=0;Q<Y.removed.length;Q++){let rt=Y.removed[Q],Rt=w.indexOf(rt);Rt>=0&&(w[Rt]=null,E[Rt].disconnect(rt))}for(let Q=0;Q<Y.added.length;Q++){let rt=Y.added[Q],Rt=w.indexOf(rt);if(Rt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=w.length){w.push(rt),Rt=Dt;break}else if(w[Dt]===null){w[Dt]=rt,Rt=Dt;break}if(Rt===-1)break}let vt=E[Rt];vt&&vt.connect(rt)}}let W=new N,X=new N;function it(Y,Q,rt){W.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(rt.matrixWorld);let Rt=W.distanceTo(X),vt=Q.projectionMatrix.elements,Dt=rt.projectionMatrix.elements,we=vt[14]/(vt[10]-1),Xt=vt[14]/(vt[10]+1),Jt=(vt[9]+1)/vt[5],oe=(vt[9]-1)/vt[5],$t=(vt[8]-1)/vt[0],be=(Dt[8]+1)/Dt[0],We=we*$t,oi=we*be,Ie=Rt/(-$t+be),qe=Ie*-$t;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qe),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let z=we+Ie,ai=Xt+Ie,me=We-qe,I=oi+(Rt-qe),M=Jt*Xt/ai*z,B=oe*Xt/ai*z;Y.projectionMatrix.makePerspective(me,I,M,B,z,ai),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function bt(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Q=Y.near,rt=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),F.near=T.near=C.near=Q,F.far=T.far=C.far=rt,(P!==F.near||D!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,D=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let Rt=Y.parent,vt=F.cameras;bt(F,Rt);for(let Dt=0;Dt<vt.length;Dt++)bt(vt[Dt],Rt);vt.length===2?it(F,C,T):F.projectionMatrix.copy(C.projectionMatrix),S===null&&Y.isPerspectiveCamera&&(S={camera:Y,fov:Y.fov,zoom:Y.zoom}),dt(Y,F,Rt)};function dt(Y,Q,rt){rt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ba*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Ht=null;function Nt(Y,Q){if(h=Q.getViewerPose(l||o),v=Q,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Rt=!1;rt.length!==F.cameras.length&&(F.cameras.length=0,Rt=!0);for(let Xt=0;Xt<rt.length;Xt++){let Jt=rt[Xt],oe=null;if(d!==null)oe=d.getViewport(Jt);else{let be=u.getViewSubImage(f,Jt);oe=be.viewport,Xt===0&&(t.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(x))}let $t=L[Xt];$t===void 0&&($t=new ii,$t.layers.enable(Xt),$t.viewport=new _t,L[Xt]=$t),$t.matrix.fromArray(Jt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Jt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(oe.x,oe.y,oe.width,oe.height),Xt===0&&(F.matrix.copy($t.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Rt===!0&&F.cameras.push($t)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Xt=u.getDepthInformation(rt[0]);Xt&&Xt.isValid&&Xt.texture&&p.init(Xt,n.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let Xt=0;Xt<rt.length;Xt++){let Jt=rt[Xt].camera;if(Jt){let oe=m[Jt];oe||(oe=new ms,m[Jt]=oe);let $t=u.getCameraImage(Jt);oe.sourceTexture=$t}}}}for(let rt=0;rt<E.length;rt++){let Rt=w[rt],vt=E[rt];Rt!==null&&vt!==void 0&&vt.update(Rt,Q,l||o)}Ht&&Ht(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}let Wt=new k0;Wt.setAnimationLoop(Nt),this.setAnimationLoop=function(Y){Ht=Y},this.dispose=function(){}}},a1=new Bt,G0=new qt;G0.set(-1,0,0,0,1,0,0,0,1);function c1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,kh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,_,A,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,A):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ni&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ni&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,x=_.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(x)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(G0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function l1(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){let w=E.program;i.uniformBlockBinding(x,w)}function l(x,E){let w=n[x.id];w===void 0&&(p(x),w=h(x),n[x.id]=w,x.addEventListener("dispose",_));let b=E.program;i.updateUBOMapping(x,b);let y=t.render.frame;r[x.id]!==y&&(f(x),r[x.id]=y)}function h(x){let E=u();x.__bindingPointIndex=E;let w=s.createBuffer(),b=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,w),w}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let E=n[x.id],w=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let y=0,S=w.length;y<S;y++){let C=w[y];if(Array.isArray(C))for(let T=0,L=C.length;T<L;T++)d(C[T],y,T,b);else d(C,y,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,E,w,b){if(g(x,E,w,b)===!0){let y=x.__offset,S=x.value;if(Array.isArray(S)){let C=0;for(let T=0;T<S.length;T++){let L=S[T],F=m(L);v(L,x.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(S,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,x.__data)}}function v(x,E,w){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,w)}function g(x,E,w,b){let y=x.value,S=E+"_"+w;if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let C=b[S];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(x){let E=x.uniforms,w=0,b=16;for(let S=0,C=E.length;S<C;S++){let T=Array.isArray(E[S])?E[S]:[E[S]];for(let L=0,F=T.length;L<F;L++){let P=T[L],D=Array.isArray(P.value)?P.value:[P.value];for(let H=0,O=D.length;H<O;H++){let j=D[H],W=m(j),X=w%b,it=X%W.boundary,bt=X+it;w+=it,bt!==0&&b-bt<W.storage&&(w+=b-bt),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=W.storage}}}let y=w%b;return y>0&&(w+=b-y),x.__size=w,x.__cache={},this}function m(x){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),E}function _(x){let E=x.target;E.removeEventListener("dispose",_);let w=o.indexOf(E.__bindingPointIndex);o.splice(w,1),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function A(){for(let x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:c,update:l,dispose:A}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hn=null;function u1(){return hn===null&&(hn=new Ln(h1,16,16,ns,Ne),hn.name="DFG_LUT",hn.minFilter=ce,hn.magFilter=ce,hn.wrapS=Ye,hn.wrapT=Ye,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}var Nc=class{constructor(t={}){let{canvas:e=c0(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let g=d,p=new Set([Za,Ka,ja]),m=new Set([Mi,Li,hr,ur,$a,Ya]),_=new Uint32Array(4),A=new Int32Array(4),x=new N,E=null,w=null,b=[],y=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,L=null,F=null,P=null,D=null;this._outputColorSpace=xi;let H=0,O=0,j=null,W=-1,X=null,it=new _t,bt=new _t,dt=null,Ht=new Ft(0),Nt=0,Wt=e.width,Y=e.height,Q=1,rt=null,Rt=null,vt=new _t(0,0,Wt,Y),Dt=new _t(0,0,Wt,Y),we=!1,Xt=new rr,Jt=!1,oe=!1,$t=new Bt,be=new N,We=new _t,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function qe(){return j===null?Q:1}let z=i;function ai(R,U){return e.getContext(R,U)}let me,I,M,B,q,K,st,ot,Z,et,at,Ct,ut,ct,Pt,kt,jt,k,lt,tt,ht,gt,nt;try{let R={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Xi,!1),z===null){let U="webgl2";if(z=ai(U,R),z===null)throw ai(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(R){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Xi,!1),Ot("WebGLRenderer: "+R.message),R}function It(){me=new xx(z),me.init(),ht=new s1(z,me),I=new cx(z,me,t,ht),M=new i1(z,me),I.reversedDepthBuffer&&f&&M.buffers.depth.setReversed(!0),F=z.createFramebuffer(),P=z.createFramebuffer(),D=z.createFramebuffer(),B=new wx(z),q=new Vy,K=new n1(z,me,M,q,I,ht,B),st=new gx(C),ot=new Mm(z),gt=new ox(z,ot),Z=new yx(z,ot,B,gt),et=new Mx(z,Z,ot,gt,B),k=new bx(z,I,K),Pt=new lx(q),at=new Hy(C,st,me,I,gt,Pt),Ct=new c1(C,q),ut=new Wy,ct=new Ky(me),jt=new rx(C,st,M,et,v,c),kt=new e1(C,et,I),nt=new l1(z,B,I,M),lt=new ax(z,me,B),tt=new _x(z,me,B),B.programs=at.programs,C.capabilities=I,C.extensions=me,C.properties=q,C.renderLists=ut,C.shadowMap=kt,C.state=M,C.info=B}g!==Mi&&(S=new Ex(g,e.width,e.height,a,n,r));let Et=new eu(C,z);this.xr=Et,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(Wt,Y,!1))},this.getSize=function(R){return R.set(Wt,Y)},this.setSize=function(R,U,$=!0){if(Et.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=R,Y=U,e.width=Math.floor(R*Q),e.height=Math.floor(U*Q),$===!0&&(e.style.width=R+"px",e.style.height=U+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(Wt*Q,Y*Q).floor()},this.setDrawingBufferSize=function(R,U,$){Wt=R,Y=U,Q=$,e.width=Math.floor(R*$),e.height=Math.floor(U*$),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(g===Mi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(it)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,U,$,V){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,U,$,V),M.viewport(it.copy(vt).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(Dt)},this.setScissor=function(R,U,$,V){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,U,$,V),M.scissor(bt.copy(Dt).multiplyScalar(Q).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(R){M.setScissorTest(we=R)},this.setOpaqueSort=function(R){rt=R},this.setTransparentSort=function(R){Rt=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,$=!0){let V=0;if(R){let G=!1;if(j!==null){let mt=j.texture.format;G=p.has(mt)}if(G){let mt=j.texture.type,wt=m.has(mt),pt=jt.getClearColor(),Mt=jt.getClearAlpha(),Tt=pt.r,Zt=pt.g,te=pt.b;wt?(_[0]=Tt,_[1]=Zt,_[2]=te,_[3]=Mt,z.clearBufferuiv(z.COLOR,0,_)):(A[0]=Tt,A[1]=Zt,A[2]=te,A[3]=Mt,z.clearBufferiv(z.COLOR,0,A))}else V|=z.COLOR_BUFFER_BIT}U&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Xi,!1),jt.dispose(),ut.dispose(),ct.dispose(),q.dispose(),st.dispose(),et.dispose(),gt.dispose(),nt.dispose(),at.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",$u),Et.removeEventListener("sessionend",Yu),cs.stop()};function Te(R){R.preventDefault(),Uh("WebGLRenderer: Context Lost."),T=!0}function fe(){Uh("WebGLRenderer: Context Restored."),T=!1;let R=B.autoReset,U=kt.enabled,$=kt.autoUpdate,V=kt.needsUpdate,G=kt.type;It(),B.autoReset=R,kt.enabled=U,kt.autoUpdate=$,kt.needsUpdate=V,kt.type=G}function Xi(R){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tn(R){let U=R.target;U.removeEventListener("dispose",tn),Cp(U)}function Cp(R){Pp(R),q.remove(R)}function Pp(R){let U=q.get(R).programs;U!==void 0&&(U.forEach(function($){at.releaseProgram($)}),R.isShaderMaterial&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,$,V,G,mt){U===null&&(U=oi);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=Fp(R,U,$,V,G);M.setMaterial(V,wt);let Mt=$.index,Tt=1;if(V.wireframe===!0){if(Mt=Z.getWireframeAttribute($),Mt===void 0)return;Tt=2}let Zt=$.drawRange,te=$.attributes.position,St=Zt.start*Tt,de=(Zt.start+Zt.count)*Tt;mt!==null&&(St=Math.max(St,mt.start*Tt),de=Math.min(de,(mt.start+mt.count)*Tt)),Mt!==null?(St=Math.max(St,0),de=Math.min(de,Mt.count)):te!=null&&(St=Math.max(St,0),de=Math.min(de,te.count));let Xe=de-St;if(Xe<0||Xe===1/0)return;gt.setup(G,V,pt,$,Mt);let Re,Me=lt;if(Mt!==null&&(Re=ot.get(Mt),Me=tt,Me.setIndex(Re)),G.isMesh)V.wireframe===!0?(M.setLineWidth(V.wireframeLinewidth*qe()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(G.isLine){let ci=V.linewidth;ci===void 0&&(ci=1),M.setLineWidth(ci*qe()),G.isLineSegments?Me.setMode(z.LINES):G.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else G.isPoints?Me.setMode(z.POINTS):G.isSprite&&Me.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ci=G._multiDrawStarts,yt=G._multiDrawCounts,gi=G._multiDrawCount,ae=Mt?ot.get(Mt).bytesPerElement:1,Fi=q.get(V).currentProgram.getUniforms();for(let en=0;en<gi;en++)Fi.setValue(z,"_gl_DrawID",en),Me.render(ci[en]/ae,yt[en])}else if(G.isInstancedMesh)Me.renderInstances(St,Xe,G.count);else if($.isInstancedBufferGeometry){let ci=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yt=Math.min($.instanceCount,ci);Me.renderInstances(St,Xe,yt)}else Me.render(St,Xe)};function Xu(R,U,$,V){L!==null&&R.isNodeMaterial&&L.setObject(V,R),Jt===!0&&Pt.setState(R,$,!1),R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=ni,R.needsUpdate=!0,Vo(R,U,V),R.side=ln,R.needsUpdate=!0,Vo(R,U,V),R.side=Fe):Vo(R,U,V)}this.compile=function(R,U,$=null){$===null&&($=R),L!==null&&L.renderStart(R,U,$),w=ct.get($),w.init(U),y.push(w),$.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),R!==$&&R.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),oe=this.localClippingEnabled,Jt=Pt.init(this.clippingPlanes,oe),Jt===!0&&Pt.setGlobalState(this.clippingPlanes,U),L!==null&&kt.render(w.state.shadowsArray,$,U);let V=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let pt=mt[wt];Xu(pt,$,U,G),V.add(pt)}else Xu(mt,$,U,G),V.add(mt)}),w=y.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(R,U,$=null){let V=this.compile(R,U,$);return new Promise(G=>{function mt(){if(V.forEach(function(wt){let Mt=q.get(wt).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(wt)}),V.size===0){G(R);return}setTimeout(mt,10)}me.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ul=null;function Ip(R){Ul&&Ul(R)}function $u(){cs.stop()}function Yu(){cs.start()}let cs=new k0;cs.setAnimationLoop(Ip),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(R){Ul=R,Et.setAnimationLoop(R),R===null?cs.stop():cs.start()},Et.addEventListener("sessionstart",$u),Et.addEventListener("sessionend",Yu),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(R,U);let $=Et.enabled===!0&&Et.isPresenting===!0,V=S!==null&&(j===null||$)&&S.begin(C,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(U),U=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,U,j),w=ct.get(R,y.length),w.init(U),w.state.textureUnits=K.getTextureUnits(),y.push(w),$t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Xt.setFromProjectionMatrix($t,Ki,U.reversedDepth),oe=this.localClippingEnabled,Jt=Pt.init(this.clippingPlanes,oe),E=ut.get(R,b.length),E.init(),b.push(E),Et.enabled===!0&&Et.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&kl(wt,U,-1/0,C.sortObjects)}kl(R,U,0,C.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(rt,Rt),Ie=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Ie&&jt.addToRenderList(E,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Pt.beginShadows();let G=w.state.shadowsArray;if(kt.render(G,R,U),Jt===!0&&Pt.endShadows(),(V&&S.hasRenderPass())===!1){let wt=E.opaque,pt=E.transmissive;if(w.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(pt.length>0)for(let Tt=0,Zt=Mt.length;Tt<Zt;Tt++){let te=Mt[Tt];Ku(wt,pt,R,te)}Ie&&jt.render(R);for(let Tt=0,Zt=Mt.length;Tt<Zt;Tt++){let te=Mt[Tt];ju(E,R,te,te.viewport)}}else pt.length>0&&Ku(wt,pt,R,U),Ie&&jt.render(R),ju(E,R,U)}j!==null&&O===0&&(K.updateMultisampleRenderTarget(j),K.updateRenderTargetMipmap(j)),V&&S.end(C),R.isScene===!0&&R.onAfterRender(C,R,U),gt.resetDefaultState(),W=-1,X=null,y.pop(),y.length>0?(w=y[y.length-1],K.setTextureUnits(w.state.textureUnits),Jt===!0&&Pt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,L!==null&&L.renderEnd()};function kl(R,U,$,V){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Xt)){V&&We.setFromMatrixPosition(R.matrixWorld).applyMatrix4($t);let wt=et.update(R),pt=R.material;pt.visible&&E.push(R,wt,pt,$,We.z,null,U)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Xt))){let wt=et.update(R),pt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),We.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),We.copy(wt.boundingSphere.center)),We.applyMatrix4(R.matrixWorld).applyMatrix4($t)),Array.isArray(pt)){let Mt=wt.groups;for(let Tt=0,Zt=Mt.length;Tt<Zt;Tt++){let te=Mt[Tt],St=pt[te.materialIndex];St&&St.visible&&E.push(R,wt,St,$,We.z,te,U)}}else pt.visible&&E.push(R,wt,pt,$,We.z,null,U)}}let mt=R.children;for(let wt=0,pt=mt.length;wt<pt;wt++)kl(mt[wt],U,$,V)}function ju(R,U,$,V){let{opaque:G,transmissive:mt,transparent:wt}=R;w.setupLightsView($),Jt===!0&&Pt.setGlobalState(C.clippingPlanes,$),V&&M.viewport(it.copy(V)),G.length>0&&Ho(G,U,$),mt.length>0&&Ho(mt,U,$),wt.length>0&&Ho(wt,U,$),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Ku(R,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let St=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Pe(1,1,{generateMipmaps:!0,type:St?Ne:Mi,minFilter:_i,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let mt=w.state.transmissionRenderTarget[V.id],wt=V.viewport||it;mt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(Ht),Nt=C.getClearAlpha(),Nt<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&jt.render($);let Zt=C.toneMapping;C.toneMapping=Ii;let te=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Jt===!0&&Pt.setGlobalState(C.clippingPlanes,V),Ho(R,$,V),K.updateMultisampleRenderTarget(mt),K.updateRenderTargetMipmap(mt),me.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let de=0,Xe=U.length;de<Xe;de++){let Re=U[de],{object:Me,geometry:ci,material:yt,group:gi}=Re;if(yt.side===Fe&&Me.layers.test(V.layers)){let ae=yt.side;yt.side=ni,yt.needsUpdate=!0,Zu(Me,$,V,ci,yt,gi),yt.side=ae,yt.needsUpdate=!0,St=!0}}St===!0&&(K.updateMultisampleRenderTarget(mt),K.updateRenderTargetMipmap(mt))}C.setRenderTarget(pt,Mt,Tt),C.setClearColor(Ht,Nt),te!==void 0&&(V.viewport=te),C.toneMapping=Zt}function Ho(R,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,mt=R.length;G<mt;G++){let wt=R[G],{object:pt,geometry:Mt,group:Tt}=wt,Zt=wt.material;Zt.allowOverride===!0&&V!==null&&(Zt=V),pt.layers.test($.layers)&&Zu(pt,U,$,Mt,Zt,Tt)}}function Zu(R,U,$,V,G,mt){L!==null&&G.isNodeMaterial&&L.setObject(R,G),R.onBeforeRender(C,U,$,V,G,mt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(C,U,$,V,R,mt),G.transparent===!0&&G.side===Fe&&G.forceSinglePass===!1?(G.side=ni,G.needsUpdate=!0,C.renderBufferDirect($,U,V,G,R,mt),G.side=ln,G.needsUpdate=!0,C.renderBufferDirect($,U,V,G,R,mt),G.side=Fe):C.renderBufferDirect($,U,V,G,R,mt),R.onAfterRender(C,U,$,V,G,mt)}function Vo(R,U,$){U.isScene!==!0&&(U=oi);let V=q.get(R),G=w.state.lights,mt=w.state.shadowsArray,wt=G.state.version,pt=at.getParameters(R,G.state,mt,U,$,w.state.lightProbeGridArray),Mt=at.getProgramCacheKey(pt),Tt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Zt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=st.get(R.envMap||V.environment,Zt),V.envMapRotation=V.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Tt===void 0&&(R.addEventListener("dispose",tn),Tt=new Map,V.programs=Tt);let te=Tt.get(Mt);if(te!==void 0){if(V.currentProgram===te&&V.lightsStateVersion===wt)return Qu(R,pt),te}else pt.uniforms=at.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,$,pt),R.onBeforeCompile(pt,C),te=at.acquireProgram(pt,Mt),Tt.set(Mt,te),V.uniforms=pt.uniforms;let St=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(St.clippingPlanes=Pt.uniform),Qu(R,pt),V.needsLights=Dp(R),V.lightsStateVersion=wt,V.needsLights&&(St.ambientLightColor.value=G.state.ambient,St.lightProbe.value=G.state.probe,St.sunLights.value=G.state.sun,St.sunLightShadows.value=G.state.sunShadow,St.directionalLights.value=G.state.directional,St.directionalLightShadows.value=G.state.directionalShadow,St.spotLights.value=G.state.spot,St.spotLightShadows.value=G.state.spotShadow,St.rectAreaLights.value=G.state.rectArea,St.ltc_1.value=G.state.rectAreaLTC1,St.ltc_2.value=G.state.rectAreaLTC2,St.pointLights.value=G.state.point,St.pointLightShadows.value=G.state.pointShadow,St.hemisphereLights.value=G.state.hemi,St.sunShadowMatrix.value=G.state.sunShadowMatrix,St.sunShadowCascade.value=G.state.sunShadowCascade,St.directionalShadowMatrix.value=G.state.directionalShadowMatrix,St.spotLightMatrix.value=G.state.spotLightMatrix,St.spotLightMap.value=G.state.spotLightMap,St.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=te,V.uniformsList=null,te}function Ju(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=pr.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Qu(R,U){let $=q.get(R);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Lp(R,U){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;x.setFromMatrixPosition(U.matrixWorld);for(let $=0,V=R.length;$<V;$++){let G=R[$];if(G.texture!==null&&G.boundingBox.containsPoint(x))return G}return null}function Fp(R,U,$,V,G){U.isScene!==!0&&(U=oi),K.resetTextureUnits();let mt=U.fog,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,pt=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=st.get(V.envMap||wt,Mt),Zt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,te=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),St=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,Xe=!!$.morphAttributes.color,Re=Ii;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ci=Me!==void 0?Me.length:0,yt=q.get(V),gi=w.state.lights;if(Jt===!0&&(oe===!0||R!==X)){let Ae=R===X&&V.id===W;Pt.setState(V,R,Ae)}let ae=!1;V.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==gi.state.version||yt.outputColorSpace!==pt||G.isBatchedMesh&&yt.batching===!1||!G.isBatchedMesh&&yt.batching===!0||G.isBatchedMesh&&yt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&yt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&yt.instancing===!1||!G.isInstancedMesh&&yt.instancing===!0||G.isSkinnedMesh&&yt.skinning===!1||!G.isSkinnedMesh&&yt.skinning===!0||G.isInstancedMesh&&yt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&yt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&yt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&yt.instancingMorph===!1&&G.morphTexture!==null||yt.envMap!==Tt||V.fog===!0&&yt.fog!==mt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Pt.numPlanes||yt.numIntersection!==Pt.numIntersection)||yt.vertexAlphas!==Zt||yt.vertexTangents!==te||yt.morphTargets!==St||yt.morphNormals!==de||yt.morphColors!==Xe||yt.toneMapping!==Re||yt.morphTargetsCount!==ci||!!yt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ae=!0):(ae=!0,yt.__version=V.version);let Fi=yt.currentProgram;ae===!0&&(Fi=Vo(V,U,G),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Fi,yt));let en=!1,On=!1,Ns=!1,xe=Fi.getUniforms(),He=yt.uniforms;if(M.useProgram(Fi.program)&&(en=!0,On=!0,Ns=!0),V.id!==W&&(W=V.id,On=!0),yt.needsLights){let Ae=Lp(w.state.lightProbeGridArray,G);yt.lightProbeGrid!==Ae&&(yt.lightProbeGrid=Ae,On=!0)}if(en||X!==R){M.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",R.projectionMatrix),xe.setValue(z,"viewMatrix",R.matrixWorldInverse);let Hn=xe.map.cameraPosition;Hn!==void 0&&Hn.setValue(z,be.setFromMatrixPosition(R.matrixWorld)),I.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,On=!0,Ns=!0)}if(yt.needsLights&&(gi.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",gi.state.sunShadowMap,K),gi.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",gi.state.directionalShadowMap,K),gi.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",gi.state.spotShadowMap,K),gi.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",gi.state.pointShadowMap,K)),G.isSkinnedMesh){xe.setOptional(z,G,"bindMatrix"),xe.setOptional(z,G,"bindMatrixInverse");let Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),xe.setValue(z,"boneTexture",Ae.boneTexture,K))}G.isBatchedMesh&&(xe.setOptional(z,G,"batchingTexture"),xe.setValue(z,"batchingTexture",G._matricesTexture,K),xe.setOptional(z,G,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",G._indirectTexture,K),xe.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",G._colorsTexture,K));let Bn=$.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&k.update(G,$,Fi),(On||yt.receiveShadow!==G.receiveShadow)&&(yt.receiveShadow=G.receiveShadow,xe.setValue(z,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(He.envMapIntensity.value=U.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=u1()),On){if(xe.setValue(z,"toneMappingExposure",C.toneMappingExposure),yt.needsLights&&Np(He,Ns),mt&&V.fog===!0&&Ct.refreshFogUniforms(He,mt),Ct.refreshMaterialUniforms(He,V,Q,Y,w.state.transmissionRenderTarget[R.id]),yt.needsLights&&yt.lightProbeGrid){let Ae=yt.lightProbeGrid;He.probesSH.value=Ae.texture,He.probesMin.value.copy(Ae.boundingBox.min),He.probesMax.value.copy(Ae.boundingBox.max),He.probesResolution.value.copy(Ae.resolution)}pr.upload(z,Ju(yt),He,K)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pr.upload(z,Ju(yt),He,K),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(z,"center",G.center),xe.setValue(z,"modelViewMatrix",G.modelViewMatrix),xe.setValue(z,"normalMatrix",G.normalMatrix),xe.setValue(z,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let Hn=0,Ds=Ae.length;Hn<Ds;Hn++){let ef=Ae[Hn];nt.update(ef,Fi),nt.bind(ef,Fi)}}return Fi}function Np(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function Dp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,U,$){let V=q.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),q.get(R.texture).__webglTexture=U,q.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let $=q.get(R);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,$=0){j=R,H=U,O=$;let V=null,G=!1,mt=!1;if(R){let pt=q.get(R);if(pt.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),it.copy(R.viewport),bt.copy(R.scissor),dt=R.scissorTest,M.viewport(it),M.scissor(bt),M.setScissorTest(dt),W=-1;return}else if(pt.__webglFramebuffer===void 0)K.setupRenderTarget(R);else if(pt.__hasExternalTextures)K.rebindTextures(R,q.get(R.texture).__webglTexture,q.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(pt.__boundDepthTexture!==Zt){if(Zt!==null&&q.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(R)}}let Mt=R.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let Tt=q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Tt[U])?V=Tt[U][$]:V=Tt[U],G=!0):R.samples>0&&K.useMultisampledRTT(R)===!1?V=q.get(R).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[$]:V=Tt,it.copy(R.viewport),bt.copy(R.scissor),dt=R.scissorTest}else it.copy(vt).multiplyScalar(Q).floor(),bt.copy(Dt).multiplyScalar(Q).floor(),dt=we;if($!==0&&(V=F),M.bindFramebuffer(z.FRAMEBUFFER,V)&&M.drawBuffers(R,V),M.viewport(it),M.scissor(bt),M.setScissorTest(dt),G){let pt=q.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,$)}else if(mt){let pt=U;for(let Mt=0;Mt<R.textures.length;Mt++){let Tt=q.get(R.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Tt.__webglTexture,$,pt)}}else if(R!==null&&$!==0){let pt=q.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,$)}W=-1};function tf(R){let U=q.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=I.textureFormatReadable(R.format),U.__typeReadable=I.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,$,V,G,mt,wt,pt=0){if(!(R&&R.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt]),Mt){M.bindFramebuffer(z.FRAMEBUFFER,Mt);try{let Tt=R.textures[pt],Zt=Tt.format,te=Tt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let St=tf(Tt);if(St.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-V&&$>=0&&$<=R.height-G&&z.readPixels(U,$,V,G,ht.convert(Zt),ht.convert(te),mt)}finally{let Tt=j!==null?q.get(j).__webglFramebuffer:null;M.bindFramebuffer(z.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,U,$,V,G,mt,wt,pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Mt=Mt[wt]),Mt)if(U>=0&&U<=R.width-V&&$>=0&&$<=R.height-G){M.bindFramebuffer(z.FRAMEBUFFER,Mt);let Tt=R.textures[pt],Zt=Tt.format,te=Tt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let St=tf(Tt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(U,$,V,G,ht.convert(Zt),ht.convert(te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Xe=j!==null?q.get(j).__webglFramebuffer:null;M.bindFramebuffer(z.FRAMEBUFFER,Xe);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await h0(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,de),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(de),z.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,$=0){let V=Math.pow(2,-$),G=Math.floor(R.image.width*V),mt=Math.floor(R.image.height*V),wt=U!==null?U.x:0,pt=U!==null?U.y:0;K.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,wt,pt,G,mt),M.unbindTexture()},this.copyTextureToTexture=function(R,U,$=null,V=null,G=0,mt=0){let wt,pt,Mt,Tt,Zt,te,St,de,Xe,Re=R.isCompressedTexture?R.mipmaps[mt]:R.image;if($!==null)wt=$.max.x-$.min.x,pt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Zt=$.min.y,te=$.isBox3?$.min.z:0;else{let He=Math.pow(2,-G);wt=Math.floor(Re.width*He),pt=Math.floor(Re.height*He),R.isDataArrayTexture?Mt=Re.depth:R.isData3DTexture?Mt=Math.floor(Re.depth*He):Mt=1,Tt=0,Zt=0,te=0}V!==null?(St=V.x,de=V.y,Xe=V.z):(St=0,de=0,Xe=0);let Me=ht.convert(U.format),ci=ht.convert(U.type),yt;U.isData3DTexture?(K.setTexture3D(U,0),yt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(K.setTexture2DArray(U,0),yt=z.TEXTURE_2D_ARRAY):(K.setTexture2D(U,0),yt=z.TEXTURE_2D),M.activeTexture(z.TEXTURE0),M.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),M.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),M.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let gi=M.getParameter(z.UNPACK_ROW_LENGTH),ae=M.getParameter(z.UNPACK_IMAGE_HEIGHT),Fi=M.getParameter(z.UNPACK_SKIP_PIXELS),en=M.getParameter(z.UNPACK_SKIP_ROWS),On=M.getParameter(z.UNPACK_SKIP_IMAGES);M.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),M.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),M.pixelStorei(z.UNPACK_SKIP_PIXELS,Tt),M.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),M.pixelStorei(z.UNPACK_SKIP_IMAGES,te);let Ns=R.isDataArrayTexture||R.isData3DTexture,xe=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let He=q.get(R),Bn=q.get(U),Ae=q.get(He.__renderTarget),Hn=q.get(Bn.__renderTarget);M.bindFramebuffer(z.READ_FRAMEBUFFER,Ae.__webglFramebuffer),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Ds=0;Ds<Mt;Ds++)Ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(R).__webglTexture,G,te+Ds),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,q.get(U).__webglTexture,mt,Xe+Ds)),z.blitFramebuffer(Tt,Zt,wt,pt,St,de,wt,pt,z.DEPTH_BUFFER_BIT,z.NEAREST);M.bindFramebuffer(z.READ_FRAMEBUFFER,null),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||q.has(R)){let He=q.get(R),Bn=q.get(U);M.bindFramebuffer(z.READ_FRAMEBUFFER,P),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let Ae=0;Ae<Mt;Ae++)Ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,G,te+Ae):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,G),xe?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bn.__webglTexture,mt,Xe+Ae):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Bn.__webglTexture,mt),G!==0?z.blitFramebuffer(Tt,Zt,wt,pt,St,de,wt,pt,z.COLOR_BUFFER_BIT,z.NEAREST):xe?z.copyTexSubImage3D(yt,mt,St,de,Xe+Ae,Tt,Zt,wt,pt):z.copyTexSubImage2D(yt,mt,St,de,Tt,Zt,wt,pt);M.bindFramebuffer(z.READ_FRAMEBUFFER,null),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else xe?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(yt,mt,St,de,Xe,wt,pt,Mt,Me,ci,Re.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(yt,mt,St,de,Xe,wt,pt,Mt,Me,Re.data):z.texSubImage3D(yt,mt,St,de,Xe,wt,pt,Mt,Me,ci,Re):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,St,de,wt,pt,Me,ci,Re.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,St,de,Re.width,Re.height,Me,Re.data):z.texSubImage2D(z.TEXTURE_2D,mt,St,de,wt,pt,Me,ci,Re);M.pixelStorei(z.UNPACK_ROW_LENGTH,gi),M.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ae),M.pixelStorei(z.UNPACK_SKIP_PIXELS,Fi),M.pixelStorei(z.UNPACK_SKIP_ROWS,en),M.pixelStorei(z.UNPACK_SKIP_IMAGES,On),mt===0&&U.generateMipmaps&&z.generateMipmap(yt),M.unbindTexture()},this.initRenderTarget=function(R){q.get(R).__webglFramebuffer===void 0&&K.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?K.setTextureCube(R,0):R.isData3DTexture?K.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?K.setTexture2DArray(R,0):K.setTexture2D(R,0),M.unbindTexture()},this.resetState=function(){H=0,O=0,j=null,M.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var f1=new Ui(-1,1,1,-1,0,1),nu=new Se;nu.setAttribute("position",new ve(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var d1=`
in vec3 position; out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,p1=`precision highp float; precision highp int; precision highp sampler2D; uniform float uDither;
// GPUs round down when they store half floats, which would quietly drain mass and energy a little at every step.
// store() rounds to a representable value up or down at random, so the average stays right.
vec4 store(vec4 v) {
  // The gap between neighbouring half floats comes straight from the exponent bits. exp2 and log2 are allowed to
  // be off by a hair, and then every stored value lands just below a half float and loses a whole step: about 3% a second.
  uvec4 e = (floatBitsToUint(max(abs(v), vec4(6.2e-5))) & 0x7f800000u) - 0x05000000u; vec4 ulp = uintBitsToFloat(e), inv = uintBitsToFloat(0x7f000000u - e); vec3 p = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973) + uDither); p += dot(p, p.yzx + 33.33);
  return floor(v * inv + fract((p.xxyx + p.yzzz) * p.zyxy)) * ulp;
}
`,m1={value:0},iu=new Set,W0=()=>{let s=new Ri;for(let t of iu)s.add(new Qt(nu,t.material));return s},De=class{constructor(t,e,i={},{blending:n=null,outputs:r=1,defines:o={}}={}){let a=r===1?`layout(location = 0) out vec4 o0;
`:Array.from({length:r},(c,l)=>`layout(location = ${l}) out vec4 o${l};
`).join("");this.u={};for(let c in i)this.u[c]={value:i[c]};this.u.uDither=m1,this.material=new ar({name:t,glslVersion:ho,vertexShader:`precision highp float;
`+d1,fragmentShader:p1+a+`in vec2 vUv;
`+e,uniforms:this.u,defines:o,depthTest:!1,depthWrite:!1,blending:n||ki,transparent:!!n}),n===fi&&(this.material.blendSrc=ei,this.material.blendDst=ei,this.material.blendEquation=zi),this.mesh=new Qt(nu,this.material),this.mesh.frustumCulled=!1,this.scene=new Ri,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,iu.add(this)}set(t){for(let e in t){let i=this.u[e];if(!i)throw new Error(`${this.material.name}: no uniform ${e}`);let n=t[e];i.value=n}return this}render(t,e){let i=t.autoClear;t.autoClear=!1,e!==void 0&&t.setRenderTarget(e),t.render(this.scene,f1),t.autoClear=i}dispose(){this.material.dispose(),iu.delete(this)}};function Ue(s,t,{type:e=Ne,format:i=je,filter:n=ce,count:r=1,wrap:o=Ye,mip:a=!1}={}){return new Pe(s,t,{type:e,format:i,magFilter:n,minFilter:a?_i:n,wrapS:o,wrapT:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:a,count:r,colorSpace:Oe})}var kc=class{constructor(t,e,i){this.r=Ue(t,e,i),this.w=Ue(t,e,i)}swap(){let t=this.r;this.r=this.w,this.w=t}get tex(){return this.r.texture}clear(t){for(let e of[this.r,this.w])t.setRenderTarget(e),t.setClearColor(0,0),t.clear(!0,!1,!1)}dispose(){this.r.dispose(),this.w.dispose()}},bs=()=>{let s=new ms;return s.colorSpace=Oe,s};var Ve={fov:30,sun:{azimuth:-118,elevation:34,color:[1,.8,.585],irradiance:11,angle:1},window:{bars:[-.145,.215],rails:[-.17,.205],half:.013,s:[-.52,.58],t:[-.4,.46]},roomTurn:-.361,jug:{park:[-.15,0,-.092]},lightmap:{x:[-.55,.55],z:[-.55,.45]},views:{hero:{eye:[.115,.325,.44],at:[.004,.04,.002],fstop:5.6},top:{eye:[.01,.505,.105],at:[0,.06,0],fstop:8},close:{eye:[-.055,.175,.205],at:[.004,.064,-.004],fstop:5.6},side:{eye:[.06,.092,.47],at:[0,.052,0],fstop:5.6},room:{eye:[.33,.3,.69],at:[-.015,.052,-.05],fstop:4}}};var ru=Math.PI/180,vo=Ve.sun,ye=Ve.window,zc=vo.azimuth*ru,su=vo.elevation*ru,_e=new N(Math.cos(su)*Math.cos(zc),Math.sin(su),Math.cos(su)*Math.sin(zc)),fn=new N(-Math.sin(zc),0,Math.cos(zc)),Ji=new N().crossVectors(fn,_e);Ji.y<0&&Ji.negate();var Bc=new N(...vo.color).multiplyScalar(vo.irradiance),ge=s=>{let t=String(+(+s).toFixed(6));return/[.e]/.test(t)?t:t+".0"},Ms=s=>`vec3(${ge(s.x)}, ${ge(s.y)}, ${ge(s.z)})`,q0=`vec2 windowSeen(vec3 d) {
  float k = dot(d, ${Ms(_e)}); if (k < 0.3) return vec2(0.0); vec2 q = vec2(dot(d, ${Ms(fn)}), dot(d, ${Ms(Ji)})) * 1.7 / k; const float b = 0.004, f = 0.055;
  vec2 lo = vec2(${ge(ye.s[0])}, ${ge(ye.t[0])}), hi = vec2(${ge(ye.s[1])}, ${ge(ye.t[1])}), i = smoothstep(lo - b, lo + b, q) * (1.0 - smoothstep(hi - b, hi + b, q)), o = smoothstep(lo - f - b, lo - f + b, q) * (1.0 - smoothstep(hi + f - b, hi + f + b, q)); float a = i.x * i.y;
  ${ye.bars.map(s=>`a *= smoothstep(${ge(ye.half)} - b, ${ge(ye.half)} + b, abs(q.x - ${ge(s)}));`).join(" ")} ${ye.rails.map(s=>`a *= smoothstep(${ge(ye.half)} - b, ${ge(ye.half)} + b, abs(q.y - ${ge(s)}));`).join(" ")} return vec2(a, o.x * o.y); }`,mi=`
const vec3 SUN_DIR = ${Ms(_e)}; const vec3 SUN_X = ${Ms(fn)}; const vec3 SUN_Y = ${Ms(Ji)}; const vec3 SUN_E = ${Ms(Bc)};
uniform highp sampler2D uShadowMap; uniform vec4 uShadowSpan; uniform vec4 uShadowSet; uniform float uSun; uniform vec4 uDish; /* the saucer: how much light it throws back, taken over its whole top; w: which one (see M.saucer) */
// the window frame is 1.7 m away, so its shadow has a soft edge about 1.5 cm wide
float windowLight(vec3 p) {
  vec2 q = vec2(dot(p, SUN_X), dot(p, SUN_Y)); const float b = 0.015;
  float a = smoothstep(${ge(ye.s[0])} - b, ${ge(ye.s[0])} + b, q.x) * (1.0 - smoothstep(${ge(ye.s[1])} - b, ${ge(ye.s[1])} + b, q.x)) * smoothstep(${ge(ye.t[0])} - b, ${ge(ye.t[0])} + b, q.y) * (1.0 - smoothstep(${ge(ye.t[1])} - b, ${ge(ye.t[1])} + b, q.y));
  ${ye.bars.map(s=>`a *= 1.0 - (smoothstep(${ge(s-ye.half)} - b, ${ge(s-ye.half)} + b, q.x) - smoothstep(${ge(s+ye.half)} - b, ${ge(s+ye.half)} + b, q.x));`).join(`
  `)}
  ${ye.rails.map(s=>`a *= 1.0 - (smoothstep(${ge(s-ye.half)} - b, ${ge(s-ye.half)} + b, q.y) - smoothstep(${ge(s+ye.half)} - b, ${ge(s+ye.half)} + b, q.y));`).join(`
  `)}
  return a;
}
uniform float uTick; // another pattern for every picture, where pictures are averaged over time (Post.pKeep)
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p + 5.588238 * uTick, vec2(0.06711056, 0.00583715)))); }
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
`,Oc=class{constructor(t,e,i){this.renderer=t,this.half=.3,this.center=new At(.01,.055),this.rt=new Pe(e,e,{type:t.extensions.get("EXT_color_buffer_float")?di:Ne,format:is,minFilter:Le,magFilter:Le}),this.uniforms={uShadowMap:{value:this.rt.texture},uShadowSpan:{value:new _t(this.center.x,this.center.y,this.half,2*this.half/e)},uShadowSet:{value:new _t(18,Math.tan(.5*vo.angle*ru),1,0)},uSun:{value:1}};let n=this.camera=new Ui(-this.half,this.half,this.half,-this.half,.1,3),r=fn.clone().multiplyScalar(this.center.x).addScaledVector(Ji,this.center.y),o=new Bt().makeBasis(fn,Ji,new N().crossVectors(fn,Ji));this.flip=new N().crossVectors(fn,Ji).dot(_e)<0,this.flip&&(o.makeBasis(fn.clone().negate(),Ji,_e),n.left=this.half,n.right=-this.half),n.quaternion.setFromRotationMatrix(o),n.position.copy(r).addScaledVector(_e,1.5),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.material=new le({side:Fe,uniforms:{uSunDir:{value:_e},uTime:{value:0},uWind:{value:1}},fragmentShader:"varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }",vertexShader:`varying float vH; attribute float aBend; uniform vec3 uSunDir; uniform float uTime, uWind; ${i}
      void main() { vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      p = modelMatrix * p; p.xyz += sway(p.xyz, aBend, uTime) * uWind; vH = dot(p.xyz, uSunDir); gl_Position = projectionMatrix * viewMatrix * p; }`}),this.material.defaultAttributeValues.aBend=[0]}render(t,e,i){let n=this.renderer,r=t.overrideMaterial,o=t.background,a=t.environment;this.camera.layers.set(e),t.overrideMaterial=this.material,t.background=null,t.environment=null,n.setRenderTarget(this.rt);let c=n.getContext(),l=n.autoClear;n.state.buffers.depth.setMask(!0),n.state.buffers.color.setMask(!0),c.clearBufferfv(c.COLOR,0,[-9,0,0,1]),c.clearBufferfv(c.DEPTH,0,[1]),n.autoClear=!1,n.render(t,this.camera),t.overrideMaterial=r,i&&(this.camera.layers.enableAll(),n.render(i,this.camera)),n.autoClear=l,t.background=o,t.environment=a,n.setRenderTarget(null)}};var g1=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec3 outdoors(vec3 d, float off) { vec2 q = vec2(dot(d, SX), dot(d, SY)) / max(0.05, dot(d, SZ)) * 57.3; /* degrees from the sun, to the right and up */ float big = n2(q * 0.16 + 3.0) + 0.5 * n2(q * 0.37 + 9.0), leaf = n2(q * 0.95) * 0.5 + n2(q * 2.1 + 5.0) * 0.32 + n2(q * 4.6 + 1.0) * 0.18, tree = 0.62 * q.x + 0.78 * q.y - 6.5 + 7.0 * (big - 0.75), hedge = -q.y - 9.5 + 3.0 * (big - 0.75), t = max(tree, hedge);
  float shut = smoothstep(-3.0, 5.0, t + 9.0 * (leaf - 0.5)); vec3 sky = vec3(0.94, 1.0, 1.08) + vec3(1.0, 0.92, 0.80) * 2.4 * exp(-off / 0.11), green = mix(vec3(0.045, 0.060, 0.022), vec3(0.30, 0.36, 0.10), leaf * leaf * 1.5 * exp(-max(t, 0.0) * 0.06)); return mix(sky, green, shut); }`,x1=`vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; c /= max(1.0 - max(c.r, max(c.g, c.b)), 0.012); float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)); vec2 w = windowSeen(d) * step(0.001, uSky);
  float off = acos(clamp(dot(d, vec3(${_e.toArray().map(s=>s.toFixed(6)).join(", ")})), -1.0, 1.0)); c = mix(mix(c, vec3(0.250, 0.228, 0.195), w.y) /* white-painted wood in the light of the room */, outdoors(d, off) * uSky, w.x); o0 = vec4(c, 1.0);`;function X0(s,t){let n=document.createElement("canvas");n.width=128,n.height=64;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0,128,64);let o=r.getImageData(0,0,128,64).data,a=Array.from({length:9},()=>[0,0,0]);for(let h=0;h<64;h++)for(let u=0;u<128;u++){let f=Math.PI*(h+.5)/64,d=((u+.5)/128-.5)*2*Math.PI,v=Math.sin(f)*Math.cos(d),g=Math.cos(f),p=Math.sin(f)*Math.sin(d),m=Math.sin(f)*(Math.PI/64)*(2*Math.PI/128),_=t&&g<0,A=(h*128+u)*4,x=_?t:[o[A],o[A+1],o[A+2]].map(b=>(b/255)**2),E=_?1:1/Math.max(1-Math.max(...x),.012),w=[.282095,.488603*g,.488603*p,.488603*v,1.092548*v*g,1.092548*g*p,.315392*(3*p*p-1),1.092548*v*p,.546274*(v*v-g*g)];for(let b=0;b<9;b++)for(let y=0;y<3;y++)a[b][y]+=x[y]*E*w[b]*m}let c=[Math.PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398],l=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];return a.map((h,u)=>new N(...h).multiplyScalar(c[u]*l[u]))}var Oi=`
uniform vec3 uSH[9];
vec3 skyIrradiance(vec3 n) { return max(vec3(0.0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3.0 * n.z * n.z - 1.0) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }`,$0="vec3 roomGlow(vec3 d, float g) { vec3 a = uSH[0] * 0.31831, b = (uSH[1] * d.y + uSH[2] * d.z + uSH[3] * d.x) * 0.477465, c = (uSH[4] * d.x * d.y + uSH[5] * d.y * d.z + uSH[6] * (3.0 * d.z * d.z - 1.0) + uSH[7] * d.x * d.z + uSH[8] * (d.x * d.x - d.y * d.y)) * 1.273240; return max(0.2 * a, a + g * b + g * g * c); }",Bi=`
uniform float uCard; // 1: the white card stands there
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }
/** The room as the lens gathers it from one point of a mirror: it takes in a small cone of directions (ang: half its width), and what is far away blurs while the mirror itself is sharp. */
vec3 roomLens(vec3 d, float lod, float ang) {
  float px = ang * float(textureSize(uRoom, 0).x) * 0.15915494; vec3 one = room(d, lod); bool wide = px > 0.3 && exp2(lod) < 2.5 * px; if (wide) { vec3 a = normalize(vec3(-d.z, 0.0, d.x) + vec3(1e-5, 0.0, 0.0)), b = cross(d, a), c = vec3(0.0); lod = max(lod, log2(max(1.0, px * 0.62)));
  for (int i = 0; i < 8; i++) { float t = float(i) * 0.7853982, r = (i & 1) == 0 ? 0.42 : 0.86; c += room(normalize(d + ang * r * (cos(t) * a + sin(t) * b)), lod) * ((i & 1) == 0 ? 0.42 : 0.58); } one = c * 0.25; } return one;
}
/** A white card stands in front of the glass cup, just out of the picture, as a food photographer would place it: without it the side that faces the camera only sees the dark of the room. xyz: light on a surface facing n. */
const vec3 CARD = vec3(0.330, 0.270, 0.905); vec3 cardLight(vec3 n) { float k = max(0.0, (dot(n, CARD) + 0.54) / 1.54); return vec3(1.03, 1.0, 0.95) * 1.69 * uCard * k * smoothstep(0.0, 0.4, k); } // what gets into the drink through the side of the glass: read off an exact render, where the glass spreads it further round than a bare surface would see
vec3 cardSeen(vec3 d) { float k = dot(d, CARD); if (k < 0.3) return vec3(0.0); vec3 a = normalize(vec3(CARD.z, 0.0, -CARD.x)), b = cross(CARD, a); vec2 q = abs(vec2(dot(d, a), dot(d, b)) / k); vec2 s = 1.0 - smoothstep(vec2(0.36, 0.26), vec2(0.42, 0.32), q); return vec3(1.0, 0.975, 0.93) * 3.3 * uCard * s.x * s.y; }`,ou=`
uniform sampler2D uAbove; uniform vec4 uAboveAt; // centre x and z, 1 / its width in metres, its pixels
vec4 fromAbove(vec2 xz, float width) { vec2 u = vec2(xz.x - uAboveAt.x, uAboveAt.y - xz.y) * uAboveAt.z + 0.5, e = min(u, 1.0 - u); return vec4(textureLod(uAbove, u, log2(max(1.0, width * uAboveAt.z * uAboveAt.w))).rgb, smoothstep(0.0, 0.04, min(e.x, e.y))); }`,Hc=ou+`
uniform vec4 uLain; uniform vec3 uLainUp; // the rod while it lies on the saucer's edge: its tip, w: 1 if it does, and the way it points
/** The brass rod as a ray from w along d meets it before len, spreading by ang radians. It lies well above the saucer and the table, so a picture of them from above cannot hold it. */
vec3 rodLying(vec3 w, vec3 d, float len, float ang, vec3 behind) {
  if (uLain.w < 0.5) return behind; vec3 o = w - uLain.xyz; float td = dot(d, uLainUp), od = dot(o, uLainUp); vec3 a = d - td * uLainUp, b = o - od * uLainUp; float s = -dot(a, b) / max(dot(a, a), 1e-5), h = od + td * s, k = clamp(h, 0.0036, 0.1272);
  vec3 c = uLain.xyz + uLainUp * k, g; if (h != k) s = -dot(d, w - c); if (s <= 0.0 || s > len) return behind; g = w + d * s - c; float R = max(0.0019, sqrt(max(max(1.296e-5 - (k - 0.0036) * (k - 0.0036), 1.6e-5 - (k - 0.1272) * (k - 0.1272)), 0.0))), q = length(g), px = max(1e-5, ang * s), cover = clamp((min(q + 0.5 * px, R) - max(q - 0.5 * px, -R)) / px, 0.0, 1.0); if (cover <= 0.0) return behind;
  vec3 n = normalize(g - d * sqrt(max(0.0, R * R - q * q))); if (h == k) n = normalize(n - dot(n, uLainUp) * uLainUp); vec3 r = reflect(d, n), light = r.y > 0.0 ? min(room(r, 4.0), vec3(8.0)) : fromAbove(c.xz + r.xz * c.y / max(0.05, -r.y), 0.004).rgb; light *= mix(1.0, 0.35, smoothstep(0.0, -0.6, dot(normalize(c.xz), r.xz))); /* that side of it faces the dark drink */
  float sv = uSun * windowLight(c); if (sv > 0.0) { sv *= softShadow(c, SUN_DIR * 3.0, 0.0); float nh = max(0.0, dot(n, normalize(SUN_DIR - d))), f = nh * nh * (0.0025 - 1.0) + 1.0; light += SUN_E * sv * min(0.0025 / (3.14159265 * f * f) * 0.25, 2.0) * step(0.0, dot(n, SUN_DIR)); }
  return mix(behind, vec3(0.86, 0.63, 0.30) * light, cover);
}
/** What a ray sees that leaves w downwards along d, spreading by ang radians: the saucer or the table, with the room's sheen on top of it. far: what it sees beyond. */
vec3 downOnTable(vec3 w, vec3 d, float ang, vec3 far) {
  if (d.y > -0.004) return far; float s = max(0.0, w.y - 0.0095) / -d.y; vec2 h = w.xz + d.xz * s;
  for (int i = 0; i < 4; i++) { float r = length(h), t = clamp((r - 0.040) / 0.0395, 0.0, 1.0), up = t > 0.0 && t < 1.0 ? 0.2228 * (0.3 + 1.4 * t) * dot(h, d.xz) / r : 0.0; s = max(0.0, s - (w.y + d.y * s - 0.0094 - 0.0088 * t * (0.3 + 0.7 * t)) / min(d.y - up, 0.5 * d.y)); h = w.xz + d.xz * s; } /* the saucer rises nine millimetres toward its edge: four steps of Newton's method find where the ray meets it */
  float dish = 1.0 - smoothstep(0.0796, 0.0806, length(h)); if (dish < 0.5) { s = w.y / -d.y; h = w.xz + d.xz * s; }
  vec4 a = fromAbove(h, ang * s / max(0.08, -d.y)); vec3 up = vec3(d.x, -d.y, d.z); bool matt = uDish.w > 0.1 && uDish.w < 0.5; /* seen this flat, a surface of roughness 0.47 throws back not half of what a smooth one does, and no picture of the window */ float f = 0.04 + 0.96 * pow(1.0 + d.y, 5.0); return rodLying(w, d, s, ang, mix(far, a.rgb + min(room(up, mix(5.0, matt ? 6.0 : 3.0, dish)) + cardSeen(up), vec3(8.0)) * f * mix(0.38, matt ? 0.4 : 0.9 - 0.45 * uDish.w, dish), a.w * smoothstep(0.004, 0.03, -d.y)));
}`,y1=[.14,.075,.04],_1=[3.38,2.7,1.98];function au(s,t,e,i=1.55){let n=new ti(t);n.generateMipmaps=!1,n.minFilter=n.magFilter=ce,n.colorSpace=Oe,n.needsUpdate=!0;let r=Ue(t.width,t.height,{mip:!0,wrap:sn});r.texture.wrapT=Ye,r.texture.mapping=ys;let o=new De("room-decode","uniform sampler2D uSrc; uniform float uSky; "+q0+g1.replace(/S([XYZ])\b/g,(g,p)=>`vec3(${{X:fn,Y:Ji,Z:_e}[p].toArray().map(_=>_.toFixed(6)).join(", ")})`)+" void main() {"+x1+"}",{uSrc:n,uSky:i});o.render(s,r),s.setRenderTarget(null),o.dispose(),n.dispose();let a=X0(e||t),c=[0,1,2].map(g=>{let p=m=>m.getComponent(g);return p(a[0])+p(a[1])-p(a[6])-p(a[8])}),l=c.map((g,p)=>y1[p]*(g+_1[p])/Math.PI),h=Ue(1024,512,{wrap:sn});h.texture.wrapT=Ye,h.texture.mapping=ys;let u=new De("room-over-table","uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }",{uSrc:r.texture,uWood:new N(...l)});u.render(s,h),s.setRenderTarget(null),u.dispose();let f=new mr(s),d=s.debug.checkShaderErrors;s.debug.checkShaderErrors=!1;let v=f.fromEquirectangular(h.texture);return s.debug.checkShaderErrors=d,f.dispose(),h.dispose(),{texture:r.texture,env:v.texture,sh:X0(e||t,l),dispose(){r.dispose(),v.dispose()}}}function Y0(s){let t=new DataView(s);if(t.getUint32(0,!1)!==1129664561)throw new Error("scene.bin: wrong header");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,r={};for(let o of i.meshes){let a=o.stride/2,c=new Uint16Array(s,n+o.at,o.v*a),l=new Int16Array(s,n+o.at,o.v*a),h=new Float32Array(o.v*3),u=new Int16Array(o.v*4),f=o.uv.map(()=>new Float32Array(o.v*2));for(let v=0;v<o.v;v++){let g=v*a;for(let p=0;p<3;p++)h[v*3+p]=o.lo[p]+c[g+p]/65535*(o.hi[p]-o.lo[p]),u[v*4+p]=l[g+3+p];o.uv.forEach(([p,m],_)=>{for(let A=0;A<2;A++)f[_][v*2+A]=p[A]+c[g+6+_*2+A]/65535*(m[A]-p[A])})}let d=new Se;d.setAttribute("position",new ve(h,3)),d.setAttribute("normal",new ve(u,4,!0)),d.setAttribute("uv",new ve(f[0],2)),f[1]&&d.setAttribute("uv1",new ve(f[1],2)),d.setIndex(new ve(o.wide?new Uint32Array(s,n+o.iat,o.i):new Uint16Array(s,n+o.iat,o.i),1)),d.computeBoundingSphere(),r[o.name]=d}return{geo:r,beans:i.beans,leaves:i.leaves,pot:i.pot,candle:i.candle}}var cu=(s,t)=>new DataView(s.buffer,s.byteOffset).getUint32(t,!0),w1=s=>{let t=cu(s,4);return{base:8+t,meshes:JSON.parse(new TextDecoder().decode(s.subarray(8,8+t))).meshes}};function j0(s){let t=new Uint8Array(s);if(cu(t,0)!==1515214147)throw new Error("scene: wrong header");let e=new Uint8Array(cu(t,4)),i=new DataView(e.buffer),{base:n,meshes:r}=w1(t.subarray(8));e.set(t.subarray(8,8+n));let o=8+n;for(let a of r){let c=a.stride/2;for(let h=0;h<c;h++){let u=0,f=n+a.at+h*2;for(let d=0;d<a.v;d++,f+=a.stride){let v=t[o+d]|t[o+a.v+d]<<8;u=u+(v>>1^-(v&1))&65535,i.setUint16(f,u,!0)}o+=2*a.v}let l=0;for(let h=0;h<a.i;h++){let u=(t[o+h]|t[o+a.i+h]<<8|t[o+2*a.i+h]<<16|t[o+3*a.i+h]<<24)>>>0;l+=u>>>1^-(u&1),a.wide?i.setUint32(n+a.iat+h*4,l,!0):i.setUint16(n+a.iat+h*2,l,!0)}o+=4*a.i}return e.buffer}function b1(s){let t=new Uint8Array(4194304),e=0,i=2,n=0,r=0,o=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],a=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],l=d=>{for(;r<d;)n|=s[i++]<<r,r+=8;let v=n&(1<<d)-1;return n>>>=d,r-=d,v},h=d=>{if(e+d>t.length){let v=new Uint8Array(Math.max(t.length*2,e+d));v.set(t),t=v}},u=d=>{let v=new Uint16Array(16),g=new Uint16Array(16),p=new Uint16Array(d.length);for(let m of d)v[m]++;v[0]=0;for(let m=1;m<16;m++)g[m]=g[m-1]+v[m-1];return d.forEach((m,_)=>{m&&(p[g[m]++]=_)}),{count:v,sym:p}},f=d=>{let v=0,g=0,p=0;for(let m=1;m<16;m++){v|=l(1);let _=d.count[m];if(v-g<_)return d.sym[p+v-g];p+=_,g=g+_<<1,v<<=1}throw new Error("scene: damaged file")};for(let d=0;!d;){d=l(1);let v=l(2),g,p;if(v===0){n=r=0;let m=s[i]|s[i+1]<<8;i+=4,h(m),t.set(s.subarray(i,i+m),e),e+=m,i+=m;continue}if(v===1)g=u(Array.from({length:288},(m,_)=>_<144?8:_<256?9:_<280?7:8)),p=u(new Array(30).fill(5));else{let m=l(5)+257,_=l(5)+1,A=l(4)+4,x=new Array(19).fill(0);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,A).forEach(b=>{x[b]=l(3)});let E=u(x),w=[];for(;w.length<m+_;){let b=f(E);if(b<16)w.push(b);else{let y=b===16?w.at(-1):0;for(let S=b===16?3+l(2):b===17?3+l(3):11+l(7);S--;)w.push(y)}}g=u(w.slice(0,m)),p=u(w.slice(m))}for(;;){let m=f(g);if(m===256)break;if(m<256){h(1),t[e++]=m;continue}let _=o[m-257]+l(a[m-257]),A=f(p),x=c[A]+l(A<4?0:(A>>1)-1);h(_);for(let E=0;E<_;E++,e++)t[e]=t[e-x]}}return t.slice(0,e).buffer}var gr=async s=>typeof DecompressionStream=="function"?new Response(s.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer():b1(new Uint8Array(await s.arrayBuffer()));var se=Object.freeze({points:96,frames:128,reach:.014,jet:.028,end:110,hits:4}),Vc=se.points*se.frames*4,M1=`let up; onmessage = ({ data: q }) => { if (q.wasm) { up = WebAssembly.instantiate(q.wasm, {}).then((r) => r.instance.exports); up.catch((e) => postMessage({ error: String(e) })); return; } up.then((x) => { const p = x.run(...q.args), m = new Float32Array(x.memory.buffer, p), n = ${Vc}, data = m.slice(0, n), events = m.slice(n + 2, n + 2 + 5 * m[n + 1]); postMessage({ id: q.id, ok: m[n] > 0, data, events }, [data.buffer]); }).catch((e) => postMessage({ id: q.id, error: String(e) })); };`,hu=Object.freeze({tap:{r:.0021,v:1.4,many:2},jug:{r:.0016,v:1.12,many:1},drip:{r:.00142,v:.75,many:1},last:{r:.0025,v:1.32,many:1}}),lu=(s,t)=>2*Math.abs(Math.log(s.sigma/s.rho/(t.sigma/t.rho)))+.25*Math.abs(Math.log(s.nu/t.nu)),K0=.09,S1=s=>Math.min(8,Math.max(1.5,2+(73e-6-s)*1e5)),E1=17e-7,T1=(s,t,e=Math.random)=>{let i=hu[s],n=o=>1+o*(2*e()-1),r=t.sigma/t.rho;return[i.r*n(.02),i.v*n(.015),r,t.nu+E1,Math.min(25e-5,i.r*.12),.0012,S1(r)*n(.12)]};function Z0(s,t){if(!s.rim){let n=s.data,r=s.rim=new Float32Array(se.frames),o=se.points,a=u=>(u/(o-1))**1.5*se.reach,c=s.r,l=0,h=u=>n[(u*o+0)*4+2];for(let u=1;u<45;u++)h(u)<h(l)&&(l=u);for(let u=0;u<se.frames;u++){let f=g=>n[(u*o+g)*4+2],d=0;for(let g=1;g<o&&a(g)<.009;g++)f(g)<f(d)&&(d=g);let v=0;if(u<=l&&f(d)<-3e-4){let g=d;for(;g<o-1&&f(g)<.05*f(d);)g++;v=Math.min(a(g),.0085)}c=r[u]=Math.max(v,c*(u>l?.99:1))}}let e=Math.min(se.frames-2,Math.floor(Math.max(0,t))),i=Math.min(1,t-e);return s.rim[e]+(s.rim[e+1]-s.rim[e])*i}var A1=s=>{let t=[];for(let e=0;e+4<s.length;e+=5){let i=s[e]*1e3,n=s[e+3];i<92&&n>3e-4&&n<.0035&&t.push({t:i,what:s[e+1]===1?"bead":"bubble",z:s[e+2],r:n,v:s[e+4]})}return t},R1=.028/32767;function J0(s){let t=new Uint8Array(s),e=new DataView(s).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=4+e;return i.map(r=>{let o=new Float32Array(Vc);for(let a=0,c=0;a<4;a++)for(let l=0;l<se.frames;l++){let h=0;for(let u=0;u<se.points;u++,c++){let f=t[n+c]|t[n+Vc+c]<<8;h=h+(f>>1^-(f&1))<<16>>16,o[(l*se.points+u)*4+a]=h*R1}}return n+=2*Vc,{...r,data:o,used:0}})}var uu=class{constructor(t=Math.random){this.shown=!0,this.films=[],this.wants=[],this.job=null,this.count=0,this.rnd=t,this.waiting=[],this.off=!1}start(t){try{this.worker=new Worker(URL.createObjectURL(new Blob([M1],{type:"text/javascript"}))),this.worker.onmessage=({data:e})=>this._done(e),this.worker.onerror=()=>this.stop(),this.worker.postMessage({wasm:t},[t])}catch{this.stop()}this._next()}add(t){this.films.push(...t.map(e=>({id:++this.count,...e})))}stop(){this.off=!0,this.worker?.terminate(),this.worker=null;for(let t of this.waiting.splice(0))t()}want(t){this.wants=t.map(([e,i])=>({kind:i,l:e})),this._next()}_need(){for(let t of[0,1])for(let e of this.wants){let i=this.films.filter(r=>r.kind===e.kind&&lu(r.l,e.l)<K0),n=i.filter(r=>!r.used).length;if(t?n<hu[e.kind].many:!i.length)return e}return null}_next(){if(this.job||!this.worker)return;let t=this._need();if(!t){for(let e of this.waiting.splice(0))e();return}this.job={...t,id:++this.count,args:T1(t.kind,t.l,this.rnd)},this.worker.postMessage({id:this.job.id,args:this.job.args})}_done(t){let e=this.job;if(!e){t.error&&this.stop();return}if(this.job=null,t.error){this.stop();return}if(t.ok){let i=this.films.filter(r=>r.kind===e.kind&&lu(r.l,e.l)<K0),n=i.length>=hu[e.kind].many?i.filter(r=>r.used).sort((r,o)=>r.used-o.used)[0]:null;for(n&&this.films.splice(this.films.indexOf(n),1),this.films.push({id:e.id,l:e.l,kind:e.kind,r:e.args[0],v:e.args[1],data:t.data,events:A1(t.events),used:0});this.films.length>16;)this.films.splice(Math.max(0,this.films.findIndex(r=>r.used)),1);this.failed=0}else if((this.failed=(this.failed||0)+1)>5){this.stop();return}this._next()}pick(t,e,i){if(!this.shown)return null;let n=null,r=.24;for(let o of this.films){let a=lu(o.l,i)+Math.abs(Math.log(t/o.r))+Math.abs(Math.log(e/o.v))+Math.min(.1,.03*o.used);a<r&&(r=a,n=o)}return n&&(n.used++,this._next()),n}ready(){return this.off||this.worker&&!this.job&&!this._need()?Promise.resolve():new Promise(t=>this.waiting.push(t))}},Ei=new uu;var fu=s=>({rho:1e3*(1-(s+288.9414)/(508929.2*(s+68.12963))*(s-3.9863)**2),mu:2414e-8*10**(247.8/(s+273.15-140)),sigma:.07564-1391e-7*s-3e-7*s*s}),Q0=(s,t)=>.001*Math.exp(-8.9+.1*t+2721.5/(s+273.15)),ed={water:fu,coffee:s=>{let t=fu(s);return{rho:t.rho+4,mu:1.12*t.mu,sigma:t.sigma-.011,rest:t.sigma-.02}},espresso:s=>{let t=fu(s);return{rho:t.rho+22,mu:1.45*t.mu,sigma:t.sigma-.015,rest:t.sigma-.02}},cream:s=>({rho:1027-.38*s,mu:Q0(s,10.5),sigma:.0478-3e-5*s,rest:.0497-13e-5*s}),milk:s=>({rho:1036.5-.37*s,mu:Q0(s,3.25),sigma:.0478-3e-5*s,rest:.0497-13e-5*s}),honey:s=>({rho:1435-.6*s,mu:10**(-3.161+315.1/(s+50)),sigma:.0565-6e-5*s})},xr=s=>s==="cream"?"milk":s;function Hi(s,t){let{rho:e,mu:i,sigma:n}=ed[s](Math.min(99,Math.max(1,t)));return{rho:e,nu:i/e,sigma:n}}var td=(s,t)=>{let e=ed[s](Math.min(99,Math.max(1,t)));return e.rest??e.sigma};function id(s,t,e,i=e-5){let n=Hi(s,e),r=Hi(t||s,e),o=Hi(t||s,Math.abs(i-e)<1?e-5:i);return{thin:Math.log(r.nu/n.nu),warm:Math.log(o.nu/r.nu)/(Math.abs(i-e)<1?-5:i-e),slack:(td(s,e)-td(t||s,e))/n.rho,cool:15e-5/n.rho}}var J=Object.freeze({R:.053,RIM_R:.0532,DEPTH:.05,INNER_H:.062,FLOOR_Y:.0185,WALL:.0042,N:3,M:2.4}),Ut=J.FLOOR_Y+J.DEPTH,Be=J.FLOOR_Y+J.INNER_H;function vi(s){let t=Math.min(1,Math.max(0,s/J.INNER_H));return J.RIM_R*Math.pow(Math.max(0,1-Math.pow(1-t,J.N)),1/J.M)}var go=(()=>{let s=0,t=2e3;for(let e=0;e<t;e++)s+=vi((e+.5)/t*J.DEPTH)**2;return s*Math.PI*J.DEPTH/t*1e6})(),yr=J.RIM_R,dn=`
float cupInnerRadius(float y) {
  float t = clamp(y / ${J.INNER_H.toFixed(5)}, 0.0, 1.0);
  return ${J.RIM_R.toFixed(5)} * pow(max(1e-7, 1.0 - ${J.N===3?"(1.0 - t) * (1.0 - t) * (1.0 - t)":`pow(max(1e-7, 1.0 - t), ${J.N.toFixed(2)})`}), ${(1/J.M).toFixed(6)});
}`,Vi=`
#define R_CUP ${J.R.toFixed(5)}
#define H_CUP ${J.DEPTH.toFixed(5)}
#define BOX ${J.RIM_R.toFixed(5)}
${dn}`,xo=Object.freeze({coffee:78,water:78,honey:26,cream:62}),Gc=5,Ss=Object.freeze(Object.fromEntries(Object.entries(xo).map(([s,t])=>[s,Hi(xr(s),t)]))),si=9.81;var pn=`
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// h31 at four corners of a cell at once: the same numbers, a quarter of the code, which the Windows compiler would otherwise copy 128 times
vec4 h4(vec4 x, vec4 y, float z) { vec4 k = x * (z + 31.32) + y * (y + 31.32) + z * (x + 31.32); return fract((x + y + 2.0 * k) * (z + k)); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p), a = fract(i * 0.1031), b = fract((i + 1.0) * 0.1031); f = f * f * (3.0 - 2.0 * f); vec4 x = vec2(a.x, b.x).xyxy, y = vec2(a.y, b.y).xxyy, h = mix(h4(x, y, a.z), h4(x, y, b.z), f.z); h.xy = mix(h.xz, h.yw, f.x); return mix(h.x, h.y, f.y); }
float fbm(vec3 p) { float a = 0.5, s = 0.0; int n = p.x < 1e8 ? 4 : 1; /* always 4, but the Windows compiler cannot know that and leaves the loop a loop */ for (int i = 0; i < n; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 wavy(vec3 n, vec3 p, float f, float h) { p *= f; float c = vnoise(p); vec3 g = (vec3(vnoise(p + vec3(0.12, 0, 0)), vnoise(p + vec3(0, 0.12, 0)), vnoise(p + vec3(0, 0, 0.12))) - c) * (h * f / 0.12); return normalize(n - g + n * dot(g, n)); }
// distance to the nearest of a set of scattered points: speckles, bubbles, pores
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 o = vec3(x, y, z), c = i + o; vec3 r = o + vec3(h31(c), h31(c + 17.0), h31(c + 43.0)) - f; float q = dot(r, r); if (q < d) { d = q; id = h31(c + 91.0); } } return vec2(sqrt(d), id); }
`,du=Ve.lightmap.x,pu=Ve.lightmap.z,yo=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},Wc=Oi+`
#ifndef SELF_JUG
#define SELF_JUG 0
#endif
uniform sampler2D uLmTable, uLmJug; uniform vec4 uLmRange; uniform float uGI, uJugDown; uniform vec4 uBounce;
vec3 tableLight(vec3 p) { // light arriving on the table at p, baked; the parked jug's shade fades as it is lifted
  vec2 q = vec2((p.x - (${yo(du[0])})) / ${yo(du[1]-du[0])}, (p.z - (${yo(pu[0])})) / ${yo(pu[1]-pu[0])}); q = clamp(q, 0.004, 0.996);
  vec3 a = texture2D(uLmTable, q).rgb, b = texture2D(uLmJug, q).rgb; return 3.14159265 * mix(a * a * uLmRange.x, b * b * uLmRange.y, SELF_JUG > 0 ? 0.0 : uJugDown);
}
vec3 bounceFromCup(vec3 p, vec3 n) { // color thrown back by the lit surface of the drink. The cup's own wall works it out for itself
  if (length(p.xz) < ${(J.RIM_R+2e-4).toFixed(4)}) return vec3(0.0);
  vec3 d = vec3(0.0, ${Ut.toFixed(4)}, 0.0) - p; float l = length(d); float k = max(0.0, dot(n, d / l)) * max(0.0, p.y - ${(Ut-.002).toFixed(4)}) / l; return uBounce.rgb * k * ${(J.R*J.R).toFixed(6)} / (l * l + ${(J.R*J.R).toFixed(6)}) * 3.14159265;
}`,mu=`
vec3 sway(vec3 w, float k, float t) {
  if (k <= 0.0) return vec3(0.0);
  if (k > 1.5) return vec3(0.0, (k - 2.0) * 0.0011 * (0.5 + 0.5 * sin(t * 0.9 + w.x * 34.0 + w.z * 21.0)), 0.0);
  float h = max(0.0, w.y - 0.078), g = 0.55 + 0.45 * sin(t * 0.37) * sin(t * 0.23 + 1.0); vec2 a = vec2(sin(t * 1.3 + w.x * 9.0), cos(t * 1.07 + w.z * 11.0)) * 0.21 * h * h + vec2(0.12 * h * h, 0.05 * h * h);
  return g * k * vec3(a.x, 0.0, a.y) + k * g * smoothstep(0.0, 0.03, h) * 0.0009 * vec3(sin(t * 5.1 + w.z * 90.0), sin(t * 6.3 + w.x * 80.0), cos(t * 4.7 + w.y * 95.0));
}`;function nd(s,t,e){return{...t.uniforms,uSH:{value:s.sh},uCupSky:{value:new N(1,1,1)},uRoom:{value:s.texture},uLmTable:{value:e.lmTable},uLmJug:{value:e.lmJug},uLmObj:{value:e.lmObjects},uLmRange:{value:new _t(e.range.lm_table,e.range.lm_table_jug,e.range.lm_objects,0)},uGI:{value:1},uDish:{value:new _t(.8,.775,.73,0)},uJugDown:{value:1},uSpread:{value:6e-4},uBounce:{value:new _t(0,0,0,0)},uCard:{value:1},uAbove:{value:null},uAboveAt:{value:new _t(0,0,1,1)},uLain:{value:new _t(0,0,0,0)},uLainUp:{value:new N(0,1,0)},uTime:{value:0},uTick:{value:0},uWind:{value:1},uRim:{value:1},uSSS:{value:1},uNormals:{value:1},uDecals:{value:1},uCaustics:{value:1},uProc:{value:1},uTexel:{value:new At(1,1)},uVP:{value:new Bt},uCandle:{value:new _t(0,0,0,0)}}}var sd=Kt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunV * sunTint;");if(!sd.includes("sunV"))throw new Error("three.js light chunk changed");function Gi(s,t,{lm:e="none",vertex:i="",vertexPars:n="",pars:r="",detail:o="",after:a="",specular:c="",light:l="",world:h="",uniforms:u={},spec:f=1,self:d=0,lift:v="",key:g}={}){return s.envMapIntensity=1,s.customProgramCacheKey=()=>g||s.name,s.onBeforeCompile=p=>{Object.assign(p.uniforms,t,u),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uWind;
${mu}
attribute float aBend;
${e==="objects"?"attribute vec2 uv1;":""}
${n}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vLP = position; vUv0 = uv; ${e==="objects"?"vLm = uv1;":"vLm = vec2(0.0);"}
${i}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0); vec3 n = objectNormal;
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
        #endif
        vWP = (modelMatrix * w).xyz; vWN = normalize(mat3(modelMatrix) * n); vec3 dW = sway(vWP, aBend, uTime) * uWind; ${h} vWP += dW; mvPosition.xyz += mat3(viewMatrix) * dW; gl_Position = projectionMatrix * mvPosition; }`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uRim, uSSS, uNormals, uDecals, uCaustics, uProc; uniform sampler2D uLmObj; uniform vec2 uTexel; uniform vec4 uCandle;
#define SELF_JUG ${d}
${mi}
${Wc}
${pn}

        vec3 bump(vec3 n, float h, float k) { vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, n), b = cross(n, dx); float d = dot(dx, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * uNormals * g); }
${r}`).replace("#include <lights_physical_fragment>",`vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float occl = 1.0;
${o}
normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normalize((viewMatrix * vec4(mix(normalize(vWN) * faceDirection, wN, 0.25), 0.0)).xyz);
        #endif
        #include <lights_physical_fragment>
        float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP${v}, normalize(vWN) * faceDirection, ign(gl_FragCoord.xy) * 6.2832); vec3 sunTint = vec3(1.0);
${l}`).replace("#include <lights_fragment_begin>",sd).replace("#include <lights_fragment_maps>",`
        vec3 open = skyIrradiance(wN); vec3 tl = tableLight(vWP); vec3 up = skyIrradiance(vec3(0.0, 1.0, 0.0));
        ${d?"vec3 baked = open * 0.42 + up * 0.50;":e==="objects"?"vec3 lmT = texture2D(uLmObj, vLm).rgb; vec3 baked = 3.14159265 * lmT * lmT * uLmRange.z;"+(g==="napkin"?" if (!gl_FrontFacing) baked = open * 0.30 + up * vec3(0.16, 0.14, 0.12) + SUN_E * SUN_DIR.y * uSun * windowLight(vWP) * vec3(0.045, 0.036, 0.027);":""):e==="table"?"vec3 baked = tl;":`
        float hi = clamp(vWP.y / 0.09, 0.0, 1.0); vec3 baked = open * mix(clamp(dot(tl, vec3(0.333)) / dot(up, vec3(0.333)), 0.0, 1.2), 1.0, hi * hi) + max(0.0, 0.5 - 0.5 * wN.y) * vec3(0.062, 0.026, 0.012) * (tl + SUN_E * SUN_DIR.y * uSun * windowLight(vWP)) * exp(-vWP.y * 7.0);`}
        vec3 gi = mix(open * 0.14, baked, uGI) + bounceFromCup(vWP, wN) * uGI; irradiance += gi * occl;
        float so = ${yo(f)} * occl * mix(1.0, clamp(pow(max(0.0, dot(baked, vec3(0.333)) / max(dot(open, vec3(0.333)), 0.05) * 1.1), 1.4), 0.08, 1.0), 0.90 * uGI);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * so;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * so;
        #endif
        ${c}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 cd = uCandle.xyz - vWP; float c2 = dot(cd, cd) + 0.0004; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.52, 0.16) * uCandle.w * max(0.0, 0.3 + 0.7 * dot(wN, cd * inversesqrt(c2))) / c2 * 0.31830989; }
${a}`)},s}var Je=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},qc=6.283185307179586,rd=64,od=-3.6,_r=.25,ad=`uniform sampler2D uEdge; float edgeAt(vec2 n) { int w = textureSize(uEdge, 0).x; float u = (atan(n.y, n.x) / ${Je(qc)} + 0.5) * float(w) - 0.5, i = floor(u); vec4 a = texelFetch(uEdge, ivec2((int(i) + w) % w, 0), 0), b = texelFetch(uEdge, ivec2((int(i) + 1 + w) % w, 0), 0); return mix(a.x - a.y, b.x - b.y, u - i) * 0.001; }`,cd=`uniform sampler2D uWetMap; vec4 wallFilm(vec2 d, float y) { vec2 n = vec2(textureSize(uWetMap, 0)), t = vec2(atan(d.y, d.x) / ${Je(qc)} + 0.5, (((y - ${Je(Ut)}) * 1000.0 - ${Je(od)}) / ${Je(_r)} + 1.0) / n.y); if (t.y < 1.6 / n.y || t.y > 1.0) return vec4(0); vec2 e = 1.0 / n, k = vec2(${Je(qc*J.R*1e3)} / n.x, ${Je(_r)}); vec4 a = textureLod(uWetMap, t, 0.0); return vec4(a.xy, (textureLod(uWetMap, vec2(fract(t.x + e.x), t.y), 0.0).x - textureLod(uWetMap, vec2(fract(t.x - e.x), t.y), 0.0).x) / (2.0 * k.x), (textureLod(uWetMap, t + vec2(0, e.y), 0.0).x - textureLod(uWetMap, t - vec2(0, e.y), 0.0).x) / (2.0 * k.y)); }`,Xc=class{constructor(t,e,i,n){this.g=t,this.map=t.pair(e,rd,"rgba16",!0),this.sort={rest:1.9,low:1,high:2.75,dry:6e-4},this.p=t.program("wall-film",`${n} uniform sampler2D uW, uSlope, uC; uniform vec4 uLine; uniform float uDt, uNu, uSt, uDry; out vec4 o; const int W = ${e}, K = ${rd}; vec4 at(ivec2 c) { return texelFetch(uW, ivec2((c.x + W) % W, c.y), 0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float bumps(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
/** Flow down the wall: thickness times mean speed, in mm2/s, for a film h mm thick. Uneven glaze lets some places run ahead, which is how fingers start. */
float flow(ivec2 c, float h) { if (c.y >= K) return 0.0; float v = ${Je(si)} * h * h * 1e-3 / (3.0 * uNu) * (0.35 + 1.3 * bumps(vec2(c) * vec2(0.45, 0.06))); return h * min(v, 0.45 * ${Je(_r)} / uDt); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float a = (gl_FragCoord.x / float(W) - 0.5) * ${Je(qc)}; vec2 d = vec2(cos(a), sin(a)); vec4 line = at(ivec2(c.x, 0)); float E = textureLod(uSlope, d * ${Je(J.R-.0016)} / ${Je(.109)} + 0.5, 0.0).x * ${Je(i*1e3)};
  if (c.y == 0) { float z = line.w < 0.5 ? E + uLine.x : line.x; z = mix(z, 0.5 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x), line.w < 0.5 ? 0.0 : 0.12); float r = z - E; r += (uLine.x - r) * min(1.0, uDt * 0.7); r = clamp(r, uLine.y, uLine.z); z = min(E + r, 11.8); o = vec4(z, min(E, z), mix(line.z, line.w < 0.5 ? 0.0 : (z - line.x) / uDt, 0.5), 1); return; }
  float y = (float(c.y) - 0.5) * ${Je(_r)} + ${Je(od)}; vec4 w = at(c); if (y < line.x) { float U = clamp(-line.z * 0.001, 0.003, 0.6); o = vec4(min(0.94 * 1000.0 * sqrt(uSt / ${Je(si)}) * pow(uNu * U / uSt, 0.6667), 0.45), dyeAt(uC, d * ${Je(J.R*.95)}, 0.0004).x, 0, 0); return; }
  vec4 up = c.y + 1 < K ? at(c + ivec2(0, 1)) : vec4(0); float in_ = flow(c + ivec2(0, 1), up.x) * uDt / ${Je(_r)}, out_ = flow(c, w.x) * uDt / ${Je(_r)}, h = w.x + in_ - out_; h += 0.02 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x - 2.0 * w.x); o = vec4(max(0.0, h - uDry * uDt), h > 1e-6 ? ((w.x - out_) * w.y + in_ * up.y) / max(1e-6, w.x + in_ - out_) : 0.0, 0, 0); }`)}clear(){this.g.clear(this.map.r,this.map.w)}step(t,{slope:e,dye:i,nu:n,sigma:r,rho:o,uniforms:a}){let c=this.sort,l=this.map;this.g.run(this.p,l.w,{...a,uW:l.r,uSlope:e,uC:i,uLine:[c.rest,c.low,c.high,0],uDt:t,uNu:n,uSt:r/o,uDry:c.dry}),l.swap()}};var C1=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) { vec3 a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); vec3 x = cross(b, n), y = cross(n, a), T = x * c.x + y * d.x, B = x * c.y + y * d.y; float s = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return mat3(T * s, B * s, n); }`,$c=`
uniform sampler2D uPhotons; uniform vec4 uPhotonOn; uniform vec2 uJugAt; uniform vec3 uPhotonTint;
vec3 glassTint(vec3 p) { // light that crossed the drink in the glass cup takes on its colour
  if (uPhotonOn.y <= 0.0) return vec3(1.0); vec3 c = vec3(0.0, 0.045, 0.0) - p; float s = dot(c, SUN_DIR); return mix(vec3(1.0), uPhotonTint, step(0.0, s) * (1.0 - smoothstep(0.045, 0.057, length(c - SUN_DIR * s))) * uCaustics);
}
uniform sampler2D uUnder; uniform float uUnderOn; // what the drink's movement changes in it (liquid.js, UnderLight)
float glassLight(vec3 p) {
  float k = 1.0; vec2 a = (p.xz - uJugAt) / 0.32 + 0.5, b = p.xz / 0.32 + 0.5; vec2 e = min(a, 1.0 - a), f = min(b, 1.0 - b);
  if (uPhotonOn.x > 0.0 && min(e.x, e.y) > 0.0) { float v = textureLod(uPhotons, a, 0.0).r; k *= mix(1.0, v * v * 6.0, uPhotonOn.x * smoothstep(0.0, 0.03, min(e.x, e.y))); }
  if (uPhotonOn.y + uPhotonOn.z > 0.0 && min(f.x, f.y) > 0.0) { vec2 v = textureLod(uPhotons, b, 0.0).gb; v *= v * 6.0; k *= mix(1.0, dot(v, uPhotonOn.yz), clamp(uPhotonOn.y + uPhotonOn.z, 0.0, 1.0) * smoothstep(0.0, 0.03, min(f.x, f.y))); }
  return mix(1.0, k, uCaustics);
}`,Yc="sunTint = glassTint(vWP) * glassLight(vWP); if (uUnderOn > 0.0 && max(abs(vWP.x), abs(vWP.z)) < 0.159) sunTint = max(sunTint + uUnderOn * uCaustics * uPhotonTint * textureLod(uUnder, vWP.xz / 0.32 + 0.5, 0.0).r, 0.0);";function ld(s,t){let e={},i=l=>new Zr(l),n={uPhotons:{value:t.photons},uPhotonOn:{value:new _t(1,0,0,0)},uJugAt:{value:new At},uPhotonTint:{value:new N(1,1,1)},uUnder:{value:null},uUnderOn:{value:0}};e.photons=n;let r=e.wet={uWetMap:{value:null},uWetColor:{value:new N(1,1,1)},uWetMilk:{value:new _t(0,0,0,0)}},o={uMark:{value:t.mark}},a=`
    { vec3 q = vLP; vec2 c = cells(q * 760.0), c2 = cells(q * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c.x)) * step(0.80, c.y) * 0.75 + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y);
      float pool = fbm(q * 95.0); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.965, 0.955, 0.93), pool * uProc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc);
      roughnessFactor = mix(roughnessFactor, 0.10 + 0.09 * pool, uProc); wN = wavy(wN, q, 150.0, 0.000085 * uProc * uNormals); wN = wavy(wN, q, 420.0, 0.000014 * uProc * uNormals); }`;e.cup=Gi(i({name:"cup",color:new Ft(.8,.775,.73),roughness:.13}),s,{lm:"objects",uniforms:{...r,...o},pars:cd+"uniform vec3 uWetColor; uniform vec4 uWetMilk; uniform sampler2D uMark; float edge;",detail:`${a}
      float y = vWP.y, rr = length(vWP.xz); edge = smoothstep(${(Be-.0022).toFixed(4)}, ${(Be+.0012).toFixed(4)}, y + 0.0009 * (fbm(vLP * 160.0) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), edge * 0.80 * uProc); // iron-rich glaze breaks brown where it runs thin
      vec2 mc = vec2(atan(abs(vLP.x), vLP.z) * 0.056 / 0.082, y / 0.0205), mx = dFdx(mc), my = dFdy(mc); float raw = 1.0 - smoothstep(0.0098, 0.0106, y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.385, 0.27), raw); roughnessFactor = mix(roughnessFactor, 0.82, raw);
      if (rr > ${(J.RIM_R-.004).toFixed(4)} * smoothstep(0.012, 0.05, y) && dot(wN.xz, vWP.xz) > 0.0) { // the equation, printed under the glaze on the outside
        float a = atan(vWP.x, vWP.z) - 0.02; vec2 m = vec2(a * 0.056 / 0.082 + 0.5, (y - 0.0425) / 0.0205 + 0.5); if (min(m.x, m.y) > 0.0 && max(m.x, m.y) < 1.0) { float ink = 0.72 * textureGrad(uMark, m, mx, my).r + 0.28 * textureGrad(uMark, m, mx + vec2(0.006, 0.0), my + vec2(0.0, 0.024)).r, thin = fbm(vLP * 105.0 + 2.0), rub = fbm(vLP * 420.0 + 8.0); ink = clamp(ink * (0.86 + 0.40 * thin) - 0.30 * smoothstep(0.60, 0.80, rub) * uProc, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.46, 0.55, 0.74), vec3(0.075, 0.115, 0.24), ink), smoothstep(0.0, 0.35, ink) * uDecals); } /* cobalt under the glaze: it bled a little in the kiln, took unevenly, and has pinholes */ }
      if (length(vLP.xz) < ${(J.RIM_R+2e-4).toFixed(4)} && y > ${(Ut-.004).toFixed(4)} && y < ${Be.toFixed(4)}) { vec4 f = wallFilm(vLP.xz, y); float w = smoothstep(0.0003, 0.0025, f.x), t = uWetMilk.w / max(0.001, 1.0 - uWetMilk.w) * f.x * 20.0; vec3 bare = diffuseColor.rgb * pow(uWetColor, vec3(f.x * 87.0)); diffuseColor.rgb = mix(bare, uWetMilk.rgb, t / (1.0 + t)); roughnessFactor = mix(roughnessFactor, 0.035, w); vec2 o = normalize(vLP.xz); wN = normalize(wN - clamp(f.z, -0.5, 0.5) * vec3(-o.y, 0.0, o.x) - clamp(f.w, -0.5, 0.5) * vec3(0.0, 1.0, 0.0)); } // the film left by the drink: glossy, tinted by its thickness, and lens-like at its lower edge`,after:`{ float up = vWP.y - ${Ut.toFixed(4)}, rr = length(vLP.xz); if (up > -0.002 && dot(wN.xz, vLP.xz) < 0.0 && rr < ${(J.RIM_R+2e-4).toFixed(4)}) { up = max(up, 0.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.31830989 * uBounce.rgb / 3.4 * 0.5 * (1.0 - up / sqrt(up * up + ${(4*J.R*J.R).toFixed(5)})) * (SUN_E * SUN_DIR.y * uSun * 0.8 + skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.6) * uGI; } /* a milky drink lights the wall above it */
    }`,key:"cup"}),e.saucer=Gi(i({name:"saucer",color:new Ft(.8,.775,.73),roughness:.13}),s,{lm:"objects",uniforms:{...n,uC:{value:t.walnutColor},uD:{value:t.walnutDetail}},pars:$c+"uniform sampler2D uC, uD;",light:Yc,detail:`if (uDish.w > 0.5) { mat2 turn = mat2(0.469, 0.883, -0.883, 0.469); vec2 uv = turn * vLP.xz / 0.60 + vec2(0.37, 0.61); vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; float r = length(vLP.xz), cut = fbm(vec3(r * 1400.0, 3.0, 7.0)) /* what the turning tool left */; diffuseColor.rgb = c * uDish.rgb * 2.2 * mix(1.0, 0.86 + 0.28 * cut, uProc); vec2 n = (d.xy * 2.0 - 1.0) * 0.45 * uNormals * max(0.0, wN.y); n = n * turn; wN = normalize(wN + vec3(n.x, 0.0, n.y)); roughnessFactor = mix(0.48, d.z, 0.45) + 0.05 * (cut - 0.5) * uProc; } else { ${a} float r = length(vLP.xz), e = smoothstep(0.0786, 0.0806, r + 0.0008 * (fbm(vLP * 160.0) - 0.5)); if (uDish.w > 0.1) { /* one dark, matt glaze: a little uneven, and thinner over the edge */ vec2 q = vLP.xz / max(r, 1e-4); e = smoothstep(0.0768, 0.0802, r + 0.0022 * (fbm(vec3(q * 9.0, r * 60.0)) - 0.5) + 0.0010 * (fbm(vLP * 420.0) - 0.5)); diffuseColor.rgb = uDish.rgb * (1.0 + uProc * (0.24 * (fbm(vLP * 46.0) - 0.5) + 0.30 * (fbm(vLP * 420.0) - 0.5))); roughnessFactor = 0.47 + 0.08 * uProc * (fbm(vLP * 90.0 + 4.0) - 0.5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.115, 0.085), e * 0.4 * uProc); } else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), e * 0.8 * uProc); }`,specular:"if (uDish.w > 0.5) { vec3 r = reflect(-wV, wN), d = vec3(0.0, 0.048, 0.0) - vWP; float l = length(d); radiance *= (1.0 - 0.8 * smoothstep(-0.30, 0.30, 0.056 / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0))))) * mix(0.42, 1.0, 1.0 - smoothstep(0.26, 0.52, dot(wN, wV))); } /* wood mirrors the room like the table does: less where the cup stands in the way */",key:"saucer"}),e.drops={uDrops:{value:Array.from({length:12},()=>new _t)},uDropTint:{value:Array.from({length:12},()=>new _t)}},e.tableMirror={uTableMirror:{value:null},uTableMirrorOn:{value:0}},e.table=Gi(i({name:"table",color:16777215,roughness:.5,clearcoat:.38,clearcoatRoughness:.17}),s,{lm:"table",uniforms:{uC:{value:t.walnutColor},uD:{value:t.walnutDetail},...n,...e.drops,...e.tableMirror},pars:$c+"uniform sampler2D uC, uD, uTableMirror; uniform float uTableMirrorOn; uniform vec4 uDrops[12], uDropTint[12]; float coatR;",light:Yc,detail:`{ vec3 c = texture2D(uC, vUv0).rgb, d = texture2D(uD, vUv0).rgb; diffuseColor.rgb = c * vec3(0.34, 0.25, 0.19); vec2 n = (d.xy * 2.0 - 1.0) * 0.7 * uNormals; if (vWN.y > 0.7) wN = normalize(vec3(n.x, 1.0, -n.y)); roughnessFactor = d.z; coatR = 0.17 + 0.10 * fbm(vec3(vWP.xz * 26.0, 2.0)) * uProc;
      // old coffee ring, a second faint one, and fresh drops
      if (vWN.y > 0.7) {
        vec2 p = vWP.xz; float st = 0.0; for (int i = 0; i < 2; i++) { vec2 o = i == 0 ? vec2(0.170, 0.232) : vec2(0.205, 0.214); float R = i == 0 ? 0.0310 : 0.0302, a = atan(p.y - o.y, p.x - o.x), r = length(p - o) + 0.0006 * (vnoise(vec3(p * 900.0, 1.0)) - 0.5) + 0.0010 * sin(a * 2.0 + float(i)); float gap = smoothstep(0.25, 0.55, vnoise(vec3(cos(a) * 1.7, sin(a) * 1.7, float(i) * 5.0 + 2.0)));
          float ring = exp(-pow(abs(r - R) / 0.00085, 2.0)) + 0.35 * exp(-pow(abs(r - R + 0.0022) / 0.0022, 2.0)) + 0.55 * exp(-pow(abs(r - R - 0.0010) / 0.00035, 2.0)); st += ring * gap * (i == 0 ? 0.80 : 0.45); }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.25, 0.15), clamp(st, 0.0, 1.0) * uDecals); coatR += 0.18 * clamp(st, 0.0, 1.0) * uDecals;
        for (int i = 0; i < 12; i++) { vec4 q = uDrops[i]; if (q.w <= 0.0) continue; vec2 e = p - q.xy; float a = atan(e.y, e.x), r = length(e) * (1.0 + 0.07 * sin(a * 3.0 + q.x * 900.0) + 0.04 * sin(a * 5.0 + q.y * 700.0)) / q.z; if (r > 1.3) continue; float in_ = (1.0 - smoothstep(0.94, 1.0, r)) * q.w * uDecals; float th = 1.0 - exp(-2.2 * uDropTint[i].w * sqrt(max(0.0, 1.0 - r * r)) - 0.6 * smoothstep(0.75, 0.98, r));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.55, uDropTint[i].rgb, th), in_); roughnessFactor = mix(roughnessFactor, 0.05, in_); coatR = mix(coatR, 0.03, in_); vec2 dn = e / q.z * pow(clamp(r, 0.0, 1.0), 3.0) * 0.75; wN = normalize(mix(wN, normalize(vec3(dn.x, 1.0, dn.y)), in_)); occl *= 1.0 - 0.35 * (1.0 - smoothstep(1.0, 1.25, r)) * smoothstep(0.93, 1.0, r) * q.w; }
      } }`,specular:`material.clearcoatRoughness = clamp(coatR, 0.03, 0.6); if (uTableMirrorOn > 0.5 && vWN.y > 0.7) { vec2 su = gl_FragCoord.xy * uTexel; vec2 to = normalize(wV.xz + 1e-6); vec4 mr = textureLod(uTableMirror, vec2(1.0 - su.x, su.y) - vec2(dot(wN.xz, vec2(to.y, -to.x)), dot(wN.xz, to)) * 0.10, coatR * 13.0); clearcoatRadiance = mix(clearcoatRadiance, mr.rgb / max(mr.a, 1e-3), clamp(mr.a, 0.0, 1.0)); vec2 mu = vec2(1.0 - su.x, su.y); vec4 wide = vec4(0.0); for (int i = -1; i <= 1; i++) wide += textureLod(uTableMirror, mu + vec2(0.0, float(i) * 0.055), 4.6) / 3.0; radiance = mix(radiance, wide.rgb / max(wide.a, 1e-3), clamp(wide.a * 1.25, 0.0, 1.0)); }
      else if (vWN.y > 0.7) { vec3 r = reflect(-wV, vec3(0.0, 1.0, 0.0)); float open_ = 1.0; for (int i = 0; i < 3; i++) { vec4 b = i == 0 ? vec4(0.0, 0.048, 0.0, 0.056) : i == 1 ? vec4(uJugAt.x, 0.040, uJugAt.y, 0.036) : vec4(-0.150, 0.130, -0.200, 0.075); vec3 d = b.xyz - vWP; float l = length(d); open_ *= 1.0 - smoothstep(-0.30, 0.30, b.w / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0)))) * 0.92; } radiance *= open_; clearcoatRadiance *= open_; } if (vWN.y > 0.7) radiance *= mix(0.42, 1.0, 1.0 - smoothstep(0.26, 0.52, dot(wN, wV)));`,key:"table"}),e.napkin=Gi(i({name:"napkin",color:16777215,roughness:.9,side:Fe,sheen:.35,sheenRoughness:.6,sheenColor:new Ft(.9,.86,.78)}),s,{lm:"objects",uniforms:{uC:{value:t.linenColor},uD:{value:t.linenDetail},...n},light:Yc,pars:$c+C1+"uniform sampler2D uC, uD;",detail:`{ vec2 uv = vUv0 * 1.55; vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; diffuseColor.rgb = c * vec3(2.12, 1.32, 0.73); vec2 e = min(vUv0, vec2(0.6383, 1.5089) - vUv0); float m = min(e.x, e.y); float stitch = (1.0 - smoothstep(0.0, 0.004, abs(m - 0.045))) * smoothstep(0.35, 0.55, abs(fract((e.x < e.y ? vUv0.y : vUv0.x) * 74.0) - 0.5)); // hem and its stitches
        diffuseColor.rgb *= 1.0 - 0.10 * (1.0 - smoothstep(0.043, 0.047, m)) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.20), stitch * 0.5 * uProc); vec2 n = (d.xy * 2.0 - 1.0) * uNormals; mat3 F = cotangent(wN, vWP, uv); wN = normalize(F * vec3(n, 1.0)); roughnessFactor = d.z; }`,after:"{ float b = max(0.0, dot(-wN, SUN_DIR)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * SUN_E * uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0) * b * 0.20 * uSSS * 0.31830989; }",key:"napkin"}),e.rodState={uDip:{value:0},uFilmTint:{value:new N(1,1,1)},uFilmMilk:{value:new _t(0,0,0,0)},uBeadTint:{value:new N(1,1,1)},uBeads:{value:new At(0,0)},uRodUp:{value:new N(0,1,0)}},e.rod=Gi(i({name:"rod",color:new Ft(.86,.63,.3),metalness:1,roughness:.2}),s,{lift:" + SUN_DIR * 0.0045",uniforms:e.rodState,pars:"uniform float uDip; uniform vec3 uFilmTint, uBeadTint, uRodUp; uniform vec4 uFilmMilk; uniform vec2 uBeads;"+ou,detail:`{ float a = fbm(vLP * vec3(240.0, 60.0, 240.0)), b = fbm(vLP * 900.0); float pat = smoothstep(0.42, 0.72, a) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.31, 0.14), pat * 0.55); roughnessFactor = 0.16 + 0.22 * pat + 0.08 * b * uProc; float w = 1.0 - smoothstep(uDip - 0.002, uDip + 0.001, vLP.y + 0.002 * vnoise(vLP * 700.0)), veil = w * uFilmMilk.w * (0.55 + 0.9 * fbm(vLP * vec3(320.0, 90.0, 320.0)));
      diffuseColor.rgb *= mix(vec3(1.0), uFilmTint, w); roughnessFactor = mix(roughnessFactor, 0.07, w); // the film that clings is a few hundredths of a millimetre thick: coffee only makes the brass shine, cream leaves a white veil on it
      if (w > 0.5 && uBeads.x > 0.0 && vLP.y > 0.0062) { // the rest runs together into beads that slide down and stop
        vec2 u = vec2(atan(vLP.z, vLP.x) * 0.95493, (vLP.y + uBeads.y) / 0.00199), c = floor(u), f = u - c; float id = h31(vec3(c, 3.0)); if (id < 0.42 * uBeads.x) { float r = 0.15 + 0.27 * h31(vec3(c, 7.0)); vec2 o = r + (1.0 - 2.0 * r) * vec2(h31(vec3(c, 11.0)), h31(vec3(c, 13.0))), d = (f - o) / r; float l = dot(d, d); if (l < 1.0) { vec3 n = normalize(vWN); wN = normalize(n * (0.55 + 0.45 * sqrt(1.0 - l)) + (cross(n, uRodUp) * d.x + uRodUp * d.y) * 0.75 * uNormals); roughnessFactor = 0.04; diffuseColor.rgb *= pow(uBeadTint, vec3(r * sqrt(1.0 - l) * 3.0)); veil = mix(veil, 1.0, step(0.01, uFilmMilk.w) * uFilmMilk.w); } } }
      diffuseColor.rgb = mix(diffuseColor.rgb, uFilmMilk.rgb, min(veil, 1.0)); metalnessFactor = 1.0 - min(veil, 1.0); roughnessFactor = max(roughnessFactor, min(0.45, 0.45 * length(fwidth(wN)))); }`,specular:`{ vec3 r = reflect(-wV, wN); float turn = 2.0 * length(fwidth(wN)); if (r.y < -0.005) { // brass mirrors what lies below it: the sunlit table, the saucer, the drink
        float t = vWP.y / -r.y; vec3 h = vWP + r * min(t, 1.5), a = vec3(0.115, 0.062, 0.034); vec2 c = (vWP + r * max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y)).xz; float fw = min(t, 0.5) * turn; a = mix(vec3(0.72, 0.69, 0.64), a, smoothstep(0.0805 - fw, 0.0806 + fw, length(h.xz))); h.xz = mix(vWP.xz, h.xz, smoothstep(0.030, 0.060, vWP.y)); // lying down, one pixel of the thin rod mirrors a wide patch: use the light just below it, not at one far point
        vec3 g = a * 0.31830989 * (tableLight(h) + SUN_E * SUN_DIR.y * uSun * windowLight(h) * softShadow(h + vec3(0.0, 0.026, 0.0), vec3(0.0, 1.0, 0.0), 0.0)); if (vWP.y > 0.045) { float far = min(t, 1.5); vec4 seen = fromAbove((vWP + r * far).xz, far * (turn + 0.12 + material.roughness * 0.5)); g = mix(g, seen.rgb, seen.w * smoothstep(0.045, 0.060, vWP.y)); } // held up, it mirrors the table as it is
        float fc = min(max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y), 0.5) * turn + 1e-5, lc = length(c); if (vWP.y > ${Ut.toFixed(4)} && lc < ${J.RIM_R.toFixed(4)} + fc) { // the cup below, blended over the width that one pixel mirrors
          vec3 q = vec3(c.x, ${Ut.toFixed(4)}, c.y), k = mix(uBounce.rgb / 3.4 + 0.02, vec3(0.72, 0.69, 0.64), smoothstep(${(J.R-5e-4).toFixed(4)} - fc, ${J.R.toFixed(4)} + fc, lc)); g = mix(k * 0.31830989 * (tableLight(q) + SUN_E * SUN_DIR.y * uSun * windowLight(q) * 0.7), g, smoothstep(${J.RIM_R.toFixed(4)} - fc, ${J.RIM_R.toFixed(4)} + fc, lc)); }
        radiance = mix(radiance, g, smoothstep(0.005, 0.10, -r.y)); } }`,key:"rod"});let c=(l,h,u="0.006")=>`{ float nl = dot(wN, SUN_DIR), wrap = max(0.0, (nl + 0.55) / 1.55); vec3 bleed = mix(vec3(max(0.0, nl)), vec3(wrap), vec3(${h})); reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * ${u}, SUN_DIR, 0.0) * max(vec3(0.0), bleed - max(0.0, nl)) * ${l} * uSSS * 0.31830989; }`;e.wax=Gi(i({name:"wax",color:new Ft(.9,.82,.66),roughness:.42,side:Fe}),s,{lm:"objects",uniforms:{},detail:"if (length(vLP.xz - vec2(0.235, -0.215)) < 0.0013 && vLP.y > 0.0182) { diffuseColor.rgb = vec3(0.02); roughnessFactor = 1.0; }",after:c("0.9","1.0, 0.60, 0.32")+"{ vec3 q = vWP - vec3(0.235, 0.0215, -0.215); totalEmissiveRadiance += vec3(1.0, 0.42, 0.10) * uCandle.w * 170.0 * exp(-length(q) / 0.0085) * step(0.0014, length(q.xz)); }",key:"wax"}),e.bean=Gi(i({name:"bean",color:new Ft(.072,.031,.0135),roughness:.42,clearcoat:.34,clearcoatRoughness:.24}),s,{spec:.8,after:"reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * up * 0.55 * occl * uGI * 0.31830989;",uniforms:n,pars:$c,light:Yc,detail:"{ float n = fbm(vLP * 1900.0), w = fbm(vLP * 620.0); diffuseColor.rgb *= 0.65 + 0.9 * w * uProc; float crease = vLP.y < 0.0 ? exp(-pow(abs(vLP.z - 0.00066 * sin(vLP.x * 550.0)) / 0.00042, 2.0)) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.115, 0.055), crease * 0.55); roughnessFactor = 0.36 + 0.30 * n; wN = bump(wN, n * 0.00016, uProc); occl = mix(0.72, 1.0, smoothstep(-0.0005, 0.0060, vWP.y + wN.y * 0.0018)) * (1.0 - 0.5 * crease); }",key:"bean"}),e.pot=Gi(i({name:"pot",color:new Ft(.36,.165,.095),roughness:.85}),s,{lm:"objects",detail:"{ vec3 q = vWP; float a = fbm(q * vec3(38.0, 24.0, 38.0)), b = fbm(q * 420.0); diffuseColor.rgb *= mix(1.0, 0.72 + 0.55 * a, uProc); float salt = smoothstep(0.50, 0.78, fbm(q * vec3(55.0, 90.0, 55.0) + 9.0)) * (1.0 - smoothstep(0.02, 0.10, q.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.52, 0.44), salt * 0.45 * uProc); wN = bump(wN, b * 0.00030 + 0.00012 * sin(q.y * 2600.0), uProc); }",key:"pot"}),e.soil=Gi(i({name:"soil",color:new Ft(.04,.025,.016),roughness:.95,specularIntensity:.12}),s,{lm:"objects",detail:"{ vec2 c = cells(vWP * 420.0); diffuseColor.rgb *= 0.6 + 1.4 * c.y; wN = bump(wN, (1.0 - c.x) * 0.0016, 1.0); }",key:"soil"}),e.stems=Gi(i({name:"stems",color:new Ft(.12,.19,.05),roughness:.6}),s,{detail:"diffuseColor.rgb = mix(vec3(0.15, 0.115, 0.055), diffuseColor.rgb, smoothstep(0.08, 0.13, vWP.y)); occl = smoothstep(0.070, 0.115, vWP.y) * 0.7 + 0.3;",key:"stems"}),e.leaf=Gi(i({name:"leaf",color:new Ft(.075,.19,.03),roughness:.4,side:Fe}),s,{pars:"float leafThin;",detail:"{ vec2 u = vec2(vUv0.x, abs(vUv0.y * 2.0 - 1.0)); float mid = exp(-pow(u.y / 0.045, 2.0)), rib = pow(max(0.0, 0.5 + 0.5 * cos((u.x * 11.0 - u.y * 2.6) * 6.2832 * 0.55)), 14.0) * (1.0 - mid) * (1.0 - smoothstep(0.6, 1.0, u.y)); float vein = max(mid, rib * 0.65); diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.6 * fbm(vec3(vUv0 * 14.0, 1.0))), vec3(0.19, 0.29, 0.075), vein * 0.55); if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.21, 0.07), 0.5); diffuseColor.rgb *= 0.72; leafThin = 1.0 - 0.6 * vein; roughnessFactor = 0.36 + 0.2 * vein; wN = bump(wN, -vein * 0.00028 + 0.00010 * fbm(vec3(vUv0 * 70.0, 3.0)), 1.0); occl = 0.45 + 0.55 * smoothstep(0.085, 0.17, vWP.y); }",after:"{ float b = max(0.0, -dot(wN, SUN_DIR)); float lit_ = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0); reflectedLight.directDiffuse += vec3(0.26, 0.50, 0.040) * leafThin * SUN_E * lit_ * b * 0.32 * uSSS * 0.31830989; reflectedLight.indirectDiffuse += vec3(0.20, 0.36, 0.04) * skyIrradiance(-wN) * occl * 0.22 * uSSS * 0.31830989; }",key:"leaf"});for(let l of Object.keys(e))e[l].isMaterial&&(e[l].defaultAttributeValues={aBend:[0],color:[1,1,1],uv:[0,0],uv1:[0,0]});return e}var Ee=3,yu=.24,_o=1003,hd=917,ud=9.81,P1=157e-8,fd=334e3,I1=.57,Es=(s,t,e)=>Math.min(e,Math.max(t,s)),dd=.5,L1=.35,Dn=4,F1=8,N1=5e-5,D1=.012,vu=.03,wr=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],wo=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],pd=s=>{let t=1-s;return(8*t**3+24*t*t*s+6*Math.PI*t*s*s+4/3*Math.PI*s**3)/8},U1=s=>{let t=1-s;return(24*t*t+12*Math.PI*t*s+4*Math.PI*s*s)/24},md=(s,t)=>Math.min(1,(yu*t+1.5*(t-s))/s),mn=(s,t,e=1)=>{let i=e*s[0],n=e*s[1],r=e*s[2],o=s[3],a=2*(n*t[2]-r*t[1]),c=2*(r*t[0]-i*t[2]),l=2*(i*t[1]-n*t[0]);return[t[0]+o*a+n*l-r*c,t[1]+o*c+r*a-i*l,t[2]+o*l+i*c-n*a]};function jc(s,t,e,i=yu){return vd(s[0],s[1],s[2],t,e,i)}function vd(s,t,e,i,n,r){let o=i*(1-r),a=Math.abs(s)-o,c=Math.abs(t)-o,l=Math.abs(e)-o,h=a>0?a:0,u=c>0?c:0,f=l>0?l:0,d=Math.sqrt(h*h+u*u+f*f);return d>1e-9?(n[0]=s<0?-h/d:h/d,n[1]=t<0?-u/d:u/d,n[2]=e<0?-f/d:f/d,d-i*r):(n[0]=n[1]=n[2]=0,a>c&&a>l?(n[0]=s<0?-1:1,a-i*r):c>l?(n[1]=t<0?-1:1,c-i*r):(n[2]=e<0?-1:1,l-i*r))}var Kc=[];for(let s of[-1,0,1])for(let t of[-1,0,1])for(let e of[-1,0,1])Math.abs(s)+Math.abs(t)+Math.abs(e)>1&&Kc.push([s,t,e]);function k1(s){let t=[],e=[0,0,0],i=0;for(let n=0;n<6;n++)for(let r=0;r<6;r++)for(let o=0;o<6;o++){let a=[(n-2.5)/3,(r-2.5)/3,(o-2.5)/3],c=Es(.5-jc(a,1,e,s)*3,0,1);c>0&&(t.push(...a,c),i+=c)}for(let n=3;n<t.length;n+=4)t[n]/=i;return Float32Array.from(t)}var gu=Array.from({length:65},(s,t)=>vi(t/64*J.INNER_H)),bo=s=>{let t=Es(s/J.INNER_H,0,1)*64,e=Math.min(63,Math.floor(t));return gu[e]+(gu[e+1]-gu[e])*(t-e)},xu=[];for(let s=-4;s<=4;s++)for(let t=-4;t<=4;t++){let e=.006*s,i=.006*t,n=e*e+i*i;n<.0256**2&&xu.push([e,i,Math.exp(-n/(2*.0195**2))])}var Zc=class{constructor(){this.b=[],this.knocks=[],this.back=[0,0],this.kick=[0,0]}get n(){return this.b.length}serve(t=Math.random){this.b=Array.from({length:Ee},(e,i)=>{let n=2*Math.PI*(i+.35*t())/Ee+.9,r=.027+.003*t(),o=Math.PI*t(),a=[.16*(t()-.5),Math.sin(o/2),.16*(t()-.5),Math.cos(o/2)],c=Math.hypot(...a),l=.013+.0012*(t()-.5);return{p:[r*Math.cos(n),Ut-.01,r*Math.sin(n)],v:[0,0,0],w:[0,0,0],q:a.map(h=>h/c),a:l,a0:l,round:yu,flow:null}});for(let e of this.b)this._weigh(e);for(let e=0;e<360;e++)this._part(1/240,null,5);for(let e of this.b)e.v.fill(0),e.w.fill(0);this.knocks.length=0}clear(){this.b.length=0}beside(t,e){for(let i of this.b){let n=t-i.p[0],r=e-i.p[2],o=Math.hypot(n,r),a=[0,0,0],c=mn(i.q,[n,Ut+.001-i.p[1],r],-1);if(o>1.5*i.a||jc(c,i.a,a,i.round)>0)continue;let l=o>1e-4?[n/o,r/o]:[1,0],h=1.35*i.a+.002,u=[i.p[0]+l[0]*h,i.p[2]+l[1]*h],f=Math.hypot(...u),d=Math.min(1,(J.R-.004)/f);return{b:i,x:u[0]*d,z:u[1]*d}}return null}gap(t,e,i){let n=[0,0,0],r=(c,l)=>{let h=.004;for(let u of this.b)for(let f=-1;f<=1;f++){let d=u.p[1]+.8*f*u.a,v=(d-Ut)/i[1];h=Math.min(h,jc(mn(u.q,[c+i[0]*v-u.p[0],d-u.p[1],l+i[2]*v-u.p[2]],-1),u.a,n,u.round)-.0036)}return h},o=[t,e],a=1e9;for(let c=0;c<73;c++){let l=c?1+Math.floor((c-1)/12):0,h=c*.5236+l*.26,u=t+.006*l*Math.cos(h),f=e+.006*l*Math.sin(h);if(Math.hypot(u,f)>.9*J.R)continue;let d=.006*l+12*Math.max(0,.0015-r(u,f));d<a&&(a=d,o=[u,f])}return o}hit(t,e,i,n){let r=[e-t.p[0],Ut-t.p[1],i-t.p[2]],o=wr(r,[0,-n,0]);t.v[1]-=n*t.im;for(let a=0;a<3;a++)t.w[a]+=o[a]*t.ii}get mass(){return this.b.reduce((t,e)=>t+e.m,0)}_weigh(t){let e=md(t.a,t.a0);(!t.g||Math.abs(e-t.round)>.02)&&(t.g=k1(e)),t.round=e,t.V=8*t.a**3*pd(e),t.m=hd*t.V,t.I=t.m*(2*t.a)**2/6*(1-.4*e),t.big=t.a*(Math.sqrt(3)*(1-e)+e),t.im=1/(t.m+dd*_o*t.V*.91),t.ii=1/(t.I*(1+L1))}thaw(t,e){let i=0;for(let n of this.b){let r=2*n.a,o=n.flow,a=o?Math.hypot(o[0]-n.v[0],o[3]-n.v[1],o[1]-n.v[2])+.7*n.a*Math.hypot(n.w[0],n.w[1]-o[6],n.w[2]):0,c=26*(r/.026)**.75,l=.6*Math.sqrt(a*r/P1)*2.22,h=Math.cbrt(c**3+l**3),u=Math.min(n.m*fd,h*I1/r*24*n.a*n.a*U1(n.round)*.91*Math.max(0,e)*t);i+=u,this._shrink(n,u/fd)}return this.b=this.b.filter(n=>n.a>.0012),i}_shrink(t,e){let i=Math.max(0,t.m-e),n=o=>hd*8*o**3*pd(md(o,t.a0)),r=t.a;for(let o=0;o<4;o++){let a=n(r),c=(n(r*1.001)-a)/(r*.001);r=Es(r-(a-i)/c,.2*t.a,t.a)}t.a=i>0?r:0,t.a>0&&this._weigh(t)}step(t,e,i){this.back[0]=this.back[1]=this.kick[0]=this.kick[1]=0;let n=i&&i.v.slice();for(let r of this.b)this._feel(r,e,t);for(let r=1;r<=Dn;r++){for(let o of this.b)if(o.next){let a=1/(Dn-r+1),c=o.flow,l=o.next,h=c[0],u=c[1];for(let f=0;f<7;f++)c[f]+=a*(l[f]-c[f]);o.carry=[c[0]-h,c[1]-u]}else o.carry=null;this._part(t/Dn,i&&{...i,v:[n[0]+this.kick[0],n[1],n[2]+this.kick[1]],a:[i.a[0]-n[0]*t*(Dn-r)/Dn+this.back[0],i.a[1]-n[1]*t*(Dn-r)/Dn,i.a[2]-n[2]*t*(Dn-r)/Dn+this.back[1]]},0)}}_feel(t,e,i){let n=this.spots||=new Float64Array(7*xu.length),r=t.p[0]+t.v[0]*i,o=t.p[2]+t.v[2]*i,a=[0,0,0,0,0,0],c=0,l=0,h=1e-9,u=0,f=0;for(let[C,T,L]of xu){let F=r+C,P=o+T,D=C*C+T*T;if(F*F+P*P>(J.R-.002)**2)continue;let H=D<(1.2*t.a)**2;for(let X of this.b)X!==t&&(F-X.p[0])**2+(P-X.p[2])**2<(1.2*X.a)**2&&(H=!0);let O=e(F,P,1.8*t.a),j=7*c++;n[j]=C,n[j+1]=T,n[j+2]=O[0],n[j+3]=O[1],n[j+4]=O[2],n[j+5]=L,l+=L,a[0]+=L*C,a[1]+=L*T;let W=n[j+6]=H?0:L;h+=W,u+=W*C,f+=W*T,a[2]+=W*O[0],a[3]+=W*O[1],a[5]+=W*O[3]}if(c<5){t.flow||=[0,0,0,0,0,0,0],t.next=null;return}a[0]/=l,a[1]/=l,u/=h,f/=h,a[2]/=h,a[3]/=h,a[5]/=h;let d=0,v=1e-8;for(let C=0;C<7*c;C+=7){let T=n[C]-u,L=n[C+1]-f,F=n[C+6];d+=F*((n[C+2]-a[2])*L-(n[C+3]-a[3])*T),v+=F*(T*T+L*L)}d/=v;let g=d*d/19.62;for(let C=0;C<7*c;C+=7)n[C+4]-=g*((r+n[C])**2+(o+n[C+1])**2),a[4]+=n[C+5]*n[C+4]/l;let p=l*4e-6,m=p,_=0,A=p,x=0,E=0;for(let C=0;C<7*c;C+=7){let T=n[C]-a[0],L=n[C+1]-a[1],F=n[C+4]-a[4],P=n[C+5];m+=P*T*T,_+=P*T*L,A+=P*L*L,x+=P*T*F,E+=P*L*F}let w=m*A-_*_,b=(x*A-E*_)/w,y=(E*m-x*_)/w,S=[a[2]-d*f,a[3]+d*u,a[4]-b*a[0]-y*a[1]+g*(r*r+o*o),a[5],Es(b+2*g*r,-.5,.5),Es(y+2*g*o,-.5,.5),d];h<.1*l&&t.flow&&(S[0]=t.flow[0],S[1]=t.flow[1],S[3]=t.flow[3],S[6]=t.flow[6]),t.next=S,t.flow||(t.flow=S.slice())}_part(t,e,i){e&&(e.was=e.v.slice());let n=this.b;for(let r of n){let o=r.flow||z1,a=[0,-r.m*ud,0],c=[0,0,0],l=_o*r.V*ud,h=r.a/3,u=0;{let[b,y,S,C]=r.q,T=r.a,L=r.g,F=T*(1-2*(y*y+S*S)),P=T*2*(b*y-S*C),D=T*2*(b*S+y*C),H=T*2*(b*y+S*C),O=T*(1-2*(b*b+S*S)),j=T*2*(y*S-b*C),W=T*2*(b*S-y*C),X=T*2*(y*S+b*C),it=T*(1-2*(b*b+y*y)),bt=Ut+o[2]-r.p[1],dt=0,Ht=0,Nt=0;for(let rt=0;rt<L.length;rt+=4){let Rt=L[rt],vt=L[rt+1],Dt=L[rt+2],we=F*Rt+P*vt+D*Dt,Xt=H*Rt+O*vt+j*Dt,Jt=W*Rt+X*vt+it*Dt,oe=(bt+o[4]*we+o[5]*Jt-Xt)/h+.5;if(oe<=0)continue;let $t=(oe<1?oe:1)*L[rt+3];u+=$t,dt+=$t*we,Ht+=$t*Xt,Nt+=$t*Jt}let Wt=l*u,Y=-Wt*o[4],Q=-Wt*o[5];a[0]+=Y,a[1]+=Wt,a[2]+=Q,c[0]+=l*(-Ht*o[5]-Nt),c[1]+=l*(-Nt*o[4]+dt*o[5]),c[2]+=l*(dt+Ht*o[4])}let f=(1+dd)*_o*r.V*r.im,d=[o[0]-r.v[0],o[3]-r.v[1],o[1]-r.v[2]],v=Math.hypot(...d),g=4*r.a*r.a*(1-.215*r.round),p=Math.sqrt(.013/r.a),m=(.5*_o*(1.05-.55*r.round)*g*v*r.im+.35*p+i)*u,_=m+4.2*p*u,A=[o[0],o[3],o[1]];for(let b=0;b<3;b++){let y=b===1?_:m,S=b===1?t*a[1]*r.im:r.carry?u*f*r.carry[b>>1]:0;r.v[b]=(r.v[b]+S+t*y*A[b])/(1+t*y)}let x=Math.hypot(r.w[0],r.w[1]-o[6],r.w[2]),E=(2.4*p+.7*x+i)*u,w=(.8*p+.5*x+i)*u;r.w[0]=(r.w[0]+t*c[0]*r.ii)/(1+t*E),r.w[1]=(r.w[1]+t*(c[1]*r.ii+w*o[6]))/(1+t*w),r.w[2]=(r.w[2]+t*c[2]*r.ii)/(1+t*E);{let b=1/(r.im*_o*4.18879*(1.12*r.a)**3);(r.grip||=[0,0,0])[0]=r.grip[2]=b*m,r.grip[1]=b*_}r.fast=Math.hypot(...r.v),r.spun=Math.hypot(...r.w)*r.a}this._contacts(e,6e-4),this._solve(t,e),e&&(this.back[0]+=t*(e.v[0]-e.was[0]),this.back[1]+=t*(e.v[2]-e.was[2]),this.kick[0]+=e.v[0]-e.was[0],this.kick[1]+=e.v[2]-e.was[2]);for(let r of n){for(let o=0;o<3;o++)r.p[o]+=t*r.v[o];this._spin(r,r.w,t)}for(let r=0;r<2;r++){this._contacts(e,0);for(let o of this.c){let a=Math.min(8e-4,.6*(o.d-N1));if(a<=0)continue;let c=a/(this._inv(o.b,o.r,o.n)+(o.o?this._inv(o.o,o.s,o.n):0));this._nudge(o.b,o.r,o.n,c),o.o&&this._nudge(o.o,o.s,o.n,-c)}}for(let r of n){if(!this._byWall(r,0))continue;let o=0,a=0,c=0,l=r.a*(1-r.round),h=r.a*r.round;for(let u of Kc){let f=mn(r.q,[u[0]*l,u[1]*l,u[2]*l]),d=f[0]+r.p[0],v=f[2]+r.p[2],g=Math.hypot(d,v),p=f[1]+r.p[1]-J.FLOOR_Y,m=g+h-bo(Math.max(.001,p));m>o&&(o=m,a=d/g,c=v/g),p<h&&(r.p[1]+=h-p)}r.p[0]-=o*a,r.p[2]-=o*c}if(e)for(let r of n){let o=this._rod(r,e,0);if(o&&o.d>4e-4){let a=Math.hypot(o.n[0],o.n[2]);if(a>.3){let c=Math.min(6e-4,o.d);this.back[0]-=o.n[0]/a*c,this.back[1]-=o.n[2]/a*c,e.a[0]-=o.n[0]/a*c,e.a[2]-=o.n[2]/a*c}}}}_spin(t,e,i){let[n,r,o]=e,[a,c,l,h]=t.q,u=i/2,f=[a+u*(n*h+r*l-o*c),c+u*(r*h+o*a-n*l),l+u*(o*h+n*c-r*a),h-u*(n*a+r*c+o*l)],d=Math.hypot(...f);t.q=f.map(v=>v/d)}_nudge(t,e,i,n){let r=wr(e,i);for(let o=0;o<3;o++)t.p[o]+=n*t.im*i[o];this._spin(t,r,n*t.ii)}_byWall(t,e){let i=t.p[1]-t.big-e-J.FLOOR_Y;return i<0||Math.hypot(t.p[0],t.p[2])+t.big+e>bo(i)}_inv(t,e,i){let n=wr(e,i);return t.im+wo(n,n)*t.ii}_contacts(t,e){let i=this.b,n=this.c=[],r=[0,0,0];if(t)for(let o of i){let a=this._rod(o,t,e);a&&n.push(a)}for(let o=0;o<i.length;o++)for(let a=0;a<i.length;a++){let c=i[o],l=i[a];if(o===a||Math.hypot(c.p[0]-l.p[0],c.p[1]-l.p[1],c.p[2]-l.p[2])>c.big+l.big+e)continue;let h=c.a*(1-c.round),u=c.a*c.round;for(let f of Kc){let d=mn(c.q,[f[0]*h,f[1]*h,f[2]*h]),v=[d[0]+c.p[0]-l.p[0],d[1]+c.p[1]-l.p[1],d[2]+c.p[2]-l.p[2]],g=u-jc(mn(l.q,v,-1),l.a,r,l.round);if(g<-e)continue;let p=mn(l.q,r);n.push({b:c,o:l,n:p,r:d.map((m,_)=>m-p[_]*u),s:v.map((m,_)=>m-p[_]*u),d:g,on:"ice",j:0,t:[0,0,0]})}}for(let o of i){if(!this._byWall(o,e))continue;let a=o.a*(1-o.round),c=o.a*o.round;for(let l of Kc){let h=mn(o.q,[l[0]*a,l[1]*a,l[2]*a]),u=h[0]+o.p[0],f=h[2]+o.p[2],d=Math.hypot(u,f),v=Math.max(.001,h[1]+o.p[1]-J.FLOOR_Y),g=Es((bo(v+.001)-bo(v-.001))/.002,0,3),p=1/Math.hypot(1,g),m=(d-bo(v))*p+c;if(m>=-e){let _=[-u/d*p,g*p,-f/d*p];n.push({b:o,o:null,n:_,r:h.map((A,x)=>A-_[x]*c),d:m,on:"cup",j:0,t:[0,0,0]})}v<c+e&&n.push({b:o,o:null,n:[0,1,0],r:[h[0],h[1]-c,h[2]],d:c-v,on:"cup",j:0,t:[0,0,0]})}}}_rod(t,e,i){let n=[0,1,2].map(w=>e.a[w]-t.p[w]),r=wo(n,e.dir);{let w=Es(-r,0,.07),b=n[0]+e.dir[0]*w,y=n[1]+e.dir[1]*w,S=n[2]+e.dir[2]*w;if(Math.hypot(b,y,S)>t.big+e.ball+i)return null}let o=[0,0,0],a=mn(t.q,n,-1),c=mn(t.q,e.dir,-1),l=w=>vd(a[0]+c[0]*w,a[1]+c[1]*w,a[2]+c[2]*w,t.a,o,t.round),h=0,u=.07,f=.02674,d=.04326,v=l(f),g=l(d);for(let w=0;w<15;w++)v<g?(u=d,d=f,g=v,f=h+.381966*(u-h),v=l(f)):(h=f,f=d,v=g,d=h+.618034*(u-h),g=l(d));let p=(h+u)/2,m=e.r-l(p),_=e.r,A=e.ball-l(e.ball);if(A>m&&(p=e.ball,m=A,_=e.ball),m<-i)return null;l(p);let x=mn(t.q,o).map(w=>-w),E=[0,1,2].map(w=>e.a[w]+e.dir[w]*p+x[w]*_-t.p[w]);if(Math.abs(x[1])>.8){let w=Math.hypot(t.p[0]-e.a[0],t.p[2]-e.a[2])||1,b=.5;x[0]+=b*(t.p[0]-e.a[0])/w,x[2]+=b*(t.p[2]-e.a[2])/w;let y=Math.hypot(...x);for(let S=0;S<3;S++)x[S]/=y}return{b:t,o:null,n:x,r:E,d:m,on:"rod",rod:e,v:e.v,j:0,t:[0,0,0]}}_solve(t,e){let i=this.c;if(!i.length)return;let n=a=>{let c=wr(a.b.w,a.r),l=a.o?wr(a.o.w,a.s):null;return[0,1,2].map(h=>a.b.v[h]+c[h]-(l?a.o.v[h]+l[h]:a.v?a.v[h]:0))},r=(a,c,l,h)=>{let u=wr(c,l);for(let f=0;f<3;f++)a.v[f]+=h*l[f]*a.im,a.w[f]+=h*u[f]*a.ii};for(let a of i){let c=wo(n(a),a.n);a.k=1/(this._inv(a.b,a.r,a.n)+(a.o?this._inv(a.o,a.s,a.n):a.rod?(a.n[0]**2+a.n[2]**2)/vu:0)),a.to=a.d<0?a.d/Math.max(t,a.on==="rod"?t:D1):c<-.08?-.12*c:0,c<-.03&&a.d>-3e-4&&(a.b.met||0)<=0&&(this.knocks.push({x:a.b.p[0]+a.r[0],z:a.b.p[2]+a.r[2],v:-c,on:a.on}),a.b.met=.06)}for(let a=0;a<F1;a++)for(let c of i){let l=n(c),h=wo(l,c.n),u=Math.max(0,c.j+(c.to-h)*c.k),f=u-c.j;if(c.j=u,f&&(r(c.b,c.r,c.n,f),c.o?r(c.o,c.s,c.n,-f):c.rod&&(c.v[0]-=f*c.n[0]/vu,c.v[2]-=f*c.n[2]/vu)),!u)continue;let d=n(c),v=wo(d,c.n),g=d.map((x,E)=>c.t[E]-.5*c.k*(x-v*c.n[E])),p=Math.hypot(...g),m=.04*u,_=p>m?m/p:1,A=g.map((x,E)=>x*_-c.t[E]);c.t=g.map(x=>x*_),r(c.b,c.r,A,1),c.o&&r(c.o,c.s,A,-1)}let o=e?Math.hypot(...e.was):0;for(let a of this.b){a.met=(a.met||0)-t;let c=Math.max(a.fast,1.15*o,...this.b.map(f=>f.fast))+.002,l=Math.hypot(...a.v);if(l>c)for(let f=0;f<3;f++)a.v[f]*=c/l;let h=Math.hypot(...a.w)*a.a,u=Math.max(a.spun,1.2*c);if(h>u)for(let f=0;f<3;f++)a.w[f]*=u/h}}},z1=[0,0,0,0,0,0,0],br=`uniform vec4 uIceAt[${Ee}], uIceQ[${Ee}]; uniform float uIceR[${Ee}]; uniform int uIceN;
vec3 iceIn(int i, vec3 v) { vec3 u = -uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
vec3 iceOut(int i, vec3 v) { vec3 u = uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
float iceBody(vec3 p, float r) { vec3 q = abs(p) - 1.0 + r; return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r; } // in units of half the width
float iceFar(int i, vec3 p) { return uIceAt[i].w * iceBody(iceIn(i, p - uIceAt[i].xyz) / uIceAt[i].w, uIceR[i]); }
/** Where a ray enters and leaves block i, as lengths along it. */
vec2 iceSpan(int i, vec3 p, vec3 d) { vec3 k = iceIn(i, d); k = 1.0 / (abs(k) + 1e-5) * vec3(k.x < 0.0 ? -1.0 : 1.0, k.y < 0.0 ? -1.0 : 1.0, k.z < 0.0 ? -1.0 : 1.0); vec3 m = -iceIn(i, p - uIceAt[i].xyz) * k, h = abs(k) * uIceAt[i].w * 0.99, a = m - h, b = m + h; float s = max(0.0003 /* a film of the drink in between, or the last pixel beside the ice looks into clear ice */, max(a.x, max(a.y, a.z))), e = min(b.x, min(b.y, b.z)); { vec3 o = p - uIceAt[i].xyz; float R = uIceAt[i].w * mix(1.7, 1.0, uIceR[i]), h = dot(o, d), g = h * h - dot(o, o) + R * R; if (g <= 0.0) return vec2(0.0); g = sqrt(g); s = max(s, -h - g); e = min(e, -h + g); } /* a ball cuts the corners off, more and more the rounder the block is */ return e > s ? vec2(s, e) : vec2(0.0); }
`;var O1=`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`,gd=new WeakMap,Jc=class{constructor(t){if(this.gl=t,this.vao=t.createVertexArray(),this.fbos=new Map,this.programs=[],this.textures=new Set,this.passes=0,!t.getExtension("EXT_color_buffer_float"))throw new Error("This device cannot render to float textures.");this.linear32=!!t.getExtension("OES_texture_float_linear"),this.F={r32:[t.R32F,t.RED,t.FLOAT,4],rg32:[t.RG32F,t.RG,t.FLOAT,8],rgba32:[t.RGBA32F,t.RGBA,t.FLOAT,16],r16:[t.R16F,t.RED,t.HALF_FLOAT,2],rg16:[t.RG16F,t.RG,t.HALF_FLOAT,4],rgba16:[t.RGBA16F,t.RGBA,t.HALF_FLOAT,8],rgba8:[t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,4]}}tex(t,e,i,n=!1,r=null){let o=this.gl,a=this.F[i],c=o.createTexture(),l=n&&(this.linear32||!i.endsWith("32"))?o.LINEAR:o.NEAREST;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,c),o.texStorage2D(o.TEXTURE_2D,1,a[0],t,e);for(let[u,f]of[[o.TEXTURE_MIN_FILTER,l],[o.TEXTURE_MAG_FILTER,l],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,u,f);r&&(o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texSubImage2D(o.TEXTURE_2D,0,0,0,t,e,a[1],a[2],r));let h={id:c,w:t,h:e,format:i,n:this.count=(this.count||0)+1,bytes:t*e*a[3]};return this.textures.add(h),h}pair(t,e,i,n){return{r:this.tex(t,e,i,n),w:this.tex(t,e,i,n),swap(){let r=this.r;this.r=this.w,this.w=r}}}get bytes(){let t=0;for(let e of this.textures)t+=e.bytes;return t}program(t,e,i){let n=[],r=e.replace(/(layout\(location = \d\) )?out vec4 (o\d?);/g,(a,c,l)=>(n.push(l),`${c||""}out vec4 ${l}_; vec4 ${l};`));r=r.replace("void main()","void body()")+`
void main() { body(); ${n.map(a=>`${a}_ = ${a};`).join(" ")} }`;let o={name:t,frag:r,vert:i};return this.programs.push(o),this._start(o),o}shared(t,e){let i=gd.get(this.gl)||new Map,n=i.get(e);if(gd.set(this.gl,i),n)return this.programs.push(n),n;let r=this.program(t,e);return r.shared=!0,i.set(e,r),r}_start(t){let e=this.gl,i=(r,o)=>{let a=e.createShader(r);return e.shaderSource(a,o),e.compileShader(a),a};this.vs||=i(e.VERTEX_SHADER,O1);let n=t.vert?i(e.VERTEX_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.vert):this.vs;t.fs=i(e.FRAGMENT_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.frag),t.id=e.createProgram(),e.attachShader(t.id,n),e.attachShader(t.id,t.fs),e.linkProgram(t.id)}_finish(t){let e=this.gl;if(!e.getProgramParameter(t.id,e.LINK_STATUS))throw new Error(t.name+": "+(e.getShaderInfoLog(t.fs)||e.getProgramInfoLog(t.id)));e.useProgram(t.id),t.u={};let i=0,n=e.getProgramParameter(t.id,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let o=e.getActiveUniform(t.id,r),a=o.name.replace(/\[0\]$/,""),c=e.getUniformLocation(t.id,o.name),l={loc:c,type:o.type,size:o.size,unit:-1,last:null};o.type===e.SAMPLER_2D&&(l.unit=i,e.uniform1i(c,i++)),t.u[a]=l}t.ready=!0}begin(){let t=this.gl;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),t.bindVertexArray(this.vao),this.bound=[],this.cur=null,this.live=!0}end(){let t=this.gl;t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.live=!1,this.onEnd?.()}_fbo(t){let e=this.gl,i="";for(let o of t)i+=o.n+",";let n=this.fbos.get(i);if(n){e.bindFramebuffer(e.FRAMEBUFFER,n);return}if(n=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,n),t.forEach((o,a)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,o.id,0)),e.drawBuffers(t.map((o,a)=>e.COLOR_ATTACHMENT0+a)),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Incomplete framebuffer "+t.map(o=>o.format).join());this.fbos.set(i,n)}run(t,e,i,n){let r=this.gl;this._use(t,i);let o=Array.isArray(e)?e:[e],a=o[0];this._fbo(o),n?r.viewport(...n):r.viewport(0,0,a.w,a.h),n&&(r.enable(r.SCISSOR_TEST),r.scissor(...n)),r.drawArrays(r.TRIANGLES,0,3),n&&r.disable(r.SCISSOR_TEST),this.passes++}splat(t,e,i,n){let r=this.gl;this._use(t,i),this._fbo([e]),r.viewport(0,0,e.w,e.h),r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ONE),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,n),r.disable(r.BLEND),this.passes++}fill(t,e,i,n=0){let r=this.gl,o=this.F[t.format];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.id),this.bound[0]=t,r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,0,n,t.w,i,o[1],o[2],e,0)}_use(t,e){let i=this.gl;t.ready?this.cur!==t&&(i.useProgram(t.id),this.cur=t):(this._finish(t),this.cur=t);for(let n in e){let r=t.u[n],o=e[n];if(r){if(r.unit>=0){this.bound[r.unit]!==o&&(i.activeTexture(i.TEXTURE0+r.unit),i.bindTexture(i.TEXTURE_2D,o.id),this.bound[r.unit]=o);continue}if(typeof o=="number"||typeof o=="boolean"){if(r.last===o)continue;r.last=o,r.type===i.FLOAT?i.uniform1f(r.loc,o):i.uniform1i(r.loc,o);continue}switch(r.type){case i.FLOAT:i.uniform1fv(r.loc,o);break;case i.FLOAT_VEC2:i.uniform2fv(r.loc,o);break;case i.FLOAT_VEC3:i.uniform3fv(r.loc,o);break;case i.FLOAT_VEC4:i.uniform4fv(r.loc,o);break;case i.INT_VEC2:i.uniform2iv(r.loc,o);break;case i.INT_VEC3:i.uniform3iv(r.loc,o);break;default:throw new Error(t.name+": uniform type of "+n)}}}}clear(...t){let e=this.gl;for(let i of t)this._fbo([i]),e.viewport(0,0,i.w,i.h),e.clearBufferfv(e.COLOR,0,[0,0,0,0])}read(t,e=0,i=0,n=t.w,r=t.h){let o=this.gl,a=new Float32Array(n*r*4);return this._fbo([t]),o.readPixels(e,i,n,r,o.RGBA,o.FLOAT,a),a}dispose(){let t=this.gl;for(let e of this.textures)t.deleteTexture(e.id);for(let e of this.fbos.values())t.deleteFramebuffer(e);for(let e of this.programs)e.shared||(t.deleteProgram(e.id),t.deleteShader(e.fs));t.deleteShader(this.vs),t.deleteVertexArray(this.vao),this.textures.clear(),this.fbos.clear()}};var Ts=Math.PI;function B1(s){if(s<1e-9)return Math.sqrt(s);let t=1+s/2-Math.sqrt(s+s*s/4),e=0;for(let i=0;i<8;i++){let n=(i+.5)/8,r=1/(1+n*(1-t+s));e+=s*r*(n+.5+t/(1-t))}return e/8}var xd=s=>{let t=1+s/2-Math.sqrt(s+s*s/4);return s*(.5+t/(1-t))};function H1(s,t,{h:e,dt:i,g:n,st:r,nu:o,bulk:a=2,film:c,lim:l=.5}){let h=Math.hypot(s,t);if(h<1e-6)return[1,1,0];let u=4*(Math.sin(s/2)**2+Math.sin(t/2)**2),f=h/e,d=Math.sqrt(n*f+r*f*f*f),v=d*i/2,g=B1(u),p=Math.max(1,xd(u)/g),m=a*o*f*f+c*f*Math.sqrt(o*d)/(2*Math.SQRT2),_=Math.max(0,(h-.45*Ts)/(.55*Ts)),A=Math.min(m+.12/i*_*_,.2/i/p),x=Math.asin(Math.sqrt(l*(1-A*i*p)/p)),E=.6*x,w=v<E?v:E+(x-E)*Math.tanh((v-E)/(x-E)),b=h/g*(Math.sin(w)/v)**2;return[b,b*h*h/u,2*A*e/g]}function V1(s,t,{h:e,dt:i,g:n,st:r}){let o=4*(Math.sin(s/2)**2+Math.sin(t/2)**2);return o<1e-9?1:1/(1+i*i*(n+r*o/(e*e))*xd(o)/e)}function yd(s,t=4){let e=[];for(let d=0;d<=t;d++)for(let v=0;v<=d;v++)e.push([d,v]);let i=e.length,n=24,r=[],o=[[],[],[]],a=[],c=(d,v)=>e.map(([g,p])=>{let m=(_,A)=>(_?2*Math.cos(_*d):1)*(A?2*Math.cos(A*v):1);return g===p?m(g,p):m(g,p)+m(p,g)}),l=[];for(let d=0;d<=n;d++)for(let v=0;v<=d;v++)l.push([Ts*d/n,Ts*v/n,d===v?.5:1]);for(let d of[106,80,60,45,35,28])for(let v of[0,.2,.4,.6,.785]){let g=2*Ts*s.h/(d/1e3);g<.6&&l.push([g*Math.cos(v),g*Math.sin(v),1])}for(let[d,v,g]of l){let p=Math.hypot(d,v),m=s.soft?[V1(d,v,s),0,0]:H1(d,v,s);r.push(c(d,v));for(let _=0;_<3;_++)o[_].push(m[_]);a.push([s.soft?g*(p<1e-6?400:1)/m[0]**2:g*(p<1e-6?400:1)/(.02+(p/Ts)**2),g*(p<1e-6?400:1)/(.02+(p/Ts)**2),p<1e-6?0:g/(m[2]*m[2]+1e-8)])}let h=(d,v)=>{let g=Array.from({length:i},()=>new Float64Array(i+1));for(let p=0;p<r.length;p++)for(let m=0;m<i;m++){let _=a[p][v]*r[p][m];for(let A=0;A<i;A++)g[m][A]+=_*r[p][A];g[m][i]+=_*d[p]}for(let p=0;p<i;p++){g[p][p]*=1+1e-10;let m=p;for(let _=p+1;_<i;_++)Math.abs(g[_][p])>Math.abs(g[m][p])&&(m=_);[g[p],g[m]]=[g[m],g[p]];for(let _=0;_<i;_++)if(_!==p){let A=g[_][p]/g[p][p];for(let x=p;x<=i;x++)g[_][x]-=A*g[p][x]}}return g.map((p,m)=>p[i]/p[m])},u=o.map(h),f=new Float32Array(i*3);for(let d=0;d<i;d++)for(let v=0;v<3;v++)f[d*3+v]=u[v][d];return{r:t,taps:e,w:f,at:(d,v)=>{let g=c(d,v);return[0,1,2].map(p=>g.reduce((m,_,A)=>m+_*u[p][A],0))}}}var Mr=9.81,G1=(s,t,e)=>Math.min(e,Math.max(t,s)),wd={lite:{N:48,M:32,dt:1/60},low:{N:64,M:40,dt:1/120},medium:{N:96,M:64,dt:1/180},high:{N:128,M:80,dt:1/240},ultra:{N:128,M:80,dt:1/240}},Er=(s,t,e=2)=>{let i=[0];for(;i.length<s;){let n=i.length;i=i.flatMap(r=>[r,2*n-1-r])}return i.filter(n=>n<s).map(n=>1/((t+e)/2+(e-t)/2*Math.cos(Math.PI*(n+.5)/s)))},W1=Er(16,.02),q1=Er(2,1/3).reverse(),X1=Er(2,1/3),Qc=Er(2,.4),re=.0545,As=`
const int HITS = ${se.hits}; uniform sampler2D uDropT; uniform vec4 uHit[HITS], uHit2[HITS], uHit3[HITS]; const float DROP_P = ${se.points}.0, DROP_REACH = ${se.reach}, DROP_JET = ${se.jet};
vec4 dropRow(int i, float k) { float f = clamp(uHit[i].z, 0.0, ${se.frames-1}.0), j = min(floor(f), ${se.frames-2}.0), a = clamp(k, 0.0, DROP_P - 1.001), b = floor(a); ivec2 c = ivec2(int(b), int(uHit2[i].x + j + 0.5)); return mix(mix(texelFetch(uDropT, c, 0), texelFetch(uDropT, c + ivec2(1, 0), 0), a - b), mix(texelFetch(uDropT, c + ivec2(0, 1), 0), texelFetch(uDropT, c + ivec2(1, 1), 0), a - b), f - j) * uHit[i].w; }
vec3 dropAt(int i, float k) { return dropRow(i, k).xyz; }
/** Height (m) of the drop's own surface at distance r. */
float dropHeight(int i, float r) { return dropRow(i, pow(clamp(r / (DROP_REACH * uHit[i].w), 1e-6, 1.0), 0.66667) * (DROP_P - 1.0)).z; }
/** Radius (m) of the column of liquid that stands on the axis, at height y over the level: neck and bead included. */
float dropColumn(int i, float y) { return y <= 0.0 ? 0.0 : dropRow(i, y / (DROP_JET * uHit[i].w) * (DROP_P - 1.0)).w; }
float dropShare(int i, float r) { float R = DROP_REACH * uHit[i].w; return uHit2[i].y * (1.0 - smoothstep(0.62 * R, 0.96 * R, r)); }
/** 1 where the level at q may tell how high the liquid stands round drop i: inside the cup and clear of any other drop's crater, or two close ones would push each other down without end. */
float dropRing(int i, vec2 q) { float s = 0.0; for (int j = 0; j < HITS; j++) if (j != i && uHit[j].w > 0.0) s = max(s, dropShare(j, length(q - uHit[j].xy))); return step(length(q), 0.0515) * step(s, 0.05); }
`,_u=`
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
`,Un=`
uniform vec4 uA[2], uB[2]; uniform vec3 uVA[2], uVB[2]; // two capsules that push liquid: the rod, and the stream where it enters. Cells and m/s. uA.w: radius, uB.w: radius of the ball at the lower end (0: nothing there)
float capsule(int i, vec3 p, out float s, out vec3 n) { vec3 a = uA[i].xyz, b = uB[i].xyz - a, q = p - a; float o = length(q); s = clamp(dot(q, b) / dot(b, b), 0.0, 1.0); vec3 e = q - s * b; float l = length(e) - uA[i].w; if (o - uB[i].w < l) { n = q / max(o, 1e-4); return o - uB[i].w; } n = e / max(l + uA[i].w, 1e-4); return l; }
/** Part of a face (normal along axis k) that capsule i covers, and the capsule's speed there. */
bool by[2] = bool[2](true, true); /* is this cell close enough to capsule i to touch it? near_ finds out once for all faces of a cell */ void near_(ivec3 c) { for (int i = 0; i < 2; i++) { float s; vec3 n; by[i] = uB[i].w >= 0.5 && capsule(i, vec3(c) + 0.5, s, n) < 1.51; } }
float covered(int i, vec3 p, int k, out float v) { v = 0.0; if (!by[i] || uB[i].w < 0.5) return 0.0; float s; vec3 n; float d = capsule(i, p, s, n); if (d > 1.0) return 0.0; v = mix(uVA[i][k], uVB[i][k], s); vec3 m = abs(n); m[k] = 0.0; return clamp(0.5 - d / max(m.x + m.y + m.z, 0.4), 0.0, 1.0); }
const vec3 AX[3] = vec3[3](vec3(1, 0, 0), vec3(0, 1, 0), vec3(0, 0, 1)); const ivec3 IX[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1));
vec3 facePos(ivec3 c, int k) { return vec3(c) + 0.5 - 0.5 * AX[k]; }
/** Open part of the lower face k of cell c for liquid, and in f what the capsules carry through it. */
float open_(sampler2D wall, ivec3 c, int k, out float f) { float w = texelFetch(wall, at(c), 0)[k], v0, v1; if (w <= 0.0) { f = 0.0; return 0.0; } vec3 p = facePos(c, k); float a = covered(0, p, k, v0), b = covered(1, p, k, v1) * (1.0 - a); float g = 1.0 - a - b; if (g < 0.06 && a + b > 0.0) { a /= 1.0 - g; b /= 1.0 - g; g = 0.0; } f = w * (a * v0 + b * v1); return w * g; }
`,Sr=`
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
vec4 flat_(sampler2D t, vec2 xz, int y) { y = clamp(y, 0, M - 1); return textureLod(t, (clamp(xz, vec2(0.5), vec2(float(N) - 0.5)) + float(N) * vec2(y & 7, y >> 3)) / vec2(float(N * 8), float(N * ((M + 7) / 8))), 0.0); }
/** The same as vel() at the middle of the lower face k of cell c, where most look-ups fall on grid points. own: the velocities kept in cell c. */
vec3 velFace(sampler2D t, ivec3 c, int k, vec3 own) { vec2 p = vec2(c.xz); if (k == 0) return vec3(own.x, 0.5 * (flat_(t, p + vec2(0, 0.5), c.y).y + flat_(t, p + vec2(0, 0.5), c.y + 1).y), flat_(t, p + vec2(0, 1), c.y).z); if (k == 2) return vec3(flat_(t, p + vec2(1, 0), c.y).x, 0.5 * (flat_(t, p + vec2(0.5, 0), c.y).y + flat_(t, p + vec2(0.5, 0), c.y + 1).y), own.z); return vec3(0.5 * (flat_(t, p + vec2(1, 0.5), c.y - 1).x + flat_(t, p + vec2(1, 0.5), c.y).x), own.y, 0.5 * (flat_(t, p + vec2(0.5, 1), c.y - 1).z + flat_(t, p + vec2(0.5, 1), c.y).z)); }
`,_d=`
bool wet(ivec3 c, float E) { return float(c.y) + 0.5 < E; }
const float NEAR = 0.04;
`,tl=class{constructor(t,e){let i=this.o={shape:"cup",cycles:2,precise:!0,fine:2,...e},{N:n,M:r}=i;this.g=t,this.N=n,this.M=r,this.dt=i.dt,this.h=2*re/n;let o=i.cup;this.Y0=o.floorY-(1+(i.sub??0))*this.h,this.rest=this.E0=(o.floorY+o.depth-this.Y0)/this.h,this.levels=[];for(let l=n,h=r;this.levels.push({N:l,M:h,w:l*8,h:l*Math.ceil(h/8)}),!(l%2||h%2||l<=8);l/=2,h/=2);let a=this.levels[0],c=i.precise&&t.linear32?"rgba32":"rgba16";this.wall=t.tex(a.w,a.h,"rgba16"),this.vel=t.pair(a.w,a.h,c,!0),this.tmp=t.tex(a.w,a.h,c,!0),this.gain=t.tex(a.w,a.h,c,!0),this.vel16=t.tex(a.w,a.h,"rgba16",!0),this.way=t.tex(a.w,a.h,"rgba16"),this.way2=t.tex(a.w,a.h,"rgba16");for(let l of this.levels)l.phi=t.pair(l.w,l.h,l===a?"r32":"rg32"),l.rhs=t.tex(l.w,l.h,"r32"),l.coef=t.tex(l.w,l.h,"rgba16");this.none=t.tex(a.w,a.h,"rgba8"),this.height=t.pair(n,n,"rgba32"),this.surf=t.tex(n,n,"rgba32",!0),this.filtered=t.tex(n,n,"rgba32"),this.push=t.tex(n,n,"r32"),this.push2=t.tex(n,n,"r32"),this.flux=t.tex(n,n,"rgba32"),this.column=t.tex(n,n,"rgba32"),this.sums=[];for(let l=n;l>1;)l=Math.ceil(l/4),this.sums.push(t.tex(l,l,"rg32"));this.A=new Float32Array(8),this.B=new Float32Array(8),this.VA=new Float32Array(6),this.VB=new Float32Array(6),this.shake=[0,0,0],this.hits=[],this.dug=[],this.time=0,this.dropTex=t.tex(se.points,se.frames*se.hits,"rgba32"),this.films=Ei,this.shown=[],this.broke=[],this.uHits={uDropT:this.dropTex,uHit:new Float32Array(4*se.hits),uHit2:new Float32Array(4*se.hits),uHit3:new Float32Array(4*se.hits)},this.drops=[],this.clock=0,this.volume=0,this.steps=0,this.setLiquid(i.liquid||{rho:978,nu:42e-8,sigma:.052},i.film??1),this._programs(),i.lazy||this.reset()}setLiquid(t,e=1){this.liquid=t,this.film=e;let i=n=>yd({h:this.h,dt:n,g:Mr,st:t.sigma/t.rho,nu:t.nu,bulk:1,film:e,lim:this.o.lim??.5,soft:t.nu*n/(this.h*this.h)>.3});this.filter=i(this.dt),this.filterFine=i(this.dt/this.o.fine)}_programs(){let{N:t,M:e,h:i,Y0:n,o:r}=this,o=this.g,a=r.cup,c=w=>{let b=String(w);return/[.e]/.test(b)?b:b+".0"},l=`const int N = ${t}, M = ${e}; const float H = ${c(i)}, Y0 = ${c(n)}, X0 = ${c(-re)};
${_u}`,h=`uniform int uN, uM;
#define N uN
#define M uM
${_u}`,u=this.p={},f=`uniform int uN, uM; uniform float uH, uY0;
#define N uN
#define M uM
#define H uH
#define Y0 uY0
const float X0 = ${c(-re)};
${_u}`;this.size={uN:t,uM:e,uH:i,uY0:n};let d=[];if(r.shape==="cylinder")d.push([0,0],[a.R,0],[a.R,1]);else{for(let b=0;b<=28;b++){let y=a.RIM_R*.93*b/28,S=0,C=a.INNER_H;for(let T=0;T<50;T++){let L=(S+C)/2;a.innerRadius(L)<y?S=L:C=L}d.push([y,S])}let w=d[28][1];for(let b=1;b<=18;b++){let y=w+(a.INNER_H-w)*b/18;d.push([a.innerRadius(y),y])}d.push([a.RIM_R,1])}u.wall=o.program("wall",`${l}
const int K = ${d.length}; const vec2 Q[K] = vec2[K](${d.map(w=>`vec2(${c(w[0])}, ${c(w[1])})`).join(", ")});
out vec4 o; float sd(vec3 p, out vec3 n) { vec2 q = vec2(length(p.xz), p.y - ${c(a.floorY)}); float best = 1e9, side = 1.0; vec2 m = vec2(0); for (int i = 0; i < K - 1; i++) { vec2 a = Q[i], b = Q[i + 1] - a, w = q - a; float t = clamp(dot(w, b) / dot(b, b), 0.0, 1.0); vec2 e = w - t * b; float d = dot(e, e); if (d < best) { best = d; m = e; side = b.x * w.y - b.y * w.x > 0.0 ? -1.0 : 1.0; } } float d = sqrt(best); m = d > 1e-7 ? m / d * side : vec2(0, -1); n = vec3(q.x > 1e-6 ? p.xz / q.x * m.x : vec2(0), m.y).xzy; return side * d / H; }
float part(vec3 p, int k) { vec3 n; float d = sd(p, n); vec3 m = abs(n); m[k] = 0.0; float f = clamp(0.5 - d / max(m.x + m.y + m.z, 0.15), 0.0, 1.0); return f < 0.03 ? 0.0 : f; }
void main() { ivec3 c = cell(); vec3 p = vec3(X0, Y0, X0) + (vec3(c) + 0.5) * H, n; if (c.y >= M) { o = vec4(0, 0, 0, 9); return; } float e = 0.5 * H; o = vec4(c.x == 0 ? 0.0 : part(p - vec3(e, 0, 0), 0), c.y == 0 ? 0.0 : part(p - vec3(0, e, 0), 1), c.z == 0 ? 0.0 : part(p - vec3(0, 0, e), 2), sd(p, n)); }`),u.surf=o.program("surf",`${l}${Sr}
uniform sampler2D uE, uV, uC; uniform vec4 uA[2], uB[2]; uniform float uE0; out vec4 o;
float bil(vec2 q) { q = clamp(q - 0.5, vec2(0), vec2(float(N) - 1.001)); ivec2 i = ivec2(q); vec2 f = q - vec2(i); float s = 0.0, w = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1), j = i + d; float a = (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * (texelFetch(uC, j, 0).x > ${c(r.cut??.72)} ? 1.0 : 1e-5); s += a * texelFetch(uE, j, 0).x; w += a; } return s / w; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec2 p = gl_FragCoord.xy; float E = texelFetch(uE, c, 0).x; vec4 C = texelFetch(uC, c, 0); float inside = min(texelFetch(uE, c, 0).z, 0.45);
  if (C.x < ${c(r.cut??.72)}) { vec2 r = p - 0.5 * float(N); float l = length(r), R = C.y; float m = min(2.0 * R - l, R - 1.0); vec2 q = 0.5 * float(N) + r / l * m; E = bil(q); vec3 u = vel(uV, vec3(q.x, E - 0.75, q.y)); float U = dot(u.xz, vec2(-r.y, r.x)) / l; E += (l - m) * min(1.0, U * U / (${c(Mr)} * R * H)); inside = 1.0; }
  for (int i = 0; i < 2; i++) if (uB[i].w > 0.5) { vec3 a = uA[i].xyz, b = uB[i].xyz - a; float t = clamp((E - a.y) / b.y, 0.0, 1.0); if (i == 0 && E < a.y) continue; vec2 m = (a + b * t).xz; float d = length(p - m), R = uA[i].w; if (d < R + 0.35) { float s = 0.0, w = 0.0; for (int k = 0; k < 12; k++) { float q = 6.2831853 * float(k) / 12.0; vec2 x = m + (R + 1.1) * vec2(cos(q), sin(q)); float z = 1.0 / (0.05 + dot(x - p, x - p)); z *= z; s += z * bil(x); w += z; } E = s / w; inside = 1.0; } }
  o = vec4(E, tri(uV, vec3(p.x, E + 0.5, p.y)).y, inside, texelFetch(uE, c, 0).y); }`);let v=this.filter.taps.map(([w,b],y)=>{let S=new Set;for(let[C,T]of[[w,b],[b,w]])for(let L of[1,-1])for(let F of[1,-1])S.add((C*L||0)+","+(T*F||0));return`s += uW[${y}] * (${[...S].map(C=>`f(ivec2(${C}))`).join(" + ")});`}).join(`
`);u.filter=o.program("filter",`${l} uniform sampler2D uS; uniform vec3 uW[${this.filter.taps.length}]; uniform float uE0; out vec4 o; ivec2 c; vec3 f(ivec2 d) { vec2 t = texelFetch(uS, clamp(c + d, ivec2(0), ivec2(N - 1)), 0).xy; return vec3(t.x - uE0, t.x - uE0, t.y); }
void main() { c = ivec2(gl_FragCoord.xy); vec3 s = vec3(0);
${v}
 o = vec4(s, 0); }`),u.want=o.program("want",`${l} uniform sampler2D uS, uP, uT; uniform float uSt, uDt, uE0, uK, uA_; out vec4 o; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float a[9]; for (int k = 0; k < 9; k++) a[k] = e(c + ivec2(k % 3 - 1, k / 3 - 1)); vec4 g = vec4(a[5] - a[4], a[4] - a[3], a[7] - a[4], a[4] - a[1]), t = 0.25 * vec4(a[7] + a[8] - a[1] - a[2], a[7] + a[6] - a[1] - a[0], a[5] + a[8] - a[3] - a[6], a[5] + a[2] - a[3] - a[0]); vec4 q = g / sqrt(1.0 + g * g + t * t);
  o = vec4((${c(Mr)} * H * (a[4] - uE0) - uSt / H * (q.x - q.y + q.z - q.w)) * uDt / H + uA_ * texelFetch(uT, c, 0).x /* friction across the surface: liquid that stretches upward pulls it down */ - uK * texelFetch(uP, c, 0).x, 0, 0, 0); }`),u.stretch=o.program("stretch",`${l} uniform sampler2D uV, uS, uX; uniform float uK; out vec4 o; float d(ivec2 c) { c = clamp(c, ivec2(0), ivec2(N - 1)); int j = clamp(int(floor(texelFetch(uS, c, 0).x + 0.5)), 1, M - 1); return texelFetch(uV, at(ivec3(c.x, j, c.y)), 0).y - texelFetch(uV, at(ivec3(c.x, j - 1, c.y)), 0).y; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float s = 0.0; for (int k = 0; k < 9; k++) { ivec2 e = ivec2(k % 3 - 1, k / 3 - 1); s += float((2 - abs(e.x)) * (2 - abs(e.y))) / 16.0 * d(c + e); } o = vec4(mix(texelFetch(uX, c, 0).x, s, uK), 0, 0, 0); }`),u.ease=o.program("ease","uniform sampler2D uP, uF; uniform float uK; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = vec4(uK * texelFetch(uP, c, 0).x + texelFetch(uF, c, 0).x, 0, 0, 0); }"),u.push=o.program("push",`${l} uniform sampler2D uF; uniform float uSt, uDt; out vec4 o; float e(ivec2 c) { return texelFetch(uF, clamp(c, ivec2(0), ivec2(N - 1)), 0).y; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec3 f = texelFetch(uF, c, 0).xyz; float a[9]; for (int k = 0; k < 9; k++) a[k] = e(c + ivec2(k % 3 - 1, k / 3 - 1));
  vec4 g = vec4(a[5] - a[4], a[4] - a[3], a[7] - a[4], a[4] - a[1]), t = 0.25 * vec4(a[7] + a[8] - a[1] - a[2], a[7] + a[6] - a[1] - a[0], a[5] + a[8] - a[3] - a[6], a[5] + a[2] - a[3] - a[0]); vec4 q = g / sqrt(1.0 + g * g + t * t);
  o = vec4((${c(Mr)} * H * f.x - uSt / H * (q.x - q.y + q.z - q.w) + f.z) * uDt / H, 0, 0, 0); }`);let g="uniform sampler2D uV, uV16; uniform float uDt; vec3 trace(ivec3 c, int k, vec3 own, float s) { vec3 p = vec3(c) + 0.5; p[k] -= 0.5; return p - s * uDt / H * vel(uV16, p - 0.5 * s * uDt / H * velFace(uV16, c, k, own)); }";u.carry=o.shared("carry",`${f}${Sr}${g} uniform sampler2D uS, uWall; layout(location = 0) out vec4 o; layout(location = 1) out vec4 o1; layout(location = 2) out vec4 o2;
void main() { ivec3 c = cell(); o = o1 = o2 = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 3.3 || float(c.y) > texelFetch(uS, c.xz, 0).x + 4.0) return; vec3 p = vec3(c) + 0.5, own = texelFetch(uV, at(c), 0).xyz, a = trace(c, 0, own, 1.0) + vec3(0.5, 0, 0), b = trace(c, 1, own, 1.0) + vec3(0, 0.5, 0), d = trace(c, 2, own, 1.0) + vec3(0, 0, 0.5); o = vec4(tri(uV, a).x, tri(uV, b).y, tri(uV, d).z, d.z - p.z); o1 = vec4(a - p, d.x - p.x); o2 = vec4(b - p, d.y - p.y); }`),u.sharpen=o.program("sharpen",`${l}${Sr}${g} const ivec3 IX_[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1)); uniform sampler2D uS, uWall, uV1, uMix; uniform float uSharp, uSmooth, uTurb; uniform vec2 uTop; uniform vec3 uBlend; out vec4 o;
float near(vec3 p) { ivec3 c = clamp(ivec3(floor(p)), ivec3(0), ivec3(N, M, N) - 1); return clamp(1.5 - texelFetch(uWall, at(c), 0).w, 0.0, 1.0) * clamp((texelFetch(uS, c.xz, 0).x - p.y + uTop.x) * uTop.y, 0.0, 1.0); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 v = texelFetch(uV, at(c), 0).xyz; o = vec4(v, texelFetch(uV1, at(c), 0).w); if (uSharp <= 0.0 || texelFetch(uWall, at(c), 0).w > 2.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 3.0) return; vec4 S = texelFetch(uS, c.xz, 0); float breaks = S.z < 0.5 ? S.z / 0.45 * exp(-max(0.0, S.x - float(c.y)) * H / 0.004) : 0.0;
  for (int k = 0; k < 3; k++) { vec3 e = 0.5 * vec3(k == 0, k == 1, k == 2), p = vec3(c) + 0.5 - e; float here = near(p); if (here <= 0.0) continue; vec3 q = trace(c, k, v, -1.0); o[k] += 0.5 * uSharp * (1.0 - breaks) * here * near(q) * (v[k] - tri(uV1, q + e)[k]); }
  if (uSmooth > 0.0 && texelFetch(uWall, at(c), 0).w < 1.0) { vec3 d = vec3(0), t = vec3(0); for (int k = 0; k < 3; k++) { ivec3 e = 2 * IX_[k]; if (any(lessThan(c - e, ivec3(0))) || any(greaterThanEqual(c + e, ivec3(N, M, N)))) continue; vec3 near2 = texelFetch(uV, at(c + IX_[k]), 0).xyz + texelFetch(uV, at(c - IX_[k]), 0).xyz; t += near2 - 2.0 * v; d += 6.0 * v - 4.0 * near2 + texelFetch(uV, at(c + e), 0).xyz + texelFetch(uV, at(c - e), 0).xyz; } vec2 m = texelFetch(uMix, at(c), 0).xz; /* share of what was poured in, and how much warmer than the drink it is */ o.xyz += min(0.16, uTurb * breaks + uBlend.x * exp(uBlend.y * m.x + uBlend.z * m.y)) * t - uSmooth / 16.0 * d; } /* eddies two or three cells wide are noise of the grid and only wrinkle the surface: they fade, larger ones do not notice */ }`),u.force=o.program("force",`${l}${Sr}${g}${Un} uniform vec4 uIce[${Ee}]; uniform vec3 uIceV[${Ee}], uIceW[${Ee}], uIceK[${Ee}]; uniform sampler2D uS, uWall, uVs, uMix, uGain, uWay, uWay2; uniform float uTurn; uniform vec3 uShake, uPull; uniform vec4 uJet; uniform float uNu, uFriction, uCling, uLead, uClock; uniform vec2 uTens; out vec4 o;
float dice(ivec2 c) { uint h = uint(c.x + 4096) * 374761393u + uint(c.y + 4096) * 668265263u; h = (h ^ (h >> 13)) * 1274126177u; return float((h ^ (h >> 16)) & 65535u) / 65535.0; }
float uneven(vec2 p) { ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(dice(i), dice(i + ivec2(1, 0)), f.x), mix(dice(i + ivec2(0, 1)), dice(i + 1), f.x), f.y) * 2.0 - 1.0; } // from -1 to 1
float pull(ivec3 c) { vec2 m = texelFetch(uMix, at(c), 0).xz; return -uTens.x * m.x * 1.12 / (m.x + 0.12) - uTens.y * m.y; } // surface tension over density, against that of the plain drink. What is in milk needs time to reach a new surface: on one a tenth of a second old, half the effect takes about an eighth of milk (diffusion: 1.5e-3 s over the share squared)
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float sd = texelFetch(uWall, at(c), 0).w, E = texelFetch(uS, c.xz, 0).x, Em = max(E, max(texelFetch(uS, max(c.xz - ivec2(1, 0), ivec2(0)), 0).x, texelFetch(uS, max(c.xz - ivec2(0, 1), ivec2(0)), 0).x)); if (sd > 2.5 || float(c.y) > Em + 4.0) return; near_(c); vec4 is = texelFetch(uGain, at(c), 0), w1 = texelFetch(uWay, at(c), 0), w2 = texelFetch(uWay2, at(c), 0); vec3 own = texelFetch(uV, at(c), 0).xyz, way[3] = vec3[3](w1.xyz, w2.xyz, vec3(w1.w, w2.w, texelFetch(uVs, at(c), 0).w)); float most = 0.1 * length(own);
  for (int k = 0; k < 3; k++) { vec3 p = facePos(c, k), q = vec3(c) + 0.5 + way[k]; /* in the grid of velocities along k */ float a = tri(uVs, q)[k];
    { ivec3 b = ivec3(floor(q - 0.5)); float lo = 1e9, hi = -1e9; for (int i = 0; i < 8; i++) { float s = texelFetch(uV, at(clamp(b + ivec3(i & 1, (i >> 1) & 1, i >> 2), ivec3(0), ivec3(N, M, N) - 1)), 0)[k]; lo = min(lo, s); hi = max(hi, s); } a = clamp(a, lo, hi); }
    if (uTurn > 0.0 && is.w > 0.5) { vec4 was = tri(uGain, q); if (was.w * is.w > 0.999) a += clamp(uTurn * (was[k] - is[k]), -most, most); }
    a += uShake[k]; if (k == 1 && uLead > 0.0) a += clamp(uLead * texelFetch(uS, c.xz, 0).w, -0.4, 0.4) * exp(-max(0.0, E - p.y) * H / 0.004); if (k == 1 && c.y > 0) a -= uDt * 9.81 * dot(uPull, 0.5 * (texelFetch(uMix, at(c), 0).xyz + texelFetch(uMix, at(c - IX[1]), 0).xyz));
    if (k != 1 && uTens.y > 0.0) { float w = 1.0 - abs(E - 0.5 - p.y); if (w > 0.0 && c[k] > 0 && sd < 1.0 && texelFetch(uWall, at(c - IX[k]), 0).w < 1.0) { float grip = 1.0 + 0.9 * uneven(p.xz * H / 0.0042 + uClock) + 0.5 * uneven(p.xz * H / 0.0019 - 1.7 * uClock); a += uDt * w * max(0.0, grip) * (pull(c) - pull(c - IX[k])) / (H * H); } } /* where the skin of the liquid pulls less, the rest of it draws the surface away: cream spreads, and warm liquid runs toward cold. The fat in cream is not evenly spread, so its edge runs ahead in some places and lags in others (Troian 1989) */
    if (k == 1 && uJet.w > 0.0 && length(p.xz - uJet.xy) < uJet.z && p.y < E - 1.5 && p.y > E - 7.5) a -= uJet.w; /* a stream widened to fit the grid falls slower: this makes up for its lost push */
    // the thin layer that clings to the wall is far too fine for the grid, so its drag is a formula: laminar when slow, turbulent when fast
    float d = sd; if (d > -max(1.3, 0.008 / H)) { vec3 u = velFace(uV16, c, k, own); float U = length(u), r = max(6.0, length(p.xz - 0.5 * float(N))) * H; float s = d > -1.3 ? max(0.773 * sqrt(uNu * U / r), uFriction * U) / H : 0.0; a /= 1.0 + uDt * s;
      // the line where the surface meets the wall sticks and slips. That is what calms a rocking cup
      if (k == 1 && uCling > 0.0) a /= 1.0 + uDt * uCling * exp(-max(0.0, -d) * H / 0.002) * smoothstep(E - 0.005 / H, E - 0.001 / H, p.y); }
    for (int i = 0; i < 2; i++) { float v, f = covered(i, p, k, v); a = mix(a, v, f); }
    for (int i = 0; i < ${Ee}; i++) if (uIce[i].w > 0.1) { vec3 r = p - uIce[i].xyz; float f = clamp(uIce[i].w + 0.5 - length(r), 0.0, 1.0); a = mix(a, uIceV[i][k] + cross(uIceW[i], r)[k], f * (1.0 - exp(-uDt * uIceK[i][k]))); } /* ice takes the liquid it stands in along with the very push that holds the ice back. Any more, and the two would drive each other on */ o[k] = a; } }`),u.thick=o.program("thick",`${l}${Un} uniform sampler2D uB_, uX, uWall, uS; uniform float uA_, uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 b = texelFetch(uB_, at(c), 0), x = texelFetch(uX, at(c), 0); o = x; if (texelFetch(uWall, at(c), 0).w > 1.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 1.0) { o = b; return; } vec3 s = vec3(0), n = vec3(0); for (int i = 0; i < 6; i++) { ivec3 d = c + ((i & 1) == 0 ? IX[i >> 1] : -IX[i >> 1]); if (any(lessThan(d, ivec3(0))) || any(greaterThanEqual(d, ivec3(N, M, N)))) { n += 1.0; continue; } if (float(d.y) > texelFetch(uS, d.xz, 0).x + 0.5) continue; n += 1.0; float w = texelFetch(uWall, at(d), 0).w; if (w < 0.7) s += texelFetch(uX, at(d), 0).xyz; } near_(c);
  o.xyz = x.xyz + uOmega * ((b.xyz + uA_ * s) / (1.0 + uA_ * n) - x.xyz); for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); if (f > 0.5) o[k] = v; } }`),u.tilt=o.program("tilt",`${l} uniform sampler2D uX, uY, uWall, uS; uniform float uK, uA_; out vec4 o; void main() { ivec3 c = cell(); ivec2 f = ivec2(gl_FragCoord.xy); o = texelFetch(uX, f, 0); float w = o.y; o.xyz += uK * texelFetch(uY, f, 0).xyz; float S = texelFetch(uS, c.xz, 0).x + 0.5; if (c.y >= M || float(c.y) > S || float(c.y) + 1.0 <= S || texelFetch(uWall, f, 0).w > 0.7) return;
  for (int k = 0; k < 3; k += 2) { ivec3 n = c; n[k] -= 1; if (n[k] >= 0 && texelFetch(uWall, at(n), 0).w < 0.7) o[k] -= uA_ * (w - texelFetch(uX, at(n), 0).y); } }`),u.ride=o.program("ride",`${l}${Un} uniform sampler2D uX, uY, uS; uniform float uDt; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; void main() { ivec3 c = cell(); ivec2 p = ivec2(gl_FragCoord.xy); o0 = texelFetch(uX, p, 0); o1 = texelFetch(uY, p, 0); if (c.y >= M || texelFetch(uS, clamp(ivec2(uA[0].xz), ivec2(0), ivec2(N - 1)), 0).x < uA[0].y - uB[0].w /* the rod is in the air */) return; float s; vec3 n; float d = capsule(0, vec3(c) + 0.5, s, n); if (d > 10.0) return; vec3 m = clamp(mix(uVA[0], uVB[0], s) * uDt / H, -1.5, 1.5) * (1.0 - smoothstep(4.0, 10.0, d)); if (dot(m, m) < 1e-6) return;
  vec3 q = vec3(c) - m, f = fract(q); ivec3 i = ivec3(floor(q)); o0 = o1 = vec4(0); for (int k = 0; k < 8; k++) { ivec3 e = ivec3(k & 1, (k >> 1) & 1, k >> 2); vec3 w = mix(1.0 - f, f, vec3(e)); ivec2 t = at(clamp(i + e, ivec3(0), ivec3(N - 1, M - 1, N - 1))); o0 += w.x * w.y * w.z * texelFetch(uX, t, 0); o1 += w.x * w.y * w.z * texelFetch(uY, t, 0); } }`),u.skate=o.program("skate",`${l}${Un} uniform sampler2D uX, uS; uniform float uDt; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = texelFetch(uX, c, 0); if (texelFetch(uS, clamp(ivec2(uA[0].xz), ivec2(0), ivec2(N - 1)), 0).x < uA[0].y - uB[0].w) return; vec3 a = uA[0].xyz, b = uB[0].xyz - a; float t = clamp((texelFetch(uS, c, 0).x - a.y) / b.y, 0.0, 1.0), d = length(gl_FragCoord.xy - (a + b * t).xz) - uA[0].w; if (d > 10.0) return; vec2 q = vec2(c) - clamp(mix(uVA[0], uVB[0], t).xz * uDt / H, -1.5, 1.5) * (1.0 - smoothstep(4.0, 10.0, d)), f = fract(q); ivec2 i = ivec2(floor(q)); o = vec4(0);
  for (int k = 0; k < 4; k++) { ivec2 e = ivec2(k & 1, k >> 1); vec2 w = mix(1.0 - f, f, vec2(e)); o += w.x * w.y * texelFetch(uX, clamp(i + e, ivec2(0), ivec2(N - 1)), 0); } }`),u.blend=o.program("blend","uniform sampler2D uX, uY; uniform float uK; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = texelFetch(uX, c, 0); o.xyz += uK * texelFetch(uY, c, 0).xyz; }");let p="vec3 r = vec3(0); float wet_ = 0.0, hard = 0.0, hold = 0.0, K[8];",m="for (int q = 0; q < 8; q++) if (K[q] > 0.5) for (int i = 1; i < 8; i *= 2) if (abs(K[q ^ i]) < 0.25) hold += uA_; o = vec4(r / max(wet_, 1.0), wet_ > 3.5 ? 1.0 + hold / wet_ : hard >= 4.0 - 0.5 * wet_ ? 0.0 : -1.0);",_=w=>`for (int i = 0; i < 6; i++) { ivec3 d = e + ((i & 1) == 0 ? I3[i >> 1] : -I3[i >> 1]); ${w} }`,A="const ivec3 I3[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1));";u.left=o.program("left",`${l}${Un}${A} uniform sampler2D uB_, uX, uWall, uS; uniform float uA_; uniform int uCoarse, uCoarseM; out vec4 o; float kind(ivec3 c) { return float(c.y) > texelFetch(uS, c.xz, 0).x + 0.5 ? -1.0 : texelFetch(uWall, at(c), 0).w < 0.7 ? 1.0 : 0.0; }
void main() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / uCoarse; ivec3 c = ivec3(f.x - t.x * uCoarse, t.y * 8 + t.x, f.y - t.y * uCoarse); o = vec4(0, 0, 0, -1); if (c.y >= uCoarseM) return; ${p} for (int q = 0; q < 8; q++) { ivec3 e = c * 2 + ivec3(q & 1, (q >> 1) & 1, q >> 2); float me = e.y < M ? kind(e) : -1.0; K[q] = me; if (me < 0.5) { if (me > -0.5) hard += 1.0; continue; } near_(e); vec3 on = vec3(1); for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v; if (covered(i, facePos(e, k), k, v) > 0.5) on[k] = 0.0; } if (on == vec3(0)) { K[q] = 0.0; hard += 1.0; continue; } vec3 s = vec3(0), x = texelFetch(uX, at(e), 0).xyz; float n = 0.0; ${_("if (any(lessThan(d, ivec3(0))) || any(greaterThanEqual(d, ivec3(N, M, N)))) { n += 1.0; continue; } float w = kind(d); if (w < -0.5) continue; n += 1.0; if (w > 0.5) s += texelFetch(uX, at(d), 0).xyz;")} wet_ += 1.0; r += on * (texelFetch(uB_, at(e), 0).xyz + uA_ * s - (1.0 + uA_ * n) * x); } ${m} }`);let x=`uniform sampler2D uR, uX; uniform float uA_, uKeep; ${A} vec3 part(ivec3 e, out float n) { vec3 s = vec3(0); n = 0.0; ${_("if (any(lessThan(d, ivec3(0))) || any(greaterThanEqual(d, ivec3(N, M, N)))) { n += 1.0; continue; } float w = texelFetch(uR, at(d), 0).w; if (w < -0.5) continue; n += 1.0; if (w > 0.5) s += uKeep * texelFetch(uX, at(d), 0).xyz;")} return s; }`;u.rub=o.program("rub",`${h}${x} uniform float uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 r = texelFetch(uR, at(c), 0); if (r.w < 0.5) return; float n; vec3 s = part(c, n), x = uKeep * texelFetch(uX, at(c), 0).xyz; o.xyz = x + uOmega * ((r.xyz + uA_ * s) / (r.w + uA_ * n) - x); }`),u.left2=o.program("left2",`${h}${x} uniform int uCoarse, uCoarseM; out vec4 o; void main() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / uCoarse; ivec3 c = ivec3(f.x - t.x * uCoarse, t.y * 8 + t.x, f.y - t.y * uCoarse); o = vec4(0, 0, 0, -1); if (c.y >= uCoarseM) return; ${p} for (int q = 0; q < 8; q++) { ivec3 e = c * 2 + ivec3(q & 1, (q >> 1) & 1, q >> 2); vec4 b = e.y < M ? texelFetch(uR, at(e), 0) : vec4(0, 0, 0, -1); K[q] = b.w; if (b.w < 0.5) { if (b.w > -0.5) hard += 1.0; continue; } float n; vec3 s = part(e, n); wet_ += 1.0; hold += b.w - 1.0; r += b.xyz + uA_ * s - (b.w + uA_ * n) * texelFetch(uX, at(e), 0).xyz; } ${m} }`),u.give=o.program("give",`${h} uniform sampler2D uX, uY, uR; uniform int uCoarse, uCoarseM; out vec4 o; ivec2 big(ivec3 e) { return ivec2(e.x + uCoarse * (e.y & 7), e.z + uCoarse * (e.y >> 3)); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; o = texelFetch(uX, at(c), 0); ivec3 b = c / 2, d = 2 * (c & 1) - 1; vec3 s = vec3(0); float a = 0.0; for (int i = 0; i < 8; i++) { ivec3 z = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = clamp(b + z * d, ivec3(0), ivec3(uCoarse, uCoarseM, uCoarse) - 1); if (texelFetch(uR, big(e), 0).w < -0.5) continue; vec3 w = mix(vec3(0.75), vec3(0.25), vec3(z)); float k = w.x * w.y * w.z; a += k; s += k * texelFetch(uY, big(e), 0).xyz; } if (a > 0.0) o.xyz += s / a; }`),u.build=o.shared("build",`${f}${Un}${_d} uniform sampler2D uV, uWall, uS, uP; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec3 c = cell(); o0 = vec4(0); o1 = vec4(0); if (c.y >= M) return; float E = texelFetch(uS, c.xz, 0).x; if (!wet(c, E) || texelFetch(uWall, at(c), 0).w > 1.0) return; near_(c); float all = 0.0, y = float(c.y) + 0.5, D = 0.0, r = 0.0, top = 0.0, P = texelFetch(uP, c.xz, 0).x;
  for (int k = 0; k < 3; k++) for (int s = 0; s < 2; s++) { ivec3 f = c + s * IX[k], n = c + (2 * s - 1) * IX[k]; if (any(lessThan(f, ivec3(0))) || any(greaterThanEqual(f, ivec3(N, M, N)))) continue; float carry, a = open_(uWall, f, k, carry); r -= float(2 * s - 1) * (a * texelFetch(uV, at(f), 0)[k] + carry); if (a <= 0.0) continue; all += a;
    if (k == 1) { if (s == 1 && !wet(n, E)) { float t = max(E - y, NEAR); D += a / t; top += a / t * P; } else if (s == 0) o0.y = a; }
    else { float En = texelFetch(uS, n.xz, 0).x; if (!wet(n, En)) { float t = max((E - y) / (E - En), NEAR); D += a / t; top += a / t * mix(P, texelFetch(uP, n.xz, 0).x, t); } else if (s == 0) o0[k] = a; } }
  o0.w = unpackHalf2x16(packHalf2x16(vec2(D, 0.0))).x; o1.x = D > 0.0 ? r + top * o0.w / D : r; if (D == 0.0 && all == 6.0) o0.w = -1.0; /* marks a cell with open liquid on all sides: every link is 1 */ }`),u.coarsen=o.program("coarsen",`${h} uniform sampler2D uC; uniform int uFine; out vec4 o; ivec2 fine(ivec3 c) { return ivec2(c.x + uFine * (c.y & 7), c.z + uFine * (c.y >> 3)); } float half_(float b, float a) { return b >= a ? 0.5 / b : 0.5 * b / (a * a); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t[8]; for (int i = 0; i < 8; i++) t[i] = texelFetch(uC, fine(c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2)), 0);
  for (int k = 0; k < 3; k++) for (int i = 0; i < 8; i++) { if (((i >> k) & 1) == 1) continue; float a = t[i][k]; if (a <= 0.0) continue; ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); e[k] -= 1; float down = e[k] < 0 ? 0.0 : texelFetch(uC, fine(e), 0)[k]; o[k] += 1.0 / (1.0 / a + half_(t[i | (1 << k)][k], a) + half_(down, a)); }
  for (int i = 0; i < 8; i++) { float d = t[i].w, b = (i & 2) != 0 ? t[i].y : 0.0; if (d > 0.0) o.w += b > 0.0 ? 1.0 / (1.0 / d + 0.5 / b) : d; } }`);let E=`uniform sampler2D uC, uX, uR; uniform float uKeep; /* 0: start from nothing */ float X(ivec3 c) { return uKeep * texelFetch(uX, at(c), 0).x; }
/** Sum of the links, in q the pull of the neighbours, in top the link to the free surface. */
float row(ivec3 c, out float q, out float top) { vec4 a = texelFetch(uC, at(c), 0); top = max(a.w, 0.0); if (a.w < 0.0) { q = X(c - ivec3(1, 0, 0)) + X(c + ivec3(1, 0, 0)) + X(c - ivec3(0, 1, 0)) + X(c + ivec3(0, 1, 0)) + X(c - ivec3(0, 0, 1)) + X(c + ivec3(0, 0, 1)); return 6.0; } q = 0.0; float d = a.w; if (a.x > 0.0) { q += a.x * X(c - ivec3(1, 0, 0)); d += a.x; } if (a.y > 0.0) { q += a.y * X(c - ivec3(0, 1, 0)); d += a.y; } if (a.z > 0.0) { q += a.z * X(c - ivec3(0, 0, 1)); d += a.z; }
  if (c.x < N - 1) { float b = texelFetch(uC, at(c + ivec3(1, 0, 0)), 0).x; if (b > 0.0) { q += b * X(c + ivec3(1, 0, 0)); d += b; } } if (c.y < M - 1) { float b = texelFetch(uC, at(c + ivec3(0, 1, 0)), 0).y; if (b > 0.0) { q += b * X(c + ivec3(0, 1, 0)); d += b; } } if (c.z < N - 1) { float b = texelFetch(uC, at(c + ivec3(0, 0, 1)), 0).z; if (b > 0.0) { q += b * X(c + ivec3(0, 0, 1)); d += b; } } return d; }`;u.smooth=o.program("smooth",`${h}${E} uniform float uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, top, d = row(c, q, top); if (d <= 1e-4) return; float x = X(c), w = mix(uOmega, 1.0, top / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),u.smooth2=o.program("smooth2",`${h}${E} uniform vec2 uPair; out vec4 o; float one(ivec3 c) { float q, top, d = row(c, q, top); if (d <= 1e-4) return 0.0; float x = X(c), w = mix(uPair.x, 1.0, top / d); return x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 a = texelFetch(uC, at(c), 0); a.w = max(a.w, 0.0); float d = a.w, q = 0.0; for (int k = 0; k < 3; k++) { ivec3 e = ivec3(k == 0, k == 1, k == 2); if (a[k] > 0.0) { d += a[k]; q += a[k] * one(c - e); } ivec3 n = c + e; if (n[k] < (k == 1 ? M : N)) { float b = texelFetch(uC, at(n), 0)[k]; if (b > 0.0) { d += b; q += b * one(n); } } } if (d <= 1e-4) return; float x = one(c), w = mix(uPair.y, 1.0, a.w / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),u.restrict=o.program("restrict",`uniform int uFine, uFineM, uN, uM;
#define N uFine
#define M uFineM
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
${E} out vec4 o; void main() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / uN; ivec3 c = ivec3(f.x - t.x * uN, t.y * 8 + t.x, f.y - t.y * uN); o = vec4(0); if (c.y >= uM) return; for (int i = 0; i < 8; i++) { ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); float q, top, d = row(e, q, top); if (d > 1e-4) o.x += texelFetch(uR, at(e), 0).x + q - d * X(e); } }`),u.prolong=o.program("prolong",`${h} uniform sampler2D uX, uY; uniform int uCoarse, uCoarseM; out vec4 o; ivec2 big(ivec3 e) { return ivec2(e.x + uCoarse * (e.y & 7), e.z + uCoarse * (e.y >> 3)); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; o.x = texelFetch(uX, at(c), 0).x; ivec3 b = c / 2, d = 2 * (c & 1) - 1; vec2 own = texelFetch(uY, big(b), 0).xy; if (own.y < 0.5) return; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 z = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = clamp(b + z * d, ivec3(0), ivec3(uCoarse, uCoarseM, uCoarse) - 1); vec2 v = texelFetch(uY, big(e), 0).xy; if (v.y < 0.5) v.x = own.x; vec3 w = mix(vec3(0.75), vec3(0.25), vec3(z)); s += w.x * w.y * w.z * v.x; } o.x += s; o.y = 1.0; }`),u.project=o.shared("project",`${f}${Un}${_d} uniform sampler2D uV, uWall, uS, uP, uX; uniform float uFast; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec3 c = cell(); o0 = o1 = vec4(0); if (c.y >= M) return; near_(c); vec3 v = texelFetch(uV, at(c), 0).xyz, was = v; float E = texelFetch(uS, c.xz, 0).x, P = texelFetch(uP, c.xz, 0).x, y = float(c.y) + 0.5, x = texelFetch(uX, at(c), 0).x, ok = 0.0; bool me = wet(c, E);
  for (int k = 0; k < 3; k++) { ivec3 n = c - IX[k]; if (n[k] < 0) continue; float carry, a = open_(uWall, c, k, carry); if (a <= 0.0) continue; float En = k == 1 ? E : texelFetch(uS, n.xz, 0).x; bool it = wet(n, En); if (!me && !it) continue; float xn = texelFetch(uX, at(n), 0).x;
    if (me && it) v[k] -= x - xn; else if (k == 1) v.y -= (P - xn) / max(E - (y - 1.0), NEAR); else { float Pn = texelFetch(uP, n.xz, 0).x; if (me) { float t = max((E - y) / (E - En), NEAR); v[k] -= (x - mix(P, Pn, t)) / t; } else { float t = max((En - y) / (En - E), NEAR); v[k] -= (mix(Pn, P, t) - xn) / t; } }
    ok += float(1 << k); }
  // o1 is what the pressure just gave each face. Carrying first and pushing afterwards makes a swirl lag behind its own turn and lose speed, w0 / sqrt(1 + w0^2 dt t): small quick
  // eddies would die within a second. So what moves takes half of this push along (force), and the same half is taken off where it arrives. In gentle waves the two are equal and cancel
  o0 = vec4(v * min(1.0, uFast / max(length(v), 1e-6)), ok); o1 = vec4(o0.xyz - was, ok > 6.5 ? 1.0 : 0.0); /* nothing in a cup is faster, whichever way it goes. A gap thinner than the grid would otherwise squirt */ }`),u.extend=o.shared("extend",`${f}${Un} uniform sampler2D uV, uWall, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; vec4 o;
float look(int k, vec3 q, out float w) { vec3 g = q - 0.5 + 0.5 * AX[k]; ivec3 b = ivec3(floor(g)); vec3 f = g - vec3(b); w = 0.0; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 d = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = b + d; if (any(lessThan(e, ivec3(0))) || any(greaterThanEqual(e, ivec3(N, M, N)))) continue; vec4 t = texelFetch(uV, at(e), 0); if (((int(t.w + 0.5) >> k) & 1) == 0) continue; vec3 z = mix(1.0 - f, f, vec3(d)); float a = z.x * z.y * z.z + 1e-4; s += a * t[k]; w += a; } return w > 0.0 ? s / w : 0.0; }
float dist(ivec3 c) { return texelFetch(uWall, at(clamp(c, ivec3(0), ivec3(N, M, N) - 1)), 0).w; }
void reach();
void main() { o = vec4(0); reach(); o0 = o; o1 = uintBitsToFloat((floatBitsToUint(o) + 0x1000u) & 0xffffe000u); } /* some cards cut numbers off when they store them in 16 bits, which would slow everything down a little. So they are rounded first */
void reach() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t = texelFetch(uV, at(c), 0); int ok = int(t.w + 0.5); o = vec4(t.xyz, 0); near_(c); if (ok == 7) { for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); o[k] = mix(o[k], v, f); } return; } float sd = dist(c); if (sd > 4.0 || float(c.y) > texelFetch(uS, c.xz, 0).x + 7.0) { o = vec4(t.xyz * vec3(ok & 1, (ok >> 1) & 1, (ok >> 2) & 1), 0); return; } vec3 n = vec3(dist(c + IX[0]) - dist(c - IX[0]), dist(c + IX[1]) - dist(c - IX[1]), dist(c + IX[2]) - dist(c - IX[2])); n /= max(length(n), 0.1);
  for (int k = 0; k < 3; k++) { vec3 p = facePos(c, k); float v0, v1, f0 = covered(0, p, k, v0), f1 = covered(1, p, k, v1); if (((ok >> k) & 1) == 1) { o[k] = mix(mix(t[k], v0, f0), v1, f1); continue; } if (f0 > 0.5) { o[k] = v0; continue; } if (f1 > 0.5) { o[k] = v1; continue; } vec3 q = p; if (sd > -0.7) q -= n * (sd + 0.7); ivec2 i = clamp(ivec2(floor(q.xz)), ivec2(0), ivec2(N - 1)); float E = texelFetch(uS, i, 0).x; q.y = min(q.y, k == 1 ? E : E - 0.5); float w, s = look(k, q, w); if (w <= 0.0) { q.y -= 1.0; q.xz = 0.5 * float(N) + (q.xz - 0.5 * float(N)) * (1.0 - 1.2 / max(4.0, length(q.xz - 0.5 * float(N)))); s = look(k, q, w); } if (k != 1) s *= clamp(length(p.xz - 0.5 * float(N)) / max(length(q.xz - 0.5 * float(N)), 4.0), 1.0, 1.2); o[k] = s; } }`),u.flux=o.shared("flux",`${f}${Un} uniform sampler2D uV, uWall, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = texelFetch(uS, c, 0).x; o0 = vec4(0); o1 = vec4(0); for (int k = 0; k < 3; k += 2) { ivec2 n = c - IX[k].xz; if (min(n.x, n.y) < 0) continue; float e = 0.5 * (E + texelFetch(uS, n, 0).x), s = 0.0, u = 0.0; int top = min(M, int(ceil(e))); for (int j = 0; j < top; j++) { ivec2 q = at(ivec3(c.x, j, c.y)); u = texelFetch(uWall, q, 0)[k] * texelFetch(uV, q, 0)[k]; s += u * min(1.0, e - float(j)); } /* uV already holds the rod's and the stream's share of each face */ if (k == 0) o0.xy = vec2(s, u); else o0.zw = vec2(s, u); }
  int j = clamp(int(floor(E)) + 1, 0, M - 1); float carry, a = open_(uWall, ivec3(c.x, j, c.y), 1, carry); o1 = vec4(a, -carry, 0, 0); }`),u.lift=o.program("lift",`${l}${Sr} uniform sampler2D uS, uF, uC, uCol, uSum, uV; uniform float uDt, uLift, uArea; out vec4 o; float E0; float side(ivec2 c, ivec2 d, vec2 f, float me) { float ref = 0.5 * (texelFetch(uS, c, 0).x + texelFetch(uS, c - d, 0).x); return f.x - f.y * (ref - me); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec4 S = texelFetch(uS, c, 0); float C = texelFetch(uC, c, 0).x, E = S.x; o = vec4(E, 0, S.z < 0.5 ? S.z : 0.0, 0); if (S.z < 0.5) { float d = 0.0; vec4 f = texelFetch(uF, c, 0); if (c.x < N - 1) d += side(c + ivec2(1, 0), ivec2(1, 0), texelFetch(uF, c + ivec2(1, 0), 0).xy, E); if (c.y < N - 1) d += side(c + ivec2(0, 1), ivec2(0, 1), texelFetch(uF, c + ivec2(0, 1), 0).zw, E); d -= side(c, ivec2(1, 0), f.xy, E) + side(c, ivec2(0, 1), f.zw, E); vec2 K = texelFetch(uCol, c, 0).xy; float k = uDt / H, up = -k * (d - K.y) / max(C, ${c(r.cut??.72)});
  /* on a steep front the sum over the column's sides overshoots. The surface cannot rise much faster than the liquid at the surface does; where a wave breaks, that speed alone decides. Next to the rod and the stream only a wide limit holds */
  if (abs(K.y) > 1e-4 || K.x < C - 0.04) up = clamp(up, -k, k); else { float w = k * tri(uV, vec3(gl_FragCoord.x, E + 0.5, gl_FragCoord.y)).y, room = 0.25 * k * (1.0 - S.z / 0.45); up = clamp(up, w - room, w + room); } o.x += up; } o.x = clamp(o.x + clamp(uLift - texelFetch(uSum, ivec2(0), 0).x / uArea, -0.5, 0.5), 2.0, ${c(r.shape==="cup"?(a.floorY+a.INNER_H-4e-4-n)/i:e-2.5)}); /* never higher than the rim: what would stand above it is spread over the rest */ }`),u.drift=o.program("drift",`${l}${Sr}${As} uniform sampler2D uE, uS, uV; uniform float uDt, uSteep; out vec4 o; float topple(ivec2 c, out float mark) { mark = 0.0; if (texelFetch(uS, c, 0).z > 0.5) return 0.0; vec4 e = texelFetch(uE, c, 0); float s = 0.0, m = 0.0, free_ = 1.0; for (int i = 0; i < 4; i++) { ivec2 n = c + ivec2(i == 0 ? 1 : i == 1 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (min(n.x, n.y) < 0 || max(n.x, n.y) >= N || texelFetch(uS, n, 0).z > 0.5) continue; float g = texelFetch(uE, n, 0).x - e.x, x = abs(g) - uSteep; if (x > 0.0) { s += sign(g) * 0.15 * x; m = max(m, x); } }
  if (m > 0.0) for (int i = 0; i < 2; i++) if (uHit[i].w > 0.0) free_ -= dropShare(i, length((vec2(c) + 0.5) * H + X0 - uHit[i].xy)); free_ = max(free_, 0.0); mark = max(0.45 * min(m, 1.0) * free_, e.z * exp(-uDt / 0.04)); return s * free_; } vec2 us(vec2 p) { ivec2 c = clamp(ivec2(p), ivec2(0), ivec2(N - 1)); vec3 q = vec3(p.x, texelFetch(uS, c, 0).x - 0.25, p.y); return vec2(tri(uV, q + vec3(0.5, 0, 0)).x, tri(uV, q + vec3(0, 0, 0.5)).z); }
vec4 w4(float t) { return vec4(t * (-0.5 + t * (1.0 - 0.5 * t)), 1.0 + t * t * (-2.5 + 1.5 * t), t * (0.5 + t * (2.0 - 1.5 * t)), t * t * (-0.5 + 0.5 * t)); }
void main() { vec2 p = gl_FragCoord.xy, k = us(p) * uDt / H; float mark, slide = topple(ivec2(p), mark); if (dot(k, k) < 1e-10) { o = vec4(texelFetch(uE, ivec2(p), 0).x + slide, 0, mark, 0); return; } vec2 q = clamp(p - uDt / H * us(p - 0.5 * k), vec2(0.5), vec2(float(N) - 0.5)) - 0.5, b = floor(q), f = q - b; vec4 X = w4(f.x), Y = w4(f.y); float s = 0.0, lo = 1e9, hi = -1e9; for (int j = 0; j < 4; j++) { float r = 0.0; for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; r += X[i] * e; if (i > 0 && i < 3 && j > 0 && j < 3) { lo = min(lo, e); hi = max(hi, e); } } s += Y[j] * r; } float slack = 0.25 * min(hi - lo, 1.0) * (1.0 - mark / 0.45); o = vec4(clamp(s, lo - slack, hi + slack) + slide, 0, mark, 0); }`),u.guide=o.program("guide",`${l}${As} uniform sampler2D uE; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = texelFetch(uE, c, 0); float was = o.x; vec2 xz = gl_FragCoord.xy * H + X0; for (int i = 0; i < HITS; i++) { if (uHit[i].w <= 0.0 || uHit2[i].y <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 g = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (dropRing(i, q) < 0.5) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; g += h * d; } if (n < 1.0) continue; m /= n; g = n > 11.0 ? g / 6.0 / R : vec2(0);
  float z = 0.0; for (int k = 0; k < 4; k++) z += 0.25 * dropHeight(i, length(e + (vec2(k & 1, k >> 1) - 0.5) * 0.5 * H)); o.x = mix(o.x, m + dot(g, e) + clamp(z, -0.0075, 0.0055) / H, w); } o.y = o.x - was; /* how far the flow is behind; force() makes it catch up, or the pressure under a shape that cannot give way would build up speed without end */ }`),u.column=o.program("column",`${l} uniform sampler2D uWall; uniform float uE0, uR; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); int j = int(uE0); o = vec4(mix(texelFetch(uWall, at(ivec3(c.x, j, c.y)), 0).y, texelFetch(uWall, at(ivec3(c.x, j + 1, c.y)), 0).y, 0.5), uR, 0, 0); }`),u.sum=o.program("sum","uniform sampler2D uX, uC; uniform int uFirst; uniform float uE0; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); vec2 s = vec2(0); for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x >= z.x || q.y >= z.y) continue; vec2 t = texelFetch(uX, q, 0).xy; if (uFirst == 1) { float a = texelFetch(uC, q, 0).x; t = vec2((t.x - uE0) * a, a); } s += t; } o = vec4(s, 0, 0); }"),u.drop=o.program("drop",`${l} uniform sampler2D uE; uniform vec4 uDrop, uDrop2; out vec4 o; void main() { o = texelFetch(uE, ivec2(gl_FragCoord.xy), 0); vec2 e = gl_FragCoord.xy - uDrop.xy; float s = 0.0, R = uDrop.z, a = sqrt(R * R - uDrop.w * uDrop.w); for (int i = 0; i < 9; i++) { float r = length(e + vec2(i % 3 - 1, i / 3 - 1) / 3.0); s += r < a ? uDrop.w - sqrt(R * R - r * r) : uDrop2.z * a * a * a / (r * r * r); } o.x += uDrop2.w * s / 9.0; }`),u.strike=o.program("strike",`${l} uniform sampler2D uV, uE; uniform vec4 uDrop, uDrop2, uDrop3; out vec4 o; void main() { ivec3 c = cell(); o = texelFetch(uV, at(c), 0); if (c.y >= M) return; vec3 C = vec3(uDrop.x, uDrop3.x + uDrop.w, uDrop.y);
  for (int k = 0; k < 3; k++) { vec3 p = vec3(c) + 0.5 - 0.5 * vec3(k == 0, k == 1, k == 2) - C; float r = max(length(p), 0.01); vec3 n = p / r; r = max(r / uDrop.z, 0.85); vec3 u = uDrop2.x * n / (r * r) + 0.5 * uDrop2.y * (3.0 * -n.y * n + vec3(0, 1, 0)) / (r * r * r); o[k] += u[k] + (k == 0 ? uDrop3.y : k == 2 ? uDrop3.z : 0.0) / (r * r * r); } }`),u.scale=o.program("scale","uniform sampler2D uX; uniform float uK; out vec4 o; void main() { o = uK * texelFetch(uX, ivec2(gl_FragCoord.xy), 0); }"),u.fill=o.program("fill","uniform vec4 uValue; out vec4 o; void main() { o = uValue; }"),u.spin=o.program("spin",`${l} uniform float uSpin; uniform sampler2D uWall; out vec4 o; void main() { ivec3 c = cell(); vec3 p = (vec3(c) + 0.5 - 0.5 * float(N)) * H; o = vec4(-uSpin * p.z, 0, uSpin * p.x, 0); if (c.y >= M) o = vec4(0); }`),u.shape=o.program("shape",`${l} uniform sampler2D uE; uniform vec4 uWave; uniform float uE0; uniform int uKind; out vec4 o; void main() { vec2 p = (gl_FragCoord.xy - 0.5 * float(N)) * H; float r = length(p); float z = uKind == 0 ? uWave.x * cos(uWave.y * p.x + uWave.z * p.y) : uKind == 1 ? uWave.x * p.x / 0.053 : uWave.x * exp(-r * r / (uWave.y * uWave.y)); o = vec4(texelFetch(uE, ivec2(gl_FragCoord.xy), 0).x + z / H, 0, 0, 0); }`),u.residual=o.program("residual",`${h}${E} out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, top, d = row(c, q, top); if (d > 1e-4) o = vec4(texelFetch(uR, at(c), 0).x + q - d * X(c), 1, X(c), d); }`)}reset(){let t=this.g,e=this.p;t.begin(),t.run(e.wall,this.wall,{}),t.run(e.column,this.column,{uWall:this.wall,uE0:this.E0,uR:(this.o.shape==="cylinder"?this.o.cup.R:this.o.cup.innerRadius(this.o.cup.depth))/this.h}),this.lag&&t.clear(this.lag),this.stretch&&t.clear(this.stretch.r,this.stretch.w),t.clear(this.vel.r,this.vel.w,this.tmp,this.gain,this.push,this.surf,...this.sums);for(let i of this.levels)t.clear(i.phi.r,i.phi.w,i.rhs,i.coef);t.run(e.fill,this.height.r,{uValue:[this.E0,0,0,0]}),t.run(e.fill,this.height.w,{uValue:[this.E0,0,0,0]}),this._sum(),this.volume=0,this.steps=0,this.B[3]=this.B[7]=0,this.look(),t.end(),this.hits=[],this.uHits.uHit.fill(0),this.lastDt=this.dt,this.calm=0,this.time=0,this.dug=[],this.area=null,this.jet=null,this.drops.length=this.broke.length=0}look(){this.g.run(this.p.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:this.A,uB:this.B,uE0:this.E0})}get rise(){return this.area?this.volume/this.area*this.h:0}_sum(){let t=this.g,e=this.height.r;this.sums.forEach((i,n)=>{t.run(this.p.sum,i,{uX:e,uC:this.column,uFirst:n===0?1:0,uE0:this.E0}),e=i})}solid(t,e){let{A:i,B:n,VA:r,VB:o,h:a,Y0:c}=this;if(!e){n[t*4+3]=0,t===1&&(this.jet=null);return}let l=u=>[(u[0]+re)/a,(u[1]-c)/a,(u[2]+re)/a],h=Math.max(e.r/a,.75);i.set([...l(e.a),h],t*4),n.set([...l(e.b),Math.max((e.ball||0)/a,h)],t*4),r.set(e.va,t*3),o.set(e.vb,t*3)}stream(t){let{h:e}=this;if(!t){this.solid(1,null),this.jet=null;return}let i=.9*e,n=Math.max(t.r,i),r=t.flow??Math.PI*t.r*t.r*t.v,o=r/(Math.PI*n*n),a=(t.wobble??.12)*o,c=6.2832*.3*o/(2*n),l=this.clock+=this.dt,h=a*(Math.sin(c*l)+.7*Math.sin(.61*c*l+1)),u=a*(Math.cos(.83*c*l)+.7*Math.sin(.47*c*l+2));t={...t,vx:(t.vx||0)+h,vz:(t.vz||0)+u},this.jet=[(t.x+re)/e,(t.z+re)/e,n/e,Math.max(0,t.v-o)*r/(Math.PI*n*n*6*e)],this.solid(1,{a:[t.x,t.y-2.5*e,t.z],b:[t.x+(t.lx||0),t.y+6*e,t.z+(t.lz||0)],r:n,va:[t.vx||0,-o,t.vz||0],vb:[t.vx||0,-o,t.vz||0]}),this.volume+=r*this.dt/e**3}block(t){let e=this.ice||={uIce:new Float32Array(4*Ee),uIceV:new Float32Array(3*Ee),uIceW:new Float32Array(3*Ee),uIceK:new Float32Array(3*Ee)};if(!t)return this.icy&&(e.uIce.fill(0),this.icy=!1),e;this.icy=!0;for(let i=0;i<Ee;i++){let n=t[i];if(!n){e.uIce[i*4+3]=0;continue}let{h:r,Y0:o}=this;e.uIce.set([(n.p[0]+re)/r,(n.p[1]-o)/r,(n.p[2]+re)/r,1.12*n.a/r],i*4),e.uIceV.set(n.v,i*3),e.uIceW.set(n.w.map(a=>a*r),i*3),e.uIceK.set(n.grip||[0,0,0],i*3)}return e}step(){let t=this.calm>0?this.o.fine:1;for(let e=0;e<t;e++)this._step(this.dt/t,t>1?this.filterFine:this.filter);this.calm-=this.dt}_deeper(t,e,i,n){let r=this.time;this.dug=this.dug.filter(c=>r-c.t<.02);let o=Math.max(0,n)**4;for(let c of this.dug){let l=Math.hypot(t-c.x,e-c.z)/(1.3*c.own);l<1&&(o+=(c.own*(1-l*l))**4)}this.dug.push({x:t,z:e,own:i,t:r});let a=o**.25;return((o+i**4)**.25-a)/i}_strike(t){let e=this.hits.length<se.hits&&this.liquid.nu<1e-5&&t.v>.6&&Math.hypot(t.x,t.z)<.0465?this.films.pick(t.r,t.v,this.liquid):null;if(e){let b=t.r/e.r,y=[0,1,2,3].find(T=>!this.hits.some(L=>L.row===T)),S=6.2831853*Math.random(),C=.05*Math.random();this.hits.push({x:t.x,z:t.z,film:e,row:y,size:b,slow:Math.sqrt(b),t:-(t.wait||0),next:0,kind:t.kind||0,more:4.18879*t.r**3/this.h**3,lean:[C*Math.cos(S)+.5*(t.vx||0)/t.v,C*Math.sin(S)+.5*(t.vz||0)/t.v],wobble:.015+.03*Math.random(),phase:6.2831853*Math.random()});return}let i=this.g,n=this.p,r=this.h,{rho:o,sigma:a}=this.liquid,c=4/3*Math.PI*t.r**3,l=Math.max(2*t.r,2.3*r),h=1.11*l,u=.23*l,f=Math.sqrt(h*h-u*u),d=Math.PI*(h-u)**2*(2*h+u)/3,v=.5*o*c*t.v*t.v,g=Math.PI*f*f*(o*Mr*h*h/4+a),p=Math.PI*o*h**3*(.17*.17+.27*.27/6)*t.v*t.v,m=8*Math.PI*o*this.liquid.nu*h*h*.17*t.v,_=G1(Math.sqrt(Math.max(0,.8*v-m)/(g+p)||0),.02,1),A=t.y!==void 0?this.E0+t.y/r:i.read(this.height.r,Math.floor((t.x+re)/r),Math.floor((t.z+re)/r),1,1)[0];this.liquid.nu<1e-5&&(_=Math.max(.05,_*this._deeper(t.x,t.z,.835*(8*t.r**3*t.v*t.v/(3*Mr))**.25,t.open||0)));let x=[(t.x+re)/r,(t.z+re)/r,h/r,u/r],E=[.17*t.v*_,.27*t.v*_,(d+c/_)/(2*Math.PI*f*f)/r,_],w=[A,(t.vx||0)*c/d,(t.vz||0)*c/d,0];i.run(n.drop,this.height.w,{uE:this.height.r,uDrop:x,uDrop2:E}),this.height.swap(),this.volume+=c/r**3,i.run(n.strike,this.vel.w,{uV:this.vel.r,uE:this.height.r,uDrop:x,uDrop2:E,uDrop3:w}),this.vel.swap(),this.calm=Math.max(this.calm,.07)}_step(t,e){this.time+=t;let i=this.g,n=this.p,r=this.levels,o=r[0],{A:a,B:c,VA:l,VB:h,E0:u,liquid:f,o:d}=this,v={uA:a,uB:c,uVA:l,uVB:h};if(this.area===null){let p=i.read(this.sums.at(-1),0,0,1,1);this.area=p[1]}for(;this.drops.length;)this._strike(this.drops.shift());let g=f.nu*t/(this.h*this.h);if(g>.03&&this._friction(g,v,t/this.lastDt,t),i.run(n.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:a,uB:c,uE0:u}),g>.3){let p=t/this.lastDt,m=this.stretch||=i.pair(this.N,this.N,"r32");if(c[3]>=.5&&(d.ride??2)>1){let _={uS:this.surf,uDt:t,...v};i.run(n.skate,m.w,{uX:m.r,..._}),m.swap(),i.run(n.skate,this.push2,{uX:this.push,..._}),[this.push,this.push2]=[this.push2,this.push]}i.run(n.stretch,m.w,{uV:this.lag,uS:this.surf,uX:m.r,uK:1-Math.exp(-t/(d.slow??.027))}),m.swap(),i.run(n.want,this.flux,{uS:this.surf,uP:this.push,uT:m.r,uA_:g*(d.across??1),uSt:f.sigma/f.rho,uDt:t,uE0:u,uK:p}),i.run(n.filter,this.filtered,{uS:this.flux,uW:e.w,uE0:0}),i.run(n.ease,this.push2,{uP:this.push,uF:this.filtered,uK:p}),[this.push,this.push2]=[this.push2,this.push]}else i.run(n.filter,this.filtered,{uS:this.surf,uW:e.w,uE0:u}),i.run(n.push,this.push,{uF:this.filtered,uSt:f.sigma/f.rho,uDt:t});t!==this.lastDt&&(i.run(n.scale,o.phi.w,{uX:o.phi.r,uK:t/this.lastDt}),o.phi.swap(),this.lastDt=t),i.run(n.build,[o.coef,o.rhs],{...this.size,uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,...v});for(let p=1;p<r.length;p++)i.run(n.coarsen,r[p].coef,{uC:r[p-1].coef,uFine:r[p-1].N,uN:r[p].N,uM:r[p].M});for(let p=this.settle>0?(this.settle--,-4):0;p<d.cycles;p++)this._cycle();i.run(n.project,[this.tmp,this.gain],{...this.size,uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,uX:o.phi.r,uFast:d.fast??2.4,...v}),i.run(n.extend,[this.vel.w,this.vel16],{...this.size,uV:this.tmp,uWall:this.wall,uS:this.surf,...v}),i.run(n.carry,[this.tmp,this.way,this.way2],{...this.size,uV:this.vel.w,uV16:this.vel16,uDt:t,uS:this.surf,uWall:this.wall}),i.run(n.sharpen,this.vel.r,{uV:this.vel.w,uV16:this.vel16,uV1:this.tmp,uDt:t,uS:this.surf,uWall:this.wall,uSharp:d.sharp??1,uSmooth:d.smooth??Math.min(.25,24*t),uTurb:d.turb??.12,uMix:this.mix||this.none,uBlend:g>.03?[0,0,0]:[g,this.blend?.thin||0,this.blend?.warm||0],uTop:[d.top??-.5,d.ramp??.5]}),i.run(n.force,this.tmp,{uWay:this.way,uWay2:this.way2,uGain:this.gain,uTurn:d.turn??.5,uClock:(this.age||0)%64*.8,uV:this.vel.w,uV16:this.vel16,uVs:this.vel.r,uDt:t,uS:this.surf,uWall:this.wall,uShake:this.shake,uJet:this.jet?[this.jet[0],this.jet[1],this.jet[2],this.jet[3]*t]:[0,0,0,0],uMix:this.mix||this.none,uPull:this.mix?this.pull:[0,0,0],uTens:this.mix&&this.blend?[this.blend.slack*(this.uneven??1),this.blend.cool].map(p=>p*(d.tension??1)*(1-.6*this.film)):[0,0],uNu:f.nu,uFriction:d.friction??.003,uCling:d.cling??65,uLead:this.hits.length?(d.lead??.6)*this.h/t:0,...v,...this.ice||this.block(null)}),[this.tmp,this.vel.r]=[this.vel.r,this.tmp],this.shake=[0,0,0],i.run(n.flux,[this.flux,this.filtered],{...this.size,uV:this.vel.w,uWall:this.wall,uS:this.surf,...v}),i.run(n.lift,this.height.w,{uV:this.vel.w,uS:this.surf,uF:this.flux,uC:this.column,uCol:this.filtered,uSum:this.sums.at(-1),uDt:t,uLift:this.volume/this.area,uArea:this.area}),i.run(n.drift,this.height.r,{uE:this.height.w,uS:this.surf,uV:this.vel.w,uDt:t,uSteep:d.steep??(f.nu>.001?2:1.3),...this.uHits}),this.hits.length&&(this._play(t),d.guide!==0&&(i.run(n.guide,this.height.w,{uE:this.height.r,...this.uHits}),this.height.swap())),this._sum(),this.steps++}_friction(t,e,i,n){let r=this.g,o=this.p,a=this.levels,c=t>.3,l=1/(1+6*t),h=this.vel.r,u=h,f=this.tmp,d=this.vel.w,v=(m,_,A,x)=>r.run(o.blend,m,{uX:_,uY:A,uK:x}),g=m=>{u=m,[f,d]=[d,f]},p=m=>{for(let _ of m)r.run(o.thick,f,{uB_:h,uX:u,uWall:this.wall,uS:this.surf,uA_:t,uOmega:_,...e}),g(f)};if(!c)p(Er(2,l,2-l));else{let m=this.visc||=a.slice(1,5).map(w=>({N:w.N,M:w.M,x:r.pair(w.w,w.h,"rgba16"),r:r.tex(w.w,w.h,"rgba16")})),_=m.map((w,b)=>t/4**(b+1)),A=Math.max(0,_.findIndex((w,b)=>w<.7||b===m.length-1));h=this.base||=r.tex(a[0].w,a[0].h,"rgba32"),this.lag?(e.uB[3]>=.5&&this.o.ride!==0&&(this.gain2||=r.tex(a[0].w,a[0].h,"rgba16",!0),this.lag2||=r.tex(a[0].w,a[0].h,"rgba16"),r.run(o.ride,[this.gain2,this.lag2],{uX:this.gain,uY:this.lag,uS:this.surf,uDt:n,...e}),[this.gain,this.gain2,this.lag,this.lag2]=[this.gain2,this.gain,this.lag2,this.lag]),u=this.lag):this.lag=r.tex(a[0].w,a[0].h,"rgba16"),r.run(o.tilt,h,{uX:this.vel.r,uY:this.gain,uK:i,uA_:t*(this.o.tilt??1),uWall:this.wall,uS:this.surf});let x=w=>({uN:m[w].N,uM:m[w].M}),E=(w,b,y)=>{let S=m[w];b.forEach((C,T)=>{r.run(o.rub,S.x.w,{...x(w),uR:S.r,uX:S.x.r,uA_:_[w],uKeep:T||y?1:0,uOmega:C}),S.x.swap()})};for(let w=this.o.rounds??1;w>0;w--){p(Qc),r.run(o.left,m[0].r,{uB_:h,uX:u,uWall:this.wall,uS:this.surf,uA_:t,uCoarse:m[0].N,uCoarseM:m[0].M,...e});for(let b=0;b<A;b++)E(b,Qc,0),r.run(o.left2,m[b+1].r,{...x(b),uR:m[b].r,uX:m[b].x.r,uA_:_[b],uKeep:1,uCoarse:m[b+1].N,uCoarseM:m[b+1].M});E(A,Er(8,1/(1+6*_[A]),2),0);for(let b=A-1;b>=0;b--)r.run(o.give,m[b].x.w,{...x(b),uX:m[b].x.r,uY:m[b+1].x.r,uR:m[b+1].r,uCoarse:m[b+1].N,uCoarseM:m[b+1].M}),m[b].x.swap(),E(b,Qc,1);r.run(o.give,f,{uN:a[0].N,uM:a[0].M,uX:u,uY:m[0].x.r,uR:m[0].r,uCoarse:m[0].N,uCoarseM:m[0].M}),g(f),p(Qc)}v(this.lag,u,h,0),v(f,u,this.gain,-i),u=f}u===this.tmp?[this.tmp,this.vel.r]=[this.vel.r,this.tmp]:this.vel.swap()}_smooth(t,e,i=1){let n=this.g,r=t.N<=16,o=this.pair||=[0,0];for(let a=0;a<e.length;a+=r?2:1)o[0]=e[a],o[1]=e[a+1],n.run(r?this.p.smooth2:this.p.smooth,t.phi.w,{uC:t.coef,uX:t.phi.r,uR:t.rhs,uOmega:e[a],uPair:o,uKeep:i,uN:t.N,uM:t.M}),t.phi.swap(),i=1}_cycle(){let t=this.levels,e=this.g,i=this.p,n=t.length-1;for(let r=0;r<n;r++){let o=t[r],a=t[r+1];this._smooth(o,q1,r?0:1),e.run(i.restrict,a.rhs,{uKeep:1,uC:o.coef,uX:o.phi.r,uR:o.rhs,uFine:o.N,uFineM:o.M,uN:a.N,uM:a.M})}this._smooth(t[n],W1,0);for(let r=n-1;r>=0;r--){let o=t[r],a=t[r+1];e.run(i.prolong,o.phi.w,{uX:o.phi.r,uY:a.phi.r,uN:o.N,uM:o.M,uCoarse:a.N,uCoarseM:a.M}),o.phi.swap(),this._smooth(o,X1)}}_play(t){for(let e of this.broke)e.ago+=t;for(let e of this.hits){if(e.t+=t,e.t<0)continue;e.more&&(this.volume+=e.more,e.more=0),e.t<.07&&(this.calm=Math.max(this.calm,.02));let i=e.film.events;for(;e.next<i.length&&e.t*1e3/e.slow>=i[e.next].t;){let n=i[e.next++],r=n.z*e.size;this.broke.push({what:n.what,x:e.x+e.lean[0]*Math.max(0,r),z:e.z+e.lean[1]*Math.max(0,r),y:r,r:n.r*e.size,v:n.v*e.slow,kind:e.kind,ago:Math.min(t,(e.t*1e3/e.slow-n.t)*.001*e.slow)})}this.shown[e.row]!==e.film.id&&(this.g.fill(this.dropTex,e.film.data,se.frames,e.row*se.frames),this.shown[e.row]=e.film.id)}this._hits()}_hits(){let{uHit:t,uHit2:e,uHit3:i}=this.uHits;this.hits=this.hits.filter(n=>n.t*1e3/n.slow<se.end),t.fill(0),e.fill(0),i.fill(0),this.hits.forEach((n,r)=>{let o=Math.max(0,n.t*1e3/n.slow),a=Math.floor(o),c=n.film.events.find(l=>l.t>a&&l.t<=a+1);c&&(o=o<c.t?a:a+1),!(n.t<0)&&(t.set([n.x,n.z,o,n.size],r*4),e.set([n.row*se.frames,Math.min(1,(se.end-o)/20),n.kind,Z0(n.film,o)*n.size],r*4),i.set([n.lean[0],n.lean[1],n.wobble,n.phase],r*4))})}get flow(){return this.vel.w}run(t){this.g.begin();for(let e=0;e<t;e++)this.step();this.g.end()}};var Mo=.0545,So=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},Tr=3,el=8;var il=class{constructor(t,e,i){this.g=t,this.n=e,this.radix=e===512?8:4,this.z=t.pair(e,e,"rg32"),this.life=0,this.gain=1,this.long=Math.max(.0042,5*i),this.kicks=[],this.push=[],this.seed=0;let n=`const int N = ${e}; const float D = ${So(2*Mo/e)}, L = ${So(2*Mo)};`;this.fft=t.program("ripple-fft",`${n} uniform sampler2D uX; uniform int uSpan, uAlong; uniform float uSign; out vec4 o; void main() { const int R = ${this.radix}; ivec2 p = ivec2(gl_FragCoord.xy); int i = uAlong == 0 ? p.x : p.y, w = i % (uSpan * R), j = i / (uSpan * R) * uSpan + w % uSpan; float a = uSign * 6.283185307179586 * float(w) / float(uSpan * R); vec2 t = vec2(cos(a), sin(a)), c = vec2(1, 0), s = vec2(0);
  for (int r = 0; r < R; r++) { int q = j + r * (N / R); vec2 v = texelFetch(uX, uAlong == 0 ? ivec2(q, p.y) : ivec2(p.x, q), 0).xy; s += vec2(c.x * v.x - c.y * v.y, c.y * v.x + c.x * v.y); c = vec2(c.x * t.x - c.y * t.y, c.y * t.x + c.x * t.y); } o = vec4(s, 0, 0); }`),this.start=t.program("ripple-start",`${n} uniform sampler2D uZ, uTop; uniform vec4 uKick[${el}]; uniform float uDt, uCells, uSeed, uStir, uWall; out vec4 o; vec2 get(ivec2 c) { return texelFetch(uZ, clamp(c, ivec2(0), ivec2(N - 1)), 0).xy; } vec4 w4(float f) { return vec4(((-0.5 * f + 1.0) * f - 0.5) * f, (1.5 * f - 2.5) * f * f + 1.0, ((-1.5 * f + 2.0) * f + 0.5) * f, (0.5 * f - 0.5) * f * f); }
float hash(ivec3 q) { uvec3 v = uvec3(q + 4096) * uvec3(1597334677u, 3812015801u, 2798796415u); uint h = (v.x ^ v.y ^ v.z) * 1597334677u; h ^= h >> 15; h *= 2246822519u; h ^= h >> 13; return float(h & 0xffffffu) / 8388607.5 - 1.0; }
float bumps(vec2 p, int s) { ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); int t = int(uSeed); return mix(mix(hash(ivec3(i, t + s)), hash(ivec3(i + ivec2(1, 0), t + s)), f.x), mix(hash(ivec3(i + ivec2(0, 1), t + s)), hash(ivec3(i + 1, t + s)), f.x), f.y); }
void main() { vec2 uv = gl_FragCoord.xy / float(N), xz = (uv - 0.5) * L, a = textureLod(uTop, uv, 0.0).xz; float r = length(xz), in_ = 1.0 - smoothstep(uWall - 0.0016, uWall, r); o = vec4(0); if (in_ <= 0.0) return;
  vec2 q = (uv + a / uCells) * float(N) - 0.5, b = floor(q), f = q - b; vec4 X = w4(f.x), Y = w4(f.y); vec2 z = vec2(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) z += X[i] * Y[j] * get(ivec2(b) + ivec2(i - 1, j - 1));
  float e = 0.0045 / L; vec2 dx = textureLod(uTop, uv + vec2(e, 0), 0.0).xz - textureLod(uTop, uv - vec2(e, 0), 0.0).xz, dz = textureLod(uTop, uv + vec2(0, e), 0.0).xz - textureLod(uTop, uv - vec2(0, e), 0.0).xz; float shear = length(vec4(dx, dz)) * L / uCells / uDt / 0.009; /* 1/s, across 9 mm */ float eddy = 0.096 * 0.003 * 0.003 * shear * shear; /* mean square speed of the eddies about 3 mm across (m2/s2), from the shear that feeds them */
  z.y -= 1000.0 * min(eddy, 0.02) * uStir * (bumps(xz / 0.0017, 0) + 0.7 * bumps(xz / 0.0009 + 31.0, 7919));
  for (int i = 0; i < ${el}; i++) { vec4 k = uKick[i]; if (k.w == 0.0) continue; vec2 d = (xz - k.xy) / k.z; float s = dot(d, d); if (s < 12.0) z.x += k.w * (1.0 - s) * exp(-s); } /* pushed aside, not removed */
  o = vec4(z * in_, 0, 0); }`),this.wave=t.program("ripple-wave",`${n} uniform sampler2D uX; uniform vec4 uFrom[${Tr}], uForm[${Tr}]; uniform float uDt, uSt, uNu, uFilm, uLong; out vec4 o; vec2 mul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); } vec2 turn(float a) { return vec2(cos(a), sin(a)); } vec2 span(float x) { float h = 0.5 * x * uDt; return uDt * (abs(h) < 1e-3 ? 1.0 : sin(h) / h) * turn(h); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy), m = (ivec2(N) - c) % N, s = ivec2(c.x < N / 2 ? c.x : c.x - N, c.y < N / 2 ? c.y : c.y - N); vec2 kv = 6.283185307179586 / L * vec2(s); float k = length(kv); o = vec4(0); if (k < 1.0) return; vec2 a = texelFetch(uX, c, 0).xy, b = texelFetch(uX, m, 0).xy * vec2(1, -1), h = 0.5 * (a + b), d = 0.5 * (a - b), p = vec2(d.y, -d.x);
  float w = sqrt(k * (${So(si)} + uSt * k * k)), q = k / w; p *= q; vec2 u = mul(h + vec2(-p.y, p.x), turn(-w * uDt)), v = mul(h - vec2(-p.y, p.x), turn(w * uDt));
  float short_ = smoothstep(6.2832 / uLong * 0.75, 6.2832 / uLong * 1.35, k), fine = 1.0 - smoothstep(0.55, 0.85, k * D / 3.14159); // the solver carries the long ones; the shortest the points can hold stay out
  for (int i = 0; i < ${Tr}; i++) { vec4 f = uForm[i]; if (f.x == 0.0 && f.y == 0.0) continue; vec2 go = uFrom[i].zw; float V = length(go), z = k * f.z, si = dot(kv, go), c2 = V > 1e-5 ? 2.0 * (si / V / k) * (si / V / k) - 1.0 : 0.0; // pressure round an upright cylinder in a stream, V^2 (a^2 cos 2t / r^2 - a^4 / 2 r^4), and its transform
    float P = -6.2832 * f.z * f.z * (f.x * c2 * exp(-z * z / 8.0) * 0.5 + 0.5 * f.x * 0.5 * exp(-z * z / 6.0) + f.y * exp(-z * z / 4.0) * 0.5) * short_ / (D * D) * 1000.0; vec2 F0 = P * turn(-dot(kv, uFrom[i].xy + 0.5 * L - 0.5 * D)); vec2 gu = mul(turn(-w * uDt), span(w - si)), gv = mul(turn(w * uDt), span(-w - si)), fu = mul(F0, gu) * q, fv = mul(F0, gv) * q; u += vec2(fu.y, -fu.x); v += vec2(-fv.y, fv.x); }
  float die = exp(-(2.0 * uNu * k * k + uFilm * k * sqrt(uNu * w) * 0.35355) * uDt) * fine * mix(1.0, short_, min(1.0, 8.0 * uDt)); h = 0.5 * (u + v); vec2 t = 0.5 * (u - v); p = vec2(t.y, -t.x) / q; o = vec4(vec2(h.x - p.y, h.y + p.x) * die / float(N * N), 0, 0); }`)}kick(t,e,i,n){this.kicks.length<el&&this.kicks.push([t,e,Math.max(i,1.6*2*Mo/this.n),-n*1e3]),this.life=Math.max(this.life,.6)}press(t,e,i,n,r,o,a=0){this.push.length<Tr&&this.push.push([t,e,i,n,r,o,a]),(o>.02||a)&&(this.life=.9)}clear(){this.g.clear(this.z.r,this.z.w),this.life=0,this.kicks.length=this.push.length=0}step(t,{top:e,cells:i,sigma:n,rho:r,nu:o,film:a,stir:c}){let l=this.g,h=this.n,u=this.z;if(o>1e-4){this.kicks.length=this.push.length=0;return}if(c>.02&&(this.life=.9),this.life<=0){this.kicks.length=this.push.length=0;return}let f=this.uKick||=new Float32Array(4*el),d=this.uFrom||=new Float32Array(4*Tr),v=this.uForm||=new Float32Array(4*Tr);f.fill(0),d.fill(0),v.fill(0),this.kicks.forEach((g,p)=>f.set(g,p*4)),this.push.forEach(([g,p,m,_,A,x,E],w)=>{d.set([g,p,(m-g)/t,(_-p)/t],w*4),v.set([.6*x*this.gain,E*this.gain,A,0],w*4)}),this.kicks.length=this.push.length=0,this.seed=(this.seed+1)%4e3,l.run(this.start,u.w,{uZ:u.r,uTop:e,uKick:f,uDt:t,uCells:i,uSeed:this.seed,uStir:this.gain*Math.sqrt(.02*t),uWall:J.R-6e-4}),u.swap(),this._turn(-1),l.run(this.wave,u.w,{uX:u.r,uFrom:d,uForm:v,uDt:t,uSt:n/r,uNu:o,uFilm:a,uLong:this.long}),u.swap(),this._turn(1),this.life-=t,this.life<=0&&this.clear()}_turn(t){let e=this.g,i=this.z;for(let n of[0,1])for(let r=1;r<this.n;r*=this.radix)e.run(this.fft,i.w,{uX:i.r,uSpan:r,uAlong:n,uSign:t}),i.swap()}get on(){return this.life>0}},bd=`uniform sampler2D uRip; uniform float uRipOn; vec3 ripples(vec2 xz) { if (uRipOn < 0.5) return vec3(0); int n = textureSize(uRip, 0).x; vec2 q = (xz / ${So(2*Mo)} + 0.5) * float(n) - 0.5, b = floor(q), f = q - b, g = 1.0 - f; vec4 X = vec4(g.x * g.x * g.x, 4.0 - 6.0 * f.x * f.x + 3.0 * f.x * f.x * f.x, 4.0 - 6.0 * g.x * g.x + 3.0 * g.x * g.x * g.x, f.x * f.x * f.x) / 6.0, Y = vec4(g.y * g.y * g.y, 4.0 - 6.0 * f.y * f.y + 3.0 * f.y * f.y * f.y, 4.0 - 6.0 * g.y * g.y + 3.0 * g.y * g.y * g.y, f.y * f.y * f.y) / 6.0, dX = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, 1.0 + 2.0 * f.x - 3.0 * f.x * f.x, f.x * f.x) * 0.5, dY = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, 1.0 + 2.0 * f.y - 3.0 * f.y * f.y, f.y * f.y) * 0.5;
  vec3 s = vec3(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { float e = texelFetch(uRip, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(n - 1)), 0).x * 0.001; s += e * vec3(X[i] * Y[j], dX[i] * Y[j], X[i] * dY[j]); } s.yz *= float(n) / ${So(2*Mo)}; float l = length(s.yz); return s / (1.0 + max(0.0, l - 0.35)); /* no capillary wave is steeper than about 0.7: it curls and swallows a bubble instead */ }`;var ke=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},vn={w:.16,h:.24},$1={lite:20,low:24,medium:28,high:32,ultra:40},wu=(s,t)=>{let e=t*3/2;return`
const int ${s}N = ${t}, ${s}M = ${e}; ivec3 ${s}cell() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / ${t}; return ivec3(g.x - t.x * ${t}, t.y * 8 + t.x, g.y - t.y * ${t}); } ivec2 ${s}at(ivec3 c) { return ivec2(c.x + ${t} * (c.y & 7), c.z + ${t} * (c.y >> 3)); }
vec4 ${s}tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(${ke(t-.5)})); float y = clamp(q.y - 0.5, 0.0, ${ke(e-1.001)}), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(${ke(t*8)}, ${ke(t*Math.ceil(e/8))}); return mix(textureLod(t, (a + ${ke(t)} * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + ${ke(t)} * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }`},Rs=s=>1324.5*Math.exp(17.62*s/(243.12+s))/(s+273.15),Md=s=>Rs(s)*(4283.8/(243.12+s)**2-1/(s+273.15)),Ar=2.23,bu=.65,Mu=(s,t,e=18,i=bu)=>{let n=i*Rs(e)*(1-s)+Rs(t)*s,r=e+(t-e)*s,o=n-Rs(r);if(o<=0)return 0;let a=o/(1+Ar*Md(r)),c=r+Ar*a;return Math.max(0,a+(n-a-Rs(c))/(1+Ar*Md(c)))},Sd=`float holds(float T) { return 1324.5 * exp(17.62 * T / (243.12 + T)) / (T + 273.15); } float grows(float T) { float a = 243.12 + T; return holds(T) * (4283.8 / (a * a) - 1.0 / (T + 273.15)); }
float fogOf(float f, vec2 t) { float q = ${ke(bu)} * holds(t.y) * (1.0 - f) + holds(t.x) * f, T = mix(t.y, t.x, f), s = q - holds(T); if (s <= 0.0) return 0.0; float d = s / (1.0 + ${ke(Ar)} * grows(T)), U = T + ${ke(Ar)} * d; return max(0.0, d + (q - d - holds(U)) / (1.0 + ${ke(Ar)} * grows(U))); }`,Ed=`uniform sampler2D uDamp; uniform vec4 uDampN; float dampAt(vec3 p) { vec2 a = clamp((p.xz / ${ke(vn.w)} + 0.5) * uDampN.x, vec2(0.5), vec2(uDampN.x - 0.5)); float y = clamp(p.y / ${ke(vn.h)} * uDampN.y - 0.5, 0.0, uDampN.y - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125);
  return mix(textureLod(uDamp, (a + uDampN.x * vec2(j - 8.0 * r.x, r.x)) * uDampN.zw, 0.0).x, textureLod(uDamp, (a + uDampN.x * vec2(i - 8.0 * r.y, r.y)) * uDampN.zw, 0.0).x, y - j); }`,Y1={puffs:[.022,.6,.1,1.8],eddies:[.03,1.3,.7],keep:.28,turns:16,sharp:1,give:[3,.005],stirred:.3,tow:.002},nl=class{constructor(t,e){let i=this.n=$1[e]||32,n=i*3/2,r=Math.ceil(n/8),o=Math.ceil(2*n/8);this.g=t,this.time=0,this.idle=!0,this.size=[2*i,2*n,1/(2*i*8),1/(2*i*o)],this.vel=t.pair(i*8,i*r,"rgba16",!0),this.glide=t.tex(i*8,i*r,"rgba16",!0),this.curl=t.tex(i*8,i*r,"rgba16"),this.div=t.tex(i*8,i*r,"r16"),this.p=t.pair(i*8,i*r,"r16"),this.damp=t.pair(2*i*8,2*i*o,"r16",!0),this.try_=t.tex(2*i*8,2*i*o,"r16",!0);let a=vn.w/i,c=`const float H = ${ke(a)};`+wu("",i),l=ke(Be-Ut),h=26e-6,u="float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float bumps(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }",f=this.prog={};f.curl=t.program("air-curl",`${c} uniform sampler2D uV; out vec4 o; vec3 v(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).xyz; } void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); vec3 x = v(c + e.xyy) - v(c - e.xyy), y = v(c + e.yxy) - v(c - e.yxy), z = v(c + e.yyx) - v(c - e.yyx), w = vec3(y.z - z.y, z.x - x.z, x.y - y.x) / (2.0 * H); o = vec4(w, length(w)); }`),f.glide=t.program("air-glide",`${c} uniform sampler2D uV; uniform float uDt; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 p = vec3(c) + 0.5; o = tri(uV, p - uDt / H * tri(uV, p - 0.5 * uDt / H * texelFetch(uV, at(c), 0).xyz).xyz); }`),f.move=t.program("air-move",`${c}${u}${wu("f",2*i)} uniform sampler2D uV, uCurl, uTop, uGlide, uC; uniform vec3 uEddies; uniform float uDt, uTime, uLift, uKeep, uSharp; uniform vec4 uRod, uRodD, uRodV, uJug, uJugV, uFall; uniform vec2 uDraught; uniform float uTow; out vec4 o; vec4 v4(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0); } float w(ivec3 c) { return texelFetch(uCurl, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).w; }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 p = vec3(c) + 0.5, u = texelFetch(uV, at(c), 0).xyz, q = p - uDt / H * tri(uV, p - 0.5 * uDt / H * u).xyz; vec4 v = tri(uV, q); if (uSharp > 0.5) { /* what the look-up smeared is put back, as far as the cells round there allow (Selle 2008): a plume that is smeared rises slowly and stays as wide as the cup */ vec4 e = v + 0.5 * (texelFetch(uV, at(c), 0) - tri(uGlide, p + uDt / H * tri(uV, p + 0.5 * uDt / H * u).xyz)), lo = vec4(9.0), hi = vec4(-9.0); ivec3 b = ivec3(floor(q - 0.5)); for (int i = 0; i < 8; i++) { vec4 a = v4(b + ivec3(i & 1, i >> 1 & 1, i >> 2)); lo = min(lo, a); hi = max(hi, a); } v = clamp(e, lo, hi); } vec3 x = vec3((p.x / float(N) - 0.5) * ${ke(vn.w)}, p.y * H, (p.z / float(N) - 0.5) * ${ke(vn.w)}); float r = length(x.xz);
  v.w = ftri(uC, 2.0 * p).x; // the mean of the eight finer cells in this one
  const ivec2 e = ivec2(1, 0); v += min(0.15, uDt * ${ke(h)} / (H * H)) * (v4(c + e.xyy) + v4(c - e.xyy) + v4(c + e.yxy) + v4(c - e.yxy) + v4(c + e.yyx) + v4(c - e.yyx) - 6.0 * v4(c)); vec3 n = vec3(w(c + e.xyy) - w(c - e.xyy), w(c + e.yxy) - w(c - e.yxy), w(c + e.yyx) - w(c - e.yyx)); n /= length(n) + 1e-4; v.xyz += uDt * uKeep * H * cross(n, texelFetch(uCurl, at(c), 0).xyz);
  v.y += uDt * uLift * v.w; v.xz += (uDraught - v.xz) * uDt * 0.8 * smoothstep(0.05, 0.075, max(r, 0.35 * x.y)); v.xyz += uDt * uEddies.z * (vec3(bumps(x / uEddies.x + vec3(0, -uTime * uEddies.y, 0)), 0.5, bumps(x / uEddies.x + vec3(40.0, -uTime * uEddies.y, 7.0))) - 0.5) * smoothstep(0.0, 0.05, x.y) * min(1.0, 8.0 * v.w); // air is never still: eddies of the room, smaller than the cells
  if (uRod.w > 0.0) { vec3 a = x - uRod.xyz; float t = clamp(dot(a, uRodD.xyz), 0.0, 0.13), d = length(a - uRodD.xyz * t); v.xyz = mix(v.xyz, uRodV.xyz + cross(uRodV.w * uRodD.xyz, a), 0.85 * (1.0 - smoothstep(0.003, 0.011, d))); }
  if (uJug.w > 0.0) { float d = length(x - uJug.xyz) / uJug.w; v.xyz = mix(v.xyz, uJugV.xyz, 0.9 * (1.0 - smoothstep(0.75, 1.25, d))); }
  if (uFall.z > 0.0) { float d = length(x.xz - uFall.xy); v.y = mix(v.y, -0.6, uFall.z * (1.0 - smoothstep(0.002, 0.010, d)) * step(x.y, 0.066)); } // a stream drags air down with it
  if (c.y == 0) { if (r < ${ke(J.R)}) { vec2 s = textureLod(uTop, vec2(x.x, x.z) / 0.109 * vec2(1.0, 0.5) + vec2(0.5, 0.25), 0.0).xy; v.xz = mix(v.xz, uTow * s, 0.6); v.y = max(0.0, v.y); } }
  if (x.y < ${l} && r > ${ke(J.R-.001)} && r < ${ke(J.RIM_R+.0055)}) v.xyz = vec3(0); o = vec4(clamp(v.xyz, -1.5, 1.5), clamp(v.w, 0.0, 1.0)); }`),f.div=t.program("air-div",`${c} uniform sampler2D uV; out vec4 o; vec3 v(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).xyz; } void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); float low = c.y == 0 && length(vec2(c.xz) + 0.5 - 0.5 * float(N)) * H < 0.0585 ? -v(c).y : v(c - e.yxy).y; o.x = 0.5 * H * (v(c + e.xyy).x - v(c - e.xyy).x + v(c + e.yxy).y - low + v(c + e.yyx).z - v(c - e.yyx).z); }`);let d="uniform sampler2D uP; float near(ivec3 c, float me) { if (c.x < 0 || c.z < 0 || c.x >= N || c.z >= N || c.y >= M) return 0.0; if (c.y < 0) return length(vec2(c.xz) + 0.5 - 0.5 * float(N)) * H < 0.0585 ? me : 0.0; return texelFetch(uP, at(c), 0).x; }";f.press=t.program("air-press",`${c}${d} uniform sampler2D uDiv; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); float me = texelFetch(uP, at(c), 0).x; o.x = (near(c + e.xyy, me) + near(c - e.xyy, me) + near(c + e.yxy, me) + near(c - e.yxy, me) + near(c + e.yyx, me) + near(c - e.yyx, me) - texelFetch(uDiv, at(c), 0).x) / 6.0; }`),f.free=t.program("air-free",`${c}${d} uniform sampler2D uV; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); vec4 v = texelFetch(uV, at(c), 0); float me = texelFetch(uP, at(c), 0).x; v.xyz -= 0.5 / H * vec3(near(c + e.xyy, me) - near(c - e.xyy, me), near(c + e.yxy, me) - near(c - e.yxy, me), near(c + e.yyx, me) - near(c - e.yyx, me)); o = v; }`);let v=`${c}${wu("f",2*i)} uniform sampler2D uV, uC; uniform float uDt; vec3 back(vec3 p, float s) { vec3 a = tri(uV, 0.5 * p).xyz; return p - s * 2.0 * uDt / H * tri(uV, 0.5 * p - 0.5 * s * uDt / H * a).xyz; }`;f.guess=t.program("damp-guess",`${v} out vec4 o; void main() { ivec3 c = fcell(); o = vec4(0); if (c.y >= fM) return; vec3 q = back(vec3(c) + 0.5, 1.0), w = max(-q, q - vec3(fN, fM, fN)); o.x = max(w.x, w.z) > 0.0 ? 0.0 : ftri(uC, q).x; }`),f.carry=t.program("damp-carry",`${v}${u} uniform sampler2D uTry, uTop; uniform vec4 uPuffs; uniform vec3 uGive; uniform float uTime; out vec4 o; void main() { ivec3 c = fcell(); o = vec4(0); if (c.y >= fM) return; vec3 p = vec3(c) + 0.5, q = back(p, 1.0); float v = texelFetch(uTry, fat(c), 0).x + 0.5 * (texelFetch(uC, fat(c), 0).x - ftri(uTry, back(p, -1.0)).x);
  ivec3 b = ivec3(floor(q - 0.5)); float lo = 1.0, hi = 0.0; for (int i = 0; i < 8; i++) { float a = texelFetch(uC, fat(clamp(b + ivec3(i & 1, i >> 1 & 1, i >> 2), ivec3(0), ivec3(fN - 1, fM - 1, fN - 1))), 0).x; lo = min(lo, a); hi = max(hi, a); } v = clamp(v, lo, hi); { const ivec2 e = ivec2(1, 0); float s = -6.0 * texelFetch(uC, fat(c), 0).x; ivec3 top = ivec3(fN - 1, fM - 1, fN - 1); s += texelFetch(uC, fat(min(c + e.xyy, top)), 0).x + texelFetch(uC, fat(max(c - e.xyy, ivec3(0))), 0).x + texelFetch(uC, fat(min(c + e.yxy, top)), 0).x + texelFetch(uC, fat(max(c - e.yxy, ivec3(0))), 0).x + texelFetch(uC, fat(min(c + e.yyx, top)), 0).x + texelFetch(uC, fat(max(c - e.yyx, ivec3(0))), 0).x; v += min(0.15, uDt * ${ke(4*h)} / (H * H)) * s; } vec3 w = max(-q, q - vec3(fN, fM, fN)); if (max(w.x, w.z) > 0.0) v = 0.0;
  vec2 x = (p.xz / float(fN) - 0.5) * ${ke(vn.w)}; float y = p.y * 0.5 * H; if (y < 5.0 * uGive.y && length(x) < ${ke(J.R)}) { vec2 s = textureLod(uTop, x / 0.109 * vec2(1.0, 0.5) + vec2(0.5, 0.25), 0.0).xy; v += (1.0 - v) * min(1.0, uDt * uGive.x * exp(-y / uGive.y) * (uPuffs.z + uPuffs.w * bumps(vec3(x / uPuffs.x, uTime * uPuffs.y))) * (1.0 + uGive.z * min(1.0, length(s) * 3.0))); } /* a little more where the drink moves */ o.x = clamp(v, 0.0, 1.0); }`)}clear(){let t=this.g;t.begin(),t.clear(this.vel.r,this.vel.w,this.p.r,this.p.w,this.damp.r,this.damp.w),t.end(),this.idle=!0}step(t,{T:e,room:i=18,top:n,rod:r,jug:o,fall:a}){let c=this.g,l=this.prog,h=Y1;if(e<i+12){this.idle||this.clear();return}this.idle=!1,t=Math.min(t,.05),this.time+=t;let u=this.time,f=e-3,d=(f-i)/293+.6*(Rs(f)-Rs(i)*bu)/1200,v=[.02*Math.sin(u*.37)+.012*Math.sin(u*1.13+1),.016*Math.cos(u*.29+2)+.01*Math.sin(u*.91)];c.begin(),c.run(l.curl,this.curl,{uV:this.vel.r}),h.sharp&&c.run(l.glide,this.glide,{uV:this.vel.r,uDt:t}),c.run(l.move,this.vel.w,{uV:this.vel.r,uCurl:this.curl,uTop:n,uDt:t,uTime:u%500,uLift:9.81*d,uKeep:h.keep,uGlide:this.glide,uSharp:h.sharp,uTow:Math.min(1,h.tow*this.n/vn.w),uC:this.damp.r,uEddies:h.eddies,uDraught:v,uRod:r?[...r.a,1]:[0,0,0,0],uRodD:r?[...r.dir,0]:[0,1,0,0],uRodV:r?[...r.v,0]:[0,0,0,0],uJug:o?[...o.at,o.r]:[0,0,0,0],uJugV:o?[...o.v,0]:[0,0,0,0],uFall:a?[...a,0]:[0,0,0,0]}),this.vel.swap(),c.run(l.div,this.div,{uV:this.vel.r});for(let g=0;g<h.turns;g++)c.run(l.press,this.p.w,{uP:this.p.r,uDiv:this.div}),this.p.swap();c.run(l.free,this.vel.w,{uV:this.vel.r,uP:this.p.r}),this.vel.swap(),c.run(l.guess,this.try_,{uV:this.vel.r,uC:this.damp.r,uDt:t}),c.run(l.carry,this.damp.w,{uV:this.vel.r,uC:this.damp.r,uTry:this.try_,uTop:n,uPuffs:h.puffs,uGive:[...h.give,h.stirred],uDt:t,uTime:u%500}),this.damp.swap(),c.end()}};var j1={lite:{rip:0,n:160,l:32,map:224,glow:40,gl:12,skin:192},low:{rip:256,n:192,l:40,map:256,glow:48,gl:16,skin:256},medium:{rip:256,n:256,l:48,map:384,glow:56,gl:24,skin:384},high:{rip:256,n:384,l:72,map:512,glow:64,gl:32,skin:512},ultra:{rip:512,n:512,l:88,map:768,glow:80,gl:40,skin:768}},ie=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},Td=.058,Ad=2.2,K1=4e-8,gn=64,Su=1024,xn=6,Z1=[.72,1.45,.86,1.18],Rr=`
uniform vec4 uDyeN; const float DYE_HALF = ${ie(re)};
float layerOf(vec4 P, float d) { return P.y * log(1.0 + max(d, 0.0) * P.w) / P.z; }
float depthOf(vec4 P, float l) { return (exp(P.z * l / P.y) - 1.0) / P.w; }
vec2 tileOf(vec4 P, float j, vec2 q) { float row = floor((j + 0.5) / 8.0); return (q + vec2(j - 8.0 * row, row) * P.x) / vec2(8.0 * P.x, ceil((P.y - 0.5) / 8.0) * P.x); }
vec2 cellOf(vec4 P, vec2 xz) { return clamp((xz / DYE_HALF * 0.5 + 0.5) * P.x, vec2(0.5), vec2(P.x - 0.5)); }
float slotOf(vec4 P, float d) { return clamp(layerOf(P, d) - 0.5, 0.0, P.y - 1.001); }
`,Cr=`
#define layered(S_, P_, XZ_, D_) mix(textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)), cellOf(P_, XZ_)), 0.0), textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)) + 1.0, cellOf(P_, XZ_)), 0.0), fract(slotOf(P_, D_)))
#define dyeAt(S_, XZ_, D_) layered(S_, uDyeN, XZ_, D_)
`,Eo=`
uniform vec4 uBaseA, uBaseS, uPourA, uPourS;
vec4 absorbs(float c) { return mix(uBaseA, uPourA, c); }
vec4 scatters(float c) { return mix(uBaseS, uPourS, c); }
`,J1=new Float32Array(24),Q1={uIceN:0,uIceAt:new Float32Array(4*Ee),uIceQ:new Float32Array(4*Ee),uIceR:new Float32Array(Ee)},To=class{constructor(t,{tier:e="high",liquid:i,film:n=1,spread:r=Ad,lazy:o=!1,...a}){let c=wd[e],l=this.D=j1[e];this.tier=e;let h=this.g=new Jc(t);this.flow=new tl(h,{...c,cup:{R:J.R,RIM_R:J.RIM_R,INNER_H:J.INNER_H,depth:J.DEPTH,floorY:J.FLOOR_Y,innerRadius:vi},liquid:i,film:n,lazy:o,...a});let{N:u,M:f}=this.flow,d=u*8,v=u*Math.ceil(f/8);this.dye=h.pair(l.n*8,l.n*Math.ceil(l.l/8),"r16",!0),this.path=h.pair(d,v,"rgba16",!0),this.top=h.tex(u,u,"rgba16",!0),this.slope=h.tex(u,u,"rgba16",!0),this.mix=h.pair(d,v,"rgba16",!0),this.even=h.pair(1,1,"rgba32",!1),this.map=h.tex(l.map,l.map,h.linear32?"rgba32":"rgba16",!0),this.drift=h.tex(gn,2*gn,"rgba32"),this.even2=h.tex(u,u,"rg32"),this.dents=h.tex(l.map,l.map,"rgba16",!0),this.list=h.tex(64,Su/64,"rgba32"),this.listed=new Float32Array(Su*4),this.floats=0;{let g=l.glow,p=l.gl,m=g*8,_=g*Math.ceil(p/8);this.uGlowN=[g,p,3.6,(Math.exp(3.6)-1)/Td],this.thin=h.tex(m,_,"r16",!0),this.load=h.tex(g,g,"r16",!0),this.beam=h.tex(m,_,"rgba16",!0),this.phi=h.pair(m,_,"rgba16",!0),this.glow=h.tex(m,_,"rgba16",!0),this.turn=0}this.skin=h.pair(l.skin,l.skin,"r16",!0),this.rip=l.rip?new il(h,l.rip,this.flow.h):null,this.pressed={},this.wall=new Xc(h,l.n<200?256:512,this.flow.h,`${Rr}${Cr}`),this.steam=new nl(h,e),this.optics={uBaseA:[.87,.29,.147,.076],uBaseS:[.0038,.0035,.0034,.0031],uPourA:[.0579,.0295,.0215,.016],uPourS:[6.87,5.86,5.44,5.07],uSunIn:[0,1,0],uWallLoss:.04,uSide:0},this.sums=[];for(let g=l.n/4;g>1;)g=Math.ceil(g/4),this.sums.push(h.tex(g,g,"rg32"));this.columns=h.tex(l.n/4,l.n/4,"rg32"),this.weight=[0,0],this.heatPull=0,this.spread=r,this.near=new Float32Array(8*gn*gn),this.sources=[],this.cream=0,this.time=0,this.activity=0,this._programs(),o||this.reset()}set spread(t){let e=this.D;this.uDyeN=[e.n,e.l,t,(Math.exp(t)-1)/Td]}_programs(){let{N:t,M:e,h:i,Y0:n}=this.flow,r=this.g,o=this.D,a=this.p={},c=`const int N = ${t}, M = ${e}; const float H = ${ie(i)}, Y0 = ${ie(n)}, X0 = ${ie(-re)}, FLOOR = ${ie(J.FLOOR_Y)};
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); } ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
`,l=`const int D = ${o.n}, L = ${o.l};
${Rr}${Cr}`;a.path=r.program("path",`${c} uniform sampler2D uV, uS, uWall, uWas; uniform float uDt, uMore, uThins, uNu, uClock, uGusts; out vec4 o; float E, own;
// Eddies too small for the grid. How fast they turn follows from how hard the flow shears them (Smagorinsky 1963; the grid loses what is smaller than about three cells); thick liquid has none. They carry cream only
vec3 dice3(ivec3 c) { uint h = uint(c.x + 4096) * 374761393u + uint(c.y + 4096) * 668265263u + uint(c.z + 4096) * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; h ^= h >> 16; return vec3(h & 1023u, (h >> 10) & 1023u, (h >> 20) & 1023u) / 1023.0; }
vec3 turnAt(ivec3 c) { vec3 h = dice3(c); return cos(6.2831853 * h + uClock * (9.0 + 8.0 * h.yzx)); }
vec3 eddy(vec3 p) { // the curl of smooth random numbers: it neither gathers nor thins. 1.15 is its mean strength
  ivec3 i = ivec3(floor(p)); vec3 f = fract(p), u = f * f * (3.0 - 2.0 * f), w = 6.0 * f * (1.0 - f); const ivec2 e = ivec2(1, 0);
  vec3 a = turnAt(i), b = turnAt(i + e.xyy), c = turnAt(i + e.yxy), d = turnAt(i + e.xxy), k = turnAt(i + e.yyx), l = turnAt(i + e.xyx), m = turnAt(i + e.yxx), n = turnAt(i + 1);
  vec3 x = w.x * mix(mix(b - a, d - c, u.y), mix(l - k, n - m, u.y), u.z), y = w.y * mix(mix(c - a, d - b, u.x), mix(m - k, n - l, u.x), u.z), z = w.z * mix(mix(k - a, l - b, u.x), mix(m - c, n - d, u.x), u.y); return vec3(y.z - z.y, z.x - x.z, x.y - y.x) / 1.15; }
vec3 gust(vec3 p, float sd) {
  vec3 x = (tri(uV, p + vec3(1, 0, 0)).xyz - tri(uV, p - vec3(1, 0, 0)).xyz), y = (tri(uV, p + vec3(0, 1, 0)).xyz - tri(uV, p - vec3(0, 1, 0)).xyz), z = (tri(uV, p + vec3(0, 0, 1)).xyz - tri(uV, p - vec3(0, 0, 1)).xyz);
  vec3 g = vec3(x.y + y.x, x.z + z.x, y.z + z.y); float S = sqrt(2.0 * (x.x * x.x + y.y * y.y + z.z * z.z) + dot(g, g)) / (2.0 * H), fast = 0.8 * H * S /* m/s */, go_ = fast * uGusts * smoothstep(20.0, 150.0, fast * 3.0 * H / uNu) * smoothstep(0.3, -2.0, sd); if (go_ * uDt < 0.01 * H) return vec3(0.0);
  vec3 v = 0.78 * eddy(p / 2.6) + 0.62 * eddy(p / 1.3 + 17.0); v.y *= smoothstep(0.0, 2.5, E - p.y); /* none through the surface */ return v * min(go_ * uDt / H, 1.2); }
// Where the surface spreads, the liquid right under it gets thinner. The solver carries its rise and fall on unchanged past the last cell; here it follows from what flows out sideways, or cream that comes up would grow as it spreads
vec3 go(vec3 p) { vec3 v = vel(uV, p); float b = E - 1.0; if (own <= 0.0 || p.y <= b) return v; vec3 m = vec3(p.x, min(0.5 * (p.y + b), E - 0.5), p.z), a = tri(uV, m).xyz; float out_ = tri(uV, m + vec3(1, 0, 0)).x - a.x + tri(uV, m + vec3(0, 0, 1)).z - a.z; v.y = mix(v.y, tri(uV, vec3(p.x, b + 0.5, p.z)).y - (p.y - b) * out_, own); return v; }
void main() { ivec3 c = cell(); o = vec4(0); E = texelFetch(uS, c.xz, 0).x; float sd = texelFetch(uWall, at(c), 0).w; if (c.y >= M || sd > 3.0 || float(c.y) > E + 2.5) return; own = E > 2.0 ? uThins * smoothstep(0.0, -1.5, sd) : 0.0; vec3 p = vec3(c) + 0.5, q = p; float s = uDt / H / 3.0; for (int i = 0; i < 3; i++) q -= s * go(q - 0.5 * s * go(q)); if (uGusts > 0.0) q -= gust(p, sd); o = vec4(q - p, 0); if (uMore > 0.5) o.xyz += tri(uWas, q).xyz; }`),a.top=r.program("top",`${c} uniform sampler2D uX, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = e(c); o0 = vec4(tri(uX, vec3(gl_FragCoord.x, E, gl_FragCoord.y)).xyz, 0); o1 = vec4(E - ${ie(this.flow.E0)}, 0.5 * (e(c + ivec2(1, 0)) - e(c - ivec2(1, 0))), 0.5 * (e(c + ivec2(0, 1)) - e(c - ivec2(0, 1))), 0); }`),a.dye=r.program("dye",`${c}${l}${dn} uniform sampler2D uX, uTop, uSlope, uC, uEven; uniform vec4 uSrc[${xn}], uSrc2[${xn}]; out vec4 o;
// Cream does not go in evenly: the stream rolls up the coffee around it, and a drop's crater folds it in, in lumps a millimetre or two wide (Papanicolaou and List 1988: about a quarter up and down, more toward the edge)
float dice(ivec3 c) { uint h = uint(c.x + 4096) * 374761393u + uint(c.y + 4096) * 668265263u + uint(c.z + 4096) * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; return float((h ^ (h >> 16)) & 65535u) / 65535.0; }
float lumps(vec3 p) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p); f *= f * (3.0 - 2.0 * f); vec4 a = vec4(dice(i), dice(i + ivec3(1, 0, 0)), dice(i + ivec3(0, 1, 0)), dice(i + ivec3(1, 1, 0))), b = vec4(dice(i + ivec3(0, 0, 1)), dice(i + ivec3(1, 0, 1)), dice(i + ivec3(0, 1, 1)), dice(i + 1)); a = mix(a, b, f.z); a.xy = mix(a.xz, a.yw, f.x); return mix(a.x, a.y, f.y) * 2.0 - 1.0; } // from -1 to 1
uniform float uClock; float flat_, arm_; uniform float uFade; // the last look-up drawn with straight lines, and the mean a cell and a half away
float look(float j, vec2 q) { q = clamp(q, vec2(0.5), vec2(uDyeN.x - 0.5)); vec2 b = floor(q - 0.5) + 0.5, f = q - b, f2 = f * f, f3 = f2 * f, w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, s = w1 + w2, m = b + w2 / s, a = b - 1.0, z = b + 2.0; vec2 lim = vec2(uDyeN.x - 0.5); a = clamp(a, vec2(0.5), lim); z = clamp(z, vec2(0.5), lim); m = clamp(m, vec2(0.5), lim);
  float k0 = s.x * w0.y, k1 = w0.x * s.y, k2 = s.x * s.y, k3 = w3.x * s.y, k4 = s.x * w3.y; float mid = textureLod(uC, tileOf(uDyeN, j, m), 0.0).x; vec4 e = vec4(textureLod(uC, tileOf(uDyeN, j, vec2(m.x, a.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(a.x, m.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(z.x, m.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(m.x, z.y)), 0.0).x); arm_ = dot(e, vec4(0.25)); float v = (dot(vec4(k0, k1, k3, k4), e) + k2 * mid) / (k0 + k1 + k2 + k3 + k4);
  ivec2 t = ivec2(b - 0.5) + ivec2(int(j) & 7, int(j) >> 3) * D, u = min(ivec2(b + 0.5), ivec2(D - 1)) + ivec2(int(j) & 7, int(j) >> 3) * D; float p = texelFetch(uC, t, 0).x, r = texelFetch(uC, ivec2(u.x, t.y), 0).x, x = texelFetch(uC, ivec2(t.x, u.y), 0).x, y = texelFetch(uC, u, 0).x; flat_ = mix(mix(p, r, f.x), mix(x, y, f.x), f.y); return clamp(v, min(min(p, r), min(x, y)), max(max(p, r), max(x, y))); }
void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / D; int l = t.y * 8 + t.x; o = vec4(0); if (l >= L) return; vec2 q = vec2(g - t * D) + 0.5; float d = depthOf(uDyeN, float(l) + 0.5); vec2 xz = (q / uDyeN.x * 2.0 - 1.0) * DYE_HALF, uv = q / uDyeN.x; vec4 S = textureLod(uSlope, uv, 0.0); float E = S.x + ${ie(this.flow.E0)}, y = Y0 + E * H - d - FLOOR, r = length(xz);
  // outside the wall the volume repeats what is just inside, so that nothing false bleeds in
  float R = cupInnerRadius(max(y, 0.0008)) - 0.0002; if (r > R + 0.004) return; vec2 in_ = r > R ? xz * R / r : xz; vec3 p = vec3((in_.x - X0) / H, max(E - d / H, (FLOOR + 0.0003 - Y0) / H), (in_.y - X0) / H), a = tri(uX, p).xyz, s = textureLod(uTop, uv, 0.0).xyz; vec2 e = p.xz + a.xz; float dd = d + H * (s.y - a.y + dot(S.yz, a.xz - s.xz)), k = slotOf(uDyeN, dd), j = floor(k);
  vec2 c = clamp((e * H + X0) / DYE_HALF * 0.5 + 0.5, 0.0, 1.0) * uDyeN.x; float f = k - j, f2 = f * f, f3 = f2 * f; float A = look(j, c), even = flat_, far = arm_, B = look(j + 1.0, c), v = clamp((1.5 * f3 - 2.5 * f2 + 1.0) * A + (0.5 * f + 2.0 * f2 - 1.5 * f3) * B + (f2 - 0.5 * (f3 + f)) * textureLod(uC, tileOf(uDyeN, max(j - 1.0, 0.0), c), 0.0).x + 0.5 * (f3 - f2) * textureLod(uC, tileOf(uDyeN, min(j + 2.0, uDyeN.y - 1.0), c), 0.0).x, min(A, B), max(A, B)); vec4 bal = texelFetch(uEven, ivec2(0), 0); even = mix(even, flat_, f); v -= even; v = even + v * (1.0 - max(0.0, v > 0.0 ? bal.z : -bal.z)); v += bal.x * v;
  // A sharp look-up would dip below nothing beside a thread of cream. Those dips are cut off, but the peaks that belong to them are not, so every look-up made cream: half as much again in three seconds. The peaks (or, in cream, the dips) give up just as much as keeps the amount (bal.z)
  v = mix(v, mix(far, arm_, f), uFade); // cream spreads by itself, slowly
  for (int i = 0; i < ${xn}; i++) if (uSrc[i].w > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, d - uSrc[i].y, xz.y - uSrc[i].z); float lump = 0.7 * lumps(vec3(xz.x, z.y * 0.6 - 0.9 * uClock, xz.y) / 0.0017) + 0.5 * lumps(vec3(xz.y, z.y * 0.6 - 0.7 * uClock, xz.x) / 0.0008); z.y = max(abs(z.y) - uSrc2[i].x, 0.0) * uSrc2[i].w; z *= 1.0 + 0.3 * lump; float w = abs(uSrc2[i].z - 1.0) < 0.5 ? exp(-dot(z, z) / (uSrc[i].w * uSrc[i].w)) : 1.0 - smoothstep(uSrc[i].w - 0.0002, uSrc[i].w + 0.0002, length(z)); v = max(v, w * clamp(1.0 - 0.45 * max(0.0, lump + 0.1), 0.0, 1.0) * uSrc2[i].y * (uSrc2[i].z > 1.5 ? texelFetch(uEven, ivec2(0), 0).y : 1.0)); } // coffee that the stream draws in thins it: y tells how much
  o = vec4(clamp(v, 0.0, 1.0), 0, 0, 0); }`),a.mix=r.program("mix",`${c}${l} uniform sampler2D uC, uS, uX, uT, uWall; uniform vec4 uHeat; uniform vec4 uSrc[${xn}], uSrc2[${xn}]; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 1.5) return; float E = texelFetch(uS, c.xz, 0).x; vec3 p = vec3(c) + 0.5; if (p.y > E + 2.0) return; vec2 xz = p.xz * H + X0; float d = max((E - p.y) * H, 0.0); float s = 0.0; for (int i = 0; i < 4; i++) s += 0.25 * dyeAt(uC, xz + (vec2(i & 1, i >> 1) - 0.5) * 0.5 * H, max(0.0, d + (float(i == 1 || i == 2) - 0.5) * 0.5 * H)).x;
  float T = tri(uT, p + tri(uX, p).xyz).z; for (int i = 0; i < ${xn}; i++) if (uSrc[i].w > 0.0 && uSrc2[i].y > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, max(abs(d - uSrc[i].y) - uSrc2[i].x, 0.0), xz.y - uSrc[i].z); T = mix(T, uHeat.x, clamp(1.5 - length(z) / uSrc[i].w, 0.0, 1.0)); }
  if (p.y > E - 1.0) T -= uHeat.y; o = vec4(s, 0, T, 0); }`),a.columns=r.program("columns",`${c}${l}${dn} uniform sampler2D uC, uSlope; out vec4 o; void main() { vec2 uv = gl_FragCoord.xy / float(D / 4), xz = (uv * 2.0 - 1.0) * DYE_HALF; float E = textureLod(uSlope, uv, 0.0).x + ${ie(this.flow.E0)}, y = Y0 + E * H - FLOOR, r = length(xz), s = 0.0; for (int l = 0; l < L; l++) { float a = depthOf(uDyeN, float(l)), b = depthOf(uDyeN, float(l) + 1.0); if (cupInnerRadius(max(0.0, y - 0.5 * (a + b))) < r || y < a) break; float t = 0.0; for (int i = 0; i < 4; i++) t += textureLod(uC, tileOf(uDyeN, float(l), uv * uDyeN.x + 2.0 * vec2(i & 1, i >> 1) - 1.0), 0.0).x; s += (min(b, y) - a) * 0.25 * t; } o = vec4(s * 1000.0, 0, 0, 0); }`),a.sum=r.program("sum","uniform sampler2D uX; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); vec2 s = vec2(0); for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x < z.x && q.y < z.y) s += texelFetch(uX, q, 0).xy; } o = vec4(s, 0, 0); }"),a.even=r.program("even","uniform sampler2D uX, uWas; uniform float uWant, uUnit, uTicks; out vec4 o; void main() { float have = texelFetch(uX, ivec2(0), 0).x * uUnit, s = (have - uWant) / max(uWant, 0.05), sum = clamp(texelFetch(uWas, ivec2(0), 0).w + 0.6 * uTicks * s, -1.0, 1.0); o = vec4(-clamp(0.15 * uTicks * sign(s) * max(abs(s) - 0.006, 0.0), -0.01, 0.01), clamp(1.0 - 14.0 * (have - uWant) / max(uWant, 1.0), 0.3, 1.0), uTicks > 0.0 ? clamp(sum + 8.0 * s, -1.0, 1.0) : 0.0, sum); }"),a.coef=r.program("coef",`${c} uniform sampler2D uS; out vec4 o; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x - ${ie(this.flow.E0)}; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); const float W[5] = float[5](-0.1041667, 0.25, 0.7083333, 0.25, -0.1041667); float m = 0.0; for (int j = 0; j < 5; j++) for (int i = 0; i < 5; i++) m += W[i] * W[j] * e(c + ivec2(i - 2, j - 2)); o = vec4(m, texelFetch(uS, c, 0).y, 0, 0); }`),a.map=r.program("map",`${c}${As}${bd}${ad}${br} uniform sampler2D uE, uDents; uniform float uDented; uniform vec4 uRise, uPin, uHeap[6]; out vec4 o; void main() { vec2 xz = (gl_FragCoord.xy / float(${o.map}) - 0.5) * ${ie(2.06*J.R)}, q = (xz - X0) / H - 0.5, b = floor(q), f = q - b, g = 1.0 - f; vec4 X = vec4(g.x * g.x * g.x, 4.0 - 6.0 * f.x * f.x + 3.0 * f.x * f.x * f.x, 4.0 - 6.0 * g.x * g.x + 3.0 * g.x * g.x * g.x, f.x * f.x * f.x) / 6.0, Y = vec4(g.y * g.y * g.y, 4.0 - 6.0 * f.y * f.y + 3.0 * f.y * f.y * f.y, 4.0 - 6.0 * g.y * g.y + 3.0 * g.y * g.y * g.y, f.y * f.y * f.y) / 6.0, dX = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, 1.0 + 2.0 * f.x - 3.0 * f.x * f.x, f.x * f.x) * 0.5, dY = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, 1.0 + 2.0 * f.y - 3.0 * f.y * f.y, f.y * f.y) * 0.5; vec3 s = vec3(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; s += e * vec3(X[i] * Y[j], dX[i] * Y[j], X[i] * dY[j]); }
  // around a drop, the exact curve: laid on the level the liquid has there
  for (int i = 0; i < HITS; i++) { if (uHit[i].w <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 t = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (dropRing(i, q) < 0.5) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; t += h * d; } if (n < 1.0) continue; m /= n; t = n > 11.0 ? t / 6.0 / R : vec2(0); float z = dropHeight(i, r), l = 0.00012, dz = (dropHeight(i, r + l) - dropHeight(i, max(0.0, r - l))) / (r < l ? r + l : 2.0 * l); s = mix(s, vec3(m + dot(t, e) + z / H, t * H + e / max(r, 1e-5) * dz), w); }
  vec3 fine = ripples(xz); for (int i = 0; i < HITS; i++) if (uHit[i].w > 0.0) fine *= 1.0 - dropShare(i, length(xz - uHit[i].xy)); s += vec3(fine.x / H, fine.yz); for (int i = 0; i < 6; i++) if (uHeap[i].z > 1e-5) { vec2 e = xz - uHeap[i].xy; float w = uHeap[i].w * uHeap[i].w, k = uHeap[i].z * exp(-dot(e, e) / w); s += vec3(k / H, -2.0 * k / w * e); }
  // surface tension pulls the edge of the liquid up the wall
  float r = length(xz), w = max(0.0, uRise.y - r); vec2 n = xz / max(r, 1e-5); // how high its edge stands is kept in wall.js
  float c = edgeAt(n) * exp(-w / uRise.z); vec2 g_ = s.yz + n * c / uRise.z;
  if (uPin.w > 0.0) { vec2 e = xz - uPin.xy; float d = max(length(e), 1e-5), q = 0.75 * uRise.x * uPin.w * exp(-max(0.0, d - uPin.z) / 0.0014); c += q; if (d > uPin.z) g_ -= e / d * q / 0.0014; }
  for (int i = 0; i < ${Ee}; i++) if (i < uIceN) { vec3 p = vec3(xz.x, s.x * H, xz.y); float d = iceFar(i, p), e = 0.0002; if (d < 0.012) { float q = 0.0011 * exp(-max(d, 0.0) / 0.0021); c += mix(-0.0015, q, smoothstep(-0.0016, 0.0, d)); /* inside the ice there is no drink: its level is kept low there, or the coarse mesh would show through the top of the cube */ if (d > -0.0015) /* it goes on under the edge of the ice: a surface that turned flat right there would mirror the whole sky again in a line one pixel wide */ g_ -= vec2(iceFar(i, p + vec3(e, 0, 0)) - d, iceFar(i, p + vec3(0, 0, e)) - d) / e * q / 0.0021; } } /* water climbs the side of ice, too */
  o = vec4((s.x * H + c) * 1000.0, g_, 0.0); if (uDented > 0.5) { vec3 e = texelFetch(uDents, ivec2(gl_FragCoord.xy), 0).xyz; float k = exp(-max(e.x, 0.0) / 0.4); o.xyz += vec3(0.4 * (1.0 - k), k * e.yz); } /* in a crowd it rises no higher than a film's height */ }`),a.dent=r.program("dent","in vec2 vP; flat in vec2 vA; out vec4 o; void main() { float l = max(length(vP), 1e-6), d = l - vA.x, e = vA.y * exp(-max(d, 0.0) / 0.0015); o = vec4(e * 1000.0, d > 0.0 ? -vP / l * e / 0.0015 : vec2(0.0), 0.0); }",`uniform sampler2D uList; out vec2 vP; flat out vec2 vA; void main() { /* vA: radius, height */
  vec4 q = texelFetch(uList, ivec2(gl_InstanceID & 63, gl_InstanceID >> 6), 0); vA = q.zw; vP = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0) * (vA.x + 0.006); gl_Position = vec4((q.xy + vP) / ${ie(1.03*J.R)}, 0.0, 1.0); }`),a.skin=r.program("skin",`${c} uniform sampler2D uSkin, uTop; uniform float uDt, uMist; out vec4 o; void main() { vec2 uv = gl_FragCoord.xy / ${ie(o.skin)}, a = textureLod(uTop, uv, 0.0).xz; float v = textureLod(uSkin, uv + a / float(N), 0.0).x, speed = length(a) * H / uDt; o = vec4(v + (uMist * exp(-speed * 14.0) - v) * min(1.0, uDt * (0.35 + 20.0 * speed)), 0, 0, 0); }`);let h=`const int GN = ${o.glow}, GL = ${o.gl}; uniform vec4 uGlowN; ivec3 gcell() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / GN; return ivec3(g.x - t.x * GN, t.y * 8 + t.x, g.y - t.y * GN); } ivec2 gat(ivec3 c) { return ivec2(c.x + GN * (c.y & 7), c.z + GN * (c.y >> 3)); } vec2 gxz(ivec3 c) { return ((vec2(c.xz) + 0.5) / float(GN) * 2.0 - 1.0) * DYE_HALF; }`;a.thin=r.program("thin",`${c}${l}${h} uniform sampler2D uC; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c); float s = 0.0, w = 2.0 * DYE_HALF / float(GN); for (int j = 0; j < 2; j++) { float d = depthOf(uGlowN, float(c.y) + 0.25 + 0.5 * float(j)); for (int i = 0; i < 9; i++) s += dyeAt(uC, xz + w * vec2(i % 3 - 1, i / 3 - 1) / 3.0, d).x; } o = vec4(s / 18.0, 0, 0, 0); }`),a.load=r.program("load",`${c}${l}${h}${dn} uniform sampler2D uThin; out vec4 o; void main() { ivec2 p = ivec2(gl_FragCoord.xy); float r = length(gxz(ivec3(p.x, 0, p.y))), far = 0.0, s = 0.0, low = 0.0; for (int j = 0; j < GL; j++) { float a = depthOf(uGlowN, float(j)), b = depthOf(uGlowN, float(j + 1)); if (0.5 * (a + b) > ${ie(J.DEPTH)} || r > cupInnerRadius(${ie(J.DEPTH)} - 0.5 * (a + b))) break; low = texelFetch(uThin, gat(ivec3(p.x, j, p.y)), 0).x; s += low * (b - a) * 1000.0; far = b * 1000.0; } o = vec4(max(s - low * far, 0.0), 0, 0, 0); /* what floats on top, over and above what is stirred in down to the floor */ }`),a.beam=r.program("beam",`${c}${l}${h}${Eo}${dn} uniform sampler2D uThin, uLit; uniform vec3 uSunIn; uniform float uSide; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c), lean = uSunIn.xz / uSunIn.y; float l = float(c.y), d = depthOf(uGlowN, l + 0.5), top = depthOf(uGlowN, l), a = 0.0; vec4 tau = vec4(0), sky = vec4(0); /* along the sun's path; the light of the room comes from all sides, in a cone that the surface narrows */
  if (c.y > 0) for (int i = 0; i < 6; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 6.0), m = 0.5 * (a + b); float q = layered(uThin, uGlowN, xz + lean * (d - m), m).x; tau += (absorbs(q) + scatters(q)) * (b - a) * 1000.0 * (uSide > 0.5 ? step(length(xz + lean * (d - m)), cupInnerRadius(max(0.0, ${ie(J.DEPTH)} - m)) + 0.0005) : 1.0) /* sun that comes in through the side of a glass cup starts at the wall */; a = b; }
  for (int j = 0; j < 4; j++) { vec2 g = 0.55 * vec2(j == 0 ? 0.92 : j == 1 ? -0.92 : j == 2 ? 0.39 : -0.39, j == 0 ? 0.39 : j == 1 ? -0.39 : j == 2 ? -0.92 : 0.92), e = xz + g * d; vec4 t = vec4(0); a = 0.0; e *= min(1.0, ${ie(J.R-.001)} / max(length(e), 1e-4)); if (c.y > 0) for (int i = 0; i < 4; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 4.0), m = 0.5 * (a + b); float z = layered(uThin, uGlowN, mix(e, xz, m / d), m).x; t += (absorbs(z) + scatters(z)) * (b - a) * 1000.0; a = b; } sky += 0.25 * textureLod(uLit, e / DYE_HALF * 0.5 + 0.5, 0.0).y * exp(-1.25 * t); }
  vec2 in_ = xz + lean * d, L = textureLod(uLit, in_ / DYE_HALF * 0.5 + 0.5, 0.0).xy * max(uSide, 1.0 - smoothstep(${ie(J.R-.001)}, ${ie(J.R+.001)}, length(in_))); float h = texelFetch(uThin, gat(c), 0).x; vec4 own = max((absorbs(h) + scatters(h)) * (depthOf(uGlowN, l + 1.0) - top) * 1000.0, 1e-3), s1 = own / uSunIn.y, s2 = 1.25 * own;
  o = L.x / uSunIn.y * exp(-tau / uSunIn.y) * (1.0 - exp(-s1)) / s1 + 1.2 * sky * (1.0 - exp(-s2)) / s2; /* the mean over the layer, so that thick layers on small machines come out as bright as thin ones */ }`),a.phi=r.program("phi",`${c}${l}${h}${Eo}${dn} uniform sampler2D uThin, uBeam, uPhi; uniform float uOmega, uWallLoss, uFill; out vec4 o; const float W = ${ie(2e3*re/o.glow)};
bool in_(ivec3 c) { return c.x >= 0 && c.z >= 0 && c.y >= 0 && c.x < GN && c.z < GN && c.y < GL && length(gxz(c)) < cupInnerRadius(max(0.0, ${ie(J.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) + 0.0004; } vec4 st(ivec3 c) { float m = texelFetch(uThin, gat(c), 0).x; return max(absorbs(m) + scatters(m), 0.02); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; if (!in_(c)) { float n = 0.0; for (int i = 0; i < 5; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.x < 0 || q.z < 0 || q.y < 0 || q.x >= GN || q.z >= GN) continue; vec4 v = texelFetch(uPhi, gat(q), 0); if (v.w > 0.0) { o += v; n += 1.0; } } o /= max(n, 1.0); return; }
  float m = texelFetch(uThin, gat(c), 0).x; vec4 A = absorbs(m), S = scatters(m), T = max(A + S, 0.02), x = texelFetch(uPhi, gat(c), 0); float l = float(c.y), t = 1000.0 * (depthOf(uGlowN, l + 1.0) - depthOf(uGlowN, l)), y = 1000.0 * depthOf(uGlowN, l + 0.5); vec4 num = S * texelFetch(uBeam, gat(c), 0) * t, den = A * t;
  for (int i = 0; i < 6; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? 1 : i == 5 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.y < 0) { den += 1.0 / (5.7 + 1.5 * t * T); continue; } float dist = i < 4 ? W : abs(1000.0 * depthOf(uGlowN, float(q.y) + 0.5) - y), area = i < 4 ? t / W : 1.0; if (!in_(q)) { den += area * uWallLoss * (i < 4 ? 1.0 : 1.0); continue; } vec4 v = texelFetch(uPhi, gat(q), 0), s = 0.5 * (T + st(q)), R = abs(v - x) / (dist * s * max(0.5 * (v + x), 1e-4)), D_ = 2.0 / (3.0 + sqrt(9.0 + 4.0 * R * R)) / s, w = area * D_ / dist * (i < 4 ? 1.0 : 1.0); num += w * v; den += w; }
  o = max(mix(x, num / den, uOmega), 1e-6); }`),a.glow=r.program("glow",`${c}${l}${h}${dn} uniform sampler2D uPhi, uBeam; uniform vec4 uShare; uniform float uFill; out vec4 o; float wall(ivec3 c) { return cupInnerRadius(max(0.0, ${ie(J.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) - length(gxz(c)); } vec4 all_(ivec3 c) { ivec2 p = gat(c); return texelFetch(uPhi, p, 0) + uShare * texelFetch(uBeam, p, 0); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; const float W = 2.0 * DYE_HALF / float(GN); if (wall(c) > W) { o = all_(c); return; }
  vec4 here = vec4(0), up = vec4(0); float n = 0.0, m = 0.0; for (int i = 0; i < 25; i++) { ivec3 e = ivec3(i % 5 - 2, 0, i / 5 - 2), q = clamp(c + e, ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float a = wall(q), w = a >= 0.0 && a <= 1.5 * W ? exp(-0.35 * float(e.x * e.x + e.z * e.z)) : 0.0; here += w * all_(q); n += w; }
  for (int i = 0; i < 27; i++) { ivec3 q = clamp(c + ivec3(i % 3 - 1, -1 - i / 9, i / 3 % 3 - 1), ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float w = wall(q) >= 0.0 ? (i < 9 ? 1.0 : i < 18 ? 0.01 : 0.0001) : 0.0; up += w * all_(q); m += w; } /* under a wall that slants away, the layers above */
  o = n > 0.0 ? here / n : m > 0.0 ? up / m : texelFetch(uPhi, gat(c), 0); }`),a.view=r.program("view",`${c} uniform sampler2D uV, uS; out vec4 o; void main() { vec2 p = gl_FragCoord.xy; vec3 u = vel(uV, vec3(p.x, texelFetch(uS, ivec2(p), 0).x - 1.0, p.y)); o = vec4(u.x, u.z, 0, 0); }`),a.near=r.program("near",`${c}${l} uniform sampler2D uV, uS, uC; uniform float uDeep; out vec4 o; void main() { vec2 p = gl_FragCoord.xy / float(${gn}) * float(N); if (p.y > float(N)) { p.y -= float(N); vec3 u = vec3(0.0); if (uDeep > 0.0) { float E = texelFetch(uS, ivec2(p), 0).x; for (int i = 0; i < 6; i++) u += vel(uV, vec3(p.x, max(1.0, E - 0.5 - uDeep * (float(i) + 0.5) / 6.0), p.y)) / 6.0; } o = vec4(dyeAt(uC, p * H + X0, 0.0006).x, u); return; } /* above the map of the flow: how much of what was poured is at the surface, and how the drink moves down to where ice reaches */ float E = texelFetch(uS, ivec2(p), 0).x; vec3 u = vel(uV, vec3(p.x, E - 1.0, p.y)); o = vec4(u.x, u.z, (E - ${ie(this.flow.E0)}) * H, u.y); }`)}setLiquid(t,e,{spread:i=Ad,weight:n=[0,0],heat:r=0,blend:o=null}={}){this.flow.setLiquid(t,e),this.flow.blend=o,this.spread=i,this.weight=n,this.heatPull=r}reset(){this.flow.reset();let t=this.g;t.begin(),t.clear(this.dye.r,this.dye.w,this.path.r,this.path.w,this.top,this.slope,this.mix.r,this.mix.w,this.drift,this.skin.r,this.skin.w,this.phi.r,this.phi.w),this.rip?.clear(),this.wall.clear(),this.pressed={},this.fresh=!0,this.haze=0,this.moved=0,t.run(this.flow.p.fill,this.even.r,{uValue:[0,1,0,0]}),t.end(),this.cream=0,this.met=0,this.sources=[],this.near.fill(0),this.pending=null,this.steam.clear()}add(t){if(this.sources.length<xn)this.sources.push(t);else{let e=n=>(n.x-t.x)**2+(n.z-t.z)**2+(n.soft===t.soft&&n.amount===t.amount?0:1),i=this.sources.reduce((n,r)=>e(r)<e(n)?r:n);i.r=Math.hypot(i.r,.5*t.r)}}get brimming(){return this.sources.length>xn-3}move(t,e){let i=this.g,n=this.flow;i.begin(),n.mix=this.mix.r,n.age=this.time,n.pull=[this.weight[0],this.weight[1],this.heatPull],this.cream>0&&(this.met=(this.met||0)+t*n.dt);{let r=n.blend?.slack||0,o=1.15*(r*r*(this.met||0)**3/n.liquid.nu)**.25/J.R;n.uneven=Math.max(0,1-o*o)}for(let r=0;r<t;r++)e?.(r),n.step();i.run(this.p.path,this.path.w,{uV:n.flow,uS:n.surf,uWall:n.wall,uWas:this.path.r,uDt:t*n.dt,uMore:this.moved?1:0,uThins:this.thins??1,uNu:n.liquid.nu,uClock:this.time%1e3,uGusts:this.gusts??.45}),this.path.swap(),this.moved=(this.moved||0)+t,i.end()}carry(){let t=this.moved||0;if(!t)return;this.moved=0;let e=this.g,i=this.p,n=this.flow,r=this.sources,o=new Float32Array(4*xn),a=new Float32Array(4*xn),c=t*n.dt,l=this.uDyeN;if(r.forEach((h,u)=>{o.set([h.x,h.d||0,h.z,h.r],u*4),a.set([h.tall||0,h.amount,h.soft?1:h.thins?2:0,h.flat||1],u*4)}),e.begin(),e.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:n.surf}),this.rip){for(let h of Object.values(this.pressed))this.rip.press(...h);this.pressed={},this.rip.step(c,{top:this.top,cells:n.N,...n.liquid,film:n.film})}if(this.haze=this.mist>0?20:Math.max(0,(this.haze||0)-c),this.haze>0&&(e.run(i.skin,this.skin.w,{uSkin:this.skin.r,uTop:this.top,uDt:c,uMist:this.mist||0}),this.skin.swap()),e.run(i.dye,this.dye.w,{uDyeN:l,uX:this.path.r,uTop:this.top,uSlope:this.slope,uC:this.dye.r,uEven:this.even.r,uSrc:o,uSrc2:a,uClock:this.time%64,uFade:Math.min(.4,4*K1*c/(1.5*2*re/this.D.n)**2)}),this.dye.swap(),this.sources=[],e.run(i.mix,this.mix.w,{uDyeN:l,uC:this.dye.r,uS:n.surf,uX:this.path.r,uT:this.mix.r,uWall:n.wall,uHeat:[this.pourHeat??-60,(this.cooling||0)*c,0,0],uSrc:o,uSrc2:a}),this.mix.swap(),this.cream>0){e.run(i.columns,this.columns,{uDyeN:l,uC:this.dye.r,uSlope:this.slope});let h=this.columns;for(let u of this.sums)e.run(i.sum,u,{uX:h}),h=u;e.run(i.even,this.even.w,{uX:h,uWas:this.even.r,uWant:this.cream,uUnit:(2*re/(this.D.n/4))**2*1e3,uTicks:Math.min(4,c*60)*(this.loose?0:1)}),this.even.swap()}this.wall.step(c,{slope:this.slope,dye:this.dye.r,...n.liquid,uniforms:{uDyeN:l}}),this.time+=c,e.end()}press(t,e,i,n,r,o,a,c=0,l=1/60){let h=0,u=0;for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=this.sample(n+.012*p,r+.012*m,this._s||=[0,0,0,0]);h+=.25*_[0],u+=.25*_[1]}let f=(n-e)/l-h,d=(r-i)/l-u,v=a<0?f*f+d*d:a,g=this.pressed[t];return this.rip&&(g?this.pressed[t]=[g[0]+n-g[2]-f*l,g[1]+r-g[3]-d*l,n,r,o,Math.max(g[5],v),c]:this.pressed[t]=[n-f*l,r-d*l,n,r,o,v,c]),Math.sqrt(v)}kick(t,e,i,n){this.rip?.kick(t,e,i,n)}step(t){this.move(t),this.carry()}shine(t,e=4){let i=this.g,n=this.p,r=this.optics,o=this.uDyeN,a=this.uGlowN;if(i.begin(),i.run(n.thin,this.thin,{uDyeN:o,uGlowN:a,uC:this.dye.r}),this.wantLoad&&i.run(n.load,this.load,{uGlowN:a,uThin:this.thin}),i.run(n.beam,this.beam,{uGlowN:a,uThin:this.thin,uLit:t,...r}),this.fresh){e=60,this.fresh=!1;let c=Math.min(1,this.cream/330),l=(f,d)=>f.map((v,g)=>v+(d[g]-v)*c),h=l(r.uBaseA,r.uPourA),u=l(r.uBaseS,r.uPourS);i.run(n.glow,this.phi.r,{uGlowN:a,uPhi:this.beam,uBeam:this.beam,uShare:h.map((f,d)=>2*Math.max(u[d]/(f+u[d]+1e-9),Math.exp(-50*f))-1),uFill:this.flow.rise})}for(let c=0;c<e;c++)i.run(n.phi,this.phi.w,{uGlowN:a,uThin:this.thin,uBeam:this.beam,uPhi:this.phi.r,uOmega:Z1[this.turn++&3],uFill:this.flow.rise,...r}),this.phi.swap();i.run(n.glow,this.glow,{uGlowN:a,uPhi:this.phi.r,uBeam:this.beam,uShare:[1,1,1,1],uFill:this.flow.rise}),i.end()}float(t,e,i,n){this.floats<Su&&this.listed.set([t,e,i,n],this.floats++*4)}show(t=.0016,e=null,i=Q1){let n=this.g,r=this.p,o=this.flow,a=this.floats,c=a?1:0;n.begin(),c&&(n.clear(this.dents),n.fill(this.list,this.listed,Math.ceil(a/64)),n.splat(r.dent,this.dents,{uList:this.list},a),this.floats=0),n.run(r.coef,this.even2,{uS:o.surf}),n.run(r.map,this.map,{uDents:this.dents,uDented:c,uE:this.even2,...o.uHits,uRip:this.rip?this.rip.z.r:this.even2,uRipOn:this.rip?.on&&!this.flat?1:0,uEdge:this.wall.map.r,uRise:[t,vi(J.DEPTH),.0019,0],uPin:e?[e.x,e.z,e.r,e.on]:[0,0,0,0],uHeap:this.heap||J1,...i}),this._drift(),n.end()}_drift(){let t=this.g,e=t.gl;if(this.pending){if(e.clientWaitSync(this.pending,0,0)===e.TIMEOUT_EXPIRED)return;e.deleteSync(this.pending),this.pending=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.near),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let n=0;for(let r=3;r<this.near.length;r+=28)n=Math.max(n,Math.abs(this.near[r]));this.activity=n}t.run(this.p.near,this.drift,{uDeep:(this.deep||0)/this.flow.h,uV:this.flow.flow,uS:this.flow.surf,uC:this.dye.r,uDyeN:this.uDyeN}),this.pbo||=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.bufferData(e.PIXEL_PACK_BUFFER,this.near.byteLength,e.STREAM_READ),t._fbo([this.drift]),e.readPixels(0,0,gn,2*gn,e.RGBA,e.FLOAT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.pending=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0)}sample(t,e,i){let n=gn,r=Math.min(n-1.001,Math.max(0,(t/re*.5+.5)*n-.5)),o=Math.min(n-1.001,Math.max(0,(e/re*.5+.5)*n-.5)),a=Math.floor(r),c=Math.floor(o),l=r-a,h=o-c,u=this.near;for(let f=0;f<4;f++){let d=(c*n+a)*4+f;i[f]=(u[d]*(1-l)+u[d+4]*l)*(1-h)+(u[d+n*4]*(1-l)+u[d+n*4+4]*l)*h}return i}below(t,e,i){let n=this.sample(t,e,i)[2],r=gn,o=Math.min(r-1.001,Math.max(0,(t/re*.5+.5)*r-.5)),a=Math.min(r-1.001,Math.max(0,(e/re*.5+.5)*r-.5)),c=Math.floor(o),l=Math.floor(a),h=o-c,u=a-l,f=this.near,d=v=>{let g=((r+l)*r+c)*4+v;return(f[g]*(1-h)+f[g+4]*h)*(1-u)+(f[Math.min(g+r*4,f.length-8+v)]*(1-h)+f[Math.min(g+r*4+4,f.length-4+v)]*h)*u};return i[0]=d(1),i[1]=d(3),i[2]=n,i[3]=d(2),i}shareAt(t,e){let i=gn,n=r=>Math.min(i-1,Math.max(0,Math.floor((r/re*.5+.5)*i)));return this.near[((i+n(e))*i+n(t))*4]}heightAt(t,e){return this.sample(t,e,this._s||=[0,0,0,0])[2]}measure(){let t=this.g,e=this.flow,i=this.p,n=(2*re/(this.D.n/4))**2*1e3;t.begin(),t.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:e.surf});let o=(()=>{t.run(i.columns,this.columns,{uDyeN:this.uDyeN,uC:this.dye.r,uSlope:this.slope});let h=this.columns;for(let u of this.sums)t.run(i.sum,u,{uX:h}),h=u;return t.read(h,0,0,1,1)[0]*n})(),a=t.read(e.surf),c=t.read(e.vel.w),l={cream:o,top:0,low:1/0,high:-1/0,bad:Number.isFinite(o)?0:1};for(let h=0;h<e.N*e.N;h++){let u=(h%e.N+.5)*e.h-re,f=(Math.floor(h/e.N)+.5)*e.h-re,d=(a[h*4]-e.E0)*e.h*1e3;Number.isFinite(d)?Math.hypot(u,f)<J.R*.97&&(d<l.low&&(l.low=d,l.at=[u*1e3,f*1e3].map(v=>+v.toFixed(1))),l.high=Math.max(l.high,d)):l.bad++}for(let[h,u]of[[c,3],[t.read(this.glow),4],[t.read(this.skin.r),2]])for(let f=0;f<h.length;f+=4){let d=Math.hypot(h[f],h[f+1],u>2?h[f+2]:0);Number.isFinite(d)?h===c&&(l.top=Math.max(l.top,d)):l.bad++}return t.end(),l}breathe(t,e){this.steam.step(t,{top:this.drift,...e})}view(){let t=this.g;return this.speed||=t.tex(this.flow.N,this.flow.N,"rgba16",!0),t.begin(),t.run(this.p.view,this.speed,{uV:this.flow.flow,uS:this.flow.surf}),t.end(),this.speed}async ready(){let t=this.g.gl,e=t.getExtension("KHR_parallel_shader_compile");if(e)for(let i of this.g.programs)for(;!this.gone&&!t.getProgramParameter(i.id,e.COMPLETION_STATUS_KHR);)await new Promise(n=>setTimeout(n,8))}from(t){let e=this.g,i=this.flow,n=t.flow,r=this.D,o=v=>`const int N = ${v.N}, M = ${v.M}; const float H = ${ie(v.h)}, Y0 = ${ie(v.Y0)}, X0 = ${ie(-re)};`,a="vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }",c=`const int NN = ${i.N}, MM = ${i.M}; const float K = ${ie(i.h/n.h)}; ivec2 f = ivec2(gl_FragCoord.xy), t = f / NN; ivec3 c = ivec3(f.x - t.x * NN, t.y * 8 + t.x, f.y - t.y * NN); vec3 p = (vec3(${ie(-re)}, ${ie(i.Y0)}, ${ie(-re)}) + (vec3(c) + 0.5) * ${ie(i.h)} - vec3(X0, Y0, X0)) / H; o = vec4(0); if (c.y >= MM) return;`,l=e.program("adopt-vel",`${o(n)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${c} float e = 0.5 - 0.5 * K; o = vec4(tri(uX, p + vec3(e, 0, 0)).x, tri(uX, p + vec3(0, e, 0)).y, tri(uX, p + vec3(0, 0, e)).z, 0); }`),h=e.program("adopt-mix",`${o(n)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${c} o = tri(uX, p); }`),u=e.program("adopt-height",`uniform sampler2D uX; out vec4 o; void main() { vec2 q = gl_FragCoord.xy / ${ie(i.N)} * ${ie(n.N)} - 0.5; ivec2 i = ivec2(floor(q)); vec2 f = q - vec2(i); float s = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1); s += (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * texelFetch(uX, clamp(i + d, ivec2(0), ivec2(${n.N-1})), 0).x; } o = vec4(${ie(i.E0)} + (s - ${ie(n.E0)}) * ${ie(n.h/i.h)}, 0, 0, 0); }`),f=e.program("adopt-dye",`${Rr}${Cr} uniform sampler2D uX; uniform vec4 uNew; out vec4 o; void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / ${r.n}; int l = t.y * 8 + t.x; o = vec4(0); if (l >= ${r.l}) return; vec2 xz = ((vec2(g - t * ${r.n}) + 0.5) / ${ie(r.n)} * 2.0 - 1.0) * DYE_HALF; for (int k = 0; k < 27; k++) o += dyeAt(uX, xz + vec2(k % 3 - 1, k / 3 % 3 - 1) * ${ie(2*re/r.n/3)}, depthOf(uNew, float(l) + (float(k / 9) + 0.5) / 3.0)) / 27.0; }`),d=e.program("adopt-copy","uniform sampler2D uX; uniform vec2 uSize; out vec4 o; void main() { o = textureLod(uX, gl_FragCoord.xy / uSize, 0.0); }");this.take={old:t,height:u,vel:l,mix_:h,dye:f,copy:d}}adopt(t){this.take?.old!==t&&this.from(t);let{height:e,vel:i,mix_:n,dye:r,copy:o}=this.take,a=this.g,c=this.flow,l=t.flow,h=this.D;this.take=null,a.begin(),a.run(e,c.height.r,{uX:l.height.r}),a.run(i,c.vel.r,{uX:l.vel.r}),a.run(i,c.vel.w,{uX:l.vel.w}),a.run(n,this.mix.r,{uX:t.mix.r}),a.run(r,this.dye.r,{uDyeN:t.uDyeN,uNew:this.uDyeN,uX:t.dye.r}),a.run(o,this.skin.r,{uX:t.skin.r,uSize:[h.skin,h.skin]}),c._sum(),c.look(),a.end(),c.volume=l.volume*(l.h/c.h)**3,c.hits=l.hits,c.hits.length&&c._hits(),c.settle=3,c.calm=l.calm,c.clock=l.clock,c.drops=l.drops,c.shake=l.shake;for(let u of["cream","met","activity","mist","cooling","pourHeat","haze","sources"])this[u]=t[u];this.near.set(t.near),Object.assign(this.optics,t.optics),this.fresh=!0}dispose(){this.gone=!0;let t=this.g.gl;this.pbo&&t.deleteBuffer(this.pbo),this.pending&&t.deleteSync(this.pending),this.g.dispose()}};var Rd={a:[.018,.003,.0016,.001],s:[6.874,5.859,5.436,5.067]},sl={coffee:{a:[.866,.29,.147,.0763],s:[.0038,.0035,.0034,.0031],ior:1.335,pour:Rd},water:{a:[0,0,1e-4,3e-4],s:[0,0,0,0],ior:1.333,pour:Rd},honey:{a:[.11,.033,.0145,.0062],s:[.01,.01,.01,.01],ior:1.49,pour:{a:[.11,.033,.0145,.0062],s:[.01,.01,.01,.01]}},cream:{a:[.0235,.0105,.0074,.0055],s:[4.103,3.231,2.879,2.576],ior:1.348,pour:{a:[5.77,1.94,.98,.51],s:[.9,.8,.75,.7]}}},Eu=[[.0372,-.6312,1.0243,.5697],[-.0488,.8098,.2734,-.0344],[1.057,.0166,-.0668,-.0068]],Cs=(s,t)=>Eu.map(e=>Math.max(0,e.reduce((i,n,r)=>i+n*Math.exp(-s[r]*t),0))),Ps=(s,t)=>{let e=s.map((i,n)=>{i+=.002;let r=Math.sqrt(i/(i+t[n])),o=(1-r)*(1-.139*r)/(1+1.17*r);return o/(2.77-o*(2.59-.918*o))});return Eu.map(i=>Math.max(0,i.reduce((n,r,o)=>n+r*e[o],0)))};var Pr=`
vec4 gridGain(vec4 w, vec4 x, float n) { return (1.0 + smoothstep(0.15, 0.5, x) * (-0.081 + 1.136 * w - 0.704 * w * w)) * (1.0 + smoothstep(2.5, 5.0, x) * (0.0075 * n - 0.51)); } // see gridGain above; w: root of the share that is swallowed, x: extinction per mm
vec3 bandsToRGB(vec4 t) { return max(vec3(${Eu.map(s=>`dot(vec4(${s.map(t=>t.toFixed(4)).join(", ")}), t)`).join(", ")}), 0.0); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`;var Cd=`uniform vec3 uCupSky; vec3 cupSky(vec2 xz, float glass) { vec2 p = xz / R_CUP; p *= min(1.0, 0.97 / max(length(p), 1e-4)); float r = dot(p, p), q = r * r, d = p.y * p.y - p.x * p.x, rq = r * q; vec3 c = vec3(0.0);
  if (glass < 1.0) c = vec3(2.279, 2.170, 1.996) + p.x * (vec3(0.279, 0.343, 0.422) + q * vec3(-0.022, -0.008, -0.016)) + p.y * (vec3(0.673, 0.864, 1.047) + q * vec3(0.411, 0.438, 0.426)) - r * vec3(0.916, 1.256, 1.567) + p.x * p.y * vec3(0.033, 0.067, 0.113) - d * vec3(0.012, 0.008, 0.012) + rq * vec3(0.644, 1.057, 1.423);
  else c = vec3(2.725, 2.592, 2.378) + p.x * (vec3(0.183, 0.251, 0.324) - q * vec3(0.018, 0.033, 0.053)) + p.y * (vec3(-0.008, 0.002, 0.021) + q * vec3(0.053, 0.042, 0.020)) - r * vec3(0.279, 0.364, 0.420) + p.x * p.y * vec3(0.033, 0.047, 0.059) + d * vec3(0.014, 0.018, 0.025) + rq * vec3(0.053, 0.134, 0.198); /* the glass cup, with the white card's share */ return uCupSky * c; }`,Ao=`
${Rr}${Cr}${Eo}${Pr}${br}
uniform sampler2D uDye, uGlow, uWander, uSkin, uSurf, uSpark, uLit; uniform vec4 uGlowN; uniform float uSteps, uIor, uGlassCup, uAmb, uGrain; /* uGrain: 1 where grounds or fat nudge light forward many times before it turns back, 0 where the little that scatters goes all ways, as in clear honey */
uniform sampler2D uCupLight; uniform float uClear, uOpen; uniform vec3 uMeanTint; vec2 wallUv(vec3 q) { return vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)); }
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; } vec2 gridUv(vec2 p) { return p / DYE_HALF * 0.5 + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
float gTop = H_CUP; // height of the liquid where this pixel looks, above the inner floor
/** Light from the room that reaches the drink inside the cup, with everything that stands around it: a fit to a light meter laid on the drink in Cycles (drinks.py, meter), good to 5 % in glass and 10 % in stoneware, where the wall's shadow has an edge. */
${Cd}
struct March { vec4 light, left, fog, turned; float haze; }; // light sent towards the eye per unit of sunlight, share of the background that gets through, mean extinction per mm, share of the light coming in along the ray that is thrown back; how often light is knocked off its straight way (reduced depth)
float wallSlope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 wallNormal(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, wallSlope(q.y))).xzy); }
/** Share of the light falling on a deep liquid that comes back out through its smooth surface, for four bands, fitted to a Monte Carlo run (within 1 %). A absorbs, S scatters. */
vec4 bodyReflects(vec4 A, vec4 S) { vec4 w = sqrt(A / max(A + S, vec4(1e-5))), r = (1.0 - w) * (1.0 - 0.139 * w) / (1.0 + 1.17 * w); return r / (2.77 - r * (2.59 - 0.918 * r)); }
/** Follows a ray from p (cup metres, floor centre at 0) along d for len metres. more: extra cream near the start, from a drop. */
March marchDrink(vec3 p, vec3 d, float len, float jitter) {
  March m; m.light = vec4(0.0); m.left = vec4(1.0); m.fog = vec4(0.0); m.turned = vec4(0.0); m.haze = 0.0; vec4 dim = vec4(0.0), own = vec4(0.0); float n = floor(uSteps * (1.0 + 0.9 * uOpen)), t0 = 0.0, seen = 0.0; vec2 ice0 = vec2(0.0), ice1 = vec2(0.0), ice2 = vec2(0.0);
#ifndef EARLY
  if (uIceN > 0) { vec3 w = vec3(p.x, p.y - H_CUP, p.z); ice0 = iceSpan(0, w, d); ice1 = uIceN > 1 ? iceSpan(1, w, d) : vec2(0.0); ice2 = uIceN > 2 ? iceSpan(2, w, d) : vec2(0.0); } /* clear drinks show cream at every depth, so they get finer samples */
#endif
  for (float i = 0.0; i < n; i++) {
    float q = (i + 1.0) / n, t1 = len * mix(0.10 * q + 0.90 * q * q * q, 0.60 * q + 0.40 * q * q * q, uOpen) /* a clear drink is seen right down to the floor */, dt = t1 - t0; vec3 s = p + d * (t0 + dt * jitter); float inIce = max(0.0, min(t1, ice0.y) - max(t0, ice0.x)) + max(0.0, min(t1, ice1.y) - max(t0, ice1.x)) + max(0.0, min(t1, ice2.y) - max(t0, ice2.x)); dt = max(0.0, dt - inIce); /* no drink where there is ice */ t0 = t1; float down = max(0.0, H_CUP + surf(s.xz).x * 0.001 - s.y);
    float c = dyeAt(uDye, s.xz, down).x; vec4 A = absorbs(c), S = scatters(c), X = max(A + S, 1e-6), e = exp(-X * dt * 1000.0), G = layered(uGlow, uGlowN, s.xz, down);
    vec4 k = m.left * (1.0 - e), w = A / X; m.turned += k * exp(-max(vec4(0.0), dim - own / max(S, vec4(1e-5)))) * bodyReflects(A, S); { vec4 a = A * dt * 1000.0; dim += a; own += a * S; } /* clear liquid in front dims the light once more on its way in; liquid that scatters as much as what lies behind it has its loss in the reflectance already */ m.light += k * (1.0 - w) * G * gridGain(sqrt(w), X, uGlowN.x) * 0.0795775 + m.left * inIce * 18.0 * G * 0.0795775; /* the little that air in the ice throws back */ m.left *= e; m.fog += X * dt; m.haze += uGrain * dot(S, vec4(250.0)) * dt; seen = t1; if (max(m.left.w, m.left.z) < 0.004) break;
  }
  m.fog /= max(seen, 1e-6); return m;
}
/** Four neighbouring pixels take their samples a quarter of a step apart; the mean of the four has four times as many samples and no grain. */
float fourth(vec2 px) { if (uTick > 0.5) return ign(px); ivec2 i = ivec2(px) & 1; return 0.125 + 0.5 * float(i.x) + 0.25 * float(i.y); }
vec4 ofFour(vec4 v, vec2 e) { vec4 o = v + dFdx(v) * e.x; return max(vec4(0.0), o + dFdy(v) * e.y); }
void ofFour(inout March m, vec2 px) { if (uTick > 0.5) return; /* pictures averaged over time need no averaging of neighbours, which shows as steps along edges */ vec2 e = 0.5 - vec2(ivec2(px) & 1); m.light = ofFour(m.light, e); m.left = ofFour(m.left, e); m.fog = ofFour(m.fog, e); m.turned = ofFour(m.turned, e); }
`,Tu=Hc+`
uniform mat4 uVP; const float LEVEL = ${Ut.toFixed(5)}, FLOOR_CUP = ${J.FLOOR_Y.toFixed(4)};
// the rod: uRodA is its tip in cup metres, w: 1 while it is in the drink; uRodD the way it points up
uniform vec4 uRodA; uniform vec3 uRodD;
vec3 drawn(vec3 h, vec3 far, vec3 o, float lod) {
  if (uRodA.w > 0.5) { // on screen the rod stands in front of the saucer, but light from the saucer does not know that: look just beside it
    vec3 v = h - cameraPosition, n = cross(v, uRodD), g = uRodA.xyz + vec3(0.0, FLOOR_CUP, 0.0) - cameraPosition; float l = length(n), z = length(v); if (l > 1e-4 * z) { n /= l; float d = dot(g, n), c = dot(v, uRodD) / z, a = dot(g, uRodD), b = dot(g, v) / z, along = (c * b - a) / max(1e-4, 1.0 - c * c), near = (b - a * c) / max(1e-4, 1.0 - c * c);
      float room_ = (along > 0.114 || along < 0.012 ? 0.0060 : 0.0034) + 0.0004 * exp2(lod); if (along > -0.004 && along < 0.137 && near > 0.0 && near < z && abs(d) < room_) h += n * (d > 0.0 ? d - room_ : d + room_) * z / near; } }
  vec4 c = uVP * vec4(h, 1.0); vec2 s = c.xy / c.w * 0.5 + 0.5, e = min(s, 1.0 - s); float in_ = c.w > 0.0 ? smoothstep(0.0, 0.04, min(e.x, e.y)) : 0.0;
  vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(h)); if (in_ < 1.0) { vec4 a = fromAbove(h.xz, 0.0008 * exp2(lod)); wood = mix(wood, a.rgb, a.w); } return mix(mix(wood, textureLod(uBack, s, lod).rgb, in_), far, smoothstep(-0.10, -0.03, o.y));
}
vec3 beyond(vec3 w, vec3 o, float lod) {
  vec3 far = room(o, lod + 1.0), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y; if (length(h.xz) > 0.079) h = w + o * w.y / -o.y; c = drawn(h, far, o, lod); } // the saucer, then the table past its edge
  return c;
}
/** The same as it looks through a thin haze: spread is the angle, in radians, over which the light has been scattered. */
vec3 beyondSoft(vec3 w, vec3 o, float spread) {
  float a = log2(max(2.0, spread * float(textureSize(uRoom, 0).x) * 0.16)); vec3 far = room(o, a), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y; if (length(h.xz) > 0.079) h = w + o * w.y / -o.y; float px = 0.5 * float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1])) / max(0.05, length(cameraPosition - h)); c = drawn(h, far, o, min(5.0, log2(max(1.0, spread * length(h - w) * px)))); }
  return c;
}
`,Pd=24,Au=Tu+`
#define BUBS ${Pd}

/** Share of the light inside that the wall mirrors back, for the cosine it arrives at. */
float mirrored(float ci) { float s2 = uIor * uIor * (1.0 - ci * ci); if (s2 >= 0.9999) return 1.0; float ct = sqrt(1.0 - s2), rs = (uIor * ci - ct) / (uIor * ci + ct), rp = (uIor * ct - ci) / (uIor * ct + ci); return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0); }
struct Out { vec4 light; vec3 far; }; // light picked up inside after the first wall, in bands; what is seen beyond the cup
/** A ray inside the drink reaches its side at q (cup metres) with this much of it left: part passes through bent, the rest is mirrored back in and goes on through the drink. */
Out outside(vec3 q, vec3 t, float lod, vec4 left, float haze) {
  Out r; r.light = vec4(0.0); r.far = vec3(0.0); float sight = exp(-10.0 * haze), spread = min(0.9, sqrt(2.0 * haze)); /* fat and fine grounds nudge light forward about ten times before it has turned round: what is seen through them blurs first and fades later */
  int turns = uIor > 0.5 ? 3 : 1; /* always 3 (see fbm) */ for (int b = 0; b < turns; b++) {
    vec3 n = q.y > gTop - 0.0004 ? vec3(0.0, -1.0, 0.0) : wallNormal(q), w = vec3(q.x, q.y + FLOOR_CUP, q.z); float ci = abs(dot(t, n)), F = mirrored(ci), Fw = F;
    if (F < 0.9999) r.far += bandsToRGB(left) * beyond(w, refract(t, n, uIor), lod + float(b)) * (1.0 - F) * sight;
    if (sight < 0.97) { float d = spread * sqrt(max(0.0, 1.0 - ci * ci)) + 0.5 * spread * spread, cc = sqrt(1.0 - 1.0 / (uIor * uIor)) + 0.08; Fw = 0.0; for (int k = 0; k < 5; k++) Fw += 0.2 * mirrored(clamp(ci + d * (float(k) - 2.0) * 0.6, 0.02, 1.0)); if (Fw < 0.9999) r.far += bandsToRGB(left) * beyondSoft(w, refract(ci < cc ? normalize(t - n * (cc - ci)) : t, n, uIor), spread) * (1.0 - Fw) * (1.0 - sight); }
    left *= mix(Fw, F, sight); if (b == 2 || max(left.w, left.z) < 0.006) break;
    t = reflect(t, n); q += n * 0.0003; float lo = 0.0, hi = 0.14, t0 = 0.0; for (int i = 0; i < 12; i++) { float md = 0.5 * (lo + hi); vec3 e = q + t * md; if (e.y > 0.0 && e.y < gTop && length(e.xz) < cupInnerRadius(e.y)) lo = md; else hi = md; }
    for (int i = 0; i < 7; i++) { float u = float(i + 1) / 7.0, t1 = lo * u * (0.35 + 0.65 * u), dt = t1 - t0; vec3 s = q + t * (t0 + 0.5 * dt); t0 = t1; float down = max(0.0, gTop - s.y), c = dyeAt(uDye, s.xz, down).x; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * dt * 1000.0); r.light += left * (1.0 - e) * S / X * layered(uGlow, uGlowN, s.xz, down) * 0.0795775; left *= e; }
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
  vec3 r = reflect(t, n), gold = vec3(0.86, 0.63, 0.30), o = refract(r, vec3(0.0, -1.0, 0.0), uIor); float up = r.y > 0.0 && dot(o, o) > 0.1 ? smoothstep(0.02, 0.25, o.y) : 0.0, /* refract() also answers for a ray that goes down: that one never gets to the sky */ down = max(0.0, gTop - h.y);
  // the floor is dark right under the tip, the wall brightest near the surface; and the ball mirrors its own shaft
  float foot = r.y < -0.02 ? length(h.xz + r.xz * h.y / -r.y - uRodA.xz) : 1.0, shade = (0.22 + 0.78 * smoothstep(0.001, 0.013, foot)) * (0.72 + 0.38 * smoothstep(-0.5, 0.5, r.y)); vec3 side = (uGlassCup > 0.5 ? room(normalize(vec3(r.x, max(r.y, -0.2), r.z)), 4.0) : uFloorColor * 0.31830989 * amb * mix(0.22, 0.9, uClear)) * shade;
  vec3 b = h - uRodA.xyz - uRodD * 0.0036; if (dot(b, uRodD) < 0.0040 && dot(b, b) < 0.0000150) { vec3 a = r - dot(r, uRodD) * uRodD, c = b - dot(b, uRodD) * uRodD; float A = max(dot(a, a), 1e-6), m = -dot(a, c) / A; float miss = m > 0.0 ? length(c + a * m) : 1.0; if (dot(b + r * max(m, 0.0), uRodD) > 0.002) { float hit = 1.0 - smoothstep(0.0014, 0.0022, miss); gold *= mix(vec3(1.0), gold * 0.75, hit); } }
  vec4 A = absorbs(dyeAt(uDye, h.xz, down).x) * 1000.0; return gold * (mix(side * bandsToRGB(exp(-A * (0.022 + 1.15 * down))) /* light that reaches the lower end came down through the drink first */, up > 0.0 ? room(o, 3.0) * bandsToRGB(exp(-A * down / max(0.3, r.y))) : vec3(0.0), up));
}
/** The same for bubbles that are still under way to the surface. */
uniform vec4 uBub[BUBS]; uniform int uBubN;
float bubbleHit(vec3 p, vec3 t, float len, float px, out vec3 n, out float cover) { n = vec3(0.0, 1.0, 0.0); cover = 0.0; float best = len; for (int i = 0; i < BUBS; i++) { if (i >= uBubN) break; vec3 e = p - uBub[i].xyz; float R = uBub[i].w, m = dot(t, e), q = dot(e, e) - m * m; if (q > (R + px) * (R + px)) continue; float far = sqrt(max(q, 0.0)), s = -m - sqrt(max(0.0, R * R - q)); if (s > 0.0 && s < best) { best = s; cover = clamp((R - far) / px + 0.5, 0.0, 1.0); n = normalize(e + t * s); } } return best; }
/** Air in a liquid is a mirror toward its edge: past the critical angle all light turns round. xyz: what it shows; w: how much of the light that is. */
vec4 bubbleLooks(vec3 h, vec3 n, vec3 t, vec3 amb) { float F = mirrored(max(0.0, -dot(t, n))); vec3 r = reflect(t, n), o = refract(r, vec3(0.0, -1.0, 0.0), uIor); vec3 low = uGlassCup > 0.5 ? room(normalize(vec3(r.x, max(r.y, -0.2), r.z)), 4.0) : uFloorColor * 0.31830989 * amb * mix(0.22, 0.9, uClear); vec4 A = absorbs(dyeAt(uDye, h.xz, max(0.0, gTop - h.y)).x) * 1000.0; vec3 up = dot(o, o) > 0.1 ? room(o, 2.0) * bandsToRGB(exp(-A * max(0.0, gTop - h.y) / max(0.3, r.y))) : low; return vec4(mix(low * bandsToRGB(exp(-A * 0.02)), up, smoothstep(-0.05, 0.05, r.y)), F); }
float pixelAt(vec3 w) { return 2.0 * length(cameraPosition - w) / (float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1]))); }`,t_=`
uniform sampler2D uSurf; centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
${Vi}
${As}
float mapAt(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; }
#ifdef PATCH
uniform int uPatch;
void main() { // the exact shape of a drop's crater and jet: position.x runs along the curve, position.z around it
  vec4 h = uHit[uPatch]; float R = DROP_REACH * h.w, a = position.z, share = uHit2[uPatch].y; vec2 dir = vec2(cos(a), sin(a)); vec3 c = dropAt(uPatch, position.x), n = dropAt(uPatch, position.x + 0.5), b = dropAt(uPatch, max(0.0, position.x - 0.5));
  float m = 0.0, far = dropHeight(uPatch, R); vec2 g = vec2(0.0); float k = 0.0; for (int i = 0; i < 12; i++) { float t = 6.2831853 * float(i) / 12.0; vec2 d = vec2(cos(t), sin(t)), q = h.xy + d * R; float ok = dropRing(uPatch, q), z = ok * (mapAt(q) - far); m += z; g += z * d; k += ok; } m /= max(k, 1.0); g = k > 11.5 ? g / 6.0 / R : vec2(0.0);
  vec4 way = uHit3[uPatch]; float sway = way.z * smoothstep(0.0, 0.004, abs(c.y)) * (1.0 - smoothstep(0.3 * R, 0.5 * R, c.x)); // no real jet is perfectly round or upright
  vec2 e = dir * c.x * (1.0 + sway * (cos(2.0 * a + way.w) + 0.6 * cos(3.0 * a - 1.7 * way.w))) + way.xy * max(0.0, c.y), p = h.xy + e; float level = m + dot(g, e), over = 0.0; /* where a later drop's crater reaches, the map has both, and this one follows it; only a jet still stands through */ for (int j = 0; j < HITS; j++) if (j > uPatch && uHit[j].w > 0.0) over = max(over, dropShare(j, length(p - uHit[j].xy))); float mine = share * (1.0 - smoothstep(0.0, 0.15, over) * (1.0 - smoothstep(0.002, 0.004, c.y))), y = mix(mapAt(p), level + c.y, mine); vec2 T = n.xy - b.xy; vec3 nn = normalize(vec3(-T.y * dir.x, max(T.x, -T.x * 0.0) , -T.y * dir.y) + vec3(-g.x, 0.0, -g.y) * abs(T.x)); if (T.x < 0.0) nn = normalize(vec3(-T.y * dir.x, T.x, -T.y * dir.y)); if (position.x < 0.25) nn = vec3(0.0, 1.0, 0.0);
  vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vN = normalize(mix(normalize(vec3(-s.y, 1.0, -s.z)), nn, mine)); vDrop = vec4(c.x / R, y - level, c.x, uHit2[uPatch].z * share * (1.0 - smoothstep(0.72, 1.10, c.x / max(1e-4, uHit2[uPatch].w * (1.0 + 0.09 * sin(3.0 * a + way.w) + 0.06 * sin(7.0 * a - 2.3 * way.w)))))); vEdge = R_CUP - length(p); vWP = vec3(p.x, ${Ut.toFixed(5)} + y, p.y); vClip = projectionMatrix * viewMatrix * vec4(vWP, 1.0); gl_Position = share > 0.001 ? vClip : vec4(2.0, 2.0, 2.0, 1.0);
}
#else
void main() {
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP; float h = mapAt(p), wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${J.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${Ut.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vDrop = vec4(0.0); vN = vec3(0.0, 1.0, 0.0); vClip = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position = vClip;
}
#endif`,e_=`
centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
uniform int uPatch; uniform float uLensR, uTime, uMirrorOn, uRim, uProc, uCaustics, uNormals, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform vec2 uTexel;
${Vi}
${mi}
${Wc}
${pn}
${Bi}
${Ao}
${Au}
${As}
/** Is the point y metres over the level, at q, inside drop i's jet, or under the swell around it? r: how far it is from the jet's own (leaning) axis. */
// 1 inside the liquid of drop i, 0 outside, for a point y above the level and r from the drop's axis
float jetR(int i, vec2 q, float y) { return length(q - uHit[i].xy - uHit3[i].xy * max(0.0, y)); }
float inJet(int i, float r, float y) { return max(step(r, dropColumn(i, y)), step(y, 0.0035) * step(y, dropHeight(i, r))); }
float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }
/** The mist that floats a hair above a hot drink: droplets a hundredth of a millimetre wide, in drifting patches with soft, ragged gaps. */
float mistVeil(vec2 xz) {
  vec2 a = xz * 34.0 + uTime * vec2(0.020, -0.013), w = vec2(fbm(vec3(xz * 48.0, uTime * 0.05)), fbm(vec3(xz * 48.0 + 7.0, uTime * 0.05))) - 0.5; float patch_ = fbm(vec3(a + 1.6 * w, uTime * 0.035)), fine = fbm(vec3(xz * 160.0 + 3.0 * w, uTime * 0.08));
  return smoothstep(0.36, 0.60, patch_ + 0.22 * (fine - 0.5)) * (0.55 + 0.9 * fine);
}
/** What a ray sees that leaves a jet or a bulge of liquid at (q, y) above the level: the cup's wall, the room over the rim, or the dark drink. */
vec3 around(vec2 q, float y, vec3 o, vec3 amb) { float a = dot(o.xz, o.xz) + 1e-6, b = dot(q, o.xz), t = (-b + sqrt(max(0.0, b * b - a * (dot(q, q) - BOX * BOX)))) / a, up = ${Ut.toFixed(5)} + y + o.y * t; vec3 wp = vec3(q + o.xz * t, up).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wall = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * mix(0.35, 1.05, uClear) /* light goes around many times in a white cup of clear liquid */ + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); return up > ${Be.toFixed(5)} ? min(room(o, 2.0), vec3(12.0)) : up > ${Ut.toFixed(5)} ? mix(wall, room(o, 2.0), 0.8 * uGlassCup) : wall * mix(0.10, 0.85, uClear); }
void main() {
  vec2 xz = vWP.xz; vec4 s = surf(xz); gTop = H_CUP + surf(xz * 0.9).x * 0.001; vec3 V = normalize(cameraPosition - vWP);
#ifdef PATCH
  if (vDrop.x > 0.600) discard; vec3 N = normalize(vN); if (!gl_FrontFacing && dot(N, V) < 0.0) N = -N; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec2 slope = -N.xz / max(0.25, N.y);
#else
  for (int i = 0; i < HITS; i++) if (uHit2[i].y > 0.001 && uHit[i].w > 0.0 && length(xz - uHit[i].xy) < 0.596 * DROP_REACH * uHit[i].w) discard;
  vec2 slope = s.yz; vec3 N = normalize(vec3(-slope.x * uNormals, 1.0, -slope.y * uNormals)); if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V)));
#endif
  float px = max(length(dFdx(xz)), length(dFdy(xz)));
  vec2 stepX = dFdx(xz), stepY = dFdy(xz); float phi = ign(gl_FragCoord.xy) * 6.2832; float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP, vec3(0.0, 1.0, 0.0), phi);
  float r = length(xz) / R_CUP; vec3 amb = cupSky(xz, uGlassCup);
  amb += SUN_E / lum(SUN_E) * textureLod(uLit, gridUv(xz), 0.0).z; /* light from the cup's white wall */
  float cosI = max(0.0, dot(N, SUN_DIR)); vec3 sun = SUN_E * sunV * cosI; vec4 spark = textureLod(uWall, filmUv(xz), 0.0); vec3 wallGlow = SUN_E * uSun * spark.x * uCaustics * windowLight(vWP);
  vec3 arrive = sun + wallGlow + amb, tint = arrive / max(lum(arrive), 1e-4); float NV = max(0.02, dot(N, V)), F = fresnel(NV, uIor), out_ = (1.0 - F) / (uIor * uIor);
  // --- what comes up from inside
  vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(xz.x, vWP.y - FLOOR_CUP, xz.y), col = vec3(0.0); float len = 0.0, lens = 0.0;
#ifdef PATCH
  { // a jet is a thin clear column: follow the bent ray through its real shape. Either it leaves again and shows the cup beyond, tinted by the few millimetres it crossed, or it goes down into the drink
    float rise = vDrop.y; if (rise > 0.0002) {
      /* one plain loop without early ends: the Windows shader compiler gives up on more */ float go = 0.0, a = 0.0, b = 0.0, found = 0.0; for (int k = 0; k < 20; k++) { float seek = 1.0 - found, g = mix(0.5 * (a + b), a + 0.0007, seek), h = rise + T.y * g, in_ = inJet(uPatch, jetR(uPatch, xz + T.xz * g, h), h); /* steps out until it leaves, then halves the last step */ if (in_ > 0.5) a = g; else { b = g; found = 1.0; } } go = found > 0.5 ? b : a;
      vec2 q = xz + T.xz * go; float y = rise + T.y * go, r = jetR(uPatch, q, y);
      if (found > 0.5 && y > -0.0002) { vec2 to = (q - uHit[uPatch].xy - uHit3[uPatch].xy * y) / max(r, 1e-5); float R1 = dropColumn(uPatch, y + 0.0003), R0 = dropColumn(uPatch, max(0.0001, y - 0.0003)); vec3 n2 = R0 > 0.0 && abs(r - 0.5 * (R0 + R1)) < 0.0008 ? normalize(vec3(to, (R0 - R1) / 0.0006).xzy) : normalize(vec3(to * (dropHeight(uPatch, max(0.0, r - 0.0004)) - dropHeight(uPatch, r + 0.0004)) / 0.0008, 1.0).xzy); vec3 o = refract(T, -n2, uIor); float leaves = dot(o, o) < 0.01 ? 0.0 : 1.0 - fresnel(max(0.001, dot(o, n2)), uIor); /* light that meets the far side too flat is mirrored down into the drink */ if (leaves <= 0.0) o = T; float m = max(0.4 * vDrop.w, dyeAt(uDye, xz, 0.0003).x); vec4 A = absorbs(m), S = scatters(m), X = A + S + 1e-5, e = exp(-X * go * 1000.0);
        lens = smoothstep(0.0010, 0.0024, rise) * smoothstep(0.0, 0.0016, y) * leaves; col = lens * (around(q, y, o, amb) * bandsToRGB(e) + bandsToRGB((1.0 - e) * S / X) * arrive * 0.31830989 * 0.8); } } }
#endif
  if (lens < 0.99) {
    { float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; } len = lo; }
    March m = marchDrink(p, T, len, mix(0.5, fourth(gl_FragCoord.xy), smoothstep(8.0, 20.0, uSteps) * mix(1.0, 0.45, uOpen)));
#ifndef PATCH
    ofFour(m, gl_FragCoord.xy);
#endif
    vec3 body = bandsToRGB(m.light) * tint;
    // very milky liquid: light turns back within a fraction of a millimetre, finer than the light grid, so the formula for deep liquid takes over
    { float c = dyeAt(uDye, xz, 0.0004).x; vec4 A = absorbs(c), S = scatters(c), Rd = bodyReflects(A, S); float k = smoothstep(0.7, 2.6, S.y); if (k > 0.0) { // a thin veil lets part of the light through to what lies below
        float t = 0.8 * S.y; for (int i = 0; i < 2; i++) { float b = dyeAt(uDye, xz, i == 0 ? 0.0014 : 0.0030).x; t += scatters(b).y * (i == 0 ? 1.2 : 2.0); } t *= 0.75; body = mix(body, bandsToRGB(Rd) * arrive * 0.31830989 * uIor * uIor, k * t / (1.0 + t)); } }
#ifdef PATCH
    if (vDrop.w > 0.002) { // the drop's own liquid lines its crater: the whole drop, spread over a bowl as wide as the rim
      float w = vDrop.w, rim = max(0.001, uHit2[uPatch].w), thick = min(1.2, 1000.0 * 0.56 * pow(0.0016 * uHit[uPatch].w, 3.0) / (rim * rim)); vec4 S = scatters(w); float t = 0.75 * S.y * thick; body = mix(body, bandsToRGB(bodyReflects(absorbs(w), S)) * arrive * 0.31830989 * uIor * uIor, t / (1.0 + t)); }
#endif
    if (max(m.left.w, m.left.z) > 0.004) { // the porcelain shows wherever the drink is thin or clear: at the rim, and down to the floor in water
      vec3 q = p + T * len; float down = max(0.0, H_CUP + s.x * 0.001 - q.y), mm = down * 1000.0, sight = exp(-10.0 * m.haze); vec3 si = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor); vec2 e = q.xz + si.xz * down / si.y; float net = mix(1.0, textureLod(uSpark, filmUv(q.xz), 0.0).x, uCaustics * smoothstep(0.0, 0.004, down) * (0.25 + 0.75 * sight)); vec3 fn = wallNormal(q);
      float lit = length(e) < R_CUP ? textureLod(uLit, gridUv(e), 0.0).x / max(SUN_DIR.y * lum(SUN_E), 1e-3) : 0.0; float clear = uClear; float side = 0.5 * (fn.y + sqrt(fn.y * fn.y + 0.16)); /* the surface bends all light into a cone 49 degrees wide: a floor sees all of it, an upright wall a fifth */ vec4 again = 1.0 / (1.0 - 0.40 * max(fn.y, 0.1) * exp(-m.fog * mm * 2.4)), there = again * exp(-m.fog * mm / si.y), sky = again * exp(-m.fog * mm * 1.25); /* again: light the surface throws back down for another go; an upright wall sends its light across, not back to itself */ float across = max(0.0, dot(fn, si)); net = mix(1.0, clamp(net / max(0.1, across / max(0.05, fn.y * si.y)), 0.0, 5.0), smoothstep(0.30, 0.55, fn.y)); vec3 beam = SUN_E * lit * (SUN_DIR.y / si.y) * net * across;
      vec3 E = beam * bandsToRGB(m.left * mix(there, exp(-m.fog * length(q - vec3(e.x, H_CUP, e.y)) * 1000.0), clear)) + (amb * 0.93 * side * bandsToRGB(m.left * sky) + SUN_E * lit * 0.06 * bandsToRGB(m.left * sky * exp(-m.fog * 25.0))) * (1.0 - clear);
      E += (1.0 - clear) * 0.27 * bandsToRGB(m.left * layered(uWander, uGlowN, q.xz, down)) * tint; /* light that cream has scattered is not lost: it wanders on and reaches the wall from all sides */
      if (clear > 0.01) E += clear * bandsToRGB(m.left * textureLod(uCupLight, wallUv(q), 0.0)) * uMeanTint;
      vec3 glaze = uFloorColor; if (uProc > 0.0) { vec3 g = vec3(q.x, q.y + FLOOR_CUP, q.z); float fp = px * len / max(0.02, length(cameraPosition - vWP)) + px; vec2 c1 = cells(g * 760.0), c2 = cells(g * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c1.x)) * step(0.80, c1.y) * 0.75 * (1.0 - smoothstep(0.0003, 0.0009, fp)) + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y) * (1.0 - smoothstep(0.0008, 0.0022, fp)); glaze = mix(glaze * mix(vec3(1.0), vec3(0.965, 0.955, 0.93), fbm(g * 95.0) * uProc), vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc * sight); } /* the same glaze as above the drink, bent by its surface */ vec3 seen = glaze * 0.31830989 * E;
#ifndef EARLY
      if (uGlassCup > 0.5) { Out o;
#ifndef PATCH
        /* one call for both cases: every further one costs seconds at the first start */ float looks = vEdge < 0.006 && uSteps > 14.0 ? 4.0 : 1.0; o.far = vec3(0.0); o.light = vec4(0.0); for (int i = 0; float(i) < looks; i++) { vec3 from = q, along = T; if (looks > 1.5) { // at the wall the surface curls up within a pixel or two, and what is seen through it flips from the table to the inside of the cup: four looks per pixel
            vec2 e = vec2(i == 0 ? -0.125 : i == 1 ? 0.375 : i == 2 ? -0.375 : 0.125, i == 0 ? -0.375 : i == 1 ? -0.125 : i == 2 ? 0.125 : 0.375), x = xz + stepX * e.x + stepY * e.y; vec4 s1 = surf(x); vec3 N1 = normalize(vec3(-s1.y * uNormals, 1.0, -s1.z * uNormals)), V1 = normalize(cameraPosition - vec3(x.x, vWP.y, x.y)); if (dot(N1, V1) < 0.02) N1 = normalize(N1 + V1 * (0.02 - dot(N1, V1))); vec3 T1 = refract(-V1, N1, 1.0 / uIor), p1 = vec3(x.x, p.y, x.y); float lo = 0.0, hi = 0.14; for (int k = 0; k < 11; k++) { float md = 0.5 * (lo + hi); vec3 z = p1 + T1 * md; if (z.y > 0.0 && length(z.xz) < cupInnerRadius(z.y)) lo = md; else hi = md; }
            from = p1 + T1 * lo; along = T1; }
            Out o1 = outside(from, along, 0.3, m.left, m.haze); o.far += o1.far / looks; o.light += o1.light / looks; }
#else
        o = outside(q, T, 0.3, m.left, m.haze);
#endif
        seen = o.far * 0.92 * uIor * uIor + bandsToRGB(o.light) * tint; }
#endif
      body += seen; }
#if !defined(PATCH) && !defined(EARLY)
    if (uRodA.w > 0.5 || uBubN > 0) { // the rod or a bubble, whichever is nearer
      vec3 n = vec3(0.0), n2 = n; float cover = 0.0, c2 = 0.0, size = pixelAt(vWP), at = uRodA.w > 0.5 ? rodHit(p, T, len, size, n, cover) : len, a2 = uBubN > 0 ? bubbleHit(p, T, len, size, n2, c2) : len; bool air = c2 > 0.0 && (cover <= 0.0 || a2 < at); if (air) { at = a2; cover = c2; }
      if (cover > 0.0) { March k = marchDrink(p, T, at, 0.5); vec4 q; if (air) q = bubbleLooks(p + T * at, n2, T, amb); else q = vec4(rodLooks(p + T * at, n, T, amb), smoothstep(0.0, 0.06, max(k.left.w, k.left.z))); body = mix(body, bandsToRGB(k.light) * tint + bandsToRGB(k.left) * q.rgb * uIor * uIor, cover * q.w); } }
#endif
    col += (1.0 - lens) * body * out_ / max(1e-3, 1.0 - F);
  }
#ifndef EARLY
  if (uFlowView > 0.0) { // vorticity of the surface flow: amber turns one way, blue the other
    vec2 u = gridUv(xz); float e = 1.0 / uFlowN; vec2 a = textureLod(uFlowTex, u + vec2(e, 0.0), 0.0).xy, b = textureLod(uFlowTex, u - vec2(e, 0.0), 0.0).xy, c = textureLod(uFlowTex, u + vec2(0.0, e), 0.0).xy, d = textureLod(uFlowTex, u - vec2(0.0, e), 0.0).xy; float w = ((a.y - b.y) - (c.x - d.x)) / (4.0 * DYE_HALF * e), k = 1.0 - exp(-abs(w) / 9.0);
    vec3 tone = w > 0.0 ? mix(vec3(0.95, 0.50, 0.10), vec3(1.0, 0.86, 0.45), k * k) : mix(vec3(0.05, 0.32, 0.85), vec3(0.45, 0.85, 1.0), k * k); col = mix(col, tone * (0.25 + 1.6 * k), uFlowView * k * 0.92); }
#endif
  // --- reflections: the mirrored scene close by, the cup's own wall, then the room
  vec3 R = reflect(-V, N); if (R.y < 0.0) R.y = -0.3 * R.y; float rl = log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.12)); float cone = uLensR / max(0.05, length(cameraPosition - vWP)); vec3 refl = uSteps > 14.0 ? roomLens(R, rl, cone) : room(R, max(rl, log2(max(1.0, cone * float(textureSize(uRoom, 0).x) * 0.22))));
  vec2 su = vClip.xy / vClip.w * 0.5 + 0.5; vec2 mu = vec2(1.0 - su.x, su.y) + vec2(dot(slope, normalize(vec2(V.z, -V.x) + 1e-6)), -dot(slope, normalize(-V.xz + 1e-6))) * vec2(0.45, 0.60) * uNormals; float ml = log2(max(1.0, max(length(dFdx(mu)), length(dFdy(mu))) * float(textureSize(uMirror, 0).x))) + 0.7; vec4 mir = textureLod(uMirror, mu, ml);
  { // analytic wall for when the mirror pass is off
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(J.RIM_R*J.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wp = vec3(xz + d * t, y).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wc = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * 0.35 + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); float inWall = (1.0 - smoothstep(${(Be-.0012).toFixed(4)}, ${(Be+8e-4).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); float steep = smoothstep(0.35, 0.9, length(slope)); refl = mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a * uMirrorOn * (1.0 - steep));
    // where the mirrored ray meets the cup's wall is known exactly, so its light is read from that very spot of the mirror picture, however the surface slopes; the picture shows only the wall that faces it
    if (uMirrorOn > 0.5 && inWall > 0.0) { vec4 q = uVP * vec4(wp.x, 2.0 * LEVEL - wp.y, wp.z, 1.0); vec2 m = q.xy / max(q.w, 1e-4) * 0.5 + 0.5, e = abs(m - 0.5); vec3 eye = vec3(cameraPosition.x, 2.0 * LEVEL - cameraPosition.y, cameraPosition.z); vec4 w = textureLod(uMirror, vec2(1.0 - m.x, m.y), ml); wc = mix(wc, w.rgb / max(w.a, 1e-3), w.a * smoothstep(0.03, 0.15, dot(wn, normalize(eye - wp))) * (1.0 - smoothstep(0.47, 0.50, max(e.x, e.y)))); }
    refl = mix(refl, wc, inWall);
  }
  // the sun's own mirror image, spread over the size of the sun and over the slopes that one pixel covers
  vec3 H = normalize(V + SUN_DIR), nx = dFdx(N), ny = dFdy(N); float a2 = 0.0000025 + min(0.25 * (dot(nx, nx) + dot(ny, ny)), 0.02), nh = max(0.05, dot(N, H)); vec3 nhx = cross(N, H); float t2 = dot(nhx, nhx) / (nh * nh), D = exp(-min(t2 / a2, 60.0)) / (3.14159265 * a2 * nh * nh * nh * nh); /* a bell curve, not the usual long-tailed one: still liquid is a true mirror and has no haze around the sun */ vec3 glint = SUN_E * sunV * D * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * smoothstep(0.0, 0.04, cosI);
  float mist = textureLod(uSkin, gridUv(xz), 0.0).x, veil = mist > 0.01 ? mist * mistVeil(xz) * uProc : 0.0;
  col = col * (1.0 - F) + refl * F * (1.0 - 0.25 * veil) + min(glint, vec3(90.0)); float ahead = max(0.0, dot(-V, SUN_DIR)); col += veil * 0.31830989 * (amb * 0.004 + SUN_E * sunV * (0.002 + 0.030 * ahead * ahead)) / max(0.30, NV);
  gl_FragColor = vec4(col, 1.0);
}`;function Id(s=176,t=.2){let e=new Float32Array(s*s),i=420,n=120,r=_e,o=J.DEPTH,a=J.INNER_H;for(let v=0;v<i*4;v++)for(let g=0;g<n;g++){let p=2*Math.PI*(v+Math.random())/(i*4),m=o+(a-o)*(g+Math.random())/n,_=vi(m),A=-Math.cos(p),x=-Math.sin(p),w=(vi(m+1e-4)-vi(m-1e-4))/2e-4,b=Math.hypot(1,w),y=[A/b,w/b,x/b],S=y[0]*r.x+y[1]*r.y+y[2]*r.z;if(S<=0)continue;let C=-A*_,T=-x*_,L=C*r.x+T*r.z,F=r.x*r.x+r.z*r.z,P=(-L+Math.sqrt(Math.max(0,L*L-F*(_*_-J.RIM_R*J.RIM_R))))/F;if(m+r.y*P<a)continue;let D=.04+.96*(1-S)**5,H=S*_*(D+t*.12),O=[2*S*y[0]-r.x,2*S*y[1]-r.y,2*S*y[2]-r.z];for(let Y=0;Y<3;Y++)O[Y]+=(Math.random()+Math.random()-1)*.035;if(O[1]>=-.02)continue;let j=(m-o)/-O[1],W=C+O[0]*j,X=T+O[2]*j;if(Math.hypot(W,X)>J.R)continue;let it=(W/(2*yr)+.5)*s-.5,bt=(X/(2*yr)+.5)*s-.5,dt=Math.floor(it),Ht=Math.floor(bt),Nt=it-dt,Wt=bt-Ht;for(let[Y,Q,rt]of[[0,0,(1-Nt)*(1-Wt)],[1,0,Nt*(1-Wt)],[0,1,(1-Nt)*Wt],[1,1,Nt*Wt]]){let Rt=(Ht+Q)*s+dt+Y;Rt>=0&&Rt<e.length&&(e[Rt]+=H*rt)}}let c=2*Math.PI/(i*4)*((a-o)/n),l=(2*yr/s)**2,h=[.06,.24,.4,.24,.06],u=new Float32Array(e.length);for(let[v,g,p]of[[e,u,1],[u,e,s]])for(let m=0;m<e.length;m++){let _=0;for(let A=-2;A<=2;A++)_+=h[A+2]*(v[m+A*p]||0);g[m]=_}let f=new Uint16Array(e.length);for(let v=0;v<e.length;v++)f[v]=$r.toHalfFloat(Math.min(8,.75*e[v]*c/l));let d=new Ln(f,s,s,is,Ne);return d.minFilter=d.magFilter=ce,d.needsUpdate=!0,d}function i_(s=96,t=192){let e=[0,0,0],i=[];for(let r=1;r<=s;r++){let o=1-Math.pow(1-r/s,1.35);for(let a=0;a<t;a++){let c=2*Math.PI*a/t;e.push(o*Math.cos(c),0,o*Math.sin(c))}}for(let r=0;r<t;r++)i.push(0,1+(r+1)%t,1+r);for(let r=0;r<s-1;r++)for(let o=0;o<t;o++){let a=1+r*t+o,c=1+r*t+(o+1)%t;i.push(a,c,a+t,c,c+t,a+t)}let n=new Se;return n.setAttribute("position",new ze(e,3)),n.setIndex(i),n.boundingSphere=new Ci(new N(0,Ut,0),.08),n}function n_(s=se.points,t=72){let e=[],i=[];for(let r=0;r<s;r++)for(let o=0;o<=t;o++)e.push(r/(s-1)*(se.points-1),0,2*Math.PI*o/t);for(let r=0;r<s-1;r++)for(let o=0;o<t;o++){let a=r*(t+1)+o,c=a+t+1;i.push(a,a+1,c,a+1,c+1,c)}let n=new Se;return n.setAttribute("position",new ze(e,3)),n.setIndex(i),n}function Ld(s){let t=()=>({value:new _t}),e=()=>({value:bs()}),i=()=>({value:Array.from({length:se.hits},()=>new _t)}),n={...s,uDye:e(),uGlow:e(),uWander:e(),uSkin:e(),uSurf:e(),uDropT:e(),uWetMap:e(),uFlowTex:e(),uSpark:{value:null},uWall:{value:null},uLit:{value:null},uDyeN:t(),uGlowN:t(),uHit:i(),uHit2:i(),uHit3:i(),uBaseA:t(),uBaseS:t(),uPourA:t(),uPourS:t(),uSteps:{value:20},uIor:{value:1.335},uGlassCup:{value:0},uAmb:{value:.88},uGrain:{value:1},uCupLight:{value:null},uClear:{value:0},uOpen:{value:0},uRodA:t(),uRodD:{value:new N(0,1,0)},uMeanTint:{value:new N(...(()=>{let l=Bc?[1.1,.98,.83]:[1,1,1],h=.2126*l[0]+.7152*l[1]+.0722*l[2];return l.map(u=>u/h)})())},uBub:{value:Array.from({length:Pd},()=>new _t)},uBubN:{value:0},uIceAt:{value:Array.from({length:Ee},()=>new _t)},uIceQ:{value:Array.from({length:Ee},()=>new _t(0,0,0,1))},uIceR:{value:[.24,.24,.24]},uIceN:{value:0},uMirrorOn:{value:1},uMirror:{value:null},uBack:{value:null},uLensR:{value:0},uActivity:{value:0},uFlowView:{value:0},uFlowN:{value:128},uFloorColor:{value:new N(.8,.775,.73)}},r=(l,h,u)=>new le({name:l,uniforms:h,defines:u,vertexShader:t_,fragmentShader:e_,side:Fe}),o=new Qt(i_(),r("drink",n,{}));o.frustumCulled=!1,o.name="drink";let a=n_(),c=Array.from({length:se.hits},(l,h)=>h).map(l=>{let h=new Qt(a,r("drink-drop",{...n,uPatch:{value:l}},{PATCH:1}));return h.frustumCulled=!1,h.visible=!1,h.name="drink-drop",h});return{mesh:o,drops:c,u:n,early:r("drink-early",n,{EARLY:1}),earlyDrops:c.map(l=>r("drink-drop-early",l.material.uniforms,{PATCH:1,EARLY:1}))}}var Fd=`
#define texture2D texture
${Vi}${mi}${Wc}${Pr} uniform sampler2D uWall, uSurf; uniform float uCaustics, uMilk, uPorcelain; ${Cd} void main() { vec2 xz = (vUv * 2.0 - 1.0) * ${re.toFixed(5)}; float r = length(xz); if (r > R_CUP) { xz *= R_CUP / r; r = R_CUP; } vec4 s = textureLod(uSurf, xz / (2.06 * R_CUP) + 0.5, 0.0); vec3 p = vec3(xz.x, ${Ut.toFixed(5)} + s.x * 0.001, xz.y), N = normalize(vec3(-s.y, 1.0, -s.z)); float v = uSun * windowLight(p); if (v > 0.001) v *= softShadow(p, vec3(0.0, 1.0, 0.0), ign(gl_FragCoord.xy) * 6.2832);
  // the wall above the drink: lit by the sun and by the drink itself, and white enough to matter within a finger's width of it
  float wall = 0.0, high = max(0.001, ${Be.toFixed(5)} - p.y), pool = lum(SUN_E) * uSun * SUN_DIR.y * 0.8; for (int i = 0; i < 16; i++) { float a = 6.2831853 * (float(i) + 0.5) / 16.0; vec2 d = vec2(cos(a), sin(a)); float b = dot(xz, d), t = -b + sqrt(max(0.0, b * b + R_CUP * R_CUP - r * r)); vec3 q = vec3(xz.x + d.x * t, p.y + 0.5 * high, xz.y + d.y * t), n = normalize(vec3(-q.x, 0.0, -q.z)); wall += high * high / (high * high + t * t) * (lum(SUN_E) * uSun * windowLight(q) * max(0.0, dot(n, SUN_DIR)) + 0.45 * uMilk * pool); } wall *= 0.5 * 6.2831853 / 16.0 * 0.51 * 0.31830989 * uPorcelain;
  o0 = vec4(lum(SUN_E) * (v * max(0.0, dot(N, SUN_DIR)) + uSun * textureLod(uWall, xz / (2.0 * BOX) + 0.5, 0.0).x * uCaustics * windowLight(p)) * 0.97, lum(cupSky(xz, 1.0 - uPorcelain)) * 0.93 + wall * 0.93, wall, 1.0); }`,rl=class{constructor(t,e=320,i=230){this.renderer=t;let n={type:Ne,format:je,minFilter:ce,magFilter:ce,depthBuffer:!1,colorSpace:Oe};this.rt=new Pe(e,e,n);let r=[];for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=(u+.5)/i*2-1,d=(h+.5)/i*2-1;f*f+d*d<1&&r.push(f,d,1,f,d,-1)}let o=new Se,a=r.length/6,c=2.4;o.setAttribute("position",new ve(new Float32Array(r),3)),this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:c},uGain:{value:J.R*J.R*Math.PI/a/(.32/e)**2/(Math.PI*c*c/8)}};let l=new le({name:"underlight",uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:fi,blendSrc:ei,blendDst:ei,blendEquation:zi,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize, uGain; varying float vPower; ${Vi} const vec3 L = vec3(${_e.x.toFixed(5)}, ${_e.y.toFixed(5)}, ${_e.z.toFixed(5)});
        float passes(float c, float a, float b) { float k = 1.0 - (a / b) * (a / b) * (1.0 - c * c); if (k <= 0.0) return 0.0; k = sqrt(k); float s = (a * c - b * k) / (a * c + b * k), p = (a * k - b * c) / (a * k + b * c); return 1.0 - 0.5 * (s * s + p * p); }
        void main() {
          vec2 p = position.xy * R_CUP; vec4 s = position.z > 0.0 ? textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0) : vec4(0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float power = passes(max(0.0, dot(n, L)), 1.0, uIor) * max(0.0, dot(n, L)) / (n.y * L.y);
          float a = 0.0, b = q.y / max(0.05, -t.y); for (int i = 0; i < 15; i++) { float d = 0.5 * (a + b); vec3 e = q + t * d; if (length(e.xz) < cupInnerRadius(e.y)) a = d; else b = d; } vec3 e = q + t * a; // the wall or the floor, whichever the light meets
          float y = max(e.y, 0.0002), h = min(0.0002, 0.5 * y), slope = (cupInnerRadius(y + h) - cupInnerRadius(y - h)) / (2.0 * h); vec3 o = normalize(vec3(e.xz / max(length(e.xz), 1e-5), -slope).xzy), g = refract(t, -o, uIor / 1.5); float c = dot(g, o); vec3 w = refract(g, -o, 1.5); // through the glass
          power *= passes(dot(t, o), uIor, 1.5) * passes(c, 1.5, 1.0); vec3 from = e + g * (0.0032 / max(c, 0.2)) + vec3(0.0, ${J.FLOOR_Y.toFixed(5)}, 0.0); vPower = position.z * uGain * power; /* the saucer gives it the drink's colour, the same as the still light it changes */ gl_PointSize = uSize;
          gl_Position = power <= 0.0 || w.y > -0.03 ? vec4(9.0, 9.0, 0.0, 1.0) : vec4((from.xz - w.xz * from.y / w.y) / 0.16, 0.0, 1.0);
        }`,fragmentShader:"varying float vPower; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; gl_FragColor = vec4(vec3(vPower * max(0.0, 1.0 - dot(q, q))), 0.0); }"});this.points=new Yn(o,l),this.points.frustumCulled=!1,this.scene=new Ri,this.scene.add(this.points),this.cam=new Qn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let n=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=n,i.setRenderTarget(null)}get tex(){return this.rt.texture}},ol=class{constructor(t,e=256,i=300){this.renderer=t;let n=()=>new Pe(e,e,{type:Ne,format:je,minFilter:_i,magFilter:ce,generateMipmaps:!0,depthBuffer:!1,colorSpace:Oe});this.rt=n();let r=i*i,o=new Float32Array(r*3*2),a=0,c=0;for(let f=0;f<i;f++)for(let d=0;d<i;d++){let v=(d+.5)/i*2-1,g=(f+.5)/i*2-1;if(!(v*v+g*g>1)){c++;for(let p=0;p<2;p++)o[a++]=v,o[a++]=g,o[a++]=p}}let l=new Se;l.setAttribute("position",new ve(o.slice(0,a),3));let h=J.R*J.R*Math.PI/c/(2*yr/e)**2;this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:2.4},uGain:{value:h/4.2}};let u=new le({uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:fi,blendSrc:ei,blendDst:ei,blendEquation:zi,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${Vi} const vec3 L = vec3(${_e.x.toFixed(5)}, ${_e.y.toFixed(5)}, ${_e.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,fragmentShader:"uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }"});this.points=new Yn(l,u),this.points.frustumCulled=!1,this.scene=new Ri,this.scene.add(this.points),this.cam=new Qn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let n=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=n,i.setRenderTarget(null)}get tex(){return this.rt.texture}},Nd=`${Vi}${Rr}${Cr}${Eo} uniform sampler2D uLit, uWas, uThin, uLoad, uGlow; uniform vec4 uGlowN; uniform vec3 uSunIn; uniform float uIor, uWhite; const float HALF_ = ${re.toFixed(5)};
float slope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 norm(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, slope(q.y))).xzy); }
vec3 trace(vec3 p, vec3 d) { float lo = 0.0, hi = 0.14; for (int i = 0; i < 12; i++) { float m = 0.5 * (lo + hi); vec3 q = p + d * m; if (q.y > 0.0 && q.y < H_CUP && length(q.xz) < cupInnerRadius(q.y)) lo = m; else hi = m; } return p + d * lo; }
/** Light L that sets out from b, as it arrives at a: what the drink takes away is missing, and what cream along the way scatters in is added. */
vec4 fogged(vec3 a, vec3 b, vec4 L) { float l = length(a - b) * 1000.0; vec3 m = 0.5 * (a + b); float c = layered(uThin, uGlowN, m.xz, max(0.0, H_CUP - m.y)).x; vec4 S = scatters(c), X = max(absorbs(c) + S, 1e-6), e = exp(-X * l); m = mix(a, b, clamp(0.7 / max(X.y * l, 1e-3), 0.04, 0.5)); return L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, m.xz, max(0.0, H_CUP - m.y)) * 0.0795775; }
/** The same for light L that comes in through the surface at p, where cream may float on top. */
vec4 fromTop(vec3 q, vec3 p, vec4 L) { float up = max(0.12, (p.y - q.y) / max(1e-5, length(p - q))); float c = textureLod(uLoad, p.xz / HALF_ * 0.5 + 0.5, 0.0).x / up; vec4 S = uPourS * c, X = max(uPourA * c + S, 1e-6), e = exp(-X); return fogged(q, p, L * e + (1.0 - e) * S / X * layered(uGlow, uGlowN, p.xz, 0.002) * 0.0795775); }
vec4 glows(vec3 q) { vec3 n = norm(q); vec2 e = q.xz + uSunIn.xz * (H_CUP - q.y) / uSunIn.y; vec3 up = vec3(e.x, H_CUP, e.y); float sun = length(e) < R_CUP ? textureLod(uLit, e / HALF_ * 0.5 + 0.5, 0.0).x / uSunIn.y * max(0.0, dot(n, uSunIn)) : 0.0; float c = textureLod(uLoad, e / HALF_ * 0.5 + 0.5, 0.0).x / uSunIn.y, d = layered(uThin, uGlowN, 0.5 * (q.xz + e), max(0.0, 0.5 * (H_CUP - q.y))).x; vec4 X = (absorbs(d) + scatters(d)) * length(up - q) * 1000.0 + (uPourA + uPourS) * c;
  return uWhite * 0.31830989 * (sun * exp(-X) + textureLod(uWas, vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)), 0.0)); }
void main() { float th = (vUv.x - 0.5) * 6.2831853, t = vUv.y * (R_CUP + H_CUP), lo = 0.0, hi = H_CUP; vec3 q; float r0 = cupInnerRadius(0.0); if (t < r0) q = vec3(cos(th) * t, 0.00012, sin(th) * t); else { for (int i = 0; i < 14; i++) { float m = 0.5 * (lo + hi); if (cupInnerRadius(m) + m < t) lo = m; else hi = m; } float r = cupInnerRadius(lo); q = vec3(cos(th) * r, lo, sin(th) * r); }
  vec3 n = norm(q), a = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0.0, 1.0, 0.0)) : cross(n, vec3(1.0, 0.0, 0.0))), b = cross(n, a); q += n * 0.0004; vec4 sum = vec4(0.0); const float K = 56.0;
  for (float i = 0.0; i < K; i++) { float u = (i + 0.5) / K, f = i * 2.39996323, s = sqrt(u); vec3 d = a * (cos(f) * s) + b * (sin(f) * s) + n * sqrt(1.0 - u), p = trace(q, d); vec4 L;
    if (p.y > H_CUP - 0.0004 && d.y > 0.0) { if (uIor * uIor * (1.0 - d.y * d.y) < 1.0) L = fromTop(q, p, vec4(textureLod(uLit, p.xz / HALF_ * 0.5 + 0.5, 0.0).y * 0.31830989 * uIor * uIor)); else { vec3 p2 = trace(vec3(p.x, H_CUP - 0.0006, p.z), vec3(d.x, -d.y, d.z)); L = fogged(q, p, fogged(p, p2, glows(p2))); } }
    else L = fogged(q, p, glows(p)); sum += L; }
  o0 = sum / K * 3.14159265; }`;var he=.0019,ri=.0036,s_=.045,Cu=(s,t)=>Math.PI*9.81/(8*t)*Math.max(0,s**4*(4*Math.log(s/he)-3)+4*he*he*s*s-he**4),Dd=(s,t)=>{let e=he,i=.005;for(let n=0;n<30;n++){let r=(e+i)/2;9.81*(r*r*(2*Math.log(r/he)-1)+he*he)<2*t*s?e=r:i=r}return e},Ro=s=>Math.sqrt(he*he+s/(Math.PI*s_)),al=.007,Ru=(s,t)=>{let e=Math.hypot(s[0],s[1]);return e>t?[s[0]*t/e,s[1]*t/e]:s};function Ud(s,t=0){let e=J.DEPTH+t-al,i=J.INNER_H-J.DEPTH-t,n=.3+s.x*5+s.vx*.16+(s.lx||0),r=.42+s.z*4+s.vz*.16+(s.lz||0),o=Math.min(1,Math.max(0,(s.in-.5)/.5)),a=.088*(1-o*o*(3-2*o)-.9*o*(1-o)*(1-o)),c=Ru([s.x-n*e,s.z-r*e],vi(al)-ri-2e-4),l=Ru([s.x+n*i,s.z+r*i],J.RIM_R-he-2e-4),h=[l[0]-c[0],e+i,l[1]-c[1]],u=Math.hypot(...h),f=h.map(v=>v/u),d=Ru([c[0]+f[0]*a,c[1]+f[2]*a],vi(al)-ri-2e-4);return{tip:[d[0],J.FLOOR_Y+al+f[1]*a,d[1]],dir:f,x:c[0]+h[0]*e/(e+i),z:c[1]+h[2]*e/(e+i)}}var Co=[[.004,.0282],[.01,.0294],[.018,.0298],[.026,.0295],[.034,.0282],[.04,.0266],[.046,.0249],[.052,.0232],[.058,.021],[.064,.0206],[.07,.022],[.076,.024],[.082,.027],[.087,.03]],kd=42,zd=Co[0][0],Pu=(Co.at(-1)[0]-zd)/kd,r_=Array.from({length:kd},(s,t)=>{let e=zd+(t+.5)*Pu,i=1;for(;Co[i][0]<e;)i++;let[n,r]=Co[i-1],[o,a]=Co[i];return[e,r+(a-r)*(e-n)/(o-n)]}),o_=(s,t,e)=>{let i=0;for(let[n,r]of r_){if(e<1e-4){i+=Math.PI*r*r*Math.min(1,Math.max(0,(s/t-n)/Pu+.5));continue}let o=(n*t-s)/e;i+=o<=-r?Math.PI*r*r:o>=r?0:r*r*Math.acos(o/r)-o*Math.sqrt(r*r-o*o)}return i*Pu};function Ir(s,t){let e=Math.cos(t),i=Math.sin(t),n=s*1e-6,r=-.05,o=.1;for(let a=0;a<22;a++){let c=(r+o)/2;o_(c,e,i)<n?r=c:o=c}return(r+o)/2}var ss=[.0281,.0295,.0299,.0299,.0297,.0292,.0282,.0268,.0253,.0236,.0218,.0206,.02,.0204,.0216,.023,.0244],Iu=s=>{let t=Math.max(0,(s-.0547)/.03)**2,e=Math.max(0,Math.min(15.999,(s-.0026*t-.004)/.005)),i=Math.floor(e);return ss[i]+(ss[i+1]-ss[i])*(e-i)+.0105*t},a_=Array.from({length:81},(s,t)=>{let e=.0872-t*5e-4;return[Iu(e),e]}),Lu=s=>{let t=Math.cos(s),e=Math.sin(s),i=[-1,0,0];for(let[n,r]of a_){let o=r*t-n*e;o>i[0]&&(i=[o,n,r])}return i};function Od(s){let t=0,e=2;for(let i=0;i<18;i++){let n=(t+e)/2;Ir(s,n)<Lu(n)[0]?t=n:e=n}return(t+e)/2}var c_=(s,t)=>{let e=[s[0],...s,s.at(-1)],i=[];for(let n=1;n<e.length-2;n++)for(let r=0;r<t;r++){let o=r/t,[a,c,l,h]=[e[n-1],e[n],e[n+1],e[n+2]];i.push([0,1].map(u=>.5*(2*c[u]+(l[u]-a[u])*o+(2*a[u]-5*c[u]+4*l[u]-h[u])*o*o+(3*c[u]-a[u]-3*l[u]+h[u])*o**3)))}return i.push(s.at(-1)),i};function l_(){let e=Array.from({length:41},(r,o)=>{let a=J.INNER_H*(1-Math.cos(Math.PI/2*o/40));return[o?vi(a):0,J.FLOOR_Y+a]}),i=[];for(let r=3;r<24;r++){let o=e[r-1],a=e[r+1],c=a[0]-o[0],l=a[1]-o[1],h=Math.hypot(c,l),u=.004-.0016*(r/40)**.8,f=[e[r][0]+l/h*u,e[r][1]-c/h*u];f[1]>J.FLOOR_Y-.001&&f[0]>.029+.003&&i.push(f)}let n=[[.029+.0016,i[0][1]-.0022],[.029+6e-4,.0082+.0028],[.029+2e-4,.0082+8e-4],[.029-8e-4,.0082],[.029-.0024,.0082+2e-5],[.029-.0034,.0082+9e-4],[.029-.0044,.0082+.0032],[.029-.008,.0082+.0044],[0,.0082+.0047]];return{out:[...i.filter((r,o)=>o%3===0).slice(1).reverse(),...c_([i[0],...n],2)],ins:[0,2,4,6,9,12,16,20].map(r=>e[r]),join:i[0][1]}}var cl=l_(),Bd=s=>s.map(([t,e],i)=>{let n=s[Math.max(0,i-1)],r=s[Math.min(s.length-1,i+1)],o=r[0]-n[0],a=r[1]-n[1],c=Math.hypot(o,a);return new _t(t,e,t<1e-6?0:-a/c,t<1e-6?Math.sign(o):o/c)}),ll=[...Bd(cl.out),...Bd(cl.ins)],Hd=cl.out.length-1,Po=cl.join,Vd=`uniform vec4 uFoot[${ll.length}]; uniform float uDrinkIor;
vec3 drawnAt(vec3 p) { vec4 v = uVP * vec4(p, 1.0); return textureLod(uBack, clamp(v.xy / v.w * 0.5 + 0.5, 0.001, 0.999), 1.0).rgb; }
vec3 throughFoot(vec3 p, vec3 t, vec3 own) {
  vec3 sum = vec3(0.0); float left = 1.0;
  for (int b = 0; b < 5; b++) if (left > 0.02) {
    float best = 1.0, inside = 0.0, A = dot(t.xz, t.xz), B = dot(p.xz, t.xz), C = dot(p.xz, p.xz); vec2 n = vec2(0.0, -1.0);
    for (int i = 0; i < ${ll.length-1}; i++) if (i != ${Hd}) {
      vec4 a = uFoot[i], c = uFoot[i + 1]; float dy = c.y - a.y; if (abs(dy) < 1e-5) dy = 1e-5; float k = (c.x - a.x) / dy, m = a.x - k * a.y, e = m + k * p.y, qa = A - k * k * t.y * t.y, qb = B - k * t.y * e, q = qb * qb - qa * (C - e * e);
      if (q > 0.0 && abs(qa) > 1e-9) { vec2 s = (-qb + vec2(-1.0, 1.0) * sqrt(q)) / qa, y = p.y + t.y * s, f = (y - a.y) / dy, ok = step(vec2(2e-5), s) * step(vec2(0.0), f) * step(f, vec2(1.0)) * step(vec2(-1e-6), m + k * y); s = mix(vec2(1.0), s, ok); float d = min(s.x, s.y); if (d < best) { best = d; n = mix(a.zw, c.zw, s.x < s.y ? f.x : f.y); inside = i > ${Hd} ? 1.0 : 0.0; } }
    }
    if (best > 0.99) { sum += left * (b == 0 ? own : drawnAt(p + t * 0.003)); left = 0.0; } // up between the walls, where it soon ends in the drink
    else {
      p += t * best; vec3 o = normalize(vec3(p.xz / max(length(p.xz), 1e-5) * n.x, n.y).xzy); float c = max(0.02, dot(t, o)), eta = inside > 0.5 ? 1.5 / uDrinkIor : 1.5, k = 1.0 - eta * eta * (1.0 - c * c), F = 1.0;
      if (k > 0.0) { k = sqrt(k); float r = (eta * c - k) / (eta * c + k), q = (eta * k - c) / (eta * k + c); F = 0.5 * (r * r + q * q); vec3 w; if (inside > 0.5) w = drawnAt(p); else w = beyond(p, normalize(eta * t + (k - eta * c) * o), 0.6); sum += left * (1.0 - F) * w; }
      left *= F * 0.99; t = normalize(t - 2.0 * dot(t, o) * o); p -= o * 1e-5;
    }
  }
  return sum + left * drawnAt(p); /* still caught inside after five turns: it leaks out about there */
}`;var Is="uniform float uSpread; float rim(float c, float r, vec3 p) { return max(c, 0.9 * sqrt(min(1.0, uSpread * length(cameraPosition - p) / r))); } float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }",Lr="vec3 glint(vec3 N, vec3 V, float al, float sv, float n) { vec3 H = normalize(V + SUN_DIR); float nh = min(1.0, max(0.0, dot(N, H))), d = nh * nh * (al * al - 1.0) + 1.0, D = al * al / (3.14159265 * d * d); return SUN_E * sv * D * 0.25 * fresnel(max(0.02, dot(V, H)), n) / max(0.12, dot(N, V)) * smoothstep(0.0, 0.05, dot(N, SUN_DIR)); }",qd=`varying vec3 vWP, vWN, vLP; void main() { vec4 p = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
p = modelMatrix * p; vWP = p.xyz; vLP = position; vWN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`,h_=`uniform float uCold, uFillTo; vec4 dew(vec3 p) {
  float on = uCold * (1.0 - smoothstep(-0.0015, 0.0035, p.y - uFillTo + 0.004 * (vnoise(p * 160.0) - 0.5))) * smoothstep(0.0165, 0.0215, p.y); vec4 r = vec4(0.0, 0.0, 0.0, on * (0.62 + 0.38 * vnoise(p * vec3(90.0, 45.0, 90.0)))); if (on <= 0.0) return r; float turn_ = atan(p.z, p.x) * 0.15915494 + 0.5;
  for (int l = 0; l < 3; l++) { float n = l == 0 ? 310.0 : l == 1 ? 150.0 : 74.0, size = 0.355 / n; vec2 q = vec2(turn_ * n, p.y / size + 0.37 * float(l)), c = floor(q); c.x = mod(c.x, n); float h = h31(vec3(c, float(l) + 0.5)), k = h31(vec3(c.yx, float(l) + 4.5)), R = (0.17 + 0.25 * k) * step(h, on * (l == 0 ? 0.75 : l == 1 ? 0.42 : 0.20)); vec2 e = fract(q) - 0.5 - (vec2(k, h31(vec3(c, float(l) + 8.5))) - 0.5) * 0.36; e.y *= e.y > 0.0 ? 0.80 : 1.0; /* weight pulls it down */ e.x *= 1.0 + 0.25 * sin(e.y * 9.0 + 6.0 * k); float d = dot(e, e) / max(R * R, 1e-5); if (d < 1.0) r = vec4(e / R / max(0.45, sqrt(1.0 - 0.8 * d)), 1.0, 0.0); }
  return r; }`,u_=qd.replace("varying","centroid varying"),f_=s=>`float handled(vec3 p) {
  vec2 d = normalize(p.xz + 1e-6); float film = 0.0015 * smoothstep(0.35, 0.75, fbm(vec3(d.x * 5.0, p.y * 260.0 + 2.0 * d.y, d.y * 5.0))); vec2 q = vec2(atan(p.z, p.x) * 24.0, p.y * 420.0), c = floor(q); float h = h31(vec3(c, 3.0)), e = length(fract(q) - 0.5 - 0.3 * (vec2(h31(vec3(c, 5.0)), h31(vec3(c, 7.0))) - 0.5)); float R = 0.07 + 0.20 * h31(vec3(c, 9.0)); film += step(h, 0.030) * (0.004 + 0.009 * h31(vec3(c, 11.0))) * (smoothstep(R, R - 0.06, e) * 0.35 + exp(-pow((e - R) / 0.03, 2.0))); // a dried drop keeps its lime at the edge
  ${s?"{ vec2 f = vec2(atan(p.z, p.x) - 0.62, 0.0) * length(p.xz) + vec2(0.0, p.y - 0.0665); f = vec2(0.94 * f.x + 0.34 * f.y, 0.94 * f.y - 0.34 * f.x); float l = length(f / vec2(0.0062, 0.0088)); if (l < 1.0 && dot(p.xz, p.xz) < 0.0036) { float ridge = length(f * vec2(1.25, 1.0) - vec2(0.0, 0.0016)) * 13000.0 + 1.4 * vnoise(vec3(f * 500.0, 2.0)), fine = 1.0 - smoothstep(1.2, 3.0, fwidth(ridge)); film += 0.006 * smoothstep(1.0, 0.72, l + 0.25 * (vnoise(vec3(f * 900.0, 6.0)) - 0.5)) * mix(0.5, 0.5 + 0.5 * sin(ridge), fine); } }":""}
  return film; }`;function Xd(s,t,{tint:e=[.985,.995,.99],thick:i=.0022,frost:n=0,glow:r=0,solid:o="0.0",card:a=!1,foot:c=!1}={}){let l={...s,uBack:{value:null},uTint:{value:new N(...e)},uThick:{value:i},uGlow:{value:r},uFrost:{value:n},uAxis:{value:new At(0,0)},...c?{uFoot:{value:ll},uDrinkIor:{value:1.333},uCold:{value:0},uFillTo:{value:.0685}}:{}},h=g=>`centroid varying vec3 vWP, vWN, vLP; uniform sampler2D uBack; uniform vec3 uTint; uniform vec2 uTexel; uniform float uThick, uGlow, uFrost, uRim, uTime, uProc; uniform vec4 uCandle; uniform vec2 uAxis;
    ${mi} ${Oi} ${Bi} ${pn} ${Is} ${Lr} ${dn} ${g?Tu:Hc} ${g&&c?Vd+h_:""} ${g?f_(c):""}
    void main() { ${c?"if (vLP.y < 0.0150 && dot(vLP.xz, vLP.xz) < 0.000756) discard; /* the hollow under the foot is only ever seen through the glass, and throughFoot finds it there */ ":""}vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float c = max(0.03, dot(N, V)), F = fresnel(c, 1.5); F = mix(0.04, F, uRim); vec3 M_ = vLP * 40.0, R = reflect(-V, normalize(N + uProc * (0.105 * (vec3(vnoise(M_), vnoise(M_ + 7.3), vnoise(M_ + 15.1)) - 0.5) + 0.030 * (vec3(vnoise(2.9 * M_), vnoise(2.9 * M_ + 5.7), vnoise(2.9 * M_ + 11.9)) - 0.5)))); /* pressed glass is never quite even: slow waves of a degree or two bend what it mirrors, so that no edge in it runs straight */ float sv = uSun * windowLight(vWP); if (sv > 0.0) sv *= mix(1.0, softShadow(vWP, SUN_DIR * 3.0, 0.0), 0.7);
      float ang = max(length(dFdx(R)), length(dFdy(R))); vec3 refl = min(room(R, log2(max(1.0, ang * float(textureSize(uRoom, 0).x) * 0.16))), vec3(14.0)); if (R.y < 0.0) refl = mix(refl, vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10 * windowLight(vWP - vec3(0.0, vWP.y, 0.0))), smoothstep(0.0, 0.25, -R.y)); ${a?"refl += cardSeen(R);":""} if (dot(vWN.xz, vWP.xz - uAxis) > 0.0) refl = downOnTable(vWP, R, ang, refl); /* the outside mirrors the table, the inside does not */ vec3 spec = refl * F * (1.0 - 0.45 * smoothstep(0.62, 0.95, 1.0 - c) * uRim) + min(glint(N, V, sqrt(0.0009 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, 1.5), vec3(16.0)) /* a tight edge inside one pixel spreads its glint, or the rim turns into a row of dots */;
      spec += vec3(1.0, 0.45, 0.12) * uGlow * uCandle.w * 26.0 * exp(-abs(vWP.y - 0.026) / 0.018) * (0.4 + 0.6 * (1.0 - c));
      ${g?`float path = uThick / max(0.16, c); vec3 absorb = pow(uTint, vec3(path * 420.0)); vec2 uv = gl_FragCoord.xy * uTexel; vec3 vn = (viewMatrix * vec4(N, 0.0)).xyz; float edge = pow(max(1e-6, 1.0 - c), 2.2), rod = ${o}; vec2 off = vn.xy * vec2(uTexel.x / uTexel.y, 1.0) * -(0.0025 + 0.030 * edge * edge); // walls bend light most near their silhouette
        vec3 back = textureLod(uBack, uv + off, uFrost + edge * 1.5).rgb; if (rod > 0.0) { vec3 t = refract(-V, N, 1.0 / 1.5); vec3 n2 = normalize(N + 2.0 * max(0.0, -dot(t, N)) * t), o = refract(t, -n2, 1.5); if (dot(o, o) < 0.1) o = reflect(t, -n2); back = mix(back, beyond(vWP, normalize(o), 0.6), rod); } /* a round rod: in through the front, out through the back, as a thick lens turns the picture over */ ${c?"if (uCold > 0.0 && rod < 0.5 && dot(vWN.xz, vWP.xz) > 0.0) { vec4 w = dew(vLP); if (w.z > 0.5) { vec2 lean = w.x * (viewMatrix * vec4(normalize(vec3(-vWP.z, 0.0, vWP.x)), 0.0)).xy + w.y * (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy; back = textureLod(uBack, uv - lean * vec2(uTexel.x / uTexel.y, 1.0) * 0.022, uFrost + 1.0).rgb * (1.0 - 0.35 * dot(w.xy, w.xy) * step(w.y, 0.0)); vec3 M = normalize(N + 0.75 * (w.x * normalize(vec3(-vWP.z, 0.0, vWP.x)) + vec3(0.0, w.y, 0.0))); spec += min(glint(M, V, 0.09, sv, 1.33), vec3(14.0)) + min(room(reflect(-V, M), 3.0), vec3(8.0)) * 0.03; } else back = mix(back, textureLod(uBack, uv, 4.0).rgb * 0.86 + skyIrradiance(N) * 0.31830989 * 0.12, 0.72 * w.w); }":""} float smear = uProc * handled(vLP); back = mix(back, 0.31830989 * (skyIrradiance(N) + SUN_E * sv * (0.35 + 0.65 * abs(dot(N, SUN_DIR))) * 1.6), smear); /* what clings to glass is thin, throws light mostly onward, and shows where the sun crosses it */ ${c?`float low = 1.0 - smoothstep(${(Po-.0022).toFixed(5)}, ${(Po-2e-4).toFixed(5)}, vLP.y);`:"const float low = 0.0;"} back *= (1.0 - mix(0.93, 0.25, rod) * smoothstep(0.42, 0.88, 1.0 - c) * uRim); ${c?"if (low > 0.0) { back = mix(back, throughFoot(vWP, refract(-V, N, 1.0 / 1.5), textureLod(uBack, uv, 1.0).rgb), low); absorb = mix(absorb, vec3(1.0), low); }":""} gl_FragColor = vec4(back * absorb * (1.0 - F) + spec, 1.0);`:`float dark = 0.05 + 0.72 * pow(max(1e-6, 1.0 - c), 2.2) * uRim; gl_FragColor = vec4(spec * 0.8, dark)${c?` * smoothstep(${(Po-.0022).toFixed(5)}, ${(Po+8e-4).toFixed(5)}, vLP.y)`:""};`} }`,u={uniforms:l,vertexShader:u_,depthWrite:!1},f=new Qt(t,new le({...u,name:"glass-far",fragmentShader:h(!1),side:ni,transparent:!0,premultipliedAlpha:!0,blending:fi,blendSrc:ei,blendDst:Nn})),d=new Qt(t,new le({...u,name:"glass-near",fragmentShader:h(!0),side:ln})),v=new Qt(t,new In({colorWrite:!1}));return v.name="glass-depth",{back:f,front:d,depth:v,u:l}}var d_=`
vec3 saucerBounce(vec3 p) {
  float a = atan(p.z, p.x), r = length(p.xz), h = max(0.002, p.y - 0.0095); vec3 E = vec3(0.0), sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75;
  for (int i = 0; i < 8; i++) { float t = a + (float(i & 3) - 1.5) * 0.42, b = i < 4 ? 0.057 : 0.071; vec3 w = vec3(cos(t) * b, 0.0100, sin(t) * b), q = shadowUv(w); float sun = uSun * windowLight(w) * (uShadowSet.z < 0.5 || textureLod(uShadowMap, q.xy, 0.0).x < q.z + 0.003 ? 1.0 : 0.0); E += (sky + SUN_E * SUN_DIR.y * sun) * 0.125; }
  float d = max(0.0, 0.078 - r); return uDish.rgb * E * 0.5 * (1.0 - h / sqrt(h * h + d * d)); /* the share of what this side sees that is saucer */
}`;function $d(s,t){let n=[],r=[];for(let l=0;l<=48;l++)for(let h=0;h<=128;h++)n.push(l/48,0,2*Math.PI*h/128);for(let l=0;l<48;l++)for(let h=0;h<128;h++){let u=l*129+h;r.push(u,u+128+1,u+1,u+1,u+128+1,u+128+2)}let o=new Se;o.setAttribute("position",new ze(n,3)),o.setIndex(r),o.boundingSphere=new Ci(new N(0,.045,0),.08);let a=new le({name:"drink-body",uniforms:t,side:Fe,vertexShader:`uniform sampler2D uSurf; centroid varying vec3 vWP, vWN; ${Vi}
      void main() { float t = position.x, a = position.z; vec2 d = vec2(cos(a), sin(a)); float h = textureLod(uSurf, d * R_CUP / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, y = (1.0 - pow(max(1e-6, 1.0 - t), 1.6)) * (H_CUP + h), r = cupInnerRadius(y); float s = (cupInnerRadius(y + 0.0003) - cupInnerRadius(max(0.0, y - 0.0003))) / 0.0006; vWN = normalize(vec3(d.x, -min(s, 30.0), d.y)); r += 0.0001; vWP = vec3(d.x * r, ${J.FLOOR_Y.toFixed(4)} + y, d.y * r); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`centroid varying vec3 vWP, vWN; uniform float uCaustics; uniform sampler2D uBack; uniform vec2 uTexel; ${Vi} ${mi} ${Oi} ${Bi} ${Ao} ${Au} ${d_} ${Is}
      void main() { vec3 V = normalize(cameraPosition - vWP); float y = clamp(vWP.y - FLOOR_CUP, 0.0002, H_CUP + 0.008); vec2 d2 = normalize(vWP.xz + 1e-6); gTop = H_CUP + surf(d2 * R_CUP * 0.9).x * 0.001; vec3 N = normalize(vec3(d2.x, -min(30.0, wallSlope(y)), d2.y)); if (dot(normalize(vWN), V) < 0.0) discard; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(d2.x, 0.0, d2.y) * (cupInnerRadius(y) - 0.00025) + vec3(0.0, min(y, gTop - 0.0002), 0.0); float phi = fourth(gl_FragCoord.xy); // the wall's exact shape, so the mesh never shows
        float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && q.y < gTop && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; }
        vec3 amb = skyIrradiance(N) * uAmb; March m = marchDrink(p, T, lo, mix(0.5, phi, smoothstep(8.0, 20.0, uSteps) * mix(1.0, 0.45, uOpen))); ofFour(m, gl_FragCoord.xy); vec3 leaves = refract(T, wallNormal(p + T * lo), uIor); Out o = outside(p + T * lo, T, clamp(log2(max(1.0, max(length(dFdx(leaves)), length(dFdy(leaves))) * float(textureSize(uRoom, 0).x) * 0.11)) - 1.0, -1.0, 3.0) /* only as soft as the bend squeezes the view */, m.left, m.haze);
        // light from inside (the sun, from above and through the side, is already in it), the room's light that comes in through this side, and what stands behind the cup
        vec4 R = m.turned; vec3 E = (amb + saucerBounce(vWP)) * 0.92 + cardLight(N), top = skyIrradiance(vec3(0.0, 1.0, 0.0)) * uAmb; for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + 0.4; top += SUN_E * uSun * SUN_DIR.y / 6.0 * windowLight(vec3(cos(a) * 0.034, H_CUP + FLOOR_CUP, sin(a) * 0.034)); } /* the sun as the whole cup gets it: a window bar may shade any one spot */
        // What falls in right beside the glass comes out through it again after one or two turns, before the drink has coloured it: a pale edge that fades over the first millimetres. The cells of uGlow are too wide for that. Fitted to Cycles at 3 and 10 % cream (drinks.py), one law for all four bands
        float c0 = dyeAt(uDye, p.xz, max(0.0, gTop - y)).x, deep = 1000.0 * max(0.0, gTop - y); vec4 A0 = absorbs(c0), S0 = scatters(c0), K0 = sqrt(3.0 * A0 * (A0 + S0)), R0 = bodyReflects(A0, S0), edge = 2.89 * pow(max(A0, 1e-5), vec4(0.563)) * sqrt(S0 / max(A0 + S0, 1e-5) * R0) * exp(-pow(0.702 * pow(max(K0, 1e-5), vec4(0.757)) * deep, vec4(0.6))) + 0.378 * R0 * exp(-1.109 * K0 * deep); edge *= 1.0 - exp(-40.0 * S0); // a cup of it is not endlessly deep: what scatters nothing, like water, turns nothing back
        vec2 in_ = textureLod(uLit, gridUv(d2 * (R_CUP - 0.004)), 0.0).xy; vec3 sky = skyIrradiance(vec3(0.0, 1.0, 0.0)), beside = (SUN_E / lum(SUN_E) * in_.x + sky / max(lum(sky), 1e-4) * in_.y) / 8.1;
        vec3 col = (bandsToRGB(m.light + o.light) * top / max(lum(top), 1e-4) * 0.96 / (uIor * uIor) + bandsToRGB(edge) * beside + (bandsToRGB(R) + 0.003 /* mirrored where glass meets drink */) * E * 0.31830989 + o.far * 0.95); if (uRodA.w > 0.5 || uBubN > 0) { // the rod or a bubble, whichever is nearer
          vec3 n = vec3(0.0), n2 = n; float cover = 0.0, c2 = 0.0, size = pixelAt(vWP), at = uRodA.w > 0.5 ? rodHit(p, T, lo, size, n, cover) : lo, a2 = uBubN > 0 ? bubbleHit(p, T, lo, size, n2, c2) : lo; bool air = c2 > 0.0 && (cover <= 0.0 || a2 < at); if (air) { at = a2; cover = c2; }
          if (cover > 0.0) { March k = marchDrink(p, T, at, 0.5); vec4 q; if (air) q = bubbleLooks(p + T * at, n2, T, amb); else q = vec4(rodLooks(p + T * at, n, T, amb), smoothstep(0.0, 0.06, max(k.left.w, k.left.z))); col = mix(col, bandsToRGB(k.light) * top / max(lum(top), 1e-4) * 0.96 / (uIor * uIor) + bandsToRGB(k.turned) * E * 0.31830989 + bandsToRGB(k.left) * q.rgb * 0.95, cover * q.w); } }
        gl_FragColor = vec4(col, 1.0); }`}),c=new Qt(o,a);return c.name="drink-body",c.frustumCulled=!1,c}var p_=(s,t,e="max(0.10, dot(N, V))")=>`centroid varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uTintB; uniform float uMilky, uSSS; ${s} ${mi} ${Oi} ${Bi} ${Is} ${Lr}
void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.004, SUN_DIR, 0.0), nl = dot(N, SUN_DIR); vec3 tint = uTintA; ${t}
  vec3 wrap = max(vec3(0.0), (nl + vec3(0.55, 0.42, 0.30) * uSSS) / (1.0 + vec3(0.55, 0.42, 0.30) * uSSS)); vec3 col = tint * 0.31830989 * (SUN_E * sv * wrap + (skyIrradiance(N) + uDish.rgb * (skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75 + SUN_E * SUN_DIR.y * 0.35 * uSun) * (0.5 - 0.5 * N.y) * 0.175) * 0.92 /* cup and saucer below throw light up */ + skyIrradiance(-N) * 0.10 * uSSS + SUN_E * sv * max(0.0, -nl) * vec3(0.42, 0.37, 0.29) * uSSS); float F = fresnel(${e}, 1.35); vec3 R = reflect(-V, N); gl_FragColor = vec4(col * (1.0 - F) + min(room(R, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(5.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)), 1.0); }`,m_=`
  if (vKind < 0.5 || vKind > 1.5) { vec3 T = refract(-V, N, 1.0 / uIor); float half_ = max(0.0, dot(-N, T)); vec3 N2 = normalize(N + 2.0 * half_ * T), O = refract(T, -N2, uIor); if (dot(O, O) < 0.01) O = reflect(T, -N2);
#ifdef ON_ROD
    if (vKind > 1.5) { // honey round the brass rod: its core, seen through it, or past it when the look goes by beside the brass
      float c = (vKind - 2.0) * 0.01; vec3 q = T - vAxis * dot(T, vAxis); float l = max(0.05, length(q)); q /= l; float h = max(0.0, dot(-N, q)), b2 = vR * vR * (1.0 - h * h);
      if (b2 < c * c) { float s = vR * h - sqrt(c * c - b2); vec3 n = normalize(N * vR + q * s), r = reflect(T, n), light = r.y > 0.0 ? min(room(r, 2.0), vec3(12.0)) : mix(room(vec3(r.x, -r.y, r.z), 4.0) * 0.25, uBounce.rgb * 0.62, 0.6); light += min(glint(n, V, 0.12, sv, 1.34), vec3(20.0)) * 3.0;
        vec3 brass = vec3(0.86, 0.63, 0.30) * light * bandsToRGB(exp(-(uAbs + uSca) * 2000.0 * max(0.0, s) / l)); gl_FragColor.rgb = brass * (1.0 - F) + min(room(R, 1.5), vec3(8.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)); return; } }
#endif
    float fine = 1.0 + log2(max(1.0, max(length(dFdx(O)), length(dFdy(O))) * float(textureSize(uRoom, 0).x) * 0.16)); /* a thin strand squeezes half the room into a few pixels: look at it as softly as that */ vec3 seen = min(room(O, max(2.0, fine)), vec3(12.0));
    if (O.y < 0.0) { float h = max(0.0, vWP.y - LEVEL) / max(0.02, -O.y); vec2 l = vWP.xz + O.xz * h, g = vWP.xz + O.xz * vWP.y / max(0.02, -O.y); float cup = 1.0 - smoothstep(0.048, 0.055, length(l)), low = pow(1.0 + O.y, 5.0); vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(vec3(g.x, 0.0, g.y))), dish = uDish.rgb * 0.31830989 * (0.75 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * 0.35 * uSun); vec3 down = mix(mix(wood, dish, 1.0 - smoothstep(0.076, 0.082, length(g))), uBounce.rgb * 0.62, cup) + min(room(vec3(O.x, -O.y, O.z), max(3.0, fine)), vec3(6.0)) * (0.03 + 0.97 * low); seen = mix(down, seen, smoothstep(-0.12, 0.0, O.y)); } /* below it: the drink, the saucer or the table, and the window mirrored in them */
    float heap = uThick * smoothstep(0.985, 1.0, vLP.x) * (1.0 - smoothstep(0.004, 0.010, vWP.y - LEVEL)); /* rings of a coil lie on each other and melt together: what is seen in them is honey */ seen = mix(seen, uBounce.rgb * 0.60, 0.85 * heap); F *= 1.0 - 0.6 * heap; seen *= bandsToRGB(exp(-(uAbs + uSca) * 2000.0 * vR * half_)); seen = mix(seen, col, 1.0 - exp(-uSca.y * 1500.0 * vR));
    gl_FragColor.rgb = seen * (1.0 - F) + min(room(R, max(2.0, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16)))), vec3(8.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)); } }`,Yd=p_("centroid varying float vKind, vR; uniform float uIor, uThick; uniform vec4 uAbs, uSca, uBounce; const float LEVEL = "+Ut.toFixed(5)+`;
#ifdef ON_ROD
centroid varying vec3 vAxis;
#endif
`+Pr,"tint = mix(uTintB, uTintA, clamp(vKind, 0.0, 1.0));","rim(max(0.10, dot(N, V)), vR, vWP)").replace(/\}$/,m_),hl=class{constructor(t){this.n=256,this.lead=10,this.seg=24;let e=3,i=(this.n-1)*e+1,n=[],r=[],o=this.seg+1;this.each=e*this.seg*6;for(let h=0;h<i;h++)for(let u=0;u<=this.seg;u++)n.push(h,2*Math.PI*u/this.seg,0);for(let h=0;h<i-1;h++)for(let u=0;u<this.seg;u++){let f=h*o+u,d=f+1;r.push(f,d,f+o,d,d+o,f+o)}let a=this.g=new Se;a.setAttribute("position",new ze(n,3)),a.setIndex(r),this.rows=new Float32Array(this.n*8),this.at=this.rows.subarray(0,this.n*4),this.age=this.rows.subarray(this.n*4),this.tex=new Ln(this.rows,this.n,2,je,di),this.tex.minFilter=this.tex.magFilter=Le,this.u={...t,uPath:{value:this.tex},uFall:{value:.1},uTintA:{value:new N(.95,.915,.85)},uTintB:{value:new N},uMilky:{value:1},uAbs:{value:new _t},uSca:{value:new _t},uIor:{value:1.333},uThick:{value:0},uWide:{value:new N(0,.02,1)}};let c=`uniform sampler2D uPath; uniform float uFall; uniform vec3 uWide; /* level, across the jug's spout */ centroid varying float vKind, vR; centroid varying vec3 vWP, vWN, vLP, vAxis; vec4 P(int i) { return texelFetch(uPath, ivec2(clamp(i, 0, ${this.n-1}), 0), 0); } vec4 old(int i) { return texelFetch(uPath, ivec2(clamp(i, 0, ${this.n-1}), 1), 0); }
      void main() { int k = int(position.x + 0.5), i = k / ${e}; float f = float(k - ${e} * i) / ${e}.0, A = position.y; vec4 a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); if (b.w == 0.0) a = b; if (c.w == 0.0) d = c;
        vec4 q = b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))), g = 0.5 * (c - a) + f * (2.0 * a - 5.0 * b + 4.0 * c - d) + 1.5 * f * f * (3.0 * (b - c) + d - a); if (b.w == 0.0 && c.w == 0.0) { q = b; g = vec4(0, -1, 0, 0); } q.w = clamp(q.w, 0.0, 1.1 * max(b.w, c.w));
        float l = length(g.xyz); vec3 t = l > 1e-7 ? g.xyz / l : vec3(0, -1, 0), s = normalize(cross(t, uWide)), e = cross(s, t); vec4 o = old(c.w == 0.0 ? i : i + 1), o0 = b.w == 0.0 ? o : old(i); float fall = clamp(mix(o0.x, o.x, f) / uFall, 0.0, 1.0), E = exp(mix(o0.z, o.z, f)), C = cos(A), S = sin(A), dz = (o.z - o0.z) / max(distance(b.xyz, c.xyz), 1e-4); // an ellipse of always the same area, E times as wide along s
        vAxis = t; vWN = normalize(s * C / E + e * S * E - t * clamp((l > 1e-7 ? g.w / l : 0.0) + q.w * dz * (C * C - S * S), -8.0, 8.0)); vKind = o.y; vR = q.w; vWP = q.xyz + q.w * (s * C * E + e * S / E); vLP = vec3(fall, A, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`;this.mesh=new Qt(a,new le({name:"stream",defines:{ON_ROD:1},uniforms:this.u,vertexShader:c,fragmentShader:Yd})),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let l=new Qt(a,new le({name:"stream-shade",uniforms:{...this.u,uSunDir:{value:_e}},vertexShader:c,fragmentShader:"centroid varying vec3 vWP; uniform vec3 uSunDir; void main() { gl_FragColor = vec4(dot(vWP, uSunDir), 0.0, 0.0, 1.0); }",side:Fe}));l.frustumCulled=!1,this.shade=new Ri,this.shade.add(l)}set(t,e,i,n,r,o,a=0,c=.0552){let l=this.at,h=Math.cos(i),u=Math.sin(i),f=t.feed,d=f&&(f.s>.12||r)?this.lead:0,v=0,g=d&&!r?-t.sheet*Math.cos(t.phase):0;if(this.u.uWide.value.set(u,.02,h),d)for(let A=0;A<d;A++){let x=1-A/d,[E,w]=this._spout((.0872-c+.003)*x,a),b=4*v++;l[b]=f.p[0]+h*E,l[b+1]=f.p[1]+w,l[b+2]=f.p[2]-u*E,l[b+3]=A?f.r*(1+.8*Math.sqrt(x)):0,this.age[b]=0,this.age[b+1]=r?0:1,this.age[b+2]=g-(.75+g)*Math.min(1,4*x)}v=t.outline(l,this.age,this.n,v,d>0,r?0:1,r?0:1);let p=e.pieces.some(A=>A.held&&A.n>1),m=0;o&&o.V>2e-8&&(m=this._coat(o,v,p),v=this.next);let _=v;if(v=e.outline(l,this.age,this.n,v,m>0&&p,0,0),m&&p)for(let A=_;A<v&&l[A*4+3]>0;A++){let x=Math.hypot(l[A*4]-l[_*4],l[A*4+1]-l[_*4+1],l[A*4+2]-l[_*4+2])/(1.3*m);if(x>3)break;l[A*4+3]+=Math.max(0,m-l[A*4+3])*Math.exp(-x*x)}this.mesh.visible=v>1,!(v<2)&&(this.g.setDrawRange(0,(v-1)*this.each),this.u.uFall.value=Math.max(.03,n||.1),this.u.uThick.value=r?1:0,this.tex.needsUpdate=!0)}_spout(t,e){let i=Iu,n=.0872-t,r=.001,o=(i(n+r)-i(n-r))/(2*r),a=Math.hypot(1,o),c=Math.min(1,t/.006)*.0012,l=i(n)-i(.0872)-c/a,h=-t+c*o/a,u=Math.cos(e),f=Math.sin(e);return[l*u+h*f,-l*f+h*u]}_coat({at:t,dir:e,V:i},n,r){let o=Ro(i)-he,a=(h,u,f)=>{let d=4*n++;this.at[d]=t[0]+e[0]*h,this.at[d+1]=t[1]+e[1]*h,this.at[d+2]=t[2]+e[2]*h,this.at[d+3]=u,this.age[d]=0,this.age[d+1]=2+f*100,this.age[d+2]=0},c=h=>(h=Math.max(0,Math.min(1,h)),h*h*(3-2*h));a(.0515,0,he);for(let h=0;h<=13;h++){let u=(h/13)**1.6,f=.0515-.0425*u;a(f,he+3e-5+1.42*o*Math.sqrt(u)*c(u*6+.25),he)}for(let h of[.0072,.0058,.0044,.003,.0016,5e-4]){let u=Math.sqrt(Math.max(0,ri*ri-(h-ri)**2));a(h,Math.max(u+1.1*o,.8*(he+1.3*o))+4e-5,Math.max(he,u))}this.next=n;let l=Math.max(.8*(he+1.3*o),.6*ri);return r||(a(-.6*o,Math.max(.55*ri,.75*(he+o))*Math.min(1,o/6e-4)+2e-4,0),a(-1.1*o-2e-4,0,0),this.next=n),l}},v_=`
const float JUG_R[17] = float[17](${ss.map(s=>s.toFixed(4)).join(", ")});
/** How far inside the jug's wall a point of its own frame is, in metres. */
float jugIn(vec3 q) { float th = atan(q.z, q.x), b = exp(-th * th / 0.1764), y = q.y, k = pow(max(0.0, (y - 0.052) / 0.030), 2.0); y -= 0.0026 * k * b; k = pow(max(0.0, (y - 0.052) / 0.030), 2.0); float r = (length(q.xz) - 0.0105 * k * b) / (1.0 - 0.025 * k * (1.0 - cos(2.0 * th))), u = clamp((y - 0.004) / 0.005, 0.0, 15.999); int i = int(u); return y < 0.0045 ? -1.0 : mix(JUG_R[i], JUG_R[i + 1], u - float(i)) - 0.0002 - r; }`,ul=class{constructor(t,e){this.u={...t,uCut:{value:new _t(0,.024,1,0)},uLevel:{value:1},uTintA:{value:new N(.86,.825,.76)},uAbs:{value:new _t},uGlassy:{value:0},uMilky:{value:1},uFilmA:{value:new At(0,1)},uFilmB:{value:new _t(0,1,0,1)},uFilmK:{value:new N(4e-6,4.1,1)},uOver:{value:new At(1,0)}};let i=12,n=72,r=[],o=[];for(let u=0;u<=i;u++)for(let f=0;f<=n;f++)r.push(u/i,2*Math.PI*f/n,0);for(let u=0;u<i;u++)for(let f=0;f<n;f++){let d=u*(n+1)+f;o.push(d,d+1,d+n+1,d+1,d+n+2,d+n+1)}let a=new Se;a.setAttribute("position",new ze(r,3)),a.setIndex(o);let c=u=>`varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uFilmK; uniform vec4 uAbs, uFilmB; uniform vec2 uFilmA; uniform float uLevel, uGlassy, uSSS, uTime; uniform vec4 uCut; uniform vec2 uOver; float dips(float x) { x = max(0.0, x - uOver.x); return uOver.y * x * x; } ${mi} ${Oi} ${Bi} ${pn} ${Is} ${Lr} ${Pr}
      /** The flower pot stands between the jug and the window, so what is in the jug mirrors it: a cone, and a ball of leaves with gaps in it (the sizes are those of the models). */
      vec3 pastPlant(vec3 p, vec3 d, vec3 far) {
        vec2 w = p.xz + vec2(0.205, 0.235); float f = max(1e-4, dot(d.xz, d.xz)), t = -dot(w, d.xz) / f; vec2 c = w + d.xz * t; float s = t - sqrt(max(0.0, 0.0022 - dot(c, c)) / f), y = p.y + d.y * s, r = mix(0.034, 0.051, clamp(y / 0.089, 0.0, 1.0)); vec2 n = normalize(w + d.xz * s + 1e-5);
        far = mix(far, vec3(0.42, 0.17, 0.09) * 0.31830989 * skyIrradiance(vec3(n.x, 0.0, n.y)), smoothstep(r + 0.002, r - 0.002, length(c)) * smoothstep(0.091, 0.087, y) * step(0.0, s));
        vec3 k = vec3(0.071, 0.066, 0.074), o = (p - vec3(-0.206, 0.156, -0.242)) / k, e = d / k; float a = dot(e, e), b = dot(o, e), q = b * b - a * (dot(o, o) - 1.0); if (q <= 0.0 || b >= 0.0) return far;
        vec3 m = p - d * b / a; float cover = 1.0 - exp(-36.0 * sqrt(q) / a), gap = clamp((0.65 * vnoise(m * 70.0) + 0.35 * vnoise(m * 150.0 + 3.0) - 0.2) / 0.6, 0.0, 1.0);
        return mix(far, vec3(0.16, 0.22, 0.06) * 0.31830989 * (skyIrradiance(d) + 0.5 * skyIrradiance(-d)) * (0.5 + vnoise(m * 110.0)), smoothstep(-0.12, 0.12, cover - gap));
      }
      vec3 below(vec3 o) { return o.y > 0.0 ? min(room(o, 2.0), vec3(12.0)) : vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.8 + SUN_E * SUN_DIR.y * 0.35 * uSun); }
      vec3 milk(vec3 N, float sv) { float nl = dot(N, SUN_DIR); vec3 w = vec3(0.55, 0.42, 0.30) * uSSS; vec3 wrap = max(vec3(0.0), (nl + w) / (1.0 + w)); return uTintA * 0.31830989 * (SUN_E * sv * (wrap + vec3(0.10, 0.09, 0.075) * uSSS) + (skyIrradiance(N) + vec3(0.111, 0.082, 0.064) /* the wood, and the window's shine on it */ * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * 0.35 * uSun) * (0.5 - 0.5 * N.y)) * 0.92); }
      void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float sv = uSun * windowLight(vWP + SUN_DIR * 0.03) * softShadow(vWP + SUN_DIR * 0.060, SUN_DIR, 0.0) * 0.86; /* through the glass */ ${u} }`,l=(u,f,d,v={})=>new le({name:u,uniforms:this.u,vertexShader:f,fragmentShader:d,...v});this.top=new Qt(a,l("jug-top",`uniform vec4 uCut; uniform vec2 uOver; varying vec3 vWP, vWN, vLP; ${v_}
      float past(vec3 q) { return max(0.0, dot(q.xy, uCut.zw) - uOver.x); } /* where it runs over into the spout the surface dips */
      vec3 vWP_(vec3 q) { return (modelMatrix * vec4(q, 1.0)).xyz; }
      void main() { float a = position.y, u = 1.0 - (1.0 - position.x) * (1.0 - position.x); vec3 dir = vec3(uCut.z, uCut.w, 0.0) * cos(a) + vec3(0.0, 0.0, sin(a)), up = vec3(-uCut.w, uCut.z, 0.0), c = vec3(uCut.xy, 0.0), q; float s, lo = 0.0, hi = 0.070; for (int i = 0; i < 40; i++) { float t = 0.070 * float(i + 1) / 40.0; q = c + dir * t; s = past(q); if (jugIn(q - up * uOver.y * s * s) < 0.0) { hi = t; break; } lo = t; } for (int i = 0; i < 8; i++) { float m = 0.5 * (lo + hi); q = c + dir * m; s = past(q); if (jugIn(q - up * uOver.y * s * s) > 0.0) lo = m; else hi = m; }
        float d = lo * (1.0 - u), rise = 0.0012 * exp(-d / 0.0017); q = c + dir * lo * u; s = past(q); q += up * (rise - uOver.y * s * s); vLP = vec3(d, lo, 0.0); vec2 mid = (vWP_(q) - vWP_(c)).xz / 0.029; vLP.yz = mid; vWN = mat3(modelMatrix) * normalize(up - dir * rise / 0.0017 + 2.0 * uOver.y * s * vec3(uCut.zw, 0.0)); vWP = (modelMatrix * vec4(q, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,c(`if (dot(N, V) < 0.0) N = normalize(N - 1.02 * dot(N, V) * V); vec3 R = reflect(-V, N); float F = fresnel(max(0.05, dot(N, V)), mix(1.35, 1.49, uGlassy)); vec3 col;
      if (uGlassy > 0.5) { vec3 T = refract(-V, N, 0.671); float h = max(0.004, uLevel * 0.5); col = bandsToRGB(exp(-uAbs * 1000.0 * (h / max(0.25, -T.y) + 0.012))) * (vec3(0.115, 0.062, 0.034) * 0.31830989 * SUN_E * SUN_DIR.y * sv + 0.35 * skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.31830989); } else col = milk(vec3(0.0, 1.0, 0.0), sv) * vec3(1.12, 1.15, 1.11) * exp(-vLP.z * vec3(0.52, 0.75, 1.06)) * (1.0 + 0.09 * vLP.y); /* the window lights its far side: against exact pictures of the jug */
      gl_FragColor = vec4(col * (1.0 - F) + pastPlant(vWP, R, min(room(R, 1.5), vec3(8.0))) * F * 0.85 + min(glint(N, V, sqrt(0.00016 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)) /* a calm surface: the sun is a small spot, not a glow */, sv, 1.34), vec3(20.0)), 1.0);`),{side:Fe}));let h=qd;this.side=new Qt(e,l("jug-side",h,c(`float top = uLevel - dips(vLP.x * uCut.z + vLP.y * uCut.w) + 0.0012; if (vWP.y > top) discard; vec3 col; // against the glass there is no air, so no sheen of its own
      if (uGlassy > 0.5) { vec3 T = refract(-V, N, 0.671), A = normalize(cross(vec3(0.0, 0.0, 1.0), vec3(1.0, 0.0, 0.0))); float r = length(vLP.xz), h2 = max(1e-3, dot(T.xz, T.xz)), path = clamp(2.0 * r * max(0.0, -dot(N.xz, T.xz)) / h2, 0.0, 0.075); vec3 N2 = normalize(vec3(N.xz * r + T.xz * path, 0.0)).xzy, O = refract(T, -N2, 1.49); if (dot(O, O) < 0.01) O = reflect(T, -N2); col = bandsToRGB(exp(-uAbs * 1000.0 * path)) * below(O); }
      else { col = milk(N, sv) * vec3(0.80, 0.95, 1.05) + uTintA * 0.31830989 * skyIrradiance(vec3(0.0, 1.0, 0.0)) * (0.03 + 0.25 * max(0.0, 1.0 - dot(N, vec3(0.23, 0.0, 0.97)))); /* milk hardly absorbs: what the window sends into its far side wanders round to the near one. Against exact pictures of the jug */ float skin = max(0.0, top - vWP.y); col *= 1.0 + 0.30 * exp(-skin / 0.008); } /* light from the top comes out here again */ gl_FragColor = vec4(col, 1.0);`))),this.film=new Qt(e,l("jug-film",h,c(`if (vWP.y < uLevel + 0.0006 || uFilmK.z <= 0.0) discard; float th = atan(vLP.z, vLP.x), rag = fbm(vec3(th * 9.0, 1.0, 2.0)) - 0.5;
      // liquid that ran down for t seconds from an edge x above it is sqrt(nu x / g t) thick (Jeffreys); it gathers into streaks as it goes
      float xa = uFilmA.x - vLP.y + 0.0016 * rag, xb = uFilmB.x - (vLP.y * uFilmB.y - vLP.x * uFilmB.z) + 0.0016 * rag, h = max(xa > 0.0 ? sqrt(uFilmK.x * xa / (9.81 * uFilmA.y)) : 0.0, xb > 0.0 ? sqrt(uFilmK.x * xb / (9.81 * uFilmB.w)) : 0.0) * 1000.0; if (h <= 0.0) discard;
      float streak = 0.80 + 0.40 * fbm(vec3(th * 4.0, vLP.y * 60.0, 4.0)); float a = (1.0 - exp(-uFilmK.y * h * streak)) * uFilmK.z; vec3 n = N; if (dot(n, V) < 0.0) n = -n; gl_FragColor = vec4(milk(n, sv) * a, a);`),{side:Fe,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:fi,blendSrc:ei,blendDst:Nn}));for(let[u,f]of[[this.top,"jug-top"],[this.side,"jug-side"],[this.film,"jug-film"]])u.name=f,u.frustumCulled=!1}look({tint:t,a:e,glassy:i=0,nu:n,white:r}){let o=this.u;o.uTintA.value.set(...t),o.uAbs.value.set(...e),o.uGlassy.value=i,o.uFilmK.value.set(n,r,1),this.film.visible=!i}set(t,e,i,n,r,o,a){let c=this.u,l=Math.cos(i),h=Math.sin(i);c.uLevel.value=t;let u=1/0,f=-1/0;for(let g=0;g<=60;g++){let p=-.034+g*.00125,m=(e+p*h)/Math.max(l,.001),_=m<.0046||m>.0845?0:g_(m)+(p>0?.0105*Math.max(0,(m-.052)/.03)**2:0);Math.abs(p)<_&&(u=Math.min(u,p),f=Math.max(f,p))}a&&a[1]>u&&(f=Math.min(f,a[1]));let d=u<f?(u+f)/2:0;c.uOver.value.set(a?a[1]*l+a[2]*h-.006:1,a?62*Math.min(1,Math.max(0,(e-a[0])/.001+.5)):0),c.uCut.value.set(d,(e+d*h)/Math.max(l,.001),l,h);let v=this.was||={};(o||v.a===void 0)&&(v.a=n,v.ta=v.tb=.2,v.b=[-1,1,0],v.lean=0),n>v.a&&(v.a=n),n<v.a-4e-4&&(v.ta+=r),i>v.lean?(v.lean=i,v.b=[e,l,h],v.tb=.2):v.tb+=r,i<.05&&v.tb>90&&(v.lean=0),c.uFilmA.value.set(v.a,v.ta),c.uFilmB.value.set(...v.b,v.tb)}},g_=s=>{let t=Math.min(15.999,Math.max(0,(s-.004)/.005)),e=Math.floor(t);return ss[e]+(ss[e+1]-ss[e])*(t-e)},Gd="attribute float aKind; attribute vec3 aGo; varying float vKind, vR; varying vec3 vSeen, vMid, vGo, vAxis_; varying float vLong; void main() { vec3 c = instanceMatrix[3].xyz, n = mat3(instanceMatrix) * position; vKind = aKind; vR = length(instanceMatrix[0].xyz); vLong = length(instanceMatrix[1].xyz) / vR; vAxis_ = normalize(instanceMatrix[1].xyz); vMid = c; vGo = aGo; float px = 0.0007 * length(cameraPosition - c); /* a little wider, so that no edge is cut off */ vSeen = c + n * (1.06 + px / vR) + aGo * (dot(n, aGo) > 0.0 ? 0.5 : -0.5); gl_Position = projectionMatrix * viewMatrix * vec4(vSeen, 1.0); }",Wd=`varying float vKind, vR, vLong; varying vec3 vSeen, vMid, vGo, vAxis_;
vec3 round_(vec3 v) { return v + vAxis_ * dot(v, vAxis_) * (1.0 / vLong - 1.0); } // as if the drop were a perfect ball
vec2 swift() { vec3 d = normalize(round_(vSeen - cameraPosition)), e = round_(vMid - 0.5 * vGo - cameraPosition), v = round_(vGo); e -= d * dot(e, d); v -= d * dot(v, d); float A = dot(v, v), B = dot(e, v), l = length(e), px = max(fwidth(l), 1e-7); if (A < 1e-12) return vec2(0.0, clamp((vR - l) / px + 0.5, 0.0, 1.0)); float C = dot(e, e) - vR * vR, D = B * B - A * C; if (D <= 0.0) return vec2(0.0); D = sqrt(D); vec2 t = clamp(vec2(-B - D, -B + D) / A, 0.0, 1.0); return t; }
void swiftAt(float t, out vec3 p, out vec3 n) { vec3 d = normalize(round_(vSeen - cameraPosition)), e = round_(vMid + (t - 0.5) * vGo - cameraPosition); float b = dot(e, d), h = sqrt(max(vR * vR - dot(e, e) + b * b, 1e-4 * vR * vR)); vec3 q = d * (b - h) - e; n = normalize(q); q += vAxis_ * dot(q, vAxis_) * (vLong - 1.0); p = vMid + (t - 0.5) * vGo + q; }
`,fl=class{constructor(t,e){this.mesh=new Fn(new or(1,14,10),new le({name:"drops",transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:fi,blendSrc:ei,blendDst:Nn,uniforms:{...t,uTintA:{value:new N(.95,.915,.85)},uTintB:{value:new N(.2,.08,.025)},uMilky:{value:1},uAbs:{value:new _t},uSca:{value:new _t},uIor:{value:1.333},uThick:{value:0}},vertexShader:Gd,fragmentShader:Wd+"vec3 vWP, vWN, vLP;"+Yd.replace("centroid varying vec3 vWP, vWN, vLP;","").replace("centroid varying float vKind, vR;","").replace("void main()","void look()")+"void main() { vec2 t = swift(); if (t.y - t.x < 0.004) discard; vec4 c = vec4(0.0); for (int i = 0; i < 3; i++) { swiftAt(mix(t.x, t.y, (float(i) + 0.5) / 3.0), vWP, vWN); vLP = vWN; look(); c.rgb += min(gl_FragColor.rgb, vec3(20.0)) / 3.0; } gl_FragColor = vec4(c.rgb, 1.0) * (t.y - t.x); }"}),e),this.kind=new Zi(new Float32Array(e),1),this.go=new Zi(new Float32Array(e*3),3),this.mesh.geometry.setAttribute("aKind",this.kind),this.mesh.geometry.setAttribute("aGo",this.go),this.depth=new Fn(this.mesh.geometry,new le({name:"drops-depth",vertexShader:Gd,fragmentShader:Wd+"void main() { vec2 t = swift(); if (t.y - t.x < 0.5) discard; gl_FragColor = vec4(1.0); }",colorWrite:!1}),e),this.depth.instanceMatrix=this.mesh.instanceMatrix,this.depth.frustumCulled=!1,this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new Bt,this.q=new Di,this.v=new N,this.up=new N(0,1,0),this.p=new N,this.s=new N}update(t,e=0){let i=t.n;for(let n=0;n<t.n;n++){let r=n*8,o=t.d,a=o[r+3],c=1+.09*Math.cos(Math.sqrt(43e-5/(a*a*a))*Math.abs(o[r+5])/9.81);this.v.set(o[r+4],o[r+5],o[r+6]).normalize(),this.q.setFromUnitVectors(this.up,this.v),this.m.compose(this.p.set(o[r],o[r+1],o[r+2]),this.q,this.s.set(a/Math.sqrt(c),a*c,a/Math.sqrt(c))),this.mesh.setMatrixAt(n,this.m),this.kind.array[n]=o[r+7];for(let l=0;l<3;l++)this.go.array[n*3+l]=o[r+4+l]*e}this.mesh.count=this.depth.count=i,this.depth.visible=i>0,i&&(this.mesh.instanceMatrix.needsUpdate=this.kind.needsUpdate=this.go.needsUpdate=!0)}},dl=class{constructor(t,e,i){let n=new le({name:"bubbles",uniforms:{...t,uSurf:e.uSurf,uFilmC:{value:new N(.55,.36,.2)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:fi,blendSrc:ei,blendDst:Nn,vertexShader:`attribute vec4 aAt; uniform sampler2D uSurf; varying vec3 vWP, vWN; varying float vSmall, vFoam; void main() { vFoam = aAt.w; vSmall = 1.0 - smoothstep(0.00022, 0.00065, aAt.z); float h = textureLod(uSurf, aAt.xy / ${(2.06*J.R).toFixed(5)} + 0.5, 0.0).x * 0.001; float tall = clamp(0.30 + 330.0 * aAt.z, 0.30, 0.86); vWN = normalize(position / vec3(1.0, tall, 1.0)); vWP = vec3(aAt.x, ${Ut.toFixed(4)} + h - aAt.z * 0.12 * tall, aAt.y) + position * aAt.z * vec3(1.0, tall, 1.0); /* the smaller, the flatter: a small one stays nearly whole under the surface */ gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN; varying float vSmall, vFoam; uniform vec3 uFilmC; ${mi} ${Oi} ${Bi} ${Is} ${Lr} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float c = max(0.05, dot(N, V)), F = fresnel(c, 1.33), sv = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0), foot = (1.0 - smoothstep(0.0, 0.17, N.y)); float px = length(fwidth(N)); F = mix(2.0 * F / (1.0 + F), 0.10, clamp(px * 0.9 - 0.15, 0.0, 1.0)); /* both faces of the film; where a pixel holds much of a dome, what the whole dome mirrors */ vec3 R = reflect(-V, N), L = min(room(R, 1.0 + log2(max(1.0, px * float(textureSize(uRoom, 0).x) * 0.30))), vec3(6.0)) * F + min(glint(N, V, 0.05 + 0.35 * px, sv, 1.34), vec3(14.0)); float ring = mix(foot * 0.34 + 0.01, mix(0.04, 0.42, vFoam), vSmall); /* the wet foot of a film and the liquid between fine bubbles that lie close together scatter light: that is what makes foam brown. One alone is a clear dome with a glint. */ L += uFilmC * 0.31830989 * (SUN_E * sv * 0.55 + skyIrradiance(vec3(0.0, 1.0, 0.0))) * ring; gl_FragColor = vec4(L, clamp(F + ring, 0.0, 1.0)); }`});this.film=n.uniforms.uFilmC.value,this.parts=[[24,10],[9,3]].map(([r,o])=>{let a=new or(1,r,o,0,2*Math.PI,0,Math.PI/2),c=new gs;c.index=a.index,c.setAttribute("position",a.attributes.position);let l=new Zi(new Float32Array(i*4),4);c.setAttribute("aAt",l),c.instanceCount=0;let h=new Qt(c,n);return h.frustumCulled=!1,{b:c,at:l,mesh:h}}),this.under=e.uBub.value,this.many=e.uBubN,this.deep=[]}update(t,e){let i=t.d,n=[0,0],r=this.deep;r.length=0;for(let a=0;a<t.n;a++){let c=a*4;if(i[c+3]>0){r.push(c);continue}let l=i[c+2]>7e-4?0:1,h=this.parts[l].at.array,u=n[l]++*4;h[u]=i[c],h[u+1]=i[c+1],h[u+2]=i[c+2],h[u+3]=t.crowd[a]}this.parts.forEach((a,c)=>{a.b.instanceCount=n[c],a.mesh.visible=n[c]>0,n[c]&&(a.at.needsUpdate=!0)}),r.length>this.under.length&&r.sort((a,c)=>i[c+2]*Math.exp(-120*i[c+3])-i[a+2]*Math.exp(-120*i[a+3]));let o=this.many.value=Math.min(r.length,this.under.length);for(let a=0;a<o;a++){let c=r[a];this.under[a].set(i[c],e-J.FLOOR_Y-i[c+3]-i[c+2],i[c+1],i[c+2])}}};function jd(s,t=420){let e=new Float32Array(t*4);for(let r=0;r<e.length;r++)e[r]=Math.random();let i=new Se;i.setAttribute("position",new ve(new Float32Array(t*3),3)),i.setAttribute("aR",new ve(e,4));let n=new Yn(i,new le({name:"dust",uniforms:{...s,uPx:{value:1e3}},transparent:!0,depthWrite:!1,blending:fi,blendSrc:ei,blendDst:ei,vertexShader:`attribute vec4 aR; uniform float uTime, uPx; varying float vB; ${mi} void main() { vec3 p = vec3(-0.32, 0.01, -0.30) + aR.xyz * vec3(0.66, 0.34, 0.62); float t = uTime * 0.05; p += vec3(sin(t * (1.0 + aR.w) + aR.y * 40.0), 0.6 * sin(t * 1.3 + aR.x * 50.0), cos(t * (0.8 + aR.z) + aR.x * 30.0)) * 0.035; p.x = mod(p.x + 0.33 + t * 0.10 * aR.w, 0.66) - 0.33; vec4 q = viewMatrix * vec4(p, 1.0); float tw = 0.35 + 0.65 * pow(max(0.0, 0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * aR.w) + aR.z * 90.0)), 3.0); float r = 0.00006 + 0.00009 * aR.w; float px = r / -q.z * uPx; gl_PointSize = max(1.6, px * 2.0); vB = uSun * windowLight(p) * tw * min(1.0, px * px * 1.2) * smoothstep(0.08, 0.2, -q.z); gl_Position = projectionMatrix * q; }`,fragmentShader:"varying float vB; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.60) * vB * w * 0.85, 0.0); }"}));return n.frustumCulled=!1,n.name="dust",n}function Kd(s,t,e){let i=new Qt(new vs(.012,.024),new le({name:"flame",uniforms:{uTime:s.uTime,uCandle:s.uCandle,uAt:{value:new N(t,.0365,e)}},transparent:!0,depthWrite:!1,blending:fi,blendSrc:ei,blendDst:Nn,vertexShader:"uniform vec3 uAt; varying vec2 vU; void main() { vU = uv; vec3 f = normalize(cameraPosition - uAt), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uAt + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:`uniform float uTime; uniform vec4 uCandle; varying vec2 vU; float chord(float r, float x) { return sqrt(max(0.0, r * r - x * x)); } void main() {
  float tall = 17.0 + 0.8 * sin(uTime * 3.1) + 0.5 * sin(uTime * 7.7 + 1.0), y = vU.y * 24.0 - 1.5, s = y / tall, x = (vU.x * 2.0 - 1.0) * 6.0 + s * s * (0.50 * sin(uTime * 2.1) + 0.30 * sin(uTime * 5.3 + 1.0) + 0.12 * sin(uTime * 11.7)); float thread = (1.0 - smoothstep(0.42, 0.62, abs((vU.x * 2.0 - 1.0) * 6.0 - 0.05 * max(0.0, y) * max(0.0, y)))) * (1.0 - smoothstep(3.6, 4.1, y)); if (s >= 1.0 || (s <= 0.0 && thread <= 0.0)) discard; s = max(s, 0.0); // mm; thread: the wick
  float R = 8.0 * sqrt(s) * pow(1.0 - s, 0.95), dark = 0.80 * R * sqrt(max(0.0, 1.0 - s / 0.40)), all_ = chord(R, x), soot = (all_ - chord(dark, x)) / 3.1 * smoothstep(0.08, 0.42, s) * (1.0 - 0.45 * smoothstep(0.70, 1.0, s)), gas = (all_ - chord(0.86 * R, x)) / 3.1 * (1.0 - smoothstep(0.10, 0.36, s));
  gl_FragColor = vec4((mix(vec3(9.0, 3.6, 0.7), vec3(11.0, 6.3, 2.0), smoothstep(0.1, 0.7, soot)) * soot + vec3(0.12, 0.30, 1.30) * gas) * step(0.0001, uCandle.w) * (1.0 - 0.5 * thread) + thread * mix(vec3(0.012), vec3(1.6, 0.35, 0.04), smoothstep(2.9, 3.9, y)), max(0.10 * soot, thread)); }`}));return i.frustumCulled=!1,i.name="flame",i}var x_=(s=16)=>{let t=new jn(2,2,2,s,s,s);return t.deleteAttribute("uv"),t.deleteAttribute("normal"),t},Zd="float RO = 0.24; float dents(vec3 p, float s) { return (0.75 + 0.8 * RO) * (0.034 * sin(2.3 * p.x + s + 0.8 * p.z) * sin(2.0 * p.y + 1.7 * s) + 0.026 * sin(3.1 * p.z + 2.3 * s) * sin(2.6 * p.x - 1.4 * p.y + s) + 0.011 * sin(7.3 * p.x + p.y * 2.0 + s) * sin(6.1 * p.z - p.y + s)); }";function Jd(s,t){let e=new le({name:"ice",uniforms:t,vertexShader:`attribute float aWhich; centroid varying vec3 vWP, vAt; varying float vWhich; ${br} ${Zd} void main() { int i = int(aWhich + 0.5); RO = uIceR[i]; { vec3 a = abs(position), e = vec3(1.0 - RO), c = min(a * 2.0, 1.0) * e, o = max(a * 2.0 - 1.0, 0.0), s = vec3(position.x < 0.0 ? -1.0 : 1.0, position.y < 0.0 ? -1.0 : 1.0, position.z < 0.0 ? -1.0 : 1.0), n = s * normalize(o), q = s * c + n * RO; vAt = q - n * dents(q, 2.1 * aWhich + 0.7); } vWhich = aWhich; vWP = uIceAt[i].xyz + vec3(0.0, ${Ut.toFixed(5)}, 0.0) + iceOut(i, vAt * uIceAt[i].w); gl_Position = i < uIceN ? projectionMatrix * viewMatrix * vec4(vWP, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`centroid varying vec3 vWP, vAt; varying float vWhich; uniform vec3 uFloorColor; ${Vi} ${mi} ${Oi} ${Bi} ${pn} ${Ao} ${Is} ${Lr}
const float LEVEL = ${Ut.toFixed(5)}, N_ICE = 1.31;
/** The block's skin, a little dented by melting. */
${Zd}
float skin(vec3 p, float s) { return iceBody(p, RO) + dents(p, s); }
vec3 facing(vec3 p, float s) { vec2 e = vec2(0.02, -0.02); return normalize(e.xyy * skin(p + e.xyy, s) + e.yyx * skin(p + e.yyx, s) + e.yxy * skin(p + e.yxy, s) + e.xxx * skin(p + e.xxx, s)); }
float cloud(vec3 p, float s) { float r = length(p); vec3 d = p / max(r, 0.05); return 1.5 * smoothstep(0.95, 0.25, r) * smoothstep(0.38, 0.72, fbm(d * 5.5 + vec3(0.6 * r) + s)) + 0.5 * smoothstep(0.55, 0.1, r); } // it froze from the outside in and pushed its air ahead of it: threads of bubbles that point to a white heart
vec3 daylight() { return skyIrradiance(vec3(0.0, 1.0, 0.0)) * uAmb; }
/** The drink at w, lit from above: only what comes back out of it. */
vec3 drinkAt(vec3 w, float down) { float c = dyeAt(uDye, w.xz, down).x; return bandsToRGB(bodyReflects(absorbs(c), scatters(c))) * 0.31830989 * (daylight() + SUN_E * SUN_DIR.y * uSun * 0.5 * windowLight(w)); }
/** What a look from w along o meets in the air above the drink: the drink with the room mirrored in it, the wall of the cup, or the room. */
vec3 around(vec3 w, vec3 o, float soft) {
  vec2 p = w.xz, d = o.xz; float A = max(dot(d, d), 1e-6), B = dot(p, d), C = dot(p, p) - R_CUP * R_CUP, s = (-B + sqrt(max(0.0, B * B - A * C))) / A, y = w.y + o.y * s; vec3 wall = uGlassCup > 0.5 ? room(o, soft + 1.0) * 0.85 : uFloorColor * 0.31830989 * daylight() * 0.95;
  vec3 far = mix(wall, room(o, soft), uGlassCup > 0.5 ? smoothstep(-0.02, 0.05, o.y) : smoothstep(-0.0010, 0.0006, y - ${(Ut+.012).toFixed(5)})); float wide = clamp(0.5 * exp2(soft) / (float(textureSize(uRoom, 0).x) * 0.16), 0.01, 0.6), air = smoothstep(-wide, wide, o.y); /* a round edge inside one pixel looks both up and down: it shows the mean of both, or it turns into a row of dots */ if (air >= 1.0) return min(far, vec3(12.0)); o.y = min(o.y, -0.01);
  float t = max(0.0, w.y - LEVEL) / -o.y; vec3 h = w + o * t; vec3 up = vec3(o.x, -o.y, o.z); float F = 0.02 + 0.98 * pow(1.0 + o.y, 5.0); vec3 low = drinkAt(h, 0.0005) * (1.0 - F) + min(room(up, soft + 1.0), vec3(8.0)) * F; return mix(mix(low, wall, smoothstep(-0.001, 0.001, length(h.xz) - R_CUP)), min(far, vec3(12.0)), air);
}
void main() {
  int i = int(vWhich + 0.5); RO = uIceR[i]; float a = uIceAt[i].w, seed = 2.1 * vWhich + 0.7; if (vWP.y < LEVEL + surf(vWP.xz).x * 0.001 - 0.0015) discard; vec3 V = normalize(cameraPosition - vWP), v = iceIn(i, V), n = facing(vAt, seed); if (dot(n, v) < 0.02) n = normalize(n + v * (0.02 - dot(n, v))); vec3 N = iceOut(i, n);
  vec3 k = max(abs(vAt) - 1.0 + RO, 0.0) / RO; float bend = min(1.0, 3.0 * (k.x + k.y + k.z - max(k.x, max(k.y, k.z)))) /* on a melted edge, not on a face */, c = dot(n, v), F = fresnel(rim(max(0.03, c), a * RO / max(0.01, bend), vWP), N_ICE), sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.003, SUN_DIR, 0.0); vec3 R = reflect(-V, N); float ang = max(length(dFdx(R)), length(dFdy(R))), soft = log2(max(1.0, ang * float(textureSize(uRoom, 0).x) * 0.16)); vec3 mirror = around(vWP, R, soft);
  vec3 t = refract(-v, n, 1.0 / N_ICE), q = vAt, col = vec3(0.0); float left = 1.0, milky = 0.0;
  for (int b = 0; b < 3; b++) {
    float s = 0.03; for (int k = 0; k < 11; k++) s += clamp(-skin(q + t * s, seed), 0.0, 1.0); vec3 e = q + t * s, m = facing(e, seed), w = uIceAt[i].xyz + vec3(0.0, LEVEL, 0.0) + iceOut(i, e * a);
    { vec3 h = q + t * s * 0.3, g = q + t * s * 0.7; milky += left * s * (0.06 + 0.5 * cloud(h, seed) + 0.5 * cloud(g, seed)); } /* air that froze in last sits in the middle */
    float down = LEVEL + surf(w.xz).x * 0.001 - w.y, wet = smoothstep(-0.0004, 0.0004, down); vec3 o = refract(t, -m, N_ICE); float open_ = dot(o, o) > 0.5 ? 1.0 : 0.0; vec3 out_ = open_ > 0.5 ? iceOut(i, o) : vec3(0.0, 1.0, 0.0); float Fo = mix(1.0, fresnel(max(0.05, dot(o, m)), N_ICE), open_);
    col += left * mix((1.0 - Fo) * around(w, out_, soft + 1.0), drinkAt(w, max(0.0, down)) * exp(-0.012 * down * 1000.0), wet); left *= mix(Fo, 0.0, wet); t = reflect(t, m); q = e - m * 0.02; }
  col += left * 0.25 * daylight(); vec3 white = 0.31830989 * 0.85 * (0.8 * daylight() + 0.2 * skyIrradiance(-N) + SUN_E * sv * 0.45); col = mix(col, white, 1.0 - exp(-milky));
  gl_FragColor = vec4(col * (1.0 - F) + mirror * F + min(glint(N, V, sqrt(0.0016 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, N_ICE), vec3(16.0)), 1.0);
}`}),i=new gs,n=x_();i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("aWhich",new Zi(Float32Array.from({length:Ee},(o,a)=>a),1)),i.instanceCount=Ee;let r=new Qt(i,e);return r.name="ice",r.frustumCulled=!1,r.visible=!1,r}var Io=`
uniform sampler2D uDepth; uniform mat4 uInvProj, uCam; uniform vec2 uNF;
float rawZ(vec2 uv) { return textureLod(uDepth, uv, 0.0).x; }
float viewZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }  // distance in front of the camera
vec3 viewPos(vec2 uv, float d) { vec4 p = uInvProj * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`,pl="float ign2(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function y_(s=32){let t=new Uint8Array(s*s*s*4),e=(n,r,o)=>{let a=Math.min(1,Math.max(0,(o-n)/(r-n)));return a*a*(3-2*a)};for(let n=0;n<s;n++)for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=[o,r,n].map(v=>v/(s-1)),c=.2126*a[0]+.7152*a[1]+.0722*a[2],l=e(.45,1,c),h=1-e(0,.42,c);a=a.map((v,g)=>v+l*[.012,.003,-.012][g]+h*[-.004,-.002,.003][g]),a=a.map(v=>{let g=v*v*(3-2*v);return v+.22*(g-v)});let u=.2126*a[0]+.7152*a[1]+.0722*a[2],f=1.07-.1*l;a=a.map(v=>u+(v-u)*f);let d=((n*s+r)*s+o)*4;for(let v=0;v<3;v++)t[d+v]=Math.round(255*Math.min(1,Math.max(0,a[v])));t[d+3]=255}let i=new er(t,s,s,s);return i.minFilter=i.magFilter=ce,i.wrapS=i.wrapT=i.wrapR=Ye,i.unpackAlignment=1,i.needsUpdate=!0,i}var Lo=4,Fo=1/400,Fu=()=>Array.from({length:Lo},()=>new _t),Qd=s=>[2,3].map(t=>{let e=1,i=0;for(let n=s%16+1;n>0;n=Math.floor(n/t))e/=t,i+=e*(n%t);return i-.5}),ml=class{constructor(t,e){this.renderer=t,this.shared=e,this.on={ao:!0,keep:!0,fog:!0,dof:!0,bloom:!0,tone:!0,grade:!0,grain:!0},this.focus=.5,this.aperture=5.6,this.exposure=1,this.lut=y_();let i={uDepth:null,uInvProj:new Bt,uCam:new Bt,uNF:new At};this.pAO=new De("gtao",Io+pl+`
      uniform vec2 uTexel; uniform float uRadius, uProjY, uSlices, uTick;
      void main() {
        float d0 = rawZ(vUv); if (d0 >= 1.0) { o0 = vec4(1.0, 0.0, 0.0, 1.0); return; } vec3 P = viewPos(vUv, d0);
        vec2 e = uTexel; vec3 r = viewPos(vUv + vec2(e.x, 0), rawZ(vUv + vec2(e.x, 0))) - P, l = P - viewPos(vUv - vec2(e.x, 0), rawZ(vUv - vec2(e.x, 0))), t = viewPos(vUv + vec2(0, e.y), rawZ(vUv + vec2(0, e.y))) - P, b = P - viewPos(vUv - vec2(0, e.y), rawZ(vUv - vec2(0, e.y)));
        vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)), V = normalize(-P); float vis = 0.0, phi = ign2(gl_FragCoord.xy + 5.588238 * uTick), pr = min(uRadius * uProjY / -P.z, 0.22);
        for (float s = 0.0; s < uSlices; s++) {
          float a = (s + phi) * 3.14159265 / uSlices; vec2 w = vec2(cos(a), sin(a)); vec3 D = vec3(w, 0.0), oD = D - dot(D, V) * V, ax = normalize(cross(D, V)), pn = N - ax * dot(N, ax); float pl = length(pn), n = sign(dot(oD, pn)) * acos(clamp(dot(pn, V) / max(pl, 1e-4), -1.0, 1.0)); vec2 h = vec2(-1.0);
          for (int k = 0; k < 2; k++) for (float i = 0.0; i < 5.0; i++) { float q = (i + fract(phi * 7.13 + s * 0.37)) / 5.0; q = q * q + 0.012; vec2 o = w * q * pr * vec2(e.x / e.y, 1.0) * (k == 0 ? 1.0 : -1.0); vec3 S = viewPos(vUv + o, rawZ(vUv + o)) - P; float L = length(S), fall = clamp(1.0 - L * L / (uRadius * uRadius), 0.0, 1.0); h[k] = max(h[k], mix(-1.0, dot(S / max(L, 1e-6), V), fall)); }
          float h1 = n + max(-acos(clamp(h.y, -1.0, 1.0)) - n, -1.5708), h2 = n + min(acos(clamp(h.x, -1.0, 1.0)) - n, 1.5708); vis += pl * 0.25 * (-cos(2.0 * h1 - n) + cos(n) + 2.0 * h1 * sin(n) - cos(2.0 * h2 - n) + cos(n) + 2.0 * h2 * sin(n));
        }
        o0 = vec4(clamp(vis / uSlices, 0.0, 1.0), -P.z, 0.0, 1.0);
      }`,{...i,uTexel:new At,uRadius:.035,uProjY:1,uSlices:3,uTick:0}),this.pBlur=new De("depth-blur",`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`,{uSrc:null,uStep:new At,uKeep:260}),this.pAir=new De("air",Io+mi+Oi+$0+pn+Ed+Sd+`
      uniform sampler2D uPast; uniform float uTime, uHaze, uSteps, uAirOn, uFresh; uniform vec3 uEye; uniform vec4 uSteam; /* the drink's level, warmth of the air at its surface and in the room, 1: it steams */ const float HALF_BOX = ${(vn.w/2).toFixed(4)}, TALL_BOX = ${vn.h.toFixed(4)};
      float steamAt(vec3 p) { // fog in the air over the cup (1/m): droplets of 2 thousandths of a millimetre, so 0.75 m2 of shade for each gram
        vec3 q = vec3(p.x, p.y - uSteam.x, p.z); vec2 e = abs(q.xz) / HALF_BOX; float f = dampAt(q); if (f > 0.004) { /* threads finer than the grid: hot and cool air lie side by side before they mix, and only the damper of them shows */ vec3 w = vec3(q.x, q.y - 0.14 * uTime, q.z); w += 0.006 * (vec3(vnoise(w * 70.0), 0.5, vnoise(w * 70.0 + 31.0)) - 0.5); float n = vnoise(w * vec3(150.0, 48.0, 150.0)) + 0.5 * vnoise(w * vec3(330.0, 110.0, 330.0) + 17.0) - 0.75; f = clamp(f + 0.8 * n * sqrt(f * (1.0 - f)) * smoothstep(0.002, 0.016, q.y), 0.0, 1.0); } return f < 0.004 ? 0.0 : 0.75 * fogOf(f, uSteam.yz) * smoothstep(0.0, 0.004, q.y) * (1.0 - smoothstep(0.70, 1.0, q.y / TALL_BOX)) * (1.0 - smoothstep(0.75, 1.0, max(e.x, e.y)));
      }
      float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
      void main() {
        float d = rawZ(vUv); vec3 vp = viewPos(vUv, min(d, 0.9999)); vec3 end = (uCam * vec4(vp, 1.0)).xyz, D = end - uEye; float far = length(D); D /= far; far = min(far, 1.7); float jit = ign(gl_FragCoord.xy), T = 1.0; vec3 L = vec3(0.0); float c = dot(D, SUN_DIR); vec3 sky = 0.16 * roomGlow(D, 0.0);
        if (uSteam.w > 0.5) { // the air above the cup
          vec3 lo = (vec3(-HALF_BOX, uSteam.x, -HALF_BOX) - uEye) / D, hi = (vec3(HALF_BOX, uSteam.x + TALL_BOX, HALF_BOX) - uEye) / D, near = min(lo, hi), away = max(lo, hi);
          { float t0 = max(max(near.x, near.y), max(near.z, 0.0)), t1 = min(min(away.x, away.y), min(away.z, far)); if (t1 > t0) { float dt = (t1 - t0) / uSteps; for (float i = 0.0; i < uSteps; i++) { vec3 p = uEye + D * (t0 + dt * (i + jit)); float k = steamAt(p); if (k > 0.001) { float sv = uSun * windowLight(p) * softOne(p); vec3 l = SUN_E * sv * (0.8 * hg(c, 0.84) + 0.2 * hg(c, 0.0)) + sky; float e = exp(-k * dt); L += T * (1.0 - e) * l; T *= mix(1.0, e, 0.3); /* droplets send five sixths of the light nearly straight on, so what lies behind is hardly dimmed, and a dark drink under thin steam stays dark. Only the sun, which comes from elsewhere, makes it shine */ } } } }
        }
        if (uAirOn > 0.5) { // dust and moisture in the window light
          float dt = far / 14.0; vec3 s = vec3(0.0); for (float i = 0.0; i < 14.0; i++) { vec3 p = uEye + D * dt * (i + jit); s += SUN_E * uSun * windowLight(p) * softOne(p) * (0.65 + 0.7 * vnoise(p * 13.0 + vec3(uTime * 0.05, -uTime * 0.03, 0.0))); } L += s * dt * uHaze * hg(c, 0.55) * T;
        }
        o0 = vec4(L, T); if (uFresh < 1.0) o0 = mix(textureLod(uPast, vUv, 0.0), o0, uFresh); // a few pictures together hide the steps of the march; more would smear what drifts
      }`.replace("float steamAt",`float softOne(vec3 p) { vec3 q = shadowUv(p); if (uShadowSet.z < 0.5 || any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0; return textureLod(uShadowMap, q.xy, 0.0).x > q.z + 0.002 ? 0.0 : 1.0; }
      float steamAt`),{...i,uTime:0,uPast:null,uFresh:1,uSteam:new _t,uDamp:bs(),uDampN:new _t(1,1,1,1),uHaze:.013,uSteps:26,uAirOn:1,uEye:new N,uShadowMap:null,uShadowSpan:null,uShadowSet:null,uSun:1,uSH:null,uTick:0}),this.pAO.u.uTick=this.pAO.material.uniforms.uTick=e.uTick;for(let r of["uShadowMap","uShadowSpan","uShadowSet","uSun","uSH","uTick"])this.pAir.u[r]=this.pAir.material.uniforms[r]=e[r];this.pApply=new De("apply",Io+`uniform sampler2D uSrc, uAO; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        o0 = vec4(c * m, z); }`,{...i,uSrc:null,uAO:null,uAOk:.75,uHalf:new At}),this.pKeep=new De("keep",Io+`uniform sampler2D uSrc, uWas; uniform mat4 uNow, uBefore; uniform vec2 uPx; uniform float uMix; uniform vec4 uStir; /* uStir: how much of each new picture counts where the drink moves, which the look-back knows nothing of; its level; how far out it reaches */
      vec3 pack(vec3 c) { c /= 1.0 + max(c.r, max(c.g, c.b)); return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); } vec3 unpack(vec3 y) { vec3 c = max(vec3(y.x + y.y - y.z, y.x + y.z, y.x - y.y - y.z), 0.0); return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.002); }
      vec4 sharp(vec2 uv) { vec2 p = uv / uPx, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w = w1 + w2, a = (c - 1.0) * uPx, b = (c + w2 / w) * uPx, d = (c + 2.0) * uPx; vec4 s = textureLod(uWas, b, 0.0) * w.x * w.y; float k = w.x * w.y;
        s += textureLod(uWas, vec2(b.x, a.y), 0.0) * w.x * w0.y; s += textureLod(uWas, vec2(a.x, b.y), 0.0) * w0.x * w.y; s += textureLod(uWas, vec2(d.x, b.y), 0.0) * w3.x * w.y; s += textureLod(uWas, vec2(b.x, d.y), 0.0) * w.x * w3.y; k += w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y; return max(s / k, 0.0); }
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); if (uMix >= 1.0) { o0 = c; return; } vec3 m = vec3(0.0), v = vec3(0.0), y0 = pack(c.rgb); float near = 1e9, last = 0.0; vec2 at = vUv; for (int i = 0; i < 9; i++) { vec2 u = vUv + vec2(i % 3 - 1, i / 3 - 1) * uPx; vec4 q = textureLod(uSrc, u, 0.0); vec3 y = pack(q.rgb); m += y; v += y * y; last = max(last, q.a); if (q.a < near) { near = q.a; at = u; } } m /= 9.0; v = sqrt(max(v / 9.0 - m * m, 0.0));
        vec4 P = vec4(viewPos(at, rawZ(at)), 1.0), a = uNow * P, b = uBefore * P; float part = uMix; if (uStir.x > part) { vec3 w = (uCam * P).xyz; if (length(w.xz) < uStir.z && w.y > uStir.y - 0.008 && w.y < uStir.y + 0.045) part = uStir.x; } vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w), was = vUv - go; float moved = length(go / uPx); if (any(greaterThan(abs(was - 0.5), vec2(0.5)))) { o0 = c; return; }
        vec4 h = sharp(was); vec3 y = pack(h.rgb), room = v * mix(1.4, 1.0, min(1.0, moved)) + 0.002, d = y - m, e = abs(d) / room; float over = max(e.x, max(e.y, e.z)); if (over > 1.0) y = m + d / over; /* towards the mean of what is there now */ o0 = vec4(unpack(mix(y, y0, part)), 1.0 / mix(1.0 / max(clamp(h.a, near, last), 1e-3), 1.0 / max(c.a, 1e-3), part)); /* 1 / depth averages to the share that each side of an edge has in the pixel */
      }`,{...i,uSrc:null,uWas:null,uNow:new Bt,uBefore:new Bt,uPx:new At,uMix:1,uStir:new _t}),this.pSweep=new De("sweep",Io+pl+`uniform sampler2D uSrc; uniform mat4 uNow, uBefore; uniform float uAspect, uShare; uniform vec2 uPx; uniform int uCount; uniform vec4 uEnds[${Lo}], uGo[${Lo}], uSize[${Lo}];
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); float phi = ign2(gl_FragCoord.xy); vec4 P = vec4(viewPos(vUv, rawZ(vUv)), 1.0), a = uNow * P, b = uBefore * P; vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w) * uShare; float far = length(go / uPx); if (far > 0.8) { vec4 s = vec4(0.0); for (int i = 0; i < 8; i++) s += textureLod(uSrc, clamp(vUv + go * ((float(i) + phi) / 8.0 - 0.5), uPx, 1.0 - uPx), 0.0); c = vec4(s.rgb / 8.0, c.a); }
        vec2 p = vec2(vUv.x * uAspect, vUv.y); for (int i = 0; i < uCount; i++) {
          vec2 A = uEnds[i].xy, l = uEnds[i].zw - A; float h = clamp(dot(p - A, l) / max(dot(l, l), 1e-9), 0.0, 1.0); vec2 v = mix(uGo[i].xy, uGo[i].zw, h), q = p - A - h * l; float s = clamp(dot(q, v) / max(dot(v, v), 1e-12), -0.5, 0.5); if (length(q - s * v) > uSize[i].x * 1.2) continue;
          vec3 on = vec3(0.0), off = vec3(0.0); float n = 0.0, z = mix(uSize[i].y, uSize[i].z, h); for (int j = 0; j < 12; j++) { vec2 u = p - v * ((float(j) + phi) / 12.0 - 0.5); vec4 t = textureLod(uSrc, vec2(u.x / uAspect, u.y), 0.0); if (abs(t.a - z) < uSize[i].w) { on += t.rgb; n += 1.0; } else off += t.rgb; }
          if (n < 0.5) continue; bool mine = abs(c.a - z) < uSize[i].w; vec3 back = !mine ? c.rgb : n < 11.5 ? off / (12.0 - n) : on / n; c = vec4(mix(back, on / n, n / 12.0), n > 6.0 ? z : c.a);
        }
        o0 = c;
      }`,{...i,uSrc:null,uNow:this.pKeep.u.uNow.value,uBefore:this.pKeep.u.uBefore.value,uAspect:1,uShare:.5,uPx:new At,uCount:0,uEnds:Fu(),uGo:Fu(),uSize:Fu()});let n="uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }";this.pCoc=new De("coc",n+`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec4 q[4]; float c[4], near = 0.0, far = -1.0; for (int i = 0; i < 4; i++) { q[i] = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); c[i] = coc(q[i].w); near = min(near, c[i]); far = max(far, c[i]); } float to = near < -0.0008 ? near : far, w = 0.0; bool away = near >= -0.0008 && far > 0.0008; if (away) for (int i = 0; i < 4; i++) if (c[i] > 0.0008) to = min(to, c[i]); vec3 s = vec3(0.0); // where an edge runs through, only what is blurred goes in: the sharp side is taken from the full picture. Of two things out of focus both count, or a thin far rim is there in one pixel and gone in the next
        for (int i = 0; i < 4; i++) { float k = (away ? step(0.0008, c[i]) + 1e-4 : exp(-abs(c[i] - to) * 2500.0)) / (1.0 + max(q[i].r, max(q[i].g, q[i].b)) * 0.25); s += q[i].rgb * k; w += k; } o0 = vec4(s / w, to); }`,{uSrc:null,uTexel:new At,uLens:new _t}),this.pBokeh=new De("bokeh",pl+`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; /* the same pattern for every pixel: turned at random, a thin bright line came out as a comb */ float mine = abs(c.a); float reach = uMax, tall = float(textureSize(uSrc, 0).y), gap = 6.2832 * reach * tall * tall / uTaps / 1.7;
        for (float i = 1.0; i <= uTaps; i++) { float t = (i - 0.5) / uTaps, area = 2.0 * t, r = t * reach /* closer together near the middle, or a barely blurred bright rim grows hairs */, a = i * 2.39996323; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, max(0.0, 0.5 * log2(r * gap))); /* each look is as wide as the gap to the next, or a thin bright line shows once per look, as a row of hairs */ float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = area * min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += area * step(r, size); }
        o0 = vec4(s / w, clamp(fg / uTaps * 5.0, 0.0, 1.0)); /* a: how much of something nearer spreads over this spot */ }`,{uSrc:null,uAspect:1,uMax:.02,uTaps:56}),this.pTent=new De("bokeh-smooth","uniform sampler2D uSrc, uCoc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); float a = 0.0, w = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vUv + vec2(x, y) * uTexel; vec4 q = textureLod(uSrc, u, 0.0); float t = float((2 - abs(x)) * (2 - abs(y))), k = t * (0.01 + smoothstep(0.0004, 0.0020, abs(textureLod(uCoc, u, 0.0).a)) + q.a); s += q.rgb * k; w += k; a += q.a * t; } o0 = vec4(s / w, a / 16.0); }",{uSrc:null,uCoc:null,uTexel:new At}),this.pDown=new De("bloom-down",`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`,{uSrc:null,uTexel:new At,uFirst:0}),this.pUp=new De("bloom-up","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }",{uSrc:null,uTexel:new At},{blending:fi}),this.pFinal=new De("final",pl+n+`
      uniform sampler2D uSrc, uBokeh, uBloom, uAir; uniform highp sampler3D uLut; uniform vec4 uOn; uniform vec4 uOn2; uniform float uExposure, uSeed, uAspect; uniform vec2 uTexel;
      // Filmic tone curve in the AgX style: mix the channels a little, bend them, unmix. tools/fit-tone.py fitted these numbers to Blender's own AgX view (mean error 0.2 of 255).
      const float K[17] = float[17](0.00001, 0.00083, 0.00447, 0.01379, 0.03910, 0.08479, 0.15003, 0.24525, 0.38260, 0.55054, 0.69443, 0.80376, 0.88491, 0.94508, 0.99011, 1.02099, 1.02192);
      float bend(float x) { float t = clamp(x, 0.0, 1.0) * 16.0; int i = min(int(t), 15); float f = t - float(i), b = K[i], c = K[i + 1], a = i > 0 ? K[i - 1] : 2.0 * b - c, d = i < 15 ? K[i + 2] : 2.0 * c - b; return b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))); }
      vec3 filmic(vec3 v) {
        const mat3 A = mat3(0.735930, 0.081514, 0.069946, 0.209031, 0.810121, 0.126262, 0.055039, 0.108365, 0.803792), B = mat3(1.326814, -0.095331, -0.104852, -0.251724, 1.120458, -0.166260, -0.075091, -0.025127, 1.271112);
        v = (log2(max(A * v, 1e-9)) + 12.0) / 18.0; return clamp(B * vec3(bend(v.r), bend(v.g), bend(v.b)), 0.0, 1.0); // display-encoded
      }
      float chance(uint k) { uvec2 p = uvec2(gl_FragCoord.xy); uint h = p.x * 374761393u + p.y * 668265263u + (uint(uSeed) * 7u + k) * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; h = (h ^ (h >> 15)) * 2654435761u; return float(h ^ (h >> 16)) / 4294967295.0; }
      void main() {
        vec2 uv = vUv; vec4 s = textureLod(uSrc, uv, 0.0); vec3 c = s.rgb;
        if (uOn.x > 0.5) { vec4 b = textureLod(uBokeh, uv, 0.0); float lo = 1.0 / s.a, hi = lo, mid = lo; for (int i = 0; i < 4; i++) { float d = 1.0 / textureLod(uSrc, uv + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * uTexel, 0.0).a; lo = min(lo, d); hi = max(hi, d); } float far = smoothstep(0.0009, 0.0026, abs(coc(1.0 / lo))), near = smoothstep(0.0009, 0.0026, abs(coc(1.0 / hi))); /* a pixel on an edge is blurred by the share of it that is blurred, not all or nothing: that would leave a row of dots */
          c = mix(c, b.rgb, max(b.a, hi - lo > 0.02 * hi ? mix(far, near, (mid - lo) / (hi - lo)) : smoothstep(0.0009, 0.0026, abs(coc(s.a))))); }
        { vec4 a = textureLod(uAir, uv, 0.0); c = c * a.a + a.rgb; } /* steam hangs where the lens is focused: mixed in any earlier, it would be blurred along with the room behind it */
        if (uOn.y > 0.5) c += textureLod(uBloom, uv, 0.0).rgb * 0.024;
        c *= uExposure; vec2 q = (uv - 0.5) * vec2(uAspect, 1.0); if (uOn2.x > 0.5) c *= 1.0 / pow(1.0 + dot(q, q) * 0.30, 2.0);
        c = uOn.z > 0.5 ? filmic(c) : pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); if (uOn.w > 0.5) c = texture(uLut, c * (31.0 / 32.0) + 0.5 / 32.0).rgb;
        float g = chance(1u) + chance(2u) - 1.0; /* truly random: an ordered pattern shows as a weave */ c += g * (uOn2.y > 0.5 ? 0.013 * (1.0 - 0.6 * c.g) : 0.003); o0 = vec4(c, 1.0);
      }`,{uSrc:null,uBokeh:null,uBloom:null,uAir:null,uLens:this.pCoc.u.uLens.value,uLut:this.lut,uOn:new _t(1,1,1,1),uOn2:new _t(1,1,0,0),uExposure:1,uSeed:0,uAspect:1,uTexel:new At})}resize(t,e){for(let r of this.targets||[])r.dispose();let i=Math.max(1,t>>1),n=Math.max(1,e>>1);this.w=t,this.h=e,this.hw=i,this.hh=n,this.ao=Ue(i,n),this.ao2=Ue(i,n),this.air=Ue(i,n),this.air2=Ue(i,n),this.airs=[Ue(i,n),Ue(i,n)],this.main=Ue(t,e),this.kept=this.on.keep===!1?null:[Ue(t,e),Ue(t,e)],this.count=0,this.swept=this.on.keep===!1?null:Ue(t,e),this.coc=Ue(i,n,{mip:!0}),this.bokeh=Ue(i,n),this.bokeh2=Ue(i,n),this.mips=[];for(let r=0,o=i,a=n;r<6&&Math.min(o,a)>6;r++,o>>=1,a>>=1)this.mips.push(Ue(o,a));this.targets=[...this.kept||[],...this.swept?[this.swept]:[],this.ao,this.ao2,this.air,this.air2,...this.airs,this.main,this.coc,this.bokeh,this.bokeh2,...this.mips]}run(t,e,i,{time:n,steam:r=null,out:o=null,lens:a=null,movers:c=[],stir:l=null,taps:h=56,airSteps:u=26,slices:f=3}){let d=this.renderer,v=this.on,g=this.w/this.h,p=[i.near,i.far];for(let A of[this.pAO,this.pAir,this.pApply])A.u.uDepth.value=e,A.u.uInvProj.value.copy(i.projectionMatrixInverse),A.u.uCam.value.copy(i.matrixWorld),A.u.uNF.value.set(...p);v.ao&&(this.pAO.u.uTexel.value.set(1/this.w,1/this.h),this.pAO.set({uProjY:.5/Math.tan(i.fov*Math.PI/360),uSlices:f}).render(d,this.ao),this.pBlur.set({uKeep:260}),this.pBlur.u.uStep.value.set(1/this.hw,0),this.pBlur.set({uSrc:this.ao.texture}).render(d,this.ao2),this.pBlur.u.uStep.value.set(0,1/this.hh),this.pBlur.set({uSrc:this.ao2.texture}).render(d,this.ao)),this.pAir.u.uEye.value.setFromMatrixPosition(i.matrixWorld);{let A=this.pAir.u;A.uSteam.value.w=0,r&&v.steam!==!1&&(A.uSteam.value.set(r.level,r.warm,r.room,1),A.uDampN.value.fromArray(r.size))}this.pAir.set({uTime:n,uAirOn:v.fog?1:0,uSteps:u,uPast:this.airs[0].texture,uFresh:v.keep&&a&&this.count?this.shift>.5?.75:.4:1}).render(d,this.airs[1]),this.airs.reverse(),this.pBlur.set({uKeep:0,uSrc:this.airs[0].texture}),this.pBlur.u.uStep.value.set(.75/this.hw,0),this.pBlur.render(d,this.air2),this.pBlur.u.uStep.value.set(0,.75/this.hh),this.pBlur.set({uSrc:this.air2.texture}).render(d,this.air),this.pApply.u.uHalf.value.set(1/this.hw,1/this.hh),this.pApply.set({uSrc:t,uAO:this.ao.texture,uAOk:v.ao?.75:0}).render(d,this.main);let m=this.main;if(v.keep&&this.kept&&a){let A=this.now||=new Bt,x=this.was||=new Bt,E=this.pKeep.u,w=this.spot||=new N;A.multiplyMatrices(a,i.matrixWorldInverse),this.count||x.copy(A),E.uNow.value.copy(a),E.uBefore.value.multiplyMatrices(x,i.matrixWorld);for(let C of[this.pKeep,this.pSweep])C.u.uDepth.value=e,C.u.uInvProj.value.copy(i.projectionMatrixInverse),C.u.uNF.value.set(...p),C.u.uPx.value.set(1/this.w,1/this.h);E.uCam.value.copy(i.matrixWorld),E.uStir.value.set(...l||[0,0,0],0),this.pKeep.set({uSrc:m.texture,uWas:this.kept[0].texture,uMix:Math.max(1/(this.count+1),.07)}).render(d,this.kept[1]),this.kept.reverse(),m=this.kept[0],this.count++,w.set(0,Ut,0).applyMatrix4(A);let b=w.x,y=w.y;w.set(0,Ut,0).applyMatrix4(x);let S=.25*Math.hypot((b-w.x)*this.w,(y-w.y)*this.h);if(x.copy(A),this.shift=S,c.length||S>.5){let C=this.pSweep.u,T=Math.min(Lo,c.length),L=g;for(let F=0;F<T;F++){let P=c[F],D=(Ht,Nt)=>(w.set(Ht[0]+Nt[0]*Fo,Ht[1]+Nt[1]*Fo,Ht[2]+Nt[2]*Fo).applyMatrix4(A),[(w.x*.5+.5)*L,w.y*.5+.5]),H=[0,0,0],O=Ht=>-w.set(...Ht).applyMatrix4(i.matrixWorldInverse).z,j=D(P.a,H),W=D(P.b,H),X=D(P.a,P.va),it=D(P.b,P.vb),bt=O(P.a),dt=O(P.b);C.uEnds.value[F].set(...j,...W),C.uGo.value[F].set(X[0]-j[0],X[1]-j[1],it[0]-W[0],it[1]-W[1]),C.uSize.value[F].set(P.r*a.elements[5]/2/Math.max(.03,Math.min(bt,dt)),bt,dt,P.r*1.6+.002)}this.pSweep.set({uSrc:m.texture,uAspect:g,uCount:T}).render(d,this.swept),m=this.swept}}if(v.dof){let A=.012/Math.tan(i.fov*Math.PI/360),x=A*A/(this.aperture*Math.max(.02,this.focus-A))/.024*.5,E=.021;this.pCoc.u.uLens.value.set(x,this.focus,E,0),this.pCoc.u.uTexel.value.set(1/this.w,1/this.h),this.pCoc.set({uSrc:m.texture}).render(d,this.coc),this.pBokeh.set({uSrc:this.coc.texture,uAspect:g,uMax:E,uTaps:h}).render(d,this.bokeh2),this.pTent.u.uTexel.value.set(1/this.hw,1/this.hh),this.pTent.set({uSrc:this.bokeh2.texture,uCoc:this.coc.texture}).render(d,this.bokeh)}if(v.bloom){let A=m;this.mips.forEach((x,E)=>{this.pDown.u.uTexel.value.set(1/A.width,1/A.height),this.pDown.set({uSrc:A.texture,uFirst:E?0:1}).render(d,x),A=x});for(let x=this.mips.length-1;x>0;x--)this.pUp.u.uTexel.value.set(1/this.mips[x].width,1/this.mips[x].height),this.pUp.set({uSrc:this.mips[x].texture}).render(d,this.mips[x-1])}let _=this.pFinal.u;_.uOn.value.set(v.dof?1:0,v.bloom?1:0,v.tone?1:0,v.grade?1:0),_.uOn2.value.set(v.grain?1:0,v.grain?1:0,0,0),this.pFinal.u.uTexel.value.set(1/this.w,1/this.h),this.pFinal.set({uSrc:m.texture,uBokeh:this.bokeh.texture,uBloom:this.mips[0].texture,uAir:this.air.texture,uExposure:this.exposure,uSeed:v.grain?n*60%64|0:0,uAspect:g}).render(d,o),d.setRenderTarget(null)}};var gl={low:{label:"Low",scale:1.3,least:.6,maxPx:75e4,msaa:0,liquid:"low",shadow:1024,taps:8,steps:12,air:12,slices:2,bokeh:24,mirror:0,tableMirror:0,back:.5,above:256,post:{keep:!0,ao:!1,dof:!1,fog:!0,bloom:!0}},medium:{label:"Medium",scale:1,maxPx:14e5,msaa:4,liquid:"medium",shadow:1536,taps:9,steps:14,air:12,slices:1,bokeh:36,mirror:.4,tableMirror:0,back:.5,above:512,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}},high:{label:"High",scale:1,maxPx:24e5,msaa:4,liquid:"high",shadow:2048,taps:16,steps:18,air:20,slices:2,bokeh:56,mirror:.5,tableMirror:.5,back:1,above:1024,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}},ultra:{label:"Ultra",scale:2,maxPx:83e5,msaa:4,liquid:"ultra",shadow:4096,taps:32,steps:30,air:40,slices:4,bokeh:90,mirror:.75,tableMirror:.6,back:1,above:1024,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}}},Nu=["low","medium","high","ultra"];function tp(s,t){let e=s.getExtension("WEBGL_debug_renderer_info"),i=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):"");return/swiftshader|llvmpipe|software|basic render/i.test(i)?"low":t||Math.min(screen.width,screen.height)<700?/apple/i.test(i)&&Math.min(screen.width,screen.height)>=700?"medium":"low":/intel|uhd|iris|mali|adreno|powervr/i.test(i)?"medium":"high"}var vl=class{constructor(){this.reset()}reset(){this.t=[],this.sum=0,this.cool=1}tick(t){if(this.off)return 0;if(t>1.5)return this.reset(),0;if((this.cool-=t)>0||(this.t.push(t),this.sum+=t,this.t.length<90&&(this.sum<1.5||this.t.length<9)))return 0;let e=[...this.t].sort((n,r)=>n-r),i=e[e.length>>1];return this.t.length=this.sum=0,this.mid=i,i>1/44?(this.cool=1,i>1/22?-2:-1):0}};var ep=(s,t,e,i=.012)=>Math.log(1/i)/(.34*Math.sqrt(e/(t*s*s*s)));function ip(s,t,e,i,n,r){let o=t[1],a=(o+Math.sqrt(Math.max(0,o*o+2*si*(s[1]-n))))/si,c=Math.hypot(t[0],t[1],t[2]);for(let l=0;l<i;l++){let h=a*l/(i-1),u=Math.hypot(t[0],o-si*h,t[2]);r[l*4]=s[0]+t[0]*h,r[l*4+1]=s[1]+o*h-.5*si*h*h,r[l*4+2]=s[2]+t[2]*h,r[l*4+3]=e*Math.sqrt(c/u)}return{time:a,across:Math.hypot(t[0],t[2])*a,speed:Math.hypot(t[0],o-si*a,t[2]),vy:o-si*a}}var xl=class{constructor(t=160){this.max=t,this.n=0,this.d=new Float32Array(t*8)}add(t,e,i,n,r,o,a,c){this.n>=this.max||this.d.set([t,e,i,n,r,o,a,c],this.n++*8)}step(t,e,i){let n=this.d,r=0;for(let o=0;o<this.n;o++){let a=o*8,c=n[a+3],l=Math.hypot(n[a+4],n[a+5],n[a+6]),h=.5*1.2*.6*l/(990*4/3*c);n[a+4]-=n[a+4]*h*t,n[a+5]-=(si+n[a+5]*h)*t,n[a+6]-=n[a+6]*h*t,n[a]+=n[a+4]*t,n[a+1]+=n[a+5]*t,n[a+2]+=n[a+6]*t;let u=Math.hypot(n[a],n[a+2]),f=J.RIM_R-c,d=u<J.RIM_R+J.WALL/2;d&&u>f&&n[a+1]<Be&&(n[a]*=f/u,n[a+2]*=f/u,n[a+4]=n[a+6]=0);let v=d?i(n[a],n[a+2]):-1;if(d&&n[a+1]-c<v&&n[a+5]<0){e(n[a],n[a+2],c,n[a+5],n[a+7],"cup",Math.min(t,(v-n[a+1]+c)/-n[a+5]),[n[a+4],n[a+6]]);continue}if(n[a+1]<c){e(n[a],n[a+2],c,n[a+5],n[a+7],"table");continue}r!==o&&n.copyWithin(r*8,a,a+8),r++}this.n=r}};function np(s,t,e){let i=4*si*s*s/e,n=2*s,r=Math.min(.25,si*s*s*2/(9*t));for(let o=0;o<24;o++){let a=Math.max(1e-6,r*n/t),c=Math.max(24/a*(1+.15*a**.687),8/3*i/(i+4));r=.5*r+.5*Math.sqrt(4*si*n/(3*c))}return r}var __=(s,t,e)=>t*Math.min(2.6,Math.max(.4,Math.sqrt(.001/s)))*1.088*Math.pow(-Math.log(1-.99999*e()),.75),Uu=(s,t=.0012,e=1e-4)=>(e**-.5-s()*(e**-.5-t**-.5))**-2,sp=(s,t)=>{let e=Math.floor(s);return t()<s-e&&e++,e},Du=5e-4,w_=.00101,wi=108,b_=3e-4,yl=class{constructor(t=260,e=Math.random){this.max=t,this.rnd=e,this.n=0,this.d=new Float32Array(t*4),this.life=new Float32Array(t),this.up=new Float32Array(t),this.beside=new Uint8Array(t),this.crowd=new Float32Array(t),this.head=new Int16Array(wi*wi),this.next=new Int16Array(t),this.push=new Float32Array(t*2),this.pull=new Float32Array(t*2),this.set()}set({nu:t=42e-8,st:e=53e-6,tau:i=10}={}){this.nu=t,this.st=e,this.tau=i;for(let n=0;n<this.n;n++)this.up[n]=np(this.d[n*4+2],t,e)}add(t,e,i,n,r=0){let o=this.n;if(o>=this.max){o=0;for(let a=1;a<this.n;a++)this.d[a*4+2]<this.d[o*4+2]&&(o=a);if(this.d[o*4+2]>=i)return}else this.n++;this.d.set([t,e,i,r],o*4),this.life[o]=n??__(i,this.tau,this.rnd),this.crowd[o]=0,this.up[o]=np(i,this.nu,this.st)}from(t){this.n=Math.min(t.n,this.max),this.d.set(t.d.subarray(0,this.n*4));for(let e of["life","up","crowd"])this[e].set(t[e].subarray(0,this.n));return this.nu=t.nu,this.st=t.st,this.tau=t.tau,this}_merge(t){let e=this.d,i=[];for(let n=0;n<this.n;n++)e[n*4+2]>=b_&&e[n*4+3]<=0&&i.push(n);i.sort((n,r)=>e[n*4]-e[r*4]),this.big=i;for(let n=0;n<i.length;n++)for(let r=n+1;r<i.length;r++){let o=i[n],a=i[r],c=o*4,l=a*4;if(this.life[o]<=0)break;if(this.life[a]<=0)continue;let h=e[c+2],u=e[l+2];if(e[l]-e[c]>.0037)break;if(Math.abs(e[c]-e[l])>h+u||Math.hypot(e[c]-e[l],e[c+1]-e[l+1])>(h+u)*1.02||this.rnd()>t*.4)continue;let f=h**3+u**3;if(f>58e-10)continue;let d=u**3/f;e[c]+=(e[l]-e[c])*d,e[c+1]+=(e[l+1]-e[c+1])*d,e[c+2]=Math.cbrt(f),this.life[o]=Math.max(this.life[o],this.life[a]),this.life[a]=0,this.gone=!0}}_touch(t,e){let{d:i,push:n,pull:r}=this,o=t*4,a=e*4,c=i[a]-i[o],l=i[a+1]-i[o+1],h=i[o+2],u=i[a+2],f=h+u,d=c*c+l*l;if(d>=1.44*f*f||(this.beside[t]++,this.beside[e]++,d>=f*f))return;let v=Math.sqrt(d)||1e-6,g=c/v,p=l/v,m=Math.max(-.08,(v-f)*24),_=m*Math.min(1,1.4*u/h),A=m*Math.min(1,1.4*h/u);n[t*2]+=g*_,n[t*2+1]+=p*_,n[e*2]-=g*A,n[e*2+1]-=p*A;let x=r[t*2]*g+r[t*2+1]*p,E=r[e*2]*g+r[e*2+1]*p;x>0&&(r[t*2]-=x*g,r[t*2+1]-=x*p),E<0&&(r[e*2]-=E*g,r[e*2+1]-=E*p)}step(t,e,i,n){this.gone=!1,this._merge(t);let{d:r,big:o,head:a,next:c,push:l,pull:h,n:u}=this,f=[0,0,0,0],d=p=>Math.min(wi-1,Math.max(0,Math.floor(p/w_+wi/2)));l.fill(0,0,u*2),h.fill(0,0,u*2),this.beside.fill(0,0,u);for(let p=0;p<u;p++){let m=p*4;if(e(r[m],r[m+1],f),r[m+3]>0){r[m+3]-=this.up[p]*t;let _=.35*this.up[p]*(r[m+3]>0?1:0);r[m]+=(.9*f[0]+_*(this.rnd()*2-1))*t,r[m+1]+=(.9*f[1]+_*(this.rnd()*2-1))*t,r[m+3]<=0&&(r[m+3]=-1)}else r[m]+=f[0]*t,r[m+1]+=f[1]*t}a.fill(-1);let v=o.filter(p=>r[p*4+2]>Du&&r[p*4+3]===0).sort((p,m)=>r[p*4]-r[m*4]);for(let p=0;p<u;p++)if(r[p*4+3]===0&&r[p*4+2]<=Du){let m=d(r[p*4+1])*wi+d(r[p*4]);c[p]=a[m],a[m]=p}for(let p=0;p<v.length;p++)for(let m=p+1;m<v.length;m++){let _=v[p],A=v[m],x=_*4,E=A*4,w=r[E]-r[x],b=r[E+1]-r[x+1];if(w>.01)break;if(b>.01||b<-.01)continue;let y=Math.sqrt(w*w+b*b)||1e-6,S=y-r[x+2]-r[E+2];if(S<=0)continue;let C=r[x+2]*1e3,T=r[E+2]*1e3,L=.0065*C*C*T*T*Math.exp(-S/.0023)/y,F=Math.min(.02/y,L*T),P=Math.min(.02/y,L*C);h[_*2]+=w*F,h[_*2+1]+=b*F,h[A*2]-=w*P,h[A*2+1]-=b*P}for(let p=0;p<v.length;p++){let m=v[p],_=r[m*4],A=r[m*4+1],x=r[m*4+2],E=x+Du;for(let w=p+1;w<v.length&&r[v[w]*4]-_<x+.0019;w++)this._touch(m,v[w]);for(let w=d(A-E);w<=d(A+E);w++)for(let b=d(_-E);b<=d(_+E);b++)for(let y=a[w*wi+b];y>=0;y=c[y])this._touch(m,y)}for(let p=0;p<wi*wi;p++)for(let m=a[p];m>=0;m=c[m]){for(let A=c[m];A>=0;A=c[A])this._touch(m,A);let _=p%wi;if(_<wi-1)for(let A=a[p+1];A>=0;A=c[A])this._touch(m,A);if(!(p>=wi*wi-wi))for(let A=_?-1:0;A<=(_<wi-1?1:0);A++)for(let x=a[p+wi+A];x>=0;x=c[x])this._touch(m,x)}for(let p=0;p<u;p++){let m=p*4,_=r[m+2];if(r[m+3]<0)r[m+3]=0;else if(r[m+3]===0){{let b=Math.hypot(h[p*2],h[p*2+1]),y=b>.03?.03/b:1;l[p*2]+=h[p*2]*y,l[p*2+1]+=h[p*2+1]*y}let E=Math.hypot(r[m],r[m+1]),w=J.R-_-E;if(w<.012){let b=.008*Math.min(2,_*1e3)*Math.exp(-Math.max(0,w)/.0023);l[p*2]+=r[m]/E*b,l[p*2+1]+=r[m+1]/E*b}r[m]+=l[p*2]*t,r[m+1]+=l[p*2+1]*t,this.life[p]-=t,this.crowd[p]+=(Math.min(1,this.beside[p]/3)-this.crowd[p])*Math.min(1,t*12)}let A=Math.hypot(r[m],r[m+1]),x=J.R-_;A>x&&(n&&r[m+3]===0&&n(r[m],r[m+1])&&(this.life[p]=0),r[m]*=x/A,r[m+1]*=x/A)}let g=0;for(let p=0;p<u;p++){if(this.life[p]<=0){i&&this.life[p]<0&&i(r[p*4],r[p*4+1],r[p*4+2]);continue}g!==p&&(r.copyWithin(g*4,p*4,p*4+4),this.life[g]=this.life[p],this.up[g]=this.up[p],this.crowd[g]=this.crowd[p]),g++}this.n=g}};var ku=.016666666666666666,_l=class{constructor(){this.acc=0,this.reset()}reset(){this.room=void 0,this.n=this.sum=this.before=this.free=0}steps(t,e,i){this.room=this._room(t,e,i),this.acc=Math.min(this.acc+t,(Math.floor(this.room)+.01)*ku);let n=this.acc/ku,r=Math.abs(n-1)<.75?1:Math.max(0,Math.round(n));return this.acc-=r*ku,r}_room(t,e,i){let n=this.room??i;if(this.free>0)return this.free--,i;if(n>=i-.5&&(this.before=this.before?this.before+(e-this.before)*.2:e),n>3.6)this.n=this.sum=0;else if(this.sum+=e,++this.n===12){let r=this.sum/12;if(this.n=this.sum=0,r>.14&&r>.75*this.before)return this.free=600,i}return t>.149?Math.max(3,n-2):Math.min(i,n+.1)}};var rp=[.17,.31,.53,.91,1.6],M_=[8.7,9.9,11.3],op=rp.map(s=>s**-.8),S_=Math.sqrt(op.reduce((s,t)=>s+t*t/2,0)),ap=(s,t)=>{let e=Math.sin(s*12.9898+t*78.233)*43758.5453;return 6.283185*(e-Math.floor(e))},Ls=(s,t)=>rp.reduce((e,i,n)=>e+op[n]*Math.sin(6.283185*i*s+ap(t,n)),0)/S_,E_=(s,t)=>M_.reduce((e,i,n)=>e+Math.sin(6.283185*i*s+ap(t,n+9)),0)/Math.sqrt(1.5),yn=(s,t,e,i)=>e*Ls(s,t)+i*E_(s,t);var kn=9.81,Ge=Math.PI,_n=220,T_=11e-5,Wi=s=>Math.cbrt(.75*s/Ge),cp=(s,t,e)=>{let i=Wi(s+t),n=Math.sqrt(t/(Ge*e));return e<Math.max(2e-4,.22*n,Math.sqrt(Math.max(0,i*i-n*n)))},No=class{constructor(){this.n=0;for(let t of["x","y","z","u","v","w","V","age","beat","wide"])this[t]=new Float64Array(_n+4);this.held=!1,this.deep=!1,this.loose=!1,this.top=0,this.tip=0}insert(t){for(let e of["x","y","z","u","v","w","V","age","beat","wide"])this[e].copyWithin(t+1,t,this.n);this.n++}remove(t){for(let e of["x","y","z","u","v","w","V","age","beat","wide"])this[e].copyWithin(t,t+1,this.n);this.n--}length(t){return Math.max(1e-7,Math.hypot(this.x[t+1]-this.x[t],this.y[t+1]-this.y[t],this.z[t+1]-this.z[t]))}get volume(){let t=this.top+this.tip;for(let e=0;e<this.n-1;e++)t+=this.V[e];return t}},lp=(s,t)=>{let e=3*s/Ge,i=Math.sqrt(e*e+t**6);return Math.cbrt(e+i)-Math.cbrt(i-e)},A_=(s,t,e=kn)=>{let i=2*Ge*s*t/e,n=.6*i;for(let r=0;r<12;r++){let o=s/Math.cbrt(n);n=i*Math.max(.5,.9045-.7249*o+.4293*o*o)}return n},R_=(s,t,e)=>{let i=1e-4,n=.02;for(let r=0;r<40;r++){let o=(i+n)/2;.75*e*s*s*t/o**4>kn+t*t/o?i=o:n=o}return i},Do=class{constructor(t,e=Math.random,i=25e-5){this.rnd=e,this.fine=i,this.set(t),this.clear()}set(t){this.st=t.sigma/t.rho,this.nu=t.nu,this.thin=t.nu>.001?3e-5:T_}clear(){this.pieces=[],this.feed=null,this.drops=[],this.landed=[],this.wave=0,this.wave2=0,this.clock=0,this.moved=null,this.weight=kn,this.turn=0,this.coil=0,this.stirs=0,this.odd=60*this.rnd()}pour(t,e,i,n=[0,0,0]){if(this.feed=t?{p:[...t],move:n,v:[e[0]+n[0],e[1]+n[1],e[2]+n[2]],s:Math.hypot(...e),r:i}:null,!t)for(let r of this.pieces)r.held&&(r.held=!1,r.n>1&&(r.top=0,r.V[0]<1e-13&&r.remove(0)))}step(t,e){let i=this.feed?this.feed.move:null,n=i&&this.moved?kn+(i[1]-this.moved[1])/t:kn;this.weight=Math.max(.5*kn,Math.min(3*kn,i&&this.moved?Math.hypot(n,(i[0]-this.moved[0])/t,(i[2]-this.moved[2])/t):kn)),this.moved=i&&[...i];let r=Math.ceil(t/(this.nu>2e-5?.001:this.fine)),o=t/r;for(let a=0;a<r;a++){this.clock+=o,this.feed&&this._emit(o);for(let c of this.pieces)this._move(c,o);this._cut(),(a%8===7||a===r-1)&&this._swing(o*(a%8+1))}this._land(e),this.pieces=this.pieces.filter(a=>a.n>1),this.nu>.001&&this._wind(t)}_wind(t){let e=this.pieces.find(c=>c.deep),i=e?e.n-1:0;if(!i){this.coil=0;return}let n=Math.sqrt(e.V[i-1]/(Ge*e.length(i-1))),r=Math.max(.005,-e.v[i]),o=R_(n,r,this.nu),a=e.y[0]-e.y[i];this.coil+=((o>1.25*n&&a>5*o?o:0)-this.coil)*(1-Math.exp(-t*12)),this.foot=e.y[i],this.turn+=t*Math.min(75,r/Math.max(o,1e-4))}hang(t,e,i,n=i,r=0){let o=new No,a=o.n=Math.max(3,Math.ceil((t[1]-e)/.001)+1),c=(t[1]-e)/(a-1);for(let l=0;l<a;l++)o.x[l]=t[0],o.y[l]=t[1]-l*c,o.z[l]=t[2],o.v[l]=r*(1-l/(a-1)),o.V[l]=l<a-1?Ge*(i+(n-i)*(1-(l+.5)/(a-1))**2)**2*c:0,o.age[l]=this.clock;return o.held=o.deep=!0,this.pieces.unshift(o),o.volume}get sheet(){let t=this.feed,e=t?Math.min(1,Math.max(0,(Ge*t.r*t.r*t.s-1e-6)/5e-6)):0,i=.43+.13*Ls(2.9*(this.clock+this.odd),22);return this.nu>2e-5?0:Math.min(.75,Math.max(.12,i))*e*e*(3-2*e)}get phase(){return .7*Ls(3.3*(this.clock+this.odd),21)}get eddy(){let t=this.feed,e=t?2*t.r*t.s:0,i=e/this.nu;return .003*e*Math.min(1,Math.max(0,(i-1500)/1500))}flat(t,e,i){return-t.wide[e]*Math.exp(-Math.max(0,t.beat[e])*5*(this.nu+this.stirs)/Math.sqrt(5*this.st*Math.max(i,4e-4)))*Math.cos(t.beat[e])}_swing(t){if(this.nu>2e-5)return;let e=5*this.st;for(let i of this.pieces){let n=i.n-1,r=0;for(let o=i.held?1:0;o<=n;o++){if(o<n){let a=i.V[o]/(Ge*i.length(o));r=Math.max(4e-4,Math.sqrt(a))}i.beat[o]+=Math.min(t,this.clock-i.age[o])*Math.sqrt(e/(r*r*r))}}}get flying(){return this.pieces.length>0}_filled(t){let e=this.feed;if(!t.held||!e||t.loose)return 0;let i=t.length(0);return i<3e-4||t.V[0]>.2*Ge*e.r*e.r*i?1:0}get _trickle(){return!!this.feed&&this.feed.s<.1&&this.nu<=2e-5}_emit(t){let e=this.feed,i=this.sheet,n=this.phase;this.stirs=this.eddy;for(let l=0;l<3;l++)e.p[l]+=e.move[l]*t;let r=this.pieces.find(l=>l.held);if(!r){r=new No,r.held=!0,r.n=2;for(let l=0;l<2;l++)r.x[l]=e.p[0],r.y[l]=e.p[1]-l*1e-5,r.z[l]=e.p[2],r.u[l]=e.v[0],r.v[l]=e.v[1],r.w[l]=e.v[2];this.pieces.unshift(r)}let o=2*Ge*e.s/(9*e.r),a=1-Math.exp(-t*o);this.wave+=(this.rnd()*2-1-this.wave)*a,this.wave2+=(this.wave-this.wave2)*a;let c=1+(this.nu<1e-4?.26:.1)*this.wave2;e.u=[e.v[0]*c,e.v[1]*c,e.v[2]*c],[r.x[0],r.y[0],r.z[0]]=e.p,[r.u[0],r.v[0],r.w[0]]=e.u,r.V[0]+=Ge*e.r*e.r*e.s*c*t,r.age[0]=this.clock,r.beat[0]=n,r.wide[0]=i,r.length(0)>Math.max(4e-4,.0015*e.s)&&r.n<_n&&!this._trickle&&this._filled(r)&&(r.insert(0),[r.x[0],r.y[0],r.z[0]]=e.p,[r.u[0],r.v[0],r.w[0]]=e.u,r.V[0]=0,r.age[0]=this.clock,r.beat[0]=n,r.wide[0]=i)}_move(t,e){let{n:i,x:n,y:r,z:o,u:a,v:c,w:l,V:h}=t,u=i-1,f=this.st,d=this.S||={a:new Float64Array(_n+4),l:new Float64Array(_n+4),tx:new Float64Array(_n+4),ty:new Float64Array(_n+4),tz:new Float64Array(_n+4),T:new Float64Array(_n+4),c:new Float64Array(_n+4)},{a:v,l:g,tx:p,ty:m,tz:_,T:A,c:x}=d,E=this._filled(t);for(let T=0;T<u;T++){let L=g[T]=t.length(T);p[T]=(n[T+1]-n[T])/L,m[T]=(r[T+1]-r[T])/L,_[T]=(o[T+1]-o[T])/L,v[T]=T<E?this.feed.r:Math.sqrt(h[T]/(Ge*L))}let w=t.top?Wi(t.top):0,b=t.tip?Wi(t.tip):0;for(let T=0;T<u;T++){let L=g[T],F=v[T],P=T?v[T-1]:t.held?F:w||F*.6,D=T<u-1?v[T+1]:t.deep?F:b||F*.6,H=.5*(L+(T?g[T-1]:L)),O=.5*(L+(T<u-1?g[T+1]:L)),j=Math.max(-3,Math.min(3,(D-P)/(H+O))),W=2*((D-F)/O-(F-P)/H)/(H+O)*Math.min(1,.3*L**4/(f*F*e*e))*(T===0&&t.held||T===u-1&&t.deep?0:1),X=Math.sqrt(1+j*j);A[T]=Ge*f*(F/X+F*F*Math.max(-3/F,Math.min(3/F,W))/(X*X*X)),x[T]=3*this.nu*Ge*F*F/L}let y=T=>.5*((T?h[T-1]:0)+(T<u?h[T]:0))+(T?0:t.top)+(T===u?t.tip:0),S=t.held?1:0,C=this.nu>2e-5;if(E&&this._trickle&&(A[0]*=Math.min(1,.15*g[0]*Math.max(y(1),2e-12)/(Math.abs(A[0])*e*e+1e-30))),!C)for(let T=0;T<u;T++)x[T]=Math.min(x[T],.2*Math.max(2e-12,Math.min(y(T),y(T+1)))/e);for(let T=S;T<i;T++){let L=Math.max(y(T),2e-12),F=0,P=0,D=0;if(T<u?(F+=A[T]*p[T],P+=A[T]*m[T],D+=A[T]*_[T]):t.deep&&(F+=A[u-1]*p[u-1],P+=A[u-1]*m[u-1],D+=A[u-1]*_[u-1]),T&&(F-=A[T-1]*p[T-1],P-=A[T-1]*m[T-1],D-=A[T-1]*_[T-1]),!C){for(let[O,j]of[[T-1,T-1],[T,T+1]])if(O>=0&&O<u){let W=x[O]*((a[j]-a[T])*p[O]+(c[j]-c[T])*m[O]+(l[j]-l[T])*_[O]);F+=W*p[O],P+=W*m[O],D+=W*_[O]}}let H=e/L;a[T]+=F*H,c[T]+=P*H-kn*e,l[T]+=D*H}C&&this._stiff(t,e,y,S);for(let T=S;T<i;T++){let L=Math.hypot(a[T],c[T],l[T]);L>4&&(a[T]*=4/L,c[T]*=4/L,l[T]*=4/L),n[T]+=a[T]*e,r[T]+=c[T]*e,o[T]+=l[T]*e}if(t.n>2&&t.held&&!t.deep&&!t.loose&&this._trickle&&Math.hypot(n[t.n-1]-n[0],r[t.n-1]-r[0],o[t.n-1]-o[0])<2*Wi(t.volume)&&(h[0]=t.volume,t.top=t.tip=0,t.n=2),t.n===2&&t.held&&!t.deep&&!t.loose&&this._trickle){let T=this.feed.r,L=t.volume,F=lp(L,T);L>A_(T,f,this.weight)?(t.loose=!0,t.tip=.72*L,h[0]=.28*L,F=Math.max(8e-4,F-Wi(t.tip))):(h[0]=L,t.tip=0),n[1]=n[0],r[1]=r[0]-F,o[1]=o[0],[a[1],c[1],l[1]]=this.feed.move;return}for(let T=this._trickle?0:E;T<t.n-1;T++){let L=t.length(T),F=Math.sqrt(h[T]/(Ge*L));if(L>Math.max(.0022,1.2*F)&&t.n<_n){let P=T+1;t.insert(P);for(let D of[n,r,o,a,c,l,t.age,t.beat,t.wide])D[P]=.5*(D[P-1]+D[P+1]);h[T]*=.5,h[P]=h[T],T++}else if(T>E&&T<t.n-2&&L<Math.max(12e-5,.22*F)){let P=T,D=.5*(h[P-1]+h[P]),H=.5*(h[P]+h[P+1]),O=D/(D+H);for(let j of[n,r,o,a,c,l])j[P]=j[P]*O+j[P+1]*(1-O);h[P-1]+=.5*h[P],h[P+1]+=.5*h[P];for(let j of[n,r,o,a,c,l,t.age,t.beat,t.wide])j.copyWithin(P+1,P+2,t.n);h.copyWithin(P,P+1,t.n),t.n--}}if(!t.deep)for(;t.n>2+E;){let T=t.n-1,L=t.length(T-1),F=h[T-1];if(!cp(t.tip,F,L))break;let P=t.tip+.5*F,D=.5*(F+h[T-2]),H=P/(P+D);for(let O of[n,r,o,a,c,l])O[T-1]=O[T-1]*(1-H)+O[T]*H;t.tip+=F,t.n--}if(!t.held)for(;t.n>2;){let T=t.length(0),L=h[0];if(!cp(t.top,L,T))break;let F=t.top+.5*L,P=.5*(L+h[1]),D=F/(F+P);for(let H of[n,r,o,a,c,l])H[1]=H[1]*(1-D)+H[0]*D;t.top+=L,t.remove(0)}}_stiff(t,e,i,n){let{n:r,u:o,v:a,w:c}=t,{tx:l,ty:h,tz:u,c:f}=this.S,d=[],v=[],g=[],p=b=>{let y=f[b]*e,S=l[b],C=h[b],T=u[b];return[y*S*S,y*S*C,y*S*T,y*C*S,y*C*C,y*C*T,y*T*S,y*T*C,y*T*T]};for(let b=0;b<r;b++){if(b<n){d.push([1,0,0,0,1,0,0,0,1]),v.push(new Array(9).fill(0)),g.push([o[b],a[b],c[b]]);continue}let y=Math.max(i(b),2e-12),S=[y,0,0,0,y,0,0,0,y];b&&p(b-1).forEach((T,L)=>{S[L]+=T});let C=b<r-1?p(b):null;C&&C.forEach((T,L)=>{S[L]+=T}),d.push(S),v.push(C?C.map(T=>-T):new Array(9).fill(0)),g.push([y*o[b],y*a[b],y*c[b]])}let m=b=>{let[y,S,C,T,L,F,P,D,H]=b,O=L*H-F*D,j=F*P-T*H,W=T*D-L*P,X=1/(y*O+S*j+C*W);return[O*X,(C*D-S*H)*X,(S*F-C*L)*X,j*X,(y*H-C*P)*X,(C*T-y*F)*X,W*X,(S*P-y*D)*X,(y*L-S*T)*X]},_=(b,y)=>{let S=new Array(9);for(let C=0;C<3;C++)for(let T=0;T<3;T++)S[C*3+T]=b[C*3]*y[T]+b[C*3+1]*y[3+T]+b[C*3+2]*y[6+T];return S},A=(b,y)=>[b[0]*y[0]+b[1]*y[1]+b[2]*y[2],b[3]*y[0]+b[4]*y[1]+b[5]*y[2],b[6]*y[0]+b[7]*y[1]+b[8]*y[2]],x=[],E=[];for(let b=0;b<r;b++){let y=d[b],S=g[b];if(b){let T=b<n?null:b===n&&n?p(0).map(L=>-L):v[b-1];if(T){let L=_(T,x[b-1]),F=A(T,E[b-1]);y=y.map((P,D)=>P-L[D]),S=S.map((P,D)=>P-F[D])}}let C=m(y);x.push(_(C,b<n?new Array(9).fill(0):v[b])),E.push(A(C,S))}let w=E[r-1];[o[r-1],a[r-1],c[r-1]]=w;for(let b=r-2;b>=n;b--){let y=A(x[b],w);w=[E[b][0]-y[0],E[b][1]-y[1],E[b][2]-y[2]],[o[b],a[b],c[b]]=w}}_cut(){let t=[];for(let e of this.pieces){let i=2*this._filled(e),n=-1;for(let r=i;r<e.n-1;r++){let o=e.length(r);if(e.V[r]<Ge*this.thin*this.thin*o){n=r;break}}if(n>=0&&e.n>2){let r=new No;r.n=e.n-n-1;for(let o of["x","y","z","u","v","w","V","age","beat","wide"])r[o].set(e[o].subarray(n+1,e.n));r.tip=e.tip,r.deep=e.deep,r.top=.5*e.V[n],e.tip=.5*e.V[n],e.deep=!1,e.n=n+1,e.held&&this._trickle&&this._recoil(e),e.n>1?t.push(e):e.top+e.tip>0&&this._drop(e),r.n>1?t.push(r):this._drop(r)}else t.push(e)}this.pieces=t.filter(e=>{if(e.held||e.deep)return!0;let i=e.volume,n=Wi(i),r=0;for(let o=0;o<e.n-1;o++)r+=e.length(o);return r<2.6*n||e.n<3?(this._drop(e,i),!1):!0})}_recoil(t){let e=t.volume,i=this.feed.r,n=this.feed;if(e>4.19*i**3)return;let r=Math.max(1e-5,e/(Ge*i*i));t.n=2,t.loose=!1,t.V[0]=e,t.top=t.tip=0;for(let o=0;o<2;o++)t.x[o]=n.p[0],t.y[o]=n.p[1]-o*r,t.z[o]=n.p[2],t.u[o]=n.v[0],t.v[o]=n.v[1],t.w[o]=n.v[2],t.age[o]=this.clock,t.beat[o]=0}_drop(t,e=t.volume){let i=Wi(e);if(i<25e-5)return;let n=0,r=[0,0,0,0,0,0];for(let f=0;f<t.n;f++){let d=.5*((f?t.V[f-1]:0)+(f<t.n-1?t.V[f]:0))+(f?0:t.top)+(f===t.n-1?t.tip:0)+1e-15;n+=d,[t.x,t.y,t.z,t.u,t.v,t.w].forEach((v,g)=>{r[g]+=d*v[f]})}let[o,a,c,l,h,u]=r.map(f=>f/n);this.drops.push({x:o,y:a,z:c,r:i,u:l,v:h,w:u})}_entry(t,e,i){let n=-t.v[e],r=Math.max(0,i-t.y[e]),o=n>.05?Math.sqrt(Math.max(.25*n*n,n*n-2*this.weight*r)):0,a=o?2*r/(n+o):0;return{x:t.x[e]-t.u[e]*a,z:t.z[e]-t.w[e]*a,v:o||n,u:t.u[e],w:t.w[e]}}_land(t){for(let e of this.pieces){let i=e.n-1,n=t(e.x[i],e.z[i]);if(!e.deep&&e.y[i]-(e.tip?Wi(e.tip):0)<n&&(e.deep=!0,e.tip&&(this.landed.push({...this._entry(e,i,n),V:e.tip,r:Wi(e.tip),lump:!0}),e.tip=0)),e.deep)for(;e.n>1&&e.y[e.n-2]<n-4e-4;){i=e.n-1;let r=e.length(i-1);this.landed.push({...this._entry(e,i-1,n),V:e.V[i-1],r:Math.sqrt(e.V[i-1]/(Ge*r))}),e.n--}e.deep&&!e.held&&e.n===2&&e.y[0]<n+.001&&(this.landed.push({...this._entry(e,0,n),V:e.V[0]+e.top,r:Math.max(5e-4,Wi(e.V[0]+e.top))}),e.n=0)}}outline(t,e,i,n=0,r=!1,o=1,a=1){let c=(l,h,u,f,d,v=0)=>{n>=i||(t[n*4]=l,t[n*4+1]=h,t[n*4+2]=u,t[n*4+3]=f,e[n*4]=d,e[n*4+1]=o,e[n*4+2]=v,n++)};for(let l of this.pieces){let h=l.n-1;if(h<1||n>i-18)continue;if(h===1&&l.held&&!l.deep&&!l.loose&&this._trickle){let x=this.feed.r,E=Math.max(1e-5,lp(l.volume,x)),w=(x*x+E*E)/(2*E);c(l.x[0],l.y[0]+3e-4,l.z[0],0,0);for(let b=0;b<=9;b++){let y=Math.sin(b/9*Ge/2),S=E*y;c(l.x[0],l.y[0]-S,l.z[0],b===9?0:Math.sqrt(Math.max(0,w*w-(S-E+w)**2)),this.clock-l.age[0])}c(l.x[0],l.y[0]-E,l.z[0],0,0);continue}let u=x=>x===0&&this._filled(l)?this.feed.r:Math.sqrt(l.V[x]/(Ge*l.length(x))),f=x=>x<=0?u(0):x>=h?u(h-1):.5*(u(x-1)+u(x)),d=l.held?0:Wi(Math.max(l.top,4.19*u(0)**3*.6)),v=l.deep?0:Wi(Math.max(l.tip,4.19*u(h-1)**3*.6)),g=this.clock,p=x=>a?this.flat(l,x,f(x)):0,m=(x,E,w,b)=>{let y=l.length(E),S=b?-1:1,C=[(l.x[E+1]-l.x[E])/y*S,(l.y[E+1]-l.y[E])/y*S,(l.z[E+1]-l.z[E])/y*S],T=[-.8,-.45,0,.45,.75,.93,1];for(let L of b?[...T].reverse():T)c(l.x[x]+C[0]*w*L,l.y[x]+C[1]*w*L,l.z[x]+C[2]*w*L,Math.max(L<-.4?Math.min(w,u(E)):0,w*Math.sqrt(1-L*L)),g-l.age[x])},_=l.deep&&this.coil>4e-4?this.coil:0,A=_?this.foot+2.6*f(h):-1;r&&l.held||c(l.x[0],l.y[0],l.z[0],0,0),d&&m(0,0,d,!0);for(let x=0;x<l.n;x++){if(d&&Math.hypot(l.x[x]-l.x[0],l.y[x]-l.y[0],l.z[x]-l.z[0])<.8*d||v&&Math.hypot(l.x[x]-l.x[h],l.y[x]-l.y[h],l.z[x]-l.z[h])<.8*v)continue;let E=l.y[x]-A;if(E<0)break;let w=_?Math.max(0,1-E/(3.5*_))**2:0,b=this.turn-.5*w;c(l.x[x]+_*w*Math.cos(b),l.y[x],l.z[x]+_*w*Math.sin(b),f(x),g-l.age[x],p(x))}if(_){let x=f(h);for(let E=0;E<=30;E++){let w=E*.46,b=w/2/Ge,y=this.turn-.5-w,S=_*(1+.14*b);c(l.x[h]+S*Math.cos(y),A-1.6*x*b,l.z[h]+S*Math.sin(y),x*(1+.12*b),g-l.age[h])}}if(v&&m(h,h-1,v,!1),l.deep&&!_){let x=l.length(h-1),E=.007/x;c(l.x[h]+(l.x[h]-l.x[h-1])*E,l.y[h]+(l.y[h]-l.y[h-1])*E,l.z[h]+(l.z[h]-l.z[h-1])*E,1.3*f(h),g-l.age[h],p(h))}c(t[n*4-4],t[n*4-3],t[n*4-2],0,0)}return n}};var wl=class{constructor(){this.room=18,this.set("hot")}set(t,e="coffee"){this.state=t,this.T=t!=="hot"?Gc:xo[e]}step(t,e=1){this.T+=(this.room-this.T)*(1-Math.exp(-t*e/1500))}add(t,e,i){this.T+=(i-this.T)*t/(e+t)}get steam(){let t=e=>6.112*Math.exp(17.62*e/(243.12+e));return Math.max(0,(t(this.T)-t(this.room))/(t(78)-t(18)))}get skin(){return Math.max(0,(this.T-this.room)/60)}};var Gt=1/60,rs=J.R,os=Ve.jug.park,qi=(s,t,e)=>Math.min(e,Math.max(t,s)),hp=s=>s*s*(3-2*s),zu=48,Vu=6,up=56,Ou=(...s)=>s.every(Number.isFinite),C_=.0034,P_=[.036,.087],bl=new N(...P_,0),yp=[[-.048,.047,0],[-.04,.033,0]];for(let[s,t]of[[.0255,0],[.0318,.008],[.0322,.018],[.0312,.032],[.0272,.047],[.0232,.058]])for(let e=0;e<16;e++)yp.push([s*Math.cos(e*Math.PI/8),t,s*Math.sin(e*Math.PI/8)]);var I_={coffee:[.0174,4e-4],water:[.019,.001],honey:[-.27,0],cream:[-.0095,0]},fp=(s,t)=>Math.log(Hi(s,t+2).rho/Hi(s,t-2).rho)/4,L_={coffee:["cream",6],cream:["espresso",88],honey:["honey",26]},dp=106e-7,pp=5e-6,mp={coffee:[15,2.2],water:[.9,.45],honey:[90,.2],cream:[35,2.4]},Gu={lite:260,low:420,medium:800,high:1500,ultra:2200},Ml={coffee:["stir","pour","tap"],water:["stir","tap"],cream:["stir","pour"],honey:["stir","pour"]},Uo=.0085,vp=6,gp=2*Math.PI*he*.045,xp=.0022,Bu=Array.from({length:28},(s,t)=>Od(Vu+2*t)),Hu={coffee:.75,water:.25,honey:1,cream:.95},Fr=class{static prepare(t,e,i){let n=new To(t.getContext(),{tier:e.liquid,liquid:Ss.coffee,film:Hu.coffee,lazy:!0});return n.from(i.drink),t.resetState(),n}constructor(t,e,i){this.renderer=t,this.heaps=Array.from({length:vp},()=>({x:0,z:0,V:0,h:0})),this.mounds=new Float32Array(4*vp),this.liquid="coffee",this.heat=new wl,this.ice=new Zc,this.rnd=Math.random,this.clock=0,this.pace=new _l,this.frame=0,this.events=[],this.sung=[],this.drink=i||new To(t.getContext(),{tier:e.liquid,liquid:Ss.coffee,film:Hu.coffee,lazy:!0}),this.drink.g.onEnd=()=>t.resetState(),t.resetState(),this.sub=Math.max(1,Math.round(Gt/this.drink.flow.dt)),this.drops=new xl(320),this.bubbles=new yl(Gu[e.liquid]),this.spots=Array.from({length:12},()=>({x:0,z:0,r:0,a:0,kind:1})),this.spot=0,this.rod={x:.024,z:.03,vx:0,vz:0,in:0,tx:.024,tz:.03,held:!1,tilt:0},this.jug={t:0,tilt:0,x:.012,z:-.006,tx:.012,tz:-.006,on:!1,flowing:0,flow:0,rate:0,used:0,out:.026,shut:!1,pos:new N(...os),swing:0},this.path=new Float32Array(256);let n=e.liquid==="lite"?5e-4:25e-5;this.threads=new Do(Hi("cream",6),()=>this.rnd(),n),this.strand=new Do(Ss.honey,()=>this.rnd(),n),this.top=0,this.creamMl=0,this.setLiquid("coffee")}get activity(){return this.drink.activity}get level(){return Ut+this.drink.flow.rise}can(t){return Ml[this.liquid].includes(t)}setLiquid(t){this.liquid=t,[this.pourKind,this.pourT]=L_[t]||["",6],this.pourKind&&this.threads.set(Hi(this.pourKind,this.pourT)),this.reset()}adopt(t){for(let e of["liquid","pourKind","pourT","props","warm","heat","ice","served","clock","frame","events","drops","spots","spot","rod","jug","path","jet","pace","prong","at","under","threads","strand","coat","lip","mean","creamMl","top","tilt","yaw","breakup","each","hit","want","full"])this[e]=t[e];this.bubbles.from(t.bubbles),this._thermal(!0),this.drink.adopt(t.drink),this.sunk=(t.sunk||0)*(t.drink.flow.h/this.drink.flow.h)**3}setHeat(t){this.want=t;let e=this.liquid==="coffee"?t:"hot";e===this.heat.state&&this.clock||(this.heat.set(e,this.liquid),this._thermal(!0),this.reset())}_thermal(t){let e=this.heat.state==="hot",i=this.drink,n=this.liquid,r=this.heat.T;if(t||Math.abs(r-this.warm)>3){let o=this.warm=t?r:this.warm+6*Math.sign(r-this.warm),a=this.props=Hi(xr(n),o);i.setLiquid(a,Hu[n],{weight:I_[n],heat:.5*(fp(xr(n),o)+fp(n==="cream"?"espresso":n,n==="cream"?.5*(o+this.pourT):o)),blend:id(xr(n),this.pourKind,o,this.pourT)}),this._films(),this.bubbles.set({nu:a.nu,st:a.sigma/a.rho,tau:mp[n][0]*(a.nu/Ss[n].nu)**.4})}i.pourHeat=this.pourT-this.heat.T,i.cooling=e&&n!=="honey"?.55*this.heat.skin:0,i.mist=e&&n==="coffee"?.85*Math.min(1,this.heat.steam*1.2):0}_films(){let t={coffee:["tap","jug","drip","last"],water:["tap","drip"],cream:["jug","drip","last"],honey:[]},e=this.heat.state!=="hot",i=this.liquid;Ei.want([...t[i].map(n=>[this.props,n]),...i!=="coffee"?[[Ss.coffee,"tap"]]:[],...i!=="water"?[[Ss.water,"tap"]]:[],...i==="coffee"?[[Hi("coffee",e?xo.coffee:Gc),"tap"]]:[]])}reset(){this.served=this.clock,this.drink.reset(),this.bubbles.n=this.drops.n=0,this.creamMl=this.top=0,Object.assign(this.jug,{on:!1,flowing:0,flow:0,used:0,shut:!0}),this.prong=this.lip=null,this.threads.clear(),this.strand.clear(),this.coat=this.mean=this.wears=0;for(let t of this.heaps)t.V=t.h=0;this.under=null,this.hit=null,this.sunk=0,this.heat.set(this.liquid==="coffee"&&this.want||"hot",this.liquid),this._thermal(!0),this.heat.state==="hot"?this.ice.clear():this.ice.serve(this.rnd),this.liquid==="coffee"&&this.heat.state==="hot"&&this._crema()}_crema(){let{rnd:t,bubbles:e}=this,i=Math.min(420,e.max*.4);for(let n=0;n<7;n++){let r=t()*6.2832,o=.1+.35*t();for(let a=0;a<i/7;a++){let c=r+o*(t()+t()-1),l=rs-4e-4-.0032*t()**2.2;e.add(Math.cos(c)*l,Math.sin(c)*l,Uu(t,.0015,16e-5),20+90*t())}}for(let n=0;n<16;n++){let r=t()*6.2832,o=rs*(.88+.09*t());e.add(Math.cos(r)*o,Math.sin(r)*o,5e-4+9e-4*t()**2,25+90*t())}}_air(t,e,i,n,r,o){for(let a=sp(t*mp[this.liquid][1],this.rnd);a>0;a--){let c=this.rnd()*6.2832,l=n*Math.sqrt(this.rnd()),h=Uu(this.rnd,o);h>4e-4&&this.sung.length<12&&this.sung.push(h),this.bubbles.add(e+l*Math.cos(c),i+l*Math.sin(c),h,void 0,8e-4+r*this.rnd()**1.5)}}get poured(){let t=this.drink.flow;return t.volume*t.h**3*1e6}stirTo(t,e){if(!Ou(t,e))return;let i=Math.hypot(t,e),n=rs*.95;i>n&&(t*=n/i,e*=n/i),this.rod.tx=t,this.rod.tz=e,this.rod.held=!0}stirEnd(){this.rod.held=!1}pourAt(t,e,i){if(!Ou(t,e)||i&&!this.can("pour"))return;let n=Math.hypot(t,e),r=rs*.88;n>r&&(t*=r/n,e*=r/n),this.jug.tx=t,this.jug.tz=e,this.jug.on=i}tap(t,e){if(!Ou(t,e)||!this.can("tap")||this.poured>=up)return;let i=Math.hypot(t,e),n=rs*.86;i>n&&(t*=n/i,e*=n/i),this.drops.add(t,Be+.09,e,.0021,0,0,0,0)}advance(t){let e=this.pace.steps(t,this.took??t,this.sub>2?6:9);return e&&this.step(e),e}step(t=1){for(let e=0;e<t;e++)this.each?.(),this._tick(),this.drink.move(this.sub,i=>this._drive((i+1)/this.sub)),this._broke(),(e%4===3||this.drink.brimming)&&e+1<t&&this.drink.carry();this.drink.carry(),this.solves=(this.solves||0)+1,this._breathe(t*Gt)}_breathe(t){if(this.still)return;let e=this.level,i=this.rod,n=this.jug,r=this.aired||{},o=this.aired={rod:this.at?.tip.slice(),jug:[n.pos.x,n.pos.y+.04,n.pos.z]},a=(l,h)=>l?h.map((u,f)=>qi((u-l[f])/t,-1.5,1.5)):[0,0,0],c={T:this.heat.T,room:this.heat.room,rod:i.in>0&&o.rod?{a:[o.rod[0],o.rod[1]-e,o.rod[2]],dir:this.at.dir,v:a(r.rod,o.rod)}:null,jug:n.t>0?{at:[o.jug[0],o.jug[1]-e,o.jug[2]],v:a(r.jug,o.jug),r:.04}:null,fall:this.hit&&n.flowing?[this.hit.x,this.hit.z,.7]:null};if(this.drink.steam.idle&&c.T>c.room+12)for(let l=0;l<100;l++)this.drink.breathe(.05,c);this.drink.breathe(t,c)}get steam(){let t=this.drink.steam,e=this.heat.T;return this.still||t.idle||Mu(.5,e-3,this.heat.room)+Mu(.8,e-3,this.heat.room)<.02?null:{level:this.level,warm:e-3,room:this.heat.room,map:t.damp.r,size:t.size}}_broke(){let t=this.drink;for(let e of t.flow.broke.splice(0)){if(e.what==="bubble"){this.bubbles.add(e.x,e.z,e.r,void 0,.0065);continue}let i=Ut;for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]])i+=.25*t.heightAt(e.x+.012*n,e.z+.012*r);this.drops.add(e.x,i+e.y+(e.v-4.905*e.ago)*e.ago,e.z,e.r,(this.rnd()-.5)*.02,e.v-9.81*e.ago,(this.rnd()-.5)*.02,e.kind),t.flow.volume-=4.18879*e.r**3/t.flow.h**3}}_drive(t){let e=this.drink.flow,i=this.prong,n=this.hit;if(i){let r=a=>[a[0]+(a[3]-a[0])*t,a[1]+(a[4]-a[1])*t,a[2]+(a[5]-a[2])*t],o=a=>[(a[3]-a[0])/Gt,(a[4]-a[1])/Gt,(a[5]-a[2])/Gt];e.solid(0,{a:r(i.a),b:r(i.b),r:he,ball:ri,va:o(i.a),vb:o(i.b)})}else e.solid(0,null);n?e.stream(n):e.solid(1,null)}_tick(){this.clock+=Gt;{let e=this.heat;e.step(Gt,6),this.ice.n&&(e.T=Math.max(.2,e.T-this.ice.thaw(Gt*6,e.T)/(4190*.27)))}++this.frame%30===0&&this._thermal(),this.hit=null;let t=this.at&&this._under();this._rod(t),this._drip(),this._jug(),this._heap(),this.bubbles.step(Gt,(e,i,n)=>this.drink.sample(e,i,n),(e,i,n)=>{n>4e-4&&this.drink.kick(e,i,n,.35*n)}),this.drops.step(Gt,(...e)=>this._land(...e),(e,i)=>Ut+this.drink.heightAt(e,i));for(let e of this.spots)e.a>0&&(e.a=Math.max(0,e.a-Gt/240));if(this._ice(),this.frame%4===0){let e=0;for(let i=0;i<16;i++)e=Math.max(e,this.drink.heightAt(rs*.96*Math.cos(i*.3927),rs*.96*Math.sin(i*.3927)));this.top=e}}_ice(){let t=this.ice,e=this.drink.flow,i=this._s4||=[0,0,0,0];if(this.drink.deep=t.n?1.8*Math.max(...t.b.map(l=>l.a)):0,!t.n){e.block(null);return}let n=this.prong,r=this.at?.dir,o=this.rod;t.step(Gt,(l,h)=>this.drink.below(l,h,i),n?{a:this.at.tip,dir:r,v:[0,1,2].map(l=>(n.a[l+3]-n.a[l])/Gt),r:he,ball:ri}:null),o.x+=t.back[0],o.z+=t.back[1],o.vx+=t.kick[0],o.vz+=t.kick[1],e.block(t.b);let a=0,c="";for(let l of t.knocks.splice(0))l.v>a&&(a=l.v,c=l.on);a>.04&&this.events.push(["ice",a,c])}_rod(t){let e=this.rod,i=e.in;e.in=qi(e.in+(e.held?Gt/(e.in<.5?.8:.52):-Gt/(this.liquid==="honey"?1.7:e.in>.5?1.1:3)),!e.held&&this.liquid==="honey"&&Cu(Ro(this.coat),this.props.nu)>7e-8?.56:0,1);let n=this.prong;if(this.prong0=n,this.prong=null,i>.015&&e.in<=.015&&!e.held&&this.events.push(["down",1]),e.in<=0){i>0&&(this.laid=this.clock,this.events.push(["laid",1])),e.vx=e.vz=0,e.x=e.tx,e.z=e.tz,this._pose(),this._sink(0);return}let r=this.liquid==="honey",o=r&&this.prong0?1:0;!e.held||o?e.wait=0:r&&e.in>.5&&e.wait<.3&&Math.hypot(e.tx-e.x,e.tz-e.z)>.008&&(e.wait+=Gt,e.in=Math.min(e.in,Math.max(i,.56)));let a=this.ice.n>0,c=a?26:o?30:42;!a||!e.held||e.in>.98?this.gap=null:e.in>.3&&!this.gap&&i<.9&&(this.gap=this.ice.gap(e.tx,e.tz,this.at?this.at.dir:[.3,.9,.3]));let[l,h]=this.gap||[e.tx,e.tz],u=(l-e.x)*c*c-2*c*e.vx,f=(h-e.z)*c*c-2*c*e.vz;e.vx+=u*Gt,e.vz+=f*Gt;let d=Math.hypot(e.vx,e.vz),v=(a?.42:o?Math.min(.3,.25/(2*Math.PI*this.props.rho*this.props.nu*.045)):.62)*qi((Be-Ut-this.top-.0012)/.004,.2,1);d>v&&(e.vx*=v/d,e.vz*=v/d),e.x+=e.vx*Gt,e.z+=e.vz*Gt;let g=Math.hypot(e.x,e.z),p=rs*.94;if(g>p){e.x*=p/g,e.z*=p/g;let S=(e.vx*e.x+e.vz*e.z)/p;S>0&&(e.vx-=S*e.x/p,e.vz-=S*e.z/p,S>.06&&!e.touch&&this.events.push(["touch",S])),e.touch=!0}else g<p-.0015&&(e.touch=!1);let m=this.at?.tip[1]??1,_=this._pose(),A=this.level-_.tip[1],x=(m-_.tip[1])/Gt;if(A<-.004){if(n&&!e.held){let S=this.strand,C=this.drink.flow,T=this.props,L=T.sigma/T.rho,F=this.liquid==="honey";S.set(T),S.clear(),this.wears=this.drink.shareAt(t[0],t[2]);let P=qi(-x,.05,1),D=P*P*he/L,H=F?Dd(P,T.nu):0;this.coat=F?Math.PI*(H*H-he*he)*.045:gp*Math.min(25e-5,.94*Math.sqrt(L/9.81)*(T.nu*P/L)**(2/3)+.45*D/(1+D)*Math.sqrt(T.nu*.045/P));let O=this.under=[t[0],Math.max(t[1],this.level+.0022),t[2]];C.volume-=(this.coat+S.hang(O,this.level-5e-4,F?.7*H:xp,F?H:.0032,-x))/C.h**3}this._sink(0);return}if(this.coat||this.strand.flying){let S=this.coat;for(let C of this.strand.pieces)S+=C.volume;this.drink.flow.volume+=S/this.drink.flow.h**3,this.coat=0,this.under=null,this.strand.clear()}let E=Math.max(.03,(A+.018)/_.dir[1]),w=_.tip.map((S,C)=>S+_.dir[C]*ri),b=_.tip.map((S,C)=>S+_.dir[C]*E),y=n||{a:[0,0,0,...w],b:[0,0,0,...b]};if(this.prong={a:[y.a[3],y.a[4],y.a[5],...w],b:[y.b[3],y.b[4],y.b[5],...b]},this._sink(Math.max(0,A)/_.dir[1]),A>0&&m>=this.level&&x>.1){let S=Math.min(1,x/.5),[C,,T]=w;this.drink.kick(C,T,.0028,.0012*S),this._air(6*S,C,T,.004,.006,9e-4),this.events.push(["plip",2*S])}if(A>0){let S=this.prong,C=D=>{let H=(this.level-S.a[1+D])/(S.b[1+D]-S.a[1+D]);return[S.a[D]+H*(S.b[D]-S.a[D]),S.a[2+D]+H*(S.b[2+D]-S.a[2+D])]},T=C(n?0:3),L=C(3),F=this.drink.press("rod",...T,...L,he,-1),P=F-.42;P>0&&this._air(Gt*2600*P**1.5,L[0]-e.vx/d*.005,L[1]-e.vz/d*.005,.004,.012,.0014)}}_drip(){let t=this.strand;if(this.coat&&this.liquid==="honey"&&this.rod.in<=.5&&!this.rod.held&&(this.coat=Math.max(0,this.coat-Gt*(1e-8+.4*this.coat))),!this.at||!t.feed&&!t.flying&&(!this.coat||this.rod.in<=.5&&!this.rod.held))return;let e=this.drink.flow,i=this.liquid==="honey",n=this._under(),r=this.under||n,o=Ro(this.coat),a=i?Cu(o,this.props.nu):0,c=i?Math.max(.0012,.85*o*Math.min(1,a/2e-7)**.25):xp;if(this.under=n,this.coat>1e-10&&(this.rod.in>.5||this.rod.held)){let h=Math.min(this.coat/Gt,i?a:2*Math.PI*he*9.81*(this.coat/gp)**3/(3*this.props.nu));this.coat-=h*Gt;let u=n.map((d,v)=>qi((d-r[v])/Gt,-1.5,1.5)),f=i?Math.max(0,u[1]):0;f&&(e.volume-=f*Math.PI*c*c*Gt/e.h**3),t.pour(r,[0,-h/(Math.PI*c*c)-f,0],c,u)}else this.coat&&t.feed&&(i||(this.coat=0),this.under=null,t.pour(null));t.step(Gt,this._level);let l=this._fall(t,i?0:.4*(this.wears||0));i?this.hit=l:l&&(e.volume+=l.flow*Gt/e.h**3,this.drink.kick(l.x,l.z,.0024,8e-4),this.wears>.01&&this.drink.add({x:l.x,z:l.z,d:8e-4,tall:6e-4,r:.0026,amount:this.wears}))}_under(){let{tip:t,dir:e}=this.at;return[t[0]+e[0]*ri,t[1]+(e[1]-1)*ri,t[2]+e[2]*ri]}_level=(t,e)=>Math.hypot(t,e)<J.R?Ut+this.drink.heightAt(t,e)+this._mound(t,e):0;_mound(t,e){let i=0;for(let n of this.heaps)n.h>1e-5&&(i+=n.h*Math.exp(-((t-n.x)**2+(e-n.z)**2)/Uo**2));return i}_heap(){let t=this.liquid==="honey"?this.hit:null,e=Math.exp(-Gt/.28),i=this.mounds,n=null;for(let r of this.heaps)r.V*=e;if(t){for(let a of this.heaps)if(a.V>1e-9&&Math.hypot(t.x-a.x,t.z-a.z)<.6*Uo){n=a;break}n||(n=this.heaps.reduce((a,c)=>c.V<a.V?c:a),n.V=0);let r=t.flow*Gt,o=r/(n.V+r);n.x+=(t.x-n.x)*o,n.z+=(t.z-n.z)*o,n.V+=r}this.heaps.forEach((r,o)=>{r.h=Math.min(.008,r.V/(Math.PI*Uo*Uo)),i[4*o]=r.x,i[4*o+1]=r.z,i[4*o+2]=r.h,i[4*o+3]=Uo}),this.drink.heap=i}_fall(t,e){for(let d of t.drops.splice(0))this.drops.add(d.x,d.y,d.z,d.r,d.u,d.v,d.w,e);let i=0,n=[0,0,0,0,0,0];for(let d of t.landed.splice(0))i+=d.V,[d.x,d.z,d.r,d.v,d.u,d.w].forEach((v,g)=>{n[g]+=v*d.V});if(i<1e-13)return null;let[r,o,a,c,l,h]=n.map(d=>d/i);if(Math.hypot(r,o)>J.RIM_R)return null;let u=6*this.drink.flow.h/Math.max(.05,c);return{x:r,z:o,y:this._level(r,o),r:a,v:c,flow:i/Gt,vx:l,vz:h,lx:-l*u,lz:-h*u}}_sink(t){let e=this.drink.flow,i=(Math.PI*he*he*t+4.18879*ri**3*Math.min(1,t/(2*ri)))/e.h**3;e.volume+=i-(this.sunk||0),this.sunk=i}_pose(){let t=this.rod,e=this.clock,i=this.posed||={};return Object.assign(i,t),t.in>0&&(i.x+=yn(e,1,5e-4,5e-5),i.z+=yn(e,2,5e-4,5e-5),i.lx=yn(e,3,.018,.0012),i.lz=yn(e,4,.018,.0012)),this.at=Ud(i,this.drink.flow.rise)}_jug(){let t=this.jug,e=1-Math.exp(-Gt*9);t.x+=(t.tx-t.x)*e,t.z+=(t.tz-t.z)*e;let i=t.on?1:0,n=t.t;t.t=qi(t.t+(i?Gt/.8:t.flowing?0:-Gt/1.05),0,1),n>0&&!t.t&&this.events.push(["stood",Math.max(0,1-t.used/zu)]);let r=hp(t.t),o=this.clock,a=.05*Math.sin(Math.PI*Math.min(1,r/.1));t.shut&&t.tilt<.7&&(t.shut=!1);let c=t.used>=zu||this.poured>up,l=t.on&&!t.shut&&!c&&t.t>.72?1:0;this.full=c&&t.on,t.tilt+=(l-t.tilt)*(1-Math.exp(-Gt*(l?4.2:6.5)));let h=Vu+Math.max(0,zu-t.used),u=Math.min(26.999,(h-Vu)/2),f=Bu[Math.floor(u)]+(Bu[Math.floor(u)+1]-Bu[Math.floor(u)])*(u%1),d=.6*hp(qi((t.t-.3)/.7,0,1));this.tilt=f*(d+(1-d)*Math.min(1,t.tilt/.8))+.6*Math.max(0,t.tilt-.8)+a+r*yn(o,5,.008,6e-4);let v=this.yaw=.52*r+(1-r)*Math.atan2(os[2],-os[0])+r*yn(o,6,.012,8e-4),g=Math.cos(this.tilt),p=Math.sin(this.tilt),m=bl.x*g+bl.y*p,_=-bl.x*p+bl.y*g,A=t.out,x=Ut+.066,E=t.x-A*Math.cos(v),w=t.z+A*Math.sin(v),b=t.pos,y=Math.sin(r*Math.PI)*.045;if(b.set(os[0]+(E+yn(o,7,.0015,7e-5)-m*Math.cos(v)-os[0])*r,os[1]+(x+yn(o,8,.0012,7e-5)-_)*r+y,os[2]+(w+yn(o,9,.0015,7e-5)+m*Math.sin(v)-os[2])*r),t.e=r,r>0){let Dt=Math.cos(v),we=Math.sin(v),Xt=0;for(let[Jt,oe,$t]of yp){let be=Jt*g+oe*p,We=b.x+be*Dt+$t*we,oi=b.z-be*we+$t*Dt;Xt=Math.max(Xt,Be+.006-3*Math.max(0,Math.hypot(We,oi)-J.RIM_R-.01)-(b.y-Jt*p+oe*g))}b.y+=Xt}t.crest=Lu(this.tilt),t.level=b.y+Math.min(Ir(h,this.tilt),t.crest[0]+C_*(t.flow/(this.pourKind==="honey"?pp:dp))**(2/3)),t.ml=h;let S=[b.x+m*Math.cos(v),b.y+_,b.z-m*Math.sin(v)],C=t.shut?0:qi((t.tilt-.8)/.16,0,1);t.rate=C;let T=this.pourKind==="honey",L=T?pp:dp,F=L*C**1.5*(1+(T?.06:.1)*Ls(o,10)+(T?0:.09)*Ls(3.3*o,12));t.flow=T?t.flow+(F-t.flow)*Gt/(F>t.flow?.35:.8):Math.max(F,t.flow*(1-Gt/.11)),t.flow<12e-9&&(t.flow=0);let P=t.flow/L,D=(T?.06:.35)*P**(T?.4:.2),H=Math.max(.0011,Math.sqrt(t.flow/(Math.PI*D+1e-9))),O=t.flow/(Math.PI*H*H),j=O*.94*Math.min(1,O/.24),W=-Math.sqrt(O*O-j*j),X=this.threads,it=this.lip||S;if(this.lip=S,C>0){let Dt=ip(S,[Math.cos(v)*j,W,-Math.sin(v)*j],H,64,Ut+this.drink.heightAt(t.x,t.z)-5e-4,this.path);t.time=Dt.time,t.out+=(Dt.across-t.out)*(1-Math.exp(-Gt*6)),this.breakup=qi(Dt.time/ep(H,1,X.st),0,1.4)}t.flow>0?(X.pour(it,[Math.cos(v)*j,W,-Math.sin(v)*j],H,S.map((Dt,we)=>qi((Dt-it[we])/Gt,-1.5,1.5))),t.used+=t.flow*Gt*1e6):X.feed&&X.pour(null),(X.flying||X.feed)&&X.step(Gt,this._level),t.flowing=t.flow>0||X.flying?1:0;let bt=this._fall(X,1);if(!bt){this.foot=null,this.mean*=.8;return}this.hit&&(this.drink.flow.volume+=this.hit.flow*Gt/this.drink.flow.h**3),this.hit=bt;let{x:dt,z:Ht,r:Nt,v:Wt,flow:Y}=bt,Q=Y*Gt*1e6,rt=this.drink;t.hit=[dt,Ht,Nt,Wt],this.mean+=(Y-this.mean)*.25,this.heat.add(Q,go+this.poured,this.pourT);{let Dt=this.foot||[dt,Ht];this.pourKind!=="honey"&&rt.press("stream",...Dt,dt,Ht,Nt,0,Wt*Wt*qi(.5*(Y/this.mean-1),-.3,.3)),this.foot=[dt,Ht]}let Rt=this.pourKind==="honey";Rt||(this.creamMl+=Q,rt.cream+=Q);let vt=Math.max(Nt,.9*rt.flow.h)+.35*rt.flow.h;rt.add({x:dt,z:Ht,d:.001,tall:.004,r:vt,amount:Rt?0:1,thins:!0}),this.pourKind==="espresso"&&rt.add({x:dt,z:Ht,d:5e-4,tall:5e-4,r:Nt+.0035,amount:.45,soft:!0}),this._air(Gt*(Rt?5:34*Math.min(2,Wt/1.2)**3+700*Math.min(1,Math.abs(Y/this.mean-1))),dt,Ht,Nt+.0045,Rt?.008:.018,Rt?7e-4:.0018)}_land(t,e,i,n,r,o,a=0,c=[0,0]){if(o==="cup"){let u=this.drink,f=-n,d=4.18879*i**3,v=this.ice.n&&this.ice.beside(t,e);if(v&&(this.ice.hit(v.b,t,e,1e3*d*f),t=v.x,e=v.z,i>6e-4&&(u.flow.volume+=d/u.flow.h**3)),i>6e-4){let g=u.heightAt(t,e),p=-g;for(let[m,_]of[[1,0],[-1,0],[0,1],[0,-1]])p+=.25*u.heightAt(t+.012*m,e+.012*_);v||u.flow.drops.push({x:t,z:e,r:i,v:f,vx:c[0],vz:c[1],y:g,open:p,kind:r,wait:Gt-a}),r>.9&&this.pourKind!=="honey"&&(this.creamMl+=d*1e6,u.cream+=d*1e6,this.heat.add(d*1e6,go+this.poured,this.pourT),u.add({x:t,z:e,d:.0022,tall:.0015,r:i*1.6,amount:Math.min(1,154*i),soft:!0}))}r>.004&&r<.5&&u.add({x:t,z:e,d:.0012,tall:8e-4,r:1.6*i,amount:r/.4}),i>.0011&&f>.6&&!v?u.press("drop"+this.frame,t,e,t,e,1.4*i,0,.12*f*f):u.kick(t,e,1.5*i,.35*i),this.events.push([i>.0019&&f>.9?"tap":"plip",f*i*1e3,this.jug.t>0?"jug":"one"]);return}if(Math.hypot(t,e)<.083)return;let h=this.spots[this.spot++%12];h.x=t,h.z=e,h.r=qi(i*2.6,.0012,.006),h.a=1,h.kind=r}dispose(){this.drink.dispose()}};var Vt={solid:0,shadow:1,mirror:2,table:3,drink:4,far:5,near:6,glow:7,above:8},F_=s=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+s)),i.decoding="async",i.src=s}),Fs=[["hdri","Room light (HDRI)","light"],["shadows","Soft sun shadows","light"],["ao","Ambient occlusion","light"],["gi","Baked bounce light","light"],["sss","Subsurface scattering","surface"],["rim","Fresnel edges","surface"],["normals","Normal maps","surface"],["noise","Procedural detail","surface"],["decals","Decals","surface"],["caustics","Caustics","light"],["mirror","Planar reflections","light"],["ripples","Fine ripples","motion"],["wind","Breeze","motion"],["particles","Particles","motion"],["steam","Steam","motion"],["fog","Light shaft","camera"],["dof","Depth of field","camera"],["bloom","Bloom","camera"],["tone","Filmic tone curve","camera"],["grade","Color grade","camera"],["damping","Camera damping","camera"]],Sl=class s{static async load(t,e,i,n=()=>{},r=!0){let o=0,a=["scene",i==="low"?"room-small":"room","walnut-color","walnut-detail","linen-color","linen-detail","lm-table","lm-table-jug","lm-objects","photons","mark"],c=f=>f.then(d=>(n(.25*++o/a.length),d));Ei.shown=!1;let l=Ei.films.length||!e.jets?null:fetch(e.jets).then(f=>{if(!f.ok)throw new Error("jets");return gr(f)}).then(f=>Ei.add(J0(f))).catch(()=>{}),h=await Promise.all(a.map(f=>c(f==="scene"?fetch(e.scene).then(d=>{if(!d.ok)throw new Error("Could not load the scene");return gr(d).then(j0)}):F_(e[f]))));performance.mark("files");let u=new s(t,h,e.range,i);return performance.mark("built"),await u.warm(f=>n(.25+.75*f,!0),r),await l,Ei.shown=u.whole,performance.mark("warm"),u.all=u._rest().then(()=>{performance.mark("whole"),!Ei.worker&&!Ei.off&&fetch(e.drops).then(f=>{if(!f.ok)throw new Error("drops");return gr(f)}).then(f=>Ei.start(f)).catch(()=>Ei.stop())}),u}constructor(t,[e,i,n,r,o,a,c,l,h,u,f],d,v){let g=this.renderer=new Nc({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});g.setPixelRatio(1),g.autoClear=!1,g.info.autoReset=!1,g.toneMapping=Ii,g.outputColorSpace=ps,g.debug.onShaderError=(_,A,x,E)=>{this.shaderError=(_.getProgramInfoLog(A)+`
`+_.getShaderInfoLog(x)+`
`+_.getShaderInfoLog(E)).slice(0,1500),console.error("Shader Error "+this.shaderError)},this.images={room:i},this.room=au(g,i),this.on=Object.fromEntries(Fs.map(([_])=>[_,!0])),this.time=0,this.cupKind="ceramic";let p=(_,{srgb:A=!1,wrap:x=!1,aniso:E=1}={})=>{let w=new ti(_);return w.colorSpace=A?xi:Oe,w.wrapS=w.wrapT=x?sn:Ye,w.anisotropy=Math.min(E,g.capabilities.getMaxAnisotropy()),w.needsUpdate=!0,w},m={lmTable:p(c),lmJug:p(l),lmObjects:p(h),range:d,walnutColor:p(n,{srgb:!0,wrap:!0,aniso:8}),walnutDetail:p(r,{wrap:!0,aniso:8}),linenColor:p(o,{srgb:!0,wrap:!0,aniso:8}),linenDetail:p(a,{wrap:!0,aniso:8}),photons:p(u),mark:p(f,{aniso:8})};this.shadow=new Oc(g,gl[v].shadow,mu),this.shared=nd(this.room,this.shadow,m),this.post=new ml(g,this.shared),this.M=ld(this.shared,m),this.scene=new Ri,this.scene.environment=this.room.env,this.scene.matrixWorldAutoUpdate=!0,this.sunLight=new Qr(new Ft(...Ve.sun.color),Ve.sun.irradiance),this.sunLight.position.copy(_e),this.scene.add(this.sunLight,this.sunLight.target);for(let _ of[this.sunLight])_.layers.enableAll();this.camera=new ii(Ve.fov,1,.02,12),this.virtual=new ii(Ve.fov,1,.02,12),this._build(Y0(e)),this.sky=new De("room",Bi+"uniform mat4 uInv; uniform vec3 uEye; uniform float uDim; void main() { vec4 p = uInv * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); o0 = vec4(room(normalize(p.xyz / p.w - uEye), 0.6) * uDim, 1.0); }",{uRoom:this.room.texture,uInv:new Bt,uEye:new N,uDim:1}),this.copy=new De("copy","uniform sampler2D uSrc; void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; o0 = vec4(min(c, vec3(60.0)), 1.0); }",{uSrc:null}),this.setTier(v)}_mesh(t,e,i,n){let r=new Qt(t,e);r.name=n,r.layers.disableAll();for(let o of i)r.layers.enable(o);return this.scene.add(r),r}_build({geo:t,beans:e,leaves:i,candle:n}){let r=this.M,o=this.shared,a=[Vt.solid,Vt.shadow,Vt.mirror,Vt.table],c=new Bt,l=(p,m,_,A,x,E,w)=>c.makeTranslation(p,m,_).multiply(new Bt().makeRotationY(A)).multiply(new Bt().makeRotationX(x)).multiply(new Bt().makeRotationZ(E)).multiply(new Bt().makeScale(w,w,w)),h=(p,m)=>{let _=p.attributes.position,A=p.attributes.uv,x=new Float32Array(_.count);for(let E=0;E<_.count;E++)x[E]=m(_,A,E);p.setAttribute("aBend",new ve(x,1))};h(t.leaf,()=>1),h(t.stems,()=>.85),h(t.napkin,(p,m,_)=>{let A=Math.min(m.getX(_),.6383-m.getX(_),m.getY(_),1.5089-m.getY(_)),x=p.getY(_);return 2.0001+.35*Math.max(0,1-A/.1)*Math.min(1,Math.max(0,(x-.004)/.012))}),this.table=this._mesh(t.table,r.table,[Vt.solid],"table"),this.saucer=this._mesh(t.saucer,r.saucer,[Vt.solid,Vt.shadow,Vt.table],"saucer"),this.cup=this._mesh(t.cup,r.cup,a,"cup"),this._mesh(t.napkin,r.napkin,[Vt.solid,Vt.shadow,Vt.table],"napkin"),this._mesh(t.pot,r.pot,a,"pot"),this._mesh(t.soil,r.soil,[Vt.solid],"soil"),this._mesh(t.stems,r.stems,a,"stems"),this._mesh(t.wax,r.wax,[Vt.solid,Vt.shadow,Vt.table],"wax"),this.rod=this._mesh(t.rod,r.rod,a,"rod"),this.jug=new An,this.jug.rotation.order="YXZ",this.scene.add(this.jug),this.creamShade=this._mesh(t.cream,new In,[Vt.shadow],"cream-shade"),this.jug.add(this.creamShade),this.inJug=new ul(o,t.creamfull);for(let p of[this.inJug.top,this.inJug.side,this.inJug.film]){p.layers.disableAll();for(let m of[Vt.solid,Vt.mirror,Vt.table])p.layers.enable(m);this.jug.add(p)}let u=new Ft,f=new Fn(t.bean,r.bean,e.length);e.forEach((p,m)=>{f.setMatrixAt(m,l(...p.slice(0,7))),f.setColorAt(m,u.setRGB(.75+.6*p[7],.75+.55*p[7],.75+.5*p[7]))});let d=new Fn(t.leaf,r.leaf,i.length);i.forEach((p,m)=>{d.setMatrixAt(m,l(...p.slice(0,7)));let _=p[7],A=p[8];d.setColorAt(m,u.setRGB(.8+.5*A+.2*_,.85+.35*A,.8+.2*_))});for(let[p,m,_]of[[f,"beans",[Vt.solid,Vt.shadow,Vt.table]],[d,"leaves",a]])p.name=m,p.frustumCulled=!1,p.layers.disableAll(),_.forEach(A=>p.layers.enable(A)),this.scene.add(p);let v=(p,m,_=this.scene)=>{let A=Xd(o,p,m);return A.back.layers.set(Vt.far),A.front.layers.set(Vt.near),A.depth.layers.set(Vt.glow),A.back.name=A.front.name="glass",_.add(A.back,A.front,A.depth),A};this.gJug=v(t.jug,{solid:"max(1.0 - smoothstep(-0.0345, -0.0325, vLP.x), smoothstep(0.0816, 0.0823, vLP.y - 0.0026 * exp(-pow(atan(vLP.z, vLP.x) / 0.42, 2.0))))"},this.jug),this.gCup=v(t.glasscup,{card:!0,foot:!0,solid:"step(0.8, dot(normalize(vLP.xz + 1e-6), vec2(0.883, 0.469))) * smoothstep(0.0050, 0.0066, length(vLP.xz) - cupInnerRadius(vLP.y - 0.0185)) * step(0.030, vLP.y)"}),this.gLight=v(t.tealight,{tint:[1,.94,.84],glow:1,frost:1.2}),this.glasses=[this.gJug,this.gCup,this.gLight];for(let p of[this.table,this.saucer,this.rod,f,...this.scene.children.filter(m=>m.name==="napkin")])p.layers.enable(Vt.above);this.gLight.u.uAxis.value.set(n[0],n[1]);let g=Ld(o);this.liquid=g.mesh,this.LU=g.u,this.splash=g.drops,this.early=[g.early,...g.earlyDrops];for(let p of[g.mesh,...g.drops])p.layers.set(Vt.drink),this.scene.add(p);this.LU.uWall.value=Id(),this.M.wet.uWetMap.value=this.LU.uWetMap.value,this.floor=new ol(this.renderer),this.LU.uSpark.value=this.floor.tex,this.under=new rl(this.renderer),this.M.photons.uUnder.value=this.under.tex,this.litRT=Ue(64,64),this.lit=new De("drink-lit",Fd,{uWall:this.LU.uWall.value,uSurf:this.LU.uSurf.value,uCaustics:1,uMilk:0,uPorcelain:1});for(let p in o)this.lit.u[p]=o[p];this.LU.uLit.value=this.litRT.texture,this.cupRT=new kc(96,48,{wrap:sn});for(let p of[this.cupRT.r,this.cupRT.w])p.texture.wrapT=Ye;this.cupLight=new De("cup-light",Nd,{uLit:this.litRT.texture,uWas:null,uThin:null,uLoad:null,uGlow:null,uGlowN:null,uSunIn:new N,uIor:1.33,uWhite:.8}),this.thinTex=bs(),this.loadTex=bs();for(let p of["uBaseA","uBaseS","uPourA","uPourS","uGlowN"])this.cupLight.u[p]=this.cupLight.material.uniforms[p]=this.LU[p];this.body=$d(o,this.LU),this.body.layers.set(Vt.drink),this.scene.add(this.body),this.stream=new hl(o),this.drops=new fl(o,320),this.bub=new dl(o,this.LU,Gu.ultra),this.motes=jd(o),this.fire=Kd(o,n[0],n[1]);for(let[p,m]of[[this.stream.mesh,[Vt.solid,Vt.mirror]],[this.drops.mesh,[Vt.near,Vt.mirror]],[this.drops.depth,[Vt.glow]],...this.bub.parts.map(_=>[_.mesh,[Vt.near]]),[this.motes,[Vt.near]],[this.fire,[Vt.near]]])p.layers.disableAll(),m.forEach(_=>p.layers.enable(_)),this.scene.add(p);this.ice=Jd(o,this.LU),this.ice.layers.disableAll(),this.ice.layers.enable(Vt.solid),this.ice.layers.enable(Vt.mirror),this.scene.add(this.ice),this.bub.parts.forEach(p=>{p.mesh.renderOrder=2}),this.motes.renderOrder=5,this.drops.mesh.renderOrder=3,this.fire.renderOrder=1,o.uCandle.value.set(n[0],.034,n[1],.0011),this.M.photons.uJugAt.value.set(Ve.jug.park[0],Ve.jug.park[2]),this.setCup("ceramic")}setCup(t){this.post&&(this.post.count=0),this.cupKind=t;let e=t==="glass";this.cup.visible=!e,this.gCup.back.visible=this.gCup.front.visible=this.gCup.depth.visible=this.body.visible=e,this.LU.uGlassCup.value=e?1:0,this.shared.uDish.value.set(...e?[.08,.118,.122,.25]:[.8,.775,.73,0]),this.sim&&Object.assign(this.sim.drink.optics,{uWallLoss:e?.18:.055,uSide:e?1:0}),this._photons()}_photons(){let t=this.cupKind==="glass",e=this.simLiquid==="water"||this.simLiquid==="honey";this.M.photons.uPhotonOn.value.set(1,t&&e?1:0,t&&!e?1:0,0)}setLiquid(t){this.simLiquid=t;let e=sl[t],i=this.LU,n=this.sim.drink.optics,r=Math.sin(Math.acos(_e.y))/e.ior,o=Math.hypot(_e.x,_e.z);Object.assign(n,{uBaseA:e.a,uBaseS:e.s,uPourA:e.pour.a,uPourS:e.pour.s,uSunIn:[_e.x/o*r,Math.sqrt(1-r*r),_e.z/o*r],uWallLoss:this.cupKind==="glass"?.18:.055,uSide:this.cupKind==="glass"?1:0});for(let a of["uBaseA","uBaseS","uPourA","uPourS"])i[a].value.set(...n[a]);i.uIor.value=e.ior,i.uGrain.value=t==="honey"?0:1,this.bub.film.set(...t==="coffee"?[.34,.2,.095]:t==="cream"?[.66,.47,.29]:t==="honey"?[.8,.5,.15]:[.35,.38,.38]),this.pourTint={cream:[.1,.038,.013],honey:[.8,.42,.07]}[t]||[.86,.825,.76],this.drops.mesh.material.uniforms.uTintA.value.set(...this.pourTint);{let a=e.pour,c=t==="cream"||t==="honey";this.inJug.look({tint:c?Ps(a.a,a.s):[.86,.825,.76],a:a.a,glassy:c?1:0,nu:4e-6,white:4.1})}this.M.photons&&this._photons()}setTier(t){let e=this.T=gl[t];this.tier=t,this.sim?this._swap(e):(this.sim=new Fr(this.renderer,e),this._sim()),this.LU.uSteps.value=e.steps;let i=this.shadow.rt;i.width!==e.shadow&&(i.setSize(e.shadow,e.shadow),this.shared.uShadowSpan.value.w=2*this.shadow.half/e.shadow),this.shared.uShadowSet.value.x=e.taps,this.post.on.keep=this.keeps,this.cw&&this.resize(this.cw,this.ch,this.dpr),this.sync()}setLite(t){this.lite=t,this._swap(this.T),this.post.on.keep!==this.keeps&&(this.post.on.keep=this.keeps,this.cw&&this.resize(this.cw,this.ch,this.dpr))}get keeps(){return this.T.post.keep&&!(this.lite&&this.tier==="low")}_sim(){let t=this.sim.drink;this.LU.uDyeN.value.set(...t.uDyeN),this.LU.uGlowN.value.set(...t.uGlowN),this.setLiquid(this.sim.liquid)}async _swap(t){this.coming?.dispose(),this.coming=null;let e=this.lite&&this.tier==="low"?"lite":t.liquid,i={liquid:e};if(this.sim.drink.tier===e)return;let n=this.coming=Fr.prepare(this.renderer,i,this.sim);if(await n.ready(),this.coming!==n)return;this.coming=null;let r=this.sim,o=new Fr(this.renderer,i,n);o.adopt(r),this.sim=o,r.dispose(),this.renderer.resetState(),this._sim()}resize(t,e,i=1){this.cw=t,this.ch=e,this.dpr=i;let n=this.T,r=this.renderer,o=Math.min(i,n.scale>=1?Math.max(1,n.scale):1)*(n.scale<1?n.scale:1)*(this.squeeze||1);o=Math.min(o,Math.sqrt(n.maxPx/(t*e)));let a=Math.max(16,Math.round(t*o)),c=Math.max(16,Math.round(e*o));this.w=a,this.h=c,r.setSize(a,c,!1),this.hdr?.depthTexture?.dispose(),this.hdr?.dispose(),this.hdr=new Pe(a,c,{type:Ne,colorSpace:Oe,samples:n.msaa,depthBuffer:!0,minFilter:ce,magFilter:ce}),this.hdr.depthTexture=new cn(a,c,Li);let l=h=>new Pe(Math.max(8,Math.round(a*h)),Math.max(8,Math.round(c*h)),{type:Ne,colorSpace:Oe,samples:n.msaa,resolveDepthBuffer:!1,generateMipmaps:!0,minFilter:_i,magFilter:ce});this.back?.dispose(),this.back=Ue(Math.ceil(a*n.back),Math.ceil(c*n.back),{mip:!0}),this.mirrorRT?.dispose(),this.tableRT?.dispose(),this.mirrorRT=n.mirror?l(n.mirror):null,this.tableRT=n.tableMirror?l(n.tableMirror):null;for(let h of this.glasses)h.u.uBack.value=this.back.texture;this.LU.uBack.value=this.back.texture,this.LU.uMirror.value=this.mirrorRT?.texture||null,this.M.tableMirror.uTableMirror.value=this.tableRT?.texture||null,this.shared.uTexel.value.set(1/a,1/c),this.shared.uSpread.value=2*Math.tan(this.camera.fov*Math.PI/360)/c,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post.resize(a,c),this.motes.material.uniforms.uPx.value=c/(2*Math.tan(this.camera.fov*Math.PI/360))}async warm(t,e=!0){let i={drink:30,"drink-early":10,"drink-drop-early":6,"drink-drop":20,"drink-body":10,ice:4,cup:4,"glass-near":4},n=this.renderer.extensions.has("KHR_parallel_shader_compile")&&t,r=n&&setInterval(()=>{let o=0,a=0;for(let c of this.renderer.info.programs){let l=i[c.name]||1;o+=l,c.isReady()&&(a+=l)}o&&t(a/o)},100);try{await this._warm(e)}finally{clearInterval(r)}}_trade(){this.early=[this.liquid,...this.splash].map((t,e)=>{let i=t.material;return t.material=this.early[e],i})}async _warm(t){this.whole=t;let e=this.sim.drink.ready().then(()=>performance.mark("liquid"));if(this.renderer.resetState(),!this.renderer.extensions.has("KHR_parallel_shader_compile"))return this.whole=!0,e;let i=this.camera.clone();i.layers.enableAll(),this.late=t?[]:[this.ice,this.body,this.gCup.back,this.gCup.front];let n=t?[]:[...this.late,...this.splash],r=n.map(a=>a.parent);t||this._trade(),n.forEach(a=>a.removeFromParent());let o=[this.renderer.compileAsync(W0(),i),this.renderer.compileAsync(this.scene,i),this.renderer.compileAsync(this.stream.shade,i)];n.forEach((a,c)=>r[c].add(a)),await Promise.all([e,...o])}async _rest(){if(this.whole)return;let t=this.camera.clone();t.layers.enableAll(),await this.renderer.compileAsync(new Qt(this.liquid.geometry,this.splash[0].material),t,this.scene),Ei.shown=!0;let e=this.early.slice(0,2).map(i=>new Qt(this.liquid.geometry,i));await Promise.all([...e,...this.late].map(i=>this.renderer.compileAsync(i,t,this.scene))),this._trade();for(let i of this.early)i.dispose();this.early=null,this.whole=!0}sync(){let t=this.on,e=this.shared,i=this.T,n=this.post.on;if(e.uShadowSet.value.z=t.shadows?1:0,e.uGI.value=t.gi?1:0,e.uSSS.value=t.sss?1:0,e.uRim.value=t.rim?1:0,e.uNormals.value=t.normals?1:0,e.uProc.value=t.noise?1:0,e.uDecals.value=t.decals?1:0,e.uCaustics.value=t.caustics?1:0,e.uWind.value=t.wind?1:0,this.sim&&(this.sim.drink.flat=!t.ripples,this.sim.still=!t.steam),this.LU.uMirrorOn.value=t.mirror&&i.mirror?1:0,this.M.tableMirror.uTableMirrorOn.value=t.mirror&&i.tableMirror?1:0,this.motes.visible=t.particles,n.keep=this.keeps,n.ao=t.ao&&i.post.ao,n.fog=t.fog&&i.post.fog,n.dof=t.dof&&i.post.dof,n.bloom=t.bloom&&i.post.bloom,n.tone=t.tone,n.grade=t.grade,n.steam=t.steam,n.grain=t.grade,this.scene.environmentIntensity=1,this._hdri!==t.hdri){this._hdri=t.hdri;let r=this.room.sh,o=t.hdri;if(!o&&!this.plain){let u=document.createElement("canvas");u.width=64,u.height=32;let f=u.getContext("2d");f.fillStyle="#8c8c8c",f.fillRect(0,0,64,32),this.plain=au(this.renderer,u,null,0)}let a=o?this.room:this.plain,c=u=>[0,1,2].map(f=>u[0].getComponent(f)+u[1].getComponent(f)-u[6].getComponent(f)-u[8].getComponent(f)),l=c(a.sh),h=c(this.room.sh);e.uSH.value=a.sh,e.uCupSky.value.set(l[0]/h[0],l[1]/h[1],l[2]/h[2]),e.uRoom.value=a.texture,this.sky&&(this.sky.u.uRoom.value=a.texture),this.scene.environment=a.env}}_mirror(t,e,i){let n=this.camera,r=this.virtual,o=this.renderer,a=n.matrixWorld.elements,c=new N(-a[8],-a[9],-a[10]),l=new N(a[4],a[5],a[6]),h=new N(a[12],a[13],a[14]);if(h.y<=e+.002)return;h.y=2*e-h.y,c.y=-c.y,l.y=-l.y,r.position.copy(h),r.up.copy(l),r.lookAt(h.clone().add(c)),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix);let u=new yi(new N(0,1,0),-(e+1e-4)).applyMatrix4(r.matrixWorldInverse),f=new _t(u.normal.x,u.normal.y,u.normal.z,u.constant),d=r.projectionMatrix.elements,v=new _t((Math.sign(f.x)+d[8])/d[0],(Math.sign(f.y)+d[9])/d[5],-1,(1+d[10])/d[14]);f.multiplyScalar(2/f.dot(v)),d[2]=f.x,d[6]=f.y,d[10]=f.z+1,d[14]=f.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(i),o.setRenderTarget(t),o.setClearColor(0,0),o.clear(!0,!0,!1),o.render(this.scene,r)}_above(){let t=this.rod,e=this.shared,i=this.M.photons,n=this.T.above,r=this.sim.rod.in>.5,o=[n,r?0:[...t.position.toArray(),...t.quaternion.toArray()].map(d=>d.toFixed(3)),e.uJugDown.value.toFixed(2),i.uPhotonOn.value.toArray(),i.uPhotonTint.value.toArray().map(d=>d.toFixed(2)),e.uBounce.value.toArray().map(d=>d.toFixed(1)),e.uGI.value,e.uShadowSet.value.z,this._hdri,this.sim.spots.map(d=>d.a.toFixed(1))].join();if(o===this.aboveKey)return;this.aboveKey=o,this.above?.width!==n&&(this.above?.dispose(),this.above=new Pe(n,n,{type:Ne,colorSpace:Oe,depthBuffer:!0,generateMipmaps:!0,minFilter:_i,magFilter:ce}));let a=.72,c=this.overhead||=new Ui(-a/2,a/2,a/2,-a/2,.001,.2),l=this.renderer,h=this.M.tableMirror.uTableMirrorOn,u=h.value,f=t.visible;c.position.set(0,.06,0),c.up.set(0,0,-1),c.lookAt(0,0,0),c.updateMatrixWorld(),c.layers.set(Vt.above),e.uAbove.value=null,e.uAboveAt.value.set(0,0,1/a,n),h.value=0,t.visible=!1,l.setRenderTarget(this.above),l.setClearColor(0,1),l.clear(!0,!0,!1),l.render(this.scene,c),h.value=u,t.visible=f,e.uAbove.value=this.above.texture}_pose(t){let e=this.sim,i=this.rod,n=e.rod.in,r=new N(-.03,.0296,.065),o=new N(.9432,-.2016,.2641).normalize(),a=e.at||e._pose(),c=new N(...a.dir),l=new N(...a.tip),h=Math.min(1,n/.5),u=Math.max(0,(h-.03)/.97),f=u*(.25+u*(2.2-1.45*u)),d=Math.min(1,h*1.15),v=d*d*(3-2*d)+.35*d*(1-d)**2;if(n>.5)i.position.copy(l);else{let x=new N(l.x,.19,l.z+.06),E=1-f;i.position.set(0,0,0).addScaledVector(r,E*E).addScaledVector(x,2*E*f).addScaledVector(l,f*f)}if(n<=0&&e.laid){let x=e.clock-e.laid;x<.4&&(o.y+=.011*Math.abs(Math.sin(56*x))*Math.exp(-x/.06))}let g=o.lerp(c,v).normalize();i.quaternion.setFromUnitVectors(new N(0,1,0),g),this.shared.uLain.value.set(i.position.x,i.position.y,i.position.z,n>.5?0:1),this.shared.uLainUp.value.copy(g),this.LU.uRodA.value.set(i.position.x,i.position.y-J.FLOOR_Y,i.position.z,n>.5&&i.position.y<e.level+.012?1:0),this.LU.uRodD.value.copy(g),this.M.rodState.uDip.value=Math.max(this.M.rodState.uDip.value*(1-t*.02),n>.9?.047/a.dir[1]:0);let p=this.jug,m=e.jug,_=m.e||0;p.position.copy(m.pos),p.rotation.set(0,e.yaw??Math.atan2(Ve.jug.park[2],-Ve.jug.park[0]),-(e.tilt||0)),this.gJug.u.uAxis.value.set(p.position.x,p.position.z),this.shared.uJugDown.value=1-Math.min(1,_*4),this.M.photons.uPhotonOn.value.x=1-Math.min(1,_*6);{let x=m.ml??54;m.level!==void 0&&this.inJug.set(m.level,m.level-p.position.y,e.tilt||0,Ir(x,0),t,x>(this.jugWas??0)+.5,m.crest),this.jugWas=x}this.creamShade.scale.y=Math.max(.05,Ir(m.ml??54,0)/.0239),this.LU.uLensR.value=this.on.dof?.012/Math.tan(this.camera.fov*Math.PI/360)/this.post.aperture/2:0;{let x=this.stream;x.set(e.threads,e.strand,e.yaw,m.time,e.liquid==="honey",e.liquid==="honey"&&e.coat?{at:i.position.toArray(),dir:g.toArray(),V:e.coat}:null,e.tilt||0,m.crest?.[2]),x.u.uTintA.value.set(...this.pourTint)}{let x=this.LU,E=this.floes||={uIceN:0,uIceAt:new Float32Array(12),uIceQ:new Float32Array(12),uIceR:new Float32Array(3)};x.uIceN.value=E.uIceN=e.ice.n,this.ice.visible=e.ice.n>0,e.ice.b.forEach((w,b)=>{E.uIceAt.set([w.p[0],w.p[1]-Ut,w.p[2],w.a],b*4),E.uIceQ.set(w.q,b*4),E.uIceR[b]=x.uIceR.value[b]=w.round,x.uIceAt.value[b].fromArray(E.uIceAt,b*4),x.uIceQ.value[b].fromArray(E.uIceQ,b*4)})}this.drops.update(this.on.particles?e.drops:{n:0},Fo);{let x=this.M.rodState,E=n>.9;this.rodDry=E?0:(this.rodDry||0)+t,x.uBeads.value.set(x.uDip.value>.004?Math.exp(-this.rodDry/9):0,.007*(1-Math.exp(-this.rodDry/.7))),x.uRodUp.value.copy(g)}if(e.liquid==="coffee"){let x=Math.min(1,e.creamMl/30);this.bub.film.set(.34+.34*x,.2+.33*x,.095+.27*x)}this.bub.update(this.on.particles?e.bubbles:{n:0},e.level);{let x=this.film;if(x){let E=.05*x.s[1]*.75;if(this.M.wet.uWetColor.value.set(...Cs(x.a,.03)),this.M.wet.uWetMilk.value.set(...Ps(x.a,x.s),E/(1+E)),n>.9){let w=this.M.rodState,b=e.liquid==="honey";w.uFilmTint.value.set(...Cs(x.a,b?2.6:.08)),w.uBeadTint.value.set(...Cs(x.a,1)),w.uFilmMilk.value.copy(this.M.wet.uWetMilk.value)}}}let A=this.M.drops;e.spots.forEach((x,E)=>{A.uDrops.value[E].set(x.x,x.z,x.r,Math.min(1,x.a*6)),A.uDropTint.value[E].set(...x.kind>.5?{espresso:[.06,.024,.01,1.4],honey:[.62,.3,.05,1.6]}[e.pourKind]||[.93,.89,.82,2.6]:[.1,.04,.014,.8])})}frame(t,e=!0){let i=this.renderer,n=this.shared,r=this.sim,o=this.T;i.info.reset(),this.time+=t,n.uTime.value=this.time,e&&r.advance(t),this._pose(t);let a=this.LU,c=this.on,l=r.drink,h=r.rod;if(c.particles)for(let S=0,C=r.bubbles.d;S<r.bubbles.n*4;S+=4)C[S+2]>5e-4&&C[S+3]<=0&&l.float(C[S],C[S+1],.94*C[S+2],Math.min(32e-5,1e-4*(C[S+2]*1e3)**2.6));{let S=r.at,C=S&&h.in>.5?Math.max(0,Math.min(1,(r.level+.002-S.tip[1])/.004)):0;l.show(r.liquid==="honey"?.0022:.0019,C>0?{x:S.x,z:S.z,r:he*Math.sqrt(.5+.5/S.dir[1]**2),on:C}:null,this.floes)}for(let[S,C]of[["uDye",l.dye.r],["uGlow",l.glow],["uWander",l.phi.r],["uSkin",l.skin.r],["uSurf",l.map],["uDropT",l.flow.dropTex],["uWetMap",l.wall.map.r]])a[S].value.sourceTexture=C?.id||null;(this.flowView||a.uFlowView.value>.01)&&(a.uFlowTex.value.sourceTexture=l.view().id,a.uFlowN.value=l.flow.N),a.uFlowView.value+=((this.flowView?1:0)-a.uFlowView.value)*Math.min(1,t*6+(t===0?1:0)),a.uActivity.value+=(Math.min(1,r.activity*6)-a.uActivity.value)*.05;{let S=l.flow.uHits;this.splash.forEach((C,T)=>{a.uHit.value[T].fromArray(S.uHit,T*4),a.uHit2.value[T].fromArray(S.uHit2,T*4),a.uHit3.value[T].fromArray(S.uHit3,T*4),C.visible=a.uHit2.value[T].y>.001&&a.uHit.value[T].w>0})}let u=Math.min(1,r.creamMl/(go+r.poured)),f=(S,C)=>S.map((T,L)=>T*(1-u)+C[L]*u),d=sl[r.liquid],v=f(d.a,d.pour.a),g=f(d.s,d.pour.s);for(let S of[this.drops.mesh.material.uniforms,this.stream.u])S.uAbs.value.set(...v),S.uSca.value.set(...g),S.uIor.value=d.ior,S.uTintB.value.set(...Ps(v,g));{let S=n.uBounce.value,C=Ps(v,g);if(S.set(...C,0).multiplyScalar(3.4),r.liquid==="water"||r.liquid==="honey"){let T=Cs(v,40);S.set(S.x+.9*T[0],S.y+.85*T[1],S.z+.8*T[2],0)}this.gCup.u.uDrinkIor.value=d.ior;{let T=r.ice.n?Math.min(1,.55+(r.clock-r.served)/150):0,L=this.gCup.u.uCold;(t>0||!T)&&(L.value=T),this.gCup.u.uFillTo.value=r.level}this.M.photons.uPhotonTint.value.set(...Cs(v.map((T,L)=>T+g[L]),60))}n.uCandle.value.w=.0011*(.92+.08*Math.sin(this.time*11)*Math.sin(this.time*7.3)),c.shadows&&(this.shadow.material.uniforms.uTime.value=this.time,this.shadow.material.uniforms.uWind.value=n.uWind.value,this.shadow.render(this.scene,Vt.shadow,this.stream.mesh.visible?this.stream.shade:null)),this.lit.set({uMilk:Ps(v,g).reduce((S,C,T)=>S+C*[.2126,.7152,.0722][T],0),uPorcelain:this.cupKind==="glass"?0:1}),this.lit.render(i,this.litRT),(t>0||l.fresh)&&l.shine({id:i.properties.get(this.litRT.texture).__webglTexture,n:"lit"});{this.film={a:v,s:g};let S=v.map((L,F)=>L+g[F]),C=Math.exp(-14*S[1]),T=this.cupKind==="glass"?0:Math.max(0,Math.min(1,(C-.02)/.1));a.uClear.value=T,a.uOpen.value=Math.max(0,Math.min(1,(Math.exp(-14*(d.a[1]+d.s[1]))-.02)/.1)),l.wantLoad=T>0,T&&(this.thinTex.sourceTexture=l.thin.id,this.loadTex.sourceTexture=l.load.id,this.cupLight.u.uSunIn.value.set(...l.optics.uSunIn),this.cupLight.set({uGlow:a.uGlow.value,uThin:this.thinTex,uLoad:this.loadTex,uIor:a.uIor.value,uWas:this.cupRT.tex}).render(i,this.cupRT.w),this.cupRT.swap(),a.uCupLight.value=this.cupRT.tex)}c.caustics&&this.floor.render(a.uSurf.value,a.uIor.value);{let S=this.M.photons;S.uUnderOn.value=c.caustics&&S.uPhotonOn.value.y>0?1:0,S.uUnderOn.value&&this.under.render(a.uSurf.value,a.uIor.value)}let p=this._aside();if(this.camera.updateMatrixWorld(),n.uVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.mirrorRT&&c.mirror&&this._mirror(this.mirrorRT,Ut,Vt.mirror),this.tableRT&&c.mirror){let S=a.uMirrorOn.value;this._mirror(this.tableRT,0,Vt.table),a.uMirrorOn.value=S}this._above();let m=this.camera,_=this.sky.u;_.uInv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),_.uEye.value.setFromMatrixPosition(m.matrixWorld);let A=this.hdr,x=A.samples,E=(S,C)=>{i.setRenderTarget(A),S||(A.samples=0),A.resolveDepthBuffer=S>1,C(),A.samples=x,A.resolveDepthBuffer=!0},w=(S,C=0)=>{m.layers.set(S),E(C,()=>i.render(this.scene,m))},b=()=>this.copy.set({uSrc:this.hdr.texture}).render(i,this.back);i.setRenderTarget(this.hdr),i.setClearColor(0,1),i.clear(!0,!0,!1),E(0,()=>this.sky.render(i));let y=this.cupKind==="glass";w(Vt.solid,y?1:0),y&&b(),w(Vt.drink),w(Vt.far,1),b(),w(Vt.near),w(Vt.glow,2),this.post.pAir.u.uDamp.value.sourceTexture=r.drink.steam.damp.r.id,this.post.run(this.hdr.texture,this.hdr.depthTexture,m,{time:this.time,steam:c.steam?r.steam:null,taps:o.bokeh,airSteps:o.air,slices:o.slices,lens:p,movers:p?this._movers(t):[],stir:[.45*Math.min(1,Math.max(r.activity*5-.05,r.hit?.8:0,r.drink.flow.hits.length?1:0)),r.level,y?.058:.0531]}),p&&(m.projectionMatrix.copy(p),m.projectionMatrixInverse.copy(p).invert())}_aside(){let t=this.post.on.keep&&this.post.kept,e=this.camera.projectionMatrix;if(this.shared.uTick.value=t?this.tick=(this.tick||0)%64+1:0,!t)return null;let i=(this.lens||=new Bt).copy(e),[n,r]=Qd(this.tick);return e.elements[8]+=2*n/this.w,e.elements[9]+=2*r/this.h,this.camera.projectionMatrixInverse.copy(e).invert(),i}_movers(t){let e=this.sim,i=[],n=this.moved||={},r=c=>c.toArray(),o=(c,l)=>l&&t>.004?c.map((h,u)=>(h-l[u])/t):[0,0,0],a=c=>Math.hypot(...c)>.04;if(t<=0)return i;{let c=this.rod,l=new N(0,1,0).applyQuaternion(c.quaternion),h=r(c.position.clone().addScaledVector(l,Math.max(0,Ut+.004-c.position.y)/Math.max(.3,l.y))),u=r(l.multiplyScalar(.145).add(c.position)),f=o(h,n.a),d=o(u,n.b);n.a=h,n.b=u,(a(f)||a(d))&&i.push({a:h,b:u,va:f,vb:d,r:.0036})}{let c=r(this.jug.position),l=o(c,n.jug);n.jug=c,a(l)&&i.push({a:[c[0],c[1]+.028,c[2]],b:[c[0],c[1]+.062,c[2]],va:l,vb:l,r:.04})}if(e.hit&&e.jug.flow>0&&e.liquid!=="honey"){let c=e.path,l=e.jug.time/63,h=f=>[c[f*4],c[f*4+1],c[f*4+2]],u=f=>h(f+1).map((d,v)=>(d-c[f*4+v])/l);for(let[f,d]of[[14,34],[34,54]])i.push({a:h(f),b:h(d),va:u(f),vb:u(d),r:1.5*c[f*4+3]})}return i}dispose(){this.sim.dispose(),this.renderer.dispose()}};var El=(s,t,e)=>Math.min(e,Math.max(t,s)),_p=s=>{let t=[0,1,2].map(i=>s.eye[i]-s.at[i]),e=Math.hypot(...t);return{r:e,yaw:Math.atan2(t[0],t[2]),pitch:Math.asin(t[1]/e),at:[...s.at],fstop:s.fstop}},Tl=class{constructor(t){this.camera=t,this.goal=_p(Ve.views.hero),this.now=structuredClone(this.goal),this.damped=!0,this.view="hero",this.portrait=1,this.drift=0,this.apply()}to(t,e=!1){this.view=t,this.goal=_p(Ve.views[t]);let i=this.goal.yaw-this.now.yaw;this.goal.yaw-=Math.round(i/(2*Math.PI))*2*Math.PI,e&&(this.now=structuredClone(this.goal),this.apply())}turn(t,e){this.view="",this.goal.yaw-=t,this.goal.pitch=El(this.goal.pitch+e,.045,1.5)}zoom(t){this.view="",this.goal.r=El(this.goal.r*t,.15,.95)}fit(t){this.portrait=t<1.2?El(1.2/t,1,1.9)**.85:1}update(t,e=0){let i=this.damped?1-Math.exp(-t*5.2):1,n=this.now,r=this.goal;for(let o of["r","yaw","pitch","fstop"])n[o]+=(r[o]-n[o])*i;for(let o=0;o<3;o++)n.at[o]+=(r.at[o]-n.at[o])*i;this.sway=this.drift?[.006*Math.sin(e*.31),.004*Math.sin(e*.23+1)]:[0,0],this.apply()}apply(){let t=this.now,e=t.r*this.portrait,[i,n]=this.sway||[0,0],r=t.yaw+i,o=El(t.pitch+n,.04,1.51),a=this.camera;a.position.set(t.at[0]+e*Math.sin(r)*Math.cos(o),Math.max(.012,t.at[1]+e*Math.sin(o)),t.at[2]+e*Math.cos(r)*Math.cos(o)),a.up.set(0,1,0),a.lookAt(t.at[0],t.at[1],t.at[2]),a.updateMatrixWorld()}};var Al=class{constructor(t,e,{onTier:i,onState:n}={}){this.canvas=t,this.assets=e,this.onTier=i||(()=>{}),this.onState=n||(()=>{}),this.tool="stir",this.running=!1,this.paused=!1,this.last=0,this.auto=!0,this.gov=new vl,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.ray=new to,this.plane=new yi(new N(0,1,0),-Ut),this.v=new N,this.fps=0,this.pointers=new Map,this.quiet=0}async load(t,e,i){let n=document.createElement("canvas").getContext("webgl2");if(!n)throw Object.assign(new Error("no webgl2"),{code:"webgl2"});if(!n.getExtension("EXT_color_buffer_float"))throw Object.assign(new Error("no float targets"),{code:"float"});this.auto=!t||t==="auto";let r=this.auto?tp(n,matchMedia("(pointer: coarse)").matches):t;return n.getExtension("WEBGL_lose_context")?.loseContext(),this.stage=await Sl.load(this.canvas,this.assets,r,e,i),this.orbit=new Tl(this.stage.camera),this.orbit.drift=this.still?0:1,this.still&&(this.stage.on.wind=!1,this.stage.sync()),this._bind(),this.resize(),this.onTier(r,this.auto),this.canvas.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.stop(),this.onState("lost")}),this}get sim(){return this.stage.sim}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.orbit.fit(t/e),this.stage.resize(t,e,Math.min(devicePixelRatio||1,2)),this.dirty=!0,this.running&&this.stage.frame(0,!1)}setTier(t){this.auto=t==="auto";let e=this.auto?this.stage.tier:t;this.stage.squeeze=1,e!==this.stage.tier?this.stage.setTier(e):this.resize(),this.gov.reset(),this.gov.off=!1,this.first=null,this.onTier(e,this.auto)}setEffect(t,e){this.stage.on[t]=e,t==="damping"&&(this.orbit.damped=e),this.stage.sync(),this.dirty=!0}start(){if(this.running)return;this.running=!0,this.last=0;let t=0,e=0,i=n=>{if(!this.running)return;this.raf=requestAnimationFrame(i);let r=this.last?(n-this.last)/1e3:1/60;if(this.last=n,e+=r,t+=r,t<1/60-.003)return;t=Math.min(1/60,Math.max(-.002,t-1/60));let o=e;e=0,this.tick(o)};this.raf=requestAnimationFrame(i)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){let e=Math.min(t,.15),i=this.stage;this.fps+=(1/Math.max(t,.001)-this.fps)*.05,this.held&&!this.paused&&this._apply(),this.sim.each=this.keyStir,this.orbit.update(e,i.time);let n=i.post,r=this.focusAt?this.focusAt.distanceTo(i.camera.position):this.restFocus(),o=this.v.set(0,0,-1).applyQuaternion(i.camera.quaternion).normalize(),a=this.focusAt?o.dot(this.focusAt.clone().sub(i.camera.position)):r;if(n.focus+=(a-n.focus)*(1-Math.exp(-e*4)),n.aperture=this.orbit.now.fstop,this.sim.took=t,i.frame(e,!this.paused),this.auto&&!document.hidden){let c=this.gov.tick(t);c<0&&this._cheaper(c<-1)}this.after?.(e)}_cheaper(t){let e=this.stage,i=Nu.indexOf(e.tier),n=this.first||={mid:this.gov.mid,tier:e.tier,squeeze:e.squeeze||1};i===0&&!e.lite?e.setLite(!0):i===0&&(e.squeeze||1)<=(e.T.least||.75)?(this.gov.off=!0,this.gov.mid>n.mid*.9&&(e.squeeze=n.squeeze,e.setLite(!1),n.tier!==e.tier&&e.setTier(n.tier),this.resize())):(e.squeeze||1)>(e.T.least||.75)&&!(t&&i>0)?(e.squeeze=(e.squeeze||1)*.84,this.resize()):i>0&&(e.squeeze=1,e.setTier(Nu[i-1]),this.resize()),this.onTier(e.tier,!0)}_hit(t){let e=this.canvas.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,n=1-(t.clientY-e.top)/e.height*2;return this.ray.setFromCamera({x:i,y:n},this.stage.camera),this.plane.constant=-this.sim.level,this.ray.ray.intersectPlane(this.plane,new N)}_onCup(t){return t&&Math.hypot(t.x,t.z)<J.R*1.12&&this._seen(t)}_seen(t){let e=this.stage.camera.position,i=t.clone().sub(e),n=(Be-e.y)/i.y;if(e.y<Be)return!1;let r=e.x+i.x*n,o=e.z+i.z*n;return Math.hypot(r,o)<J.RIM_R*1.04}_bind(){let t=this.canvas;t.style.touchAction="none",t.addEventListener("pointerdown",i=>{if(i.button>0&&i.pointerType==="mouse"){this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.mode="turn";return}if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.onState("touch"),this.pointers.size===2){this._end(),this.mode="pinch",this.pinch=0;return}let n=this._hit(i);this._onCup(n)&&!this.paused?(this.mode="tool",this.at=n,this.held=!0,this.first=!0,this.focusAt=new N(n.x,n.y,n.z),this._apply()):this.mode="turn"}),t.addEventListener("pointermove",i=>{let n=this.pointers.get(i.pointerId);if(!n){if(i.pointerType==="mouse"){let a=this._hit(i);t.style.cursor=this._onCup(a)?"crosshair":"grab"}return}let r=i.clientX-n[0],o=i.clientY-n[1];if(n[0]=i.clientX,n[1]=i.clientY,this.mode==="tool"){let a=this._hit(i);a&&(this.at=a,this.focusAt?.set(a.x,a.y,a.z).clampLength(0,.09))}else if(this.mode==="turn")this.orbit.turn(r*.0052,o*.0045);else if(this.pointers.size===2){let[a,c]=[...this.pointers.values()],l=Math.hypot(a[0]-c[0],a[1]-c[1]);this.pinch&&this.orbit.zoom(this.pinch/l),this.pinch=l,this.orbit.turn(r*.0026,o*.0022)}});let e=i=>{this.pointers.delete(i.pointerId),this.pointers.size?this.mode==="pinch"&&(this.mode="turn"):(this._end(),this.mode="")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("wheel",i=>{i.preventDefault(),this.orbit.zoom(Math.exp(N_(i.deltaY*(i.deltaMode===1?18:1))*.0011))},{passive:!1}),t.addEventListener("dblclick",i=>{let n=this._hit(i);this._onCup(n)||this.orbit.to("hero")}),new ResizeObserver(()=>{this.stage&&this.resize()}).observe(t)}_apply(){let t=this.sim,e=this.at;e&&(this.tool==="stir"?t.stirTo(e.x,e.z):this.tool==="pour"?(t.pourAt(e.x,e.z,!0),t.full&&this.onState("full")):this.tool==="tap"&&this.first&&t.tap(e.x,e.z),this.first=!1,this.onState("use"))}restFocus(){let t=this.stage.camera.position,e=this.v.set(0,.06,0).distanceTo(t),i=Math.hypot(t.x,t.z),n=this.stage.cupKind==="glass"?Math.min(1,Math.max(0,(.95-Math.atan2(t.y-.06,i))/.4)):0;return e*.955*(1-n)+n*this.v.set(t.x/i*.036,.05,t.z/i*.036).distanceTo(t)}_end(){this.held&&(this.held=!1,this.sim.stirEnd(),this.sim.pourAt(this.sim.jug.tx,this.sim.jug.tz,!1),setTimeout(()=>{this.held||(this.focusAt=null)},1200))}auto_(t,e){let i=this.sim,n=i.clock;t==="pour"&&i.pourAt(.012,-.004,!0),this.keyStir=()=>{let r=this.sim,o=r.clock-n;if(t==="stir"){let a=o*8.5,c=.028*Math.min(1,o*2);r.stirTo(c*Math.cos(a),c*Math.sin(a))}o>e&&(this.keyStir=null,r.stirEnd(),t==="pour"&&r.pourAt(.012,-.004,!1))},t==="tap"&&(i.tap(0,.004),this.keyStir=null)}},N_=s=>Math.min(240,Math.max(-240,s));var D_=32e3,Rl=class{constructor(t){this.on=!0,this.ctx=null,this.url=t,this.clips=[]}start(){if(this.ctx||!this.on){this.ctx?.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx,i=Math.round(e.sampleRate*7.3),n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0);for(let u=0;u<i;u++)r[u]=Math.random()*2-1;this.noise=n,this.out=e.createGain(),this.out.gain.setValueAtTime(0,e.currentTime),this.out.gain.setTargetAtTime(.55,e.currentTime,.12);let o=e.createDynamicsCompressor();o.threshold.value=-14,this.out.connect(o).connect(e.destination);let a=e.createBuffer(2,e.sampleRate*.6,e.sampleRate);for(let u=0;u<2;u++){let f=a.getChannelData(u),d=0;for(let v=0;v<f.length;v++){let g=v/e.sampleRate;d+=(Math.random()*2-1-d)*(.7-.5*Math.min(1,g*4)),f[v]=d*Math.exp(-g*11)*.5}}let c=e.createConvolver();c.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.14,this.wet.connect(c).connect(this.out);let l=(u,f,d)=>{let v=e.createBiquadFilter();return v.type="peaking",v.frequency.value=u,v.Q.value=f,v.gain.value=d,v};this.air=l(1900,2,6),this.across=l(1.841*343/(2*Math.PI*J.R),5,6),this.cup=this.air,this.air.connect(this.across),this.across.connect(this.out),this.across.connect(this.wet);let h=(u,f,d,v=this.cup)=>{let g=e.createBiquadFilter(),p=e.createGain();g.type=u,g.frequency.value=f,g.Q.value=d,p.gain.value=0;for(let m of[1,.837]){let _=e.createBufferSource();_.buffer=n,_.loop=!0,_.playbackRate.value=m,_.connect(g),_.start(0,7*Math.random())}return g.connect(p).connect(v),{fl:g,g:p}};this.swirl=h("bandpass",240,.5),this.stream=h("bandpass",620,.45),this.hiss=h("bandpass",2100,.5);{let u=e.createBuffer(2,i,e.sampleRate);for(let v=0;v<2;v++){let g=u.getChannelData(v),p=0,m=0;for(let _=0;_<i;_++){let A=Math.random()*2-1;p+=(A-p)*.1,m+=(A-m)*.012,g[_]=(.5*m+.11*p)*Math.min(1,_/2400,(i-_)/2400)}}let f=e.createBufferSource(),d=e.createGain();f.buffer=u,f.loop=!0,d.gain.value=.06,f.connect(d).connect(this.out),f.start(0,7*Math.random())}this.url&&!this.asked&&(this.asked=!0,fetch(this.url).then(gr).then(u=>this._cut(new Int16Array(u))).catch(()=>{}))}_cut(t){let e=1+2*t[0];for(let i=0;i<t[0];i++){let n=t[1+2*i],r=t[2+2*i],o=this.ctx.createBuffer(1,n,D_),a=o.getChannelData(0);for(let c=0;c<n;c++)a[c]=t[e+c]/32768;e+=n,this.clips.push({b:o,kind:Math.floor(r/2e3),loud:r%2e3/1e3})}}set(t){this.on=t,t?(this.start(),this.out&&this.out.gain.setTargetAtTime(.55,this.ctx.currentTime,.05)):this.out&&this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}clip(t,e,i,n=1,r=0){let o=this.ctx,a=this.clips.filter(u=>u.kind===t&&u!==this.last).sort((u,f)=>Math.abs(u.loud-e)-Math.abs(f.loud-e));if(!o||!this.on||!a.length)return!1;let c=this.last=a[Math.floor(Math.random()*Math.min(3,a.length))],l=o.createBufferSource(),h=o.createGain();return l.buffer=c.b,l.playbackRate.value=n*(.97+.06*Math.random()),h.gain.value=i,l.connect(h),h.connect(this.out),h.connect(this.wet),l.start(o.currentTime+r),!0}bubble(t,e=.1,i=.02*Math.random()){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i,o=Math.min(9e3,3.26/t),a=n.createOscillator(),c=n.createGain(),l=Math.min(.12,16/o);a.frequency.setValueAtTime(o,r),a.frequency.exponentialRampToValueAtTime(o*(1.08+.2*Math.random()),r+l),c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(e,r+Math.min(.003,1.5/o)),c.gain.exponentialRampToValueAtTime(1e-4,r+l),a.connect(c).connect(this.cup),a.start(r),a.stop(r+l+.02)}knock(t,e,i=0){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i,o=(h,u,f)=>{let d=n.createOscillator(),v=n.createGain();d.frequency.value=h*(.98+.04*Math.random()),v.gain.setValueAtTime(0,r),v.gain.linearRampToValueAtTime(u*t,r+.0015),v.gain.exponentialRampToValueAtTime(1e-4,r+f),d.connect(v),v.connect(this.out),v.connect(this.wet),d.start(r),d.stop(r+f+.02)};o(e,.16,.1),o(2.13*e,.09,.055),o(3.7*e,.05,.035);let a=n.createBufferSource(),c=n.createBiquadFilter(),l=n.createGain();a.buffer=this.noise,c.type="lowpass",c.frequency.value=6*e,l.gain.setValueAtTime(.1*t,r),l.gain.exponentialRampToValueAtTime(1e-4,r+.012),a.connect(c).connect(l).connect(this.out),a.start(r,Math.random()),a.stop(r+.02)}clink(t,e,i=0){if(this.clip(0,t,.3*t,e?1.3:1.02,i))return;let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i;(e?[2650,4310,6920]:[1780,3120,5240]).forEach((o,a)=>{let c=n.createOscillator(),l=n.createGain();c.frequency.value=o*(1+(Math.random()-.5)*.01),l.gain.setValueAtTime(t*[.05,.03,.015][a],r),l.gain.exponentialRampToValueAtTime(1e-5,r+[.3,.18,.09][a]*(e?1.8:1)),c.connect(l),l.connect(this.out),l.connect(this.wet),c.start(r),c.stop(r+.7)})}update(t,e,i){let n=this.ctx,r=t.events.splice(0),o=t.sung.splice(0);if(!n||!this.on)return;let a=n.currentTime,c=t.rod,l=c.in>.6?Math.hypot(c.vx,c.vz):0,h=(m,_,A)=>{m.g.gain.setTargetAtTime(_,a,.06),A&&m.fl.frequency.setTargetAtTime(A,a,.06)};this.air.frequency.setTargetAtTime(343/(4*(Math.max(.001,Be-t.level)+.61*J.R)),a,.2);let u=t.liquid==="honey",f=!!t.hit&&!u,d=this.sway=(this.sway??.5)+((Math.random()<.5?0:1)-(this.sway??.5))*Math.min(1,e*3),v=Math.min(1,Math.max(0,(Math.hypot(c.x,c.z)/J.R-.35)/.5)),g=Math.min(1,t.breakup||0),p=f?Math.min(1,(t.jug.flow||0)/8e-6):0;if(this.lap=(this.lap??.5)+(Math.random()-(this.lap??.5))*Math.min(1,e*12),h(this.swirl,u?0:Math.min(.046,l*l*.24)*(.3+.8*d+.9*v*(.4+1.2*this.lap))*(i?.8:1),(170+l*300)*(i?1.45:1)),this.across.gain.setTargetAtTime(i?9:5,a,.2),h(this.stream,p*(.03+.02*g)*(.7+.6*d),520+260*g),h(this.hiss,p*.004*(.6+.8*d)),!u){for(let m of o)if(m>8e-4||Math.random()<.15){let _=f?1+2.2*Math.random():1;this.bubble(m*_,Math.min(.05,.024*(m*1e3)**1.3),Math.random()*Math.min(.05,e))}}for(let[m,_,A]of r)if(m==="plip")u||this.bubble(.0011+5e-4*Math.min(4,_),A==="jug"?.018:.028);else if(m==="tap")this.clip(1,.6,A==="jug"?.05:.2,1.05)||this.bubble(.0024,.12);else if(m==="touch"&&a-(this.tc||0)>.09)this.clink(Math.min(1,.12+_*1.7),i),this.tc=a;else if(m==="ice"&&a-(this.ti||0)>.07){let x=Math.min(1,_*1.6);this.clip(0,.4*x,.2*x,(i&&A==="cup"?1.75:A==="ice"?2.1:1.5)*(.94+.12*Math.random()))||this.clink(.2*x,!0),this.ti=a}else if(m==="down")this.clink(.16,!1);else if(m==="laid")this.knock(.24,640),this.knock(.08,670,.056);else if(m==="stood"){let x=Math.random(),E=.8+.4*Math.min(1,_),w=.05+.04*x;this.knock((.75+.3*x)*E,190-25*E),this.clink(.05+.05*x,!0,.004),this.knock(.55*(1.3-x),205,w)}else m==="served"&&(this.clink(.42,i),this.clink(.2,i,.055),this.knock(.5,210))}};var Lt=s=>document.getElementById(s),Sp="hsg-million-dollar-cup",Wu=new URLSearchParams(location.search),U_=(()=>{try{return JSON.parse(localStorage.getItem(Sp))||{}}catch{return{}}})(),ue={q:"auto",sound:!0,liquid:"coffee",heat:"hot",cup:"ceramic",off:[],...U_},zn=()=>{try{localStorage.setItem(Sp,JSON.stringify({v:1,...ue}))}catch{}},Qi=new Rl(Yt.taps);Qi.on=ue.sound!==!1;var as=!1,ko=!1,Fl=s=>{Lt("say").textContent="",requestAnimationFrame(()=>{Lt("say").textContent=s})},zo=s=>{let t=Lt("hint");t.textContent=s||"",t.style.opacity=s?1:0},k_={stir:"Drag across the drink to stir.",dip:"Drag across the honey to stir. Let go to lift the rod out.",pour:"Press and hold over the drink to pour.",tap:"Tap the drink to let a drop fall."},wp=s=>k_[s==="stir"&&ue.liquid==="honey"?"dip":s],xt=window.app=new Al(Lt("view"),Yt,{onTier:(s,t)=>{for(let e of Lt("s-q").children)e.setAttribute("aria-pressed",e.dataset.v===(t?"auto":s));Lt("s-q").title=t?`Auto is using ${s}`:""},onState:s=>{if(s==="lost")return Cl("The graphics card stopped this page.",!0);if(s==="touch"&&Qi.start(),s==="full")return zo("The cup is full. Press Fresh cup to start again.");s==="use"&&!ue.used?.includes(xt.tool)&&(ue.used=[...ue.used||[],xt.tool],setTimeout(()=>zo(""),1600),zn())}}),Oo=(s,t)=>{for(let e of Lt(s).children)e.setAttribute("aria-pressed",e.dataset.v===t)};function Dr(s,t){xt.tool=s,document.querySelectorAll("[data-tool]").forEach(e=>{let i=e.dataset.tool===s;e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}),zo(wp(s)),t||Fl(wp(s))}var Ep=()=>[...document.querySelectorAll("[data-tool]")].filter(s=>!s.hidden);function Nr(s){let t=Lt("was"),e=Lt("view"),i=as&&xt.running&&!xt.still&&!document.hidden;if(i){xt.stage.frame(0,!1);let n=Math.min(1,1600/e.width);t.width=Math.round(e.width*n),t.height=Math.round(e.height*n),t.getContext("2d").drawImage(e,0,0,t.width,t.height),t.style.transition="none",t.style.opacity=1,t.hidden=!1,clearTimeout(Nr.end)}s(),as&&(xt.sim.events.push(["served",1]),i&&(requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition="",t.style.opacity=0})),Nr.end=setTimeout(()=>{t.hidden=!0,t.width=t.height=1},750)))}function Pl(s){ue.liquid=s,Nr(()=>{xt.stage.setLiquid(s),xt.sim.setLiquid(s)}),Oo("s-liquid",s),Lt("t-pour").textContent={cream:"Espresso",honey:"Honey"}[s]||"Cream",Lt("f-heat").hidden=s!=="coffee",document.querySelectorAll("[data-tool]").forEach(t=>{t.hidden=!Ml[s].includes(t.dataset.tool)}),Dr(Ml[s].includes(xt.tool)?xt.tool:"stir",!0),zn()}function Tp(s,t){if(!s||xt.stage.whole)return t();zo("Getting it ready\u2026"),xt.stage.all.then(()=>{zo(""),t()})}function Il(s){let t=as&&s!==ue.heat;ue.heat=s,t?Tp(s!=="hot",()=>{ue.heat===s&&Nr(()=>xt.sim.setHeat(s))}):xt.sim.setHeat(s),Oo("s-heat",s),t&&Fl(s==="hot"?"A fresh hot cup.":"A fresh chilled cup."),zn()}function Ll(s){ue.cup=s,Tp(s==="glass",()=>{ue.cup===s&&Nr(()=>xt.stage.setCup(s))}),Oo("s-cup",s),zn()}function Bo(s,t){xt.setEffect(s,t);let e=Lt("fx-"+s);e&&(e.checked=t),ue.off=Fs.map(i=>i[0]).filter(i=>!xt.stage.on[i]&&!(i==="wind"&&xt.still)),zn()}function Ap(){Nr(()=>xt.sim.reset()),Fl("Fresh cup.")}function Nl(s,t=!!s&&Lt(s).hidden){for(let[e,i]of[["set","b-set"],["fx","b-fx"]]){let n=e===s&&t;Lt(e).hidden=!n,Lt(i).setAttribute("aria-expanded",n)}}function Dl(s){document.body.classList.toggle("photo",s),Lt("photo").hidden=!s,s?Lt("p-save").focus():Lt("b-photo").focus()}function Rp(){return xt.stage.frame(0,!1),new Promise(s=>Lt("view").toBlob(s,"image/png"))}function Cl(s,t){let e=Lt("load");e.hidden=!1,e.classList.remove("gone"),Lt("msg").textContent=s,Lt("bar").hidden=!0;let i=Lt("go");i.hidden=!t,i.textContent="Reload",i.onclick=()=>location.reload()}Lt("b-fx").onclick=()=>Nl("fx");Lt("b-set").onclick=()=>Nl("set");Lt("b-photo").onclick=()=>{Nl(""),Dl(!0)};Lt("p-hide").onclick=()=>Dl(!1);Lt("p-save").onclick=async()=>{let s=await Rp(),t=document.createElement("a");t.href=URL.createObjectURL(s),t.download="million-dollar-cup.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),Fl("Picture saved.")};Lt("b-fresh").onclick=Ap;document.querySelector(".tools").onclick=s=>{let t=s.target.closest("[data-tool]");t&&Dr(t.dataset.tool)};document.querySelector(".tools").onkeydown=s=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key];if(!t)return;s.preventDefault(),s.stopPropagation();let e=Ep(),i=e[(e.findIndex(n=>n.dataset.tool===xt.tool)+t+e.length)%e.length];Dr(i.dataset.tool),i.focus()};for(let[s,t]of[["s-liquid",Pl],["s-heat",Il],["s-cup",Ll],["s-view",e=>xt.orbit.to(e,xt.still)],["s-q",e=>{ue.q=e,xt.setTier(e),zn()}]])Lt(s).onclick=e=>{let i=e.target.closest("button");i&&t(i.dataset.v)};Lt("c-sound").onchange=s=>{ue.sound=s.target.checked,Qi.set(ue.sound),zn()};Lt("c-flow").onchange=s=>{xt.stage.flowView=s.target.checked};var z_={light:"Light and shadow",surface:"Surfaces",motion:"Movement",camera:"Camera and film"};Lt("fxlist").innerHTML=Object.entries(z_).map(([s,t])=>`<h3>${t}</h3>`+Fs.filter(e=>e[2]===s).map(([e,i])=>`<label class="sw"><input type="checkbox" id="fx-${e}" checked><span>${i}</span></label>`).join("")).join("");Lt("fxlist").onchange=s=>Bo(s.target.id.slice(3),s.target.checked);Lt("fx-all").onclick=()=>Fs.forEach(([s])=>Bo(s,!0));Lt("fx-none").onclick=()=>Fs.forEach(([s])=>Bo(s,!1));addEventListener("keydown",s=>{if(!as||s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){if(document.body.classList.contains("photo"))Dl(!1);else{let i=Lt("fx").hidden?Lt("set").hidden?"":"b-set":"b-fx";Nl(""),i&&Lt(i).focus()}return}let t=s.target;if(t!==document.body&&t!==Lt("view"))return;let e={ArrowLeft:[.09,0],ArrowRight:[-.09,0],ArrowUp:[0,.07],ArrowDown:[0,-.07]}[s.key];if(e)xt.orbit.turn(...e);else if(s.key==="+"||s.key==="=")xt.orbit.zoom(.9);else if(s.key==="-")xt.orbit.zoom(1.11);else if(/^[1-3]$/.test(s.key)){let i=Ep()[s.key-1];i&&Dr(i.dataset.tool)}else if(s.key===" ")s.repeat||(Qi.start(),xt.auto_(xt.tool,xt.tool==="pour"?2.2:2.6));else return;s.preventDefault()});document.addEventListener("visibilitychange",()=>{as&&(document.hidden?(xt.stop(),Qi.ctx?.suspend()):(xt.start(),Qi.on&&Qi.ctx?.resume()))});var bp=0;xt.after=s=>{Qi.update(xt.sim,s,ue.cup==="glass"),(bp+=s)>.5&&!Lt("set").hidden&&(bp=0,Lt("fps").textContent=`${Math.round(xt.fps)} fps`,Lt("temp").textContent=`${Math.round(xt.sim.heat.T)} \xB0C`)};function qu(){as||!ko||(as=!0,Qi.start(),Lt("load").classList.add("gone"),setTimeout(()=>{Lt("load").hidden=!0},xt.still?0:950),Lt("view").focus({preventScroll:!0}),xt.start(),zn())}Lt("go").onclick=qu;var Mp=0;xt.load(Wu.get("q")||ue.q,(s,t)=>{Lt("bar").value=Math.max(Lt("bar").value,s),t&&(Mp||=performance.now(),performance.now()-Mp>2500&&!ko&&(Lt("msg").textContent="Setting up your graphics card. Only the first visit takes this long."))},Wu.has("whole")||ue.cup==="glass"||ue.heat!=="hot").then(()=>{Pl(ue.liquid),Il(ue.heat),Ll(ue.cup);for(let e of ue.off||[])Bo(e,!1);if(xt.still){let e=Lt("fx-wind");e&&(e.checked=!1)}Lt("c-sound").checked=Qi.on,Dr("stir",!0),Oo("s-view","hero");let s=xt.orbit.to.bind(xt.orbit);xt.orbit.to=(e,i)=>{s(e,i),Oo("s-view",e)},xt.stage.frame(1/60),ko=!0,Lt("bar").hidden=!0,Lt("msg").textContent="A cup of coffee you can stir, simulated live.";let t=Lt("go");t.hidden=!1,t.focus(),Wu.has("autostart")&&qu()}).catch(s=>{s.code==="float"?Cl("This device's graphics chip is missing a feature that the liquid needs (rendering to 32-bit textures)."):s.code==="webgl2"?Cl("This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."):(console.error(s),Cl("The scene did not load. Check your connection.",!0))});window.__game={isIdle:()=>ko&&xt.stage.whole,newGame:()=>(qu(),!0),getState:()=>({ready:ko,started:as,tool:xt.tool,tier:xt.stage?.tier,liquid:ue.liquid,heat:ue.heat,cup:ue.cup,creamMl:xt.sim?.creamMl,time:xt.sim?.clock,tempC:xt.sim?.heat.T,activity:xt.sim?.activity,effects:{...xt.stage?.on},shaderError:xt.stage?.shaderError||null,settings:{...ue}}),setState:s=>{s.settings&&("sound"in s.settings&&(ue.sound=s.settings.sound,Qi.set(ue.sound),Lt("c-sound").checked=ue.sound),s.settings.quality&&xt.setTier(s.settings.quality),zn()),s.liquid&&Pl(s.liquid),s.heat&&Il(s.heat),s.cup&&Ll(s.cup)},act:(s,...t)=>({tool:Dr,liquid:Pl,heat:Il,cup:Ll,effect:Bo,fresh:Ap,photo:Dl,view:e=>xt.orbit.to(e,!0),use:(e,i)=>xt.auto_(e,i??2),stir:(e,i)=>xt.sim.stirTo(e,i),rest:()=>xt.sim.stirEnd(),pour:(e,i,n)=>xt.sim.pourAt(e,i,n),lose:()=>xt.stage.renderer.getContext().getExtension("WEBGL_lose_context").loseContext()})[s](...t),pause:()=>{xt.paused=!0},resume:()=>{xt.paused=!1},step:(s=60)=>{for(let t=0;t<s;t++)xt.sim.each=xt.keyStir,xt.sim.step(),xt.stage.time+=1/60;xt.stage.frame(0,!1)},shot:Rp};
