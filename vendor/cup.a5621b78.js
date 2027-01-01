/*! Million-Dollar Cup, MIT. Includes three.js, MIT, (c) 2010-2026 three.js authors. */
var qt={drops:"assets/drops.46f24ef8.z",jets:"assets/jets.3dfdc1bb.z","linen-color":"assets/linen-color.494fe0ab.webp","linen-detail":"assets/linen-detail.26371fcd.webp","lm-objects":"assets/lm-objects.c0c5557a.webp","lm-table-jug":"assets/lm-table-jug.f79dfb33.webp","lm-table":"assets/lm-table.b7e58a32.webp",mark:"assets/mark.9632692b.webp",photons:"assets/photons.50b7b847.webp","room-small":"assets/room-small.96dbc350.webp",room:"assets/room.08caf2dc.webp",scene:"assets/scene.2358e973.z",taps:"assets/taps.96efd9e5.z","walnut-color":"assets/walnut-color.5c902a8a.webp","walnut-detail":"assets/walnut-detail.689bec27.webp",range:{lm_table:1.0462,lm_table_jug:1.0222,lm_objects:2.9252}};var Mf=0,fh=1,Ef=2;var Zr=1,Tf=2,ar=3,hn=0,ni=1,Le=2,ki=0,lr=1,dh=2,ph=3,mh=4,di=5;var Oi=100,Af=101,Rf=102,Cf=103,Pf=104,If=200,ei=201,Lf=202,Nf=203,vh=204,Nn=205,Ff=206,Df=207,Uf=208,zf=209,kf=210,Of=211,Bf=212,Hf=213,Vf=214,aa=0,la=1,ca=2,Ks=3,ha=4,ua=5,fa=6,da=7,gh=0,Gf=1,Wf=2,Li=0,xh=1,yh=2,_h=3,wh=4,bh=5,Sh=6,Mh=7;var Eh=300,Zn=301,vs=302,gs=303,ka=304,Qr=306,rn=1e3,Ye=1001,pa=1002,Ie=1003,qf=1004;var to=1005;var oe=1006,Oa=1007;var wi=1008;var Mi=1009,Th=1010,Ah=1011,cr=1012,Ba=1013,Ni=1014,pi=1015,Ne=1016,Ha=1017,Va=1018,hr=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,je=1023,on=1026,Qn=1027,ts=1028,Ga=1029,es=1030,Wa=1031;var qa=1033,eo=33776,io=33777,no=33778,so=33779,Xa=35840,$a=35841,Ya=35842,ja=35843,Ka=36196,Ja=37492,Za=37496,Qa=37488,tl=37489,ro=37490,el=37491,il=37808,nl=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,vl=36492,gl=36494,xl=36495,yl=36283,_l=36284,oo=36285,wl=36286;var Br=2300,ma=2301,ra=2302,nh=2303,sh=2400,rh=2401,oh=2402;var Xf=3200;var bl=0,$f=1,Oe="",yi="srgb",fs="srgb-linear",Hr="linear",de="srgb";var oa=7680;var Yf=519,jf=512,Kf=513,Jf=514,Sl=515,Zf=516,Qf=517,Ml=518,td=519,ed=35044;var ao="300 es",Ji=2e3,Js=2001;function Rp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Vr("canvas");return s.style.display="block",s}var Ku={},Zs=null;function Lh(...s){let t="THREE."+s.shift();Zs?Zs("log",t,...s):console.log(t,...s)}function nd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=nd(s);let t="THREE."+s.shift();if(Zs)Zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=nd(s);let t="THREE."+s.shift();if(Zs)Zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function us(...s){let t=s.join(" ");t in Ku||(Ku[t]=!0,Dt(...s))}function sd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rd={[aa]:la,[ca]:fa,[ha]:da,[Ks]:ua,[la]:aa,[fa]:ca,[da]:ha,[ua]:Ks},an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,va=180/Math.PI;function lo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[s&255]+hi[s>>8&255]+hi[s>>16&255]+hi[s>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Pp(s,t){return(s%t+t)%t}function Dc(s,t,e){return(1-e)*s+e*t}function Nr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Si(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var At=class s{static{s.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ui=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],v=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==d||h!==v){let p=l*f+c*d+h*v+u*g;p<0&&(f=-f,d=-d,v=-v,g=-g,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+f*a,c=c*m+d*a,h=h*m+v*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+v*a,u=u*m+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-a*d,t[e+2]=c*v+h*d+a*f-l*u,t[e+3]=h*v-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{static{s.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new N,Ju=new Ui,Vt=class s{static{s.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],v=i[8],g=n[0],p=n[3],m=n[6],y=n[1],S=n[4],x=n[7],b=n[2],M=n[5],A=n[8];return r[0]=o*g+a*y+l*b,r[3]=o*p+a*S+l*M,r[6]=o*m+a*x+l*A,r[1]=c*g+h*y+u*b,r[4]=c*p+h*S+u*M,r[7]=c*m+h*x+u*A,r[2]=f*g+d*y+v*b,r[5]=f*p+d*S+v*M,r[8]=f*m+d*x+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,v=e*u+i*f+n*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=f*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new Vt,Zu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let s={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(n.r=js(n.r),n.g=js(n.g),n.b=js(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Oe?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return us("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return us("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[fs]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),s}var ie=Ip();function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ds,ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=Vr("canvas")),Ds.width=t.width,Ds.height=t.height;let n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(kc(n[o].image)):r.push(kc(n[o]))}else r=kc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ga.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Np=0,Oc=new N,ti=class s extends an{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ye,n=Ye,r=oe,o=wi,a=je,l=Mi,c=s.DEFAULT_ANISOTROPY,h=Oe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=lo(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rn:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rn:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Eh;ti.DEFAULT_ANISOTROPY=1;var _t=class s{static{s.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,b=(m+1)/2,M=(h+f)/4,A=(u+g)/4,_=(v+p)/4;return S>x&&S>b?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=M/i,r=A/i):x>b?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=M/n,r=_/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=A/r,n=_/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-v)*(p-v)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends an{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _t(0,0,t,e),this.scissorTest=!1,this.viewport=new _t(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new ti(n),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gr=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tr=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class s{static{s.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,v,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,v,g,p)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,v,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,v=c*h,g=c*u;e[0]=f+g*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,v=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=v*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Dp)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Bn.crossVectors(i,Ai),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Bn.crossVectors(i,Ai)),Bn.normalize(),zo.crossVectors(Ai,Bn),n[0]=Bn.x,n[4]=zo.x,n[8]=Ai.x,n[1]=Bn.y,n[5]=zo.y,n[9]=Ai.y,n[2]=Bn.z,n[6]=zo.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],v=i[2],g=i[6],p=i[10],m=i[14],y=i[3],S=i[7],x=i[11],b=i[15],M=n[0],A=n[4],_=n[8],T=n[12],C=n[1],E=n[5],L=n[9],F=n[13],I=n[2],z=n[6],G=n[10],B=n[14],K=n[3],q=n[7],$=n[11],it=n[15];return r[0]=o*M+a*C+l*I+c*K,r[4]=o*A+a*E+l*z+c*q,r[8]=o*_+a*L+l*G+c*$,r[12]=o*T+a*F+l*B+c*it,r[1]=h*M+u*C+f*I+d*K,r[5]=h*A+u*E+f*z+d*q,r[9]=h*_+u*L+f*G+d*$,r[13]=h*T+u*F+f*B+d*it,r[2]=v*M+g*C+p*I+m*K,r[6]=v*A+g*E+p*z+m*q,r[10]=v*_+g*L+p*G+m*$,r[14]=v*T+g*F+p*B+m*it,r[3]=y*M+S*C+x*I+b*K,r[7]=y*A+S*E+x*z+b*q,r[11]=y*_+S*L+x*G+b*$,r[15]=y*T+S*F+x*B+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],g=t[7],p=t[11],m=t[15],y=l*d-c*f,S=a*d-c*u,x=a*f-l*u,b=o*d-c*h,M=o*f-l*h,A=o*u-a*h;return e*(g*y-p*S+m*x)-i*(v*y-p*b+m*M)+n*(v*S-g*b+m*A)-r*(v*x-g*M+p*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],g=t[13],p=t[14],m=t[15],y=e*a-i*o,S=e*l-n*o,x=e*c-r*o,b=i*l-n*a,M=i*c-r*a,A=n*c-r*l,_=h*g-u*v,T=h*p-f*v,C=h*m-d*v,E=u*p-f*g,L=u*m-d*g,F=f*m-d*p,I=y*F-S*L+x*E+b*C-M*T+A*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*F-l*L+c*E)*z,t[1]=(n*L-i*F-r*E)*z,t[2]=(g*A-p*M+m*b)*z,t[3]=(f*M-u*A-d*b)*z,t[4]=(l*C-o*F-c*T)*z,t[5]=(e*F-n*C+r*T)*z,t[6]=(p*x-v*A-m*S)*z,t[7]=(h*A-f*x+d*S)*z,t[8]=(o*L-a*C+c*_)*z,t[9]=(i*C-e*L-r*_)*z,t[10]=(v*M-g*x+m*y)*z,t[11]=(u*x-h*M-d*y)*z,t[12]=(a*T-o*E-l*_)*z,t[13]=(e*E-i*T+n*_)*z,t[14]=(g*S-v*b-p*y)*z,t[15]=(h*b-u*S+f*y)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,v=r*u,g=o*h,p=o*u,m=a*u,y=l*c,S=l*h,x=l*u,b=i.x,M=i.y,A=i.z;return n[0]=(1-(g+m))*b,n[1]=(d+x)*b,n[2]=(v-S)*b,n[3]=0,n[4]=(d-x)*M,n[5]=(1-(f+m))*M,n[6]=(p+y)*M,n[7]=0,n[8]=(v+S)*A,n[9]=(p-y)*A,n[10]=(1-(f+g))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Us.set(n[0],n[1],n[2]).length(),a=Us.set(n[4],n[5],n[6]).length(),l=Us.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Yi.copy(this);let c=1/o,h=1/a,u=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Ji,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),v,g;if(l)v=r/(o-r),g=o*r/(o-r);else if(a===Ji)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Js)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ji,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),v,g;if(l)v=1/(o-r),g=o/(o-r);else if(a===Ji)v=-2/(o-r),g=-(o+r)/(o-r);else if(a===Js)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Us=new N,Yi=new Bt,Fp=new N(0,0,0),Dp=new N(1,1,1),Bn=new N,zo=new N,Ai=new N,tf=new Bt,ef=new Ui,Rn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,nf=new N,zs=new Ui,_n=new Bt,ko=new N,Fr=new N,zp=new N,kp=new Ui,sf=new N(1,0,0),rf=new N(0,1,0),of=new N(0,0,1),af={type:"added"},Op={type:"removed"},ks={type:"childadded",child:null},Bc={type:"childremoved",child:null},fi=class s extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Rn,i=new Ui,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Vt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Fr,ko,this.up):_n.lookAt(ko,Fr,this.up),this.quaternion.setFromRotationMatrix(_n),n&&(_n.extractRotation(n.matrixWorld),zs.setFromRotationMatrix(_n),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),ks.child=t,this.dispatchEvent(ks),ks.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fi.DEFAULT_UP=new N(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Hc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=Pp(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return ie.colorSpaceToWorking(this,n),this}setStyle(t,e=yi){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let i=od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return ie.workingToColorSpace(ui.copy(this),t),Math.round(te(ui.r*255,0,255))*65536+Math.round(te(ui.g*255,0,255))*256+Math.round(te(ui.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,r=ui.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=yi){ie.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Oo);let i=Dc(Hn.h,Oo.h,e),n=Dc(Hn.s,Oo.s,e),r=Dc(Hn.l,Oo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Nt;Nt.NAMES=od;var Ci=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new N,wn=new N,Vc=new N,bn=new N,Os=new N,Bs=new N,lf=new N,Gc=new N,Wc=new N,qc=new N,Xc=new _t,$c=new _t,Yc=new _t,qn=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),wn.subVectors(i,e),Vc.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(wn),l=ji.dot(Vc),c=wn.dot(wn),h=wn.dot(Vc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(a,bn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Xc.setScalar(0),$c.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),wn.subVectors(t,e),ji.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ji.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Os.subVectors(n,i),Bs.subVectors(r,i),Gc.subVectors(t,i);let l=Os.dot(Gc),c=Bs.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Wc.subVectors(t,n);let h=Os.dot(Wc),u=Bs.dot(Wc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Os,o);qc.subVectors(t,r);let d=Os.dot(qc),v=Bs.dot(qc);if(v>=0&&d<=v)return e.copy(r);let g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Bs,a);let p=h*v-d*u;if(p<=0&&u-h>=0&&d-v>=0)return lf.subVectors(r,n),a=(u-h)/(u-h+(d-v)),e.copy(n).addScaledVector(lf,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Ho.subVectors(this.max,Dr),Hs.subVectors(t.a,Dr),Vs.subVectors(t.b,Dr),Gs.subVectors(t.c,Dr),Vn.subVectors(Vs,Hs),Gn.subVectors(Gs,Vs),as.subVectors(Hs,Gs);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-as.z,as.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,as.z,0,-as.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-as.y,as.x,0];return!jc(e,Hs,Vs,Gs,Ho)||(e=[1,0,0,0,1,0,0,0,1],!jc(e,Hs,Vs,Gs,Ho))?!1:(Vo.crossVectors(Vn,Gn),e=[Vo.x,Vo.y,Vo.z],jc(e,Hs,Vs,Gs,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new N,new N,new N,new N,new N,new N,new N,new N],Ki=new N,Bo=new ln,Hs=new N,Vs=new N,Gs=new N,Vn=new N,Gn=new N,as=new N,Dr=new N,Ho=new N,Vo=new N,ls=new N;function jc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ls.fromArray(s,r);let a=n.x*Math.abs(ls.x)+n.y*Math.abs(ls.y)+n.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var En=Hp();function Hp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Vp(s){Math.abs(s)>65504&&Dt("DataUtils.toHalfFloat(): Value out of range."),s=te(s,-65504,65504),En.floatView[0]=s;let t=En.uint32View[0],e=t>>23&511;return En.baseTable[e]+((t&8388607)>>En.shiftTable[e])}function Gp(s){let t=s>>10;return En.uint32View[0]=En.mantissaTable[En.offsetTable[t]+(s&1023)]+En.exponentTable[t],En.floatView[0]}var Wr=class{static toHalfFloat(t){return Vp(t)}static fromHalfFloat(t){return Gp(t)}},$e=new N,Go=new At,Wp=0,ve=class extends an{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Si(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),n=Si(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),n=Si(n,this.array),r=Si(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var qr=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},qp=new ln,Ur=new N,Kc=new N,Pi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ur,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Kc)),this.expandByPoint(Ur.copy(t.center).sub(Kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Di=new Bt,Jc=new fi,Ws=new N,Ri=new ln,zr=new ln,Qe=new N,Se=class s extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Xr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Ri.min,zr.min),Ri.expandByPoint(Qe),Qe.addVectors(Ri.max,zr.max),Ri.expandByPoint(Qe)):(Ri.expandByPoint(zr.min),Ri.expandByPoint(zr.max))}Ri.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),Qe.add(Ws)),n=Math.max(n,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new N,l[_]=new N;let c=new N,h=new N,u=new N,f=new At,d=new At,v=new At,g=new N,p=new N;function m(_,T,C){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,T),v.fromBufferAttribute(r,C),h.sub(c),u.sub(c),d.sub(f),v.sub(f);let E=1/(d.x*v.y-v.x*d.y);isFinite(E)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(E),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(E),a[_].add(g),a[T].add(g),a[C].add(g),l[_].add(p),l[T].add(p),l[C].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,T=y.length;_<T;++_){let C=y[_],E=C.start,L=C.count;for(let F=E,I=E+L;F<I;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new N,x=new N,b=new N,M=new N;function A(_){b.fromBufferAttribute(n,_),M.copy(b);let T=a[_];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),x.crossVectors(M,T);let E=x.dot(l[_])<0?-1:1;o.setXYZW(_,S.x,S.y,S.z,E)}for(let _=0,T=y.length;_<T;++_){let C=y[_],E=C.start,L=C.count;for(let F=E,I=E+L;F<I;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let v=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,v=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)f[v++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new N,$p=new N,Yp=new Vt,_i=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Zc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Zc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yp.getNormalMatrix(t),n=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,Cn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=lr,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Nn,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mn=new N,Qc=new N,Wo=new N,qo=new N,nr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=qo.dot(this.direction),l=-qo.dot(Wo),c=qo.lengthSq(),h=Math.abs(1-o*o),u,f,d,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Qc).addScaledVector(Wo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Mn.subVectors(t.center,this.origin);let i=Mn.dot(this.direction),n=Mn.dot(Mn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,v=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=i.x-o.x,y=i.y-o.y,S=i.z-o.z,x=Math.abs(l),b=Math.abs(c),M=Math.abs(h),A,_,T,C,E,L,F,I,z,G,B,K;if(x>=b&&x>=M?(T=l,L=u,z=v,K=m,l>=0?(A=c,_=h,C=f,E=d,F=g,I=p,G=y,B=S):(A=h,_=c,C=d,E=f,F=p,I=g,G=S,B=y)):b>=M?(T=c,L=f,z=g,K=y,c>=0?(A=h,_=l,C=d,E=u,F=p,I=v,G=S,B=m):(A=l,_=h,C=u,E=d,F=v,I=p,G=m,B=S)):(T=h,L=d,z=p,K=S,h>=0?(A=l,_=c,C=u,E=f,F=v,I=g,G=m,B=y):(A=c,_=l,C=f,E=u,F=g,I=v,G=y,B=m)),T===0)return null;let q=A/T,$=_/T,it=1/T,bt=C-q*L,vt=E-$*L,Wt=F-q*z,zt=I-$*z,Yt=G-q*K,Y=B-$*K,tt=Yt*zt-Y*Wt,dt=bt*Y-vt*Yt,Lt=Wt*vt-zt*bt;if(n){if(tt<0||dt<0||Lt<0)return null}else if((tt<0||dt<0||Lt<0)&&(tt>0||dt>0||Lt>0))return null;let xt=tt+dt+Lt;if(xt===0)return null;let kt=it*(tt*L+dt*z+Lt*K);return(xt>0?kt<0:kt>0)?null:this.at(kt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cf=new Bt,cs=new nr,Xo=new Pi,hf=new N,$o=new N,Yo=new N,jo=new N,th=new N,Ko=new N,uf=new N,Jo=new N,Zt=class extends fi{constructor(t=new Se,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(th.fromBufferAttribute(u,t),o?Ko.addScaledVector(th,h):Ko.addScaledVector(th.sub(e),h))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Xo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Xo,hf)===null||cs.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(cf.copy(r).invert(),cs.copy(t.ray).applyMatrix4(cf),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=S;x<b;x+=3){let M=a.getX(x),A=a.getX(x+1),_=a.getX(x+2);n=Zo(this,m,t,i,c,h,u,M,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let y=a.getX(p),S=a.getX(p+1),x=a.getX(p+2);n=Zo(this,o,t,i,c,h,u,y,S,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=S;x<b;x+=3){let M=x,A=x+1,_=x+2;n=Zo(this,m,t,i,c,h,u,M,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let y=p,S=p+1,x=p+2;n=Zo(this,o,t,i,c,h,u,y,S,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Kp(s,t,e,i,n,r,o,a){let l;if(t.side===ni?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===hn,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:s}}function Zo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,$o),s.getVertexPosition(l,Yo),s.getVertexPosition(c,jo);let h=Kp(s,t,e,i,$o,Yo,jo,uf);if(h){let u=new N;qn.getBarycoord(uf,$o,Yo,jo,u),n&&(h.uv=qn.getInterpolatedAttribute(n,a,l,c,u,new At)),r&&(h.uv1=qn.getInterpolatedAttribute(r,a,l,c,u,new At)),o&&(h.normal=qn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};qn.getNormal($o,Yo,jo,f.normal),h.face=f,h.barycoord=u}return h}var In=class extends ti{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ie,h=Ie,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Bt,ff=new Bt,Qo=[],df=new ln,Jp=new Bt,kr=new Zt,Or=new Pi,Ln=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),df.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Or.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,qs),ff.multiplyMatrices(i,qs),kr.matrixWorld=ff,kr.raycast(t,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(n*this.count),n,this.count,ts,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new Pi,Zp=new At(.5,.5),ta=new N,sr=class{constructor(t=new _i,e=new _i,i=new _i,n=new _i,r=new _i,o=new _i){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],v=r[8],g=r[9],p=r[10],m=r[11],y=r[12],S=r[13],x=r[14],b=r[15];if(n[0].setComponents(c-o,d-h,m-v,b-y).normalize(),n[1].setComponents(c+o,d+h,m+v,b+y).normalize(),n[2].setComponents(c+a,d+u,m+g,b+S).normalize(),n[3].setComponents(c-a,d-u,m-g,b-S).normalize(),i)n[4].setComponents(l,f,p,x).normalize(),n[5].setComponents(c-l,d-f,m-p,b-x).normalize();else if(n[4].setComponents(c-l,d-f,m-p,b-x).normalize(),e===Ji)n[5].setComponents(c+l,d+f,m+p,b+x).normalize();else if(e===Js)n[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Zp.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ta.x=n.normal.x>0?t.max.x:t.min.x,ta.y=n.normal.y>0?t.max.y:t.min.y,ta.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ya=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pf=new Bt,ah=new nr,ea=new Pi,ia=new N,Xn=class extends fi{constructor(t=new Se,e=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(n),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;pf.copy(n).invert(),ah.copy(t.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=f,g=d;v<g;v++){let p=c.getX(v);ia.fromBufferAttribute(u,p),mf(ia,p,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=f,g=d;v<g;v++)ia.fromBufferAttribute(u,v),mf(ia,v,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(s,t,e,i,n,r,o){let a=ah.distanceSqToPoint(s);if(a<e){let l=new N;ah.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends ti{constructor(t=[],e=Zn,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var cn=class extends ti{constructor(t,e,i=Ni,n,r,o,a=Ie,l=Ie,c,h=on,u=1){if(h!==on&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends cn{constructor(t,e=Ni,i=Zn,n,r,o=Ie,a=Ie,l,c=on){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ds=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class s extends Se{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function v(g,p,m,y,S,x,b,M,A,_,T){let C=x/A,E=b/_,L=x/2,F=b/2,I=M/2,z=A+1,G=_+1,B=0,K=0,q=new N;for(let $=0;$<G;$++){let it=$*E-F;for(let bt=0;bt<z;bt++){let vt=bt*C-L;q[g]=vt*y,q[p]=it*S,q[m]=I,c.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(bt/A),u.push(1-$/_),B+=1}}for(let $=0;$<_;$++)for(let it=0;it<A;it++){let bt=f+it+z*$,vt=f+it+z*($+1),Wt=f+(it+1)+z*($+1),zt=f+(it+1)+z*$;l.push(bt,vt,zt),l.push(vt,Wt,zt),K+=6}a.addGroup(d,K,T),d+=K,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class s extends Se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],v=[],g=[],p=[];for(let m=0;m<h;m++){let y=m*f-o;for(let S=0;S<c;S++){let x=S*u-r;v.push(x,-y,0),g.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let S=y+c*m,x=y+c*(m+1),b=y+1+c*(m+1),M=y+1+c*m;d.push(S,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class s extends Se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],v=[],g=[],p=[];for(let m=0;m<=i;m++){let y=[],S=m/i,x=o+S*a,b=t*Math.cos(x),M=Math.sqrt(t*t-b*b),A=0;m===0&&o===0?A=.5/e:m===i&&l===Math.PI&&(A=-.5/e);for(let _=0;_<=e;_++){let T=_/e,C=n+T*r;u.x=-M*Math.cos(C),u.y=b,u.z=M*Math.sin(C),v.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(T+A,1-S),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let S=h[m][y+1],x=h[m][y],b=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&d.push(S,x,M),(m!==i-1||l<Math.PI)&&d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(vf(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vf(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function mi(s){let t={};for(let e=0;e<s.length;e++){let i=xs(s[e]);for(let n in i)t[n]=i[n]}return t}function vf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Qp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var ad={clone:xs,merge:mi},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ae=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(n.value);break;case"v2":this.uniforms[i].value=new At().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},or=class extends ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wa=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yr=class extends wa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ba=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sa=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function eh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends Yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-i;break;case oh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*i-e;break;case oh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(i-e)/(n-e),g=v*v,p=g*v,m=-f*p+2*f*g-f*v,y=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*v+1,S=(-1-d)*p+(1.5+d)*g+.5*v,x=d*p-d*g;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+y*o[c+b]+S*o[l+b]+x*o[u+b];return r}},Ea=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ta=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Aa=class extends Yn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(i-e)/(n-e),g=1-v;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*v;return r}let f=a*2,d=t-1;for(let v=0;v!==a;++v){let g=o[c+v],p=o[l+v],m=d*f+v*2,y=u[m],S=u[m+1],x=t*f+v*2,b=h[x],M=h[x+1],A=nm(i,e,y,b,n);r[v]=ld(A,g,S,M,p)}return r}};function ld(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function im(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function nm(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=ld(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=im(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),eh(t.settings)&&(i.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Aa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;eh(this.settings)&&(gf(this.settings.inTangents,t),gf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Cp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let v=0;v!==i;++v){let g=e[u+v];if(g!==e[f+v]||g!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,eh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=ma;var jn=class extends Ii{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Br;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Ra.prototype.ValueTypeName="color";var Ca=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Ca.prototype.ValueTypeName="number";var Pa=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Br;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cd=new La,Na=class{constructor(t){this.manager=t!==void 0?t:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends fi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ih=new Bt,xf=new N,yf=new N,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(xf),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new N,sa=new Ui,sn=new N,Jn=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,sa,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(na,sa,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wn=new N,_f=new At,wf=new At,ii=class extends Jn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,_f,wf),e.subVectors(wf,_f)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zi=class extends Jn{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends Da{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ms=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Ys=1,Ua=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ii($s,Ys,t,e);n.layers=this.layers,this.add(n);let r=new ii($s,Ys,t,e);r.layers=this.layers,this.add(r);let o=new ii($s,Ys,t,e);o.layers=this.layers,this.add(o);let a=new ii($s,Ys,t,e);a.layers=this.layers,this.add(a);let l=new ii($s,Ys,t,e);l.layers=this.layers,this.add(l);let c=new ii($s,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},za=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fh="\\[\\]\\.:\\/",sm=new RegExp("["+Fh+"]","g"),Dh="[^"+Fh+"]",rm="[^"+Fh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Dh),am=/(WCOD+)?/.source.replace("WCOD",rm),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),hm=new RegExp("^"+om+am+lm+cm+"$"),um=["material","materials","bones","map"],ch=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);um.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=ch;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var bf=new Bt,Jr=class{constructor(t,e,i=0,n=1/0){this.ray=new nr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(t,e=!0,i=[]){return hh(t,this,i,e),i.sort(Sf),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)hh(t[n],this,i,e);return i.sort(Sf),i}};function Sf(s,t){return s.distance-t.distance}function hh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)hh(r[o],t,e,!0)}}var uh=class s{static{s.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Uh(s,t,e,i){let n=fm(i);switch(e){case Ph:return s*t;case ts:return s*t/n.components*n.byteLength;case Ga:return s*t/n.components*n.byteLength;case es:return s*t*2/n.components*n.byteLength;case Wa:return s*t*2/n.components*n.byteLength;case Ih:return s*t*3/n.components*n.byteLength;case je:return s*t*4/n.components*n.byteLength;case qa:return s*t*4/n.components*n.byteLength;case eo:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:case ja:return Math.max(s,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case Ka:case Ja:case Qa:case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case ro:case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vl:case gl:case xl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oo:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(s){switch(s){case Mi:case Th:return{byteLength:1,components:1};case cr:case Ah:case Ne:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Ni:case Ba:case pi:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Id(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function pm(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){let v=u[f],g=u[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){let g=u[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fv=`PhysicalMaterial material;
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
#endif`,dv=`uniform sampler2D dfgLUT;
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
}`,pv=`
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
#endif`,mv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,Lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:mm,alphahash_pars_fragment:vm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:ym,alphatest_pars_fragment:_m,aomap_fragment:wm,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:Mm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:zm,common:km,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Wm,colorspace_fragment:qm,colorspace_pars_fragment:Xm,envmap_fragment:$m,envmap_common_pars_fragment:Ym,envmap_pars_fragment:jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:av,envmap_vertex:Jm,fog_vertex:Zm,fog_pars_vertex:Qm,fog_fragment:tv,fog_pars_fragment:ev,gradientmap_pars_fragment:iv,lightmap_pars_fragment:nv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:rv,lights_pars_begin:ov,lights_toon_fragment:lv,lights_toon_pars_fragment:cv,lights_phong_fragment:hv,lights_phong_pars_fragment:uv,lights_physical_fragment:fv,lights_physical_pars_fragment:dv,lights_fragment_begin:pv,lights_fragment_maps:mv,lights_fragment_end:vv,lightprobes_pars_fragment:gv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:_v,logdepthbuf_vertex:wv,map_fragment:bv,map_pars_fragment:Sv,map_particle_fragment:Mv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:Av,morphinstance_vertex:Rv,morphcolor_vertex:Cv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Iv,morphtarget_vertex:Lv,normal_fragment_begin:Nv,normal_fragment_maps:Fv,normal_pars_fragment:Dv,normal_pars_vertex:Uv,normal_vertex:zv,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Ov,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Vv,opaque_fragment:Gv,packing:Wv,premultiplied_alpha_fragment:qv,project_vertex:Xv,dithering_fragment:$v,dithering_pars_fragment:Yv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Zv,shadowmap_vertex:Qv,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ig,skinning_vertex:ng,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:vg,backgroundCube_vert:gg,backgroundCube_frag:xg,cube_vert:yg,cube_frag:_g,depth_vert:wg,depth_frag:bg,distance_vert:Sg,distance_frag:Mg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Dg,meshnormal_frag:Ug,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:Hg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Wg,shadow_vert:qg,shadow_frag:Xg,sprite_vert:$g,sprite_frag:Yg},ut={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},fn={basic:{uniforms:mi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:mi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:mi([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:mi([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:mi([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:mi([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:mi([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:mi([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:mi([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:mi([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:mi([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:mi([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:mi([ut.lights,ut.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};fn.physical={uniforms:mi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var El={r:0,b:0,g:0},jg=new Bt,Ld=new Vt;Ld.set(-1,0,0,0,1,0,0,0,1);function Kg(s,t,e,i,n,r){let o=new Nt(0),a=n===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let x=y.backgroundBlurriness>0;S=t.get(S,x)}return S}function v(y){let S=!1,x=d(y);x===null?p(o,a):x&&x.isColor&&(p(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,S){let x=d(S);x&&(x.isCubeTexture||x.mapping===Qr)?(c===void 0&&(c=new Zt(new $n(1,1,1),new ae({name:"BackgroundCubeMaterial",uniforms:xs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ld),c.material.toneMapped=ie.getTransfer(x.colorSpace)!==de,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Zt(new ps(2,2),new ae({name:"BackgroundMaterial",uniforms:xs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(El,Nh(s)),e.buffers.color.setClear(El.r,El.g,El.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:v,addToRenderList:g,dispose:m}}function Jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(E,L,F,I,z){let G=!1,B=u(E,I,F,L);r!==B&&(r=B,c(r.object)),G=d(E,I,F,z),G&&v(E,I,F,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(E,L,F,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,L,F,I){let z=I.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let B=E.isInstancedMesh===!0?E.id:0,K=G[B];K===void 0&&(K={},G[B]=K);let q=K[F.id];q===void 0&&(q={},K[F.id]=q);let $=q[z];return $===void 0&&($=f(l()),q[z]=$),$}function f(E){let L=[],F=[],I=[];for(let z=0;z<e;z++)L[z]=0,F[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:I,object:E,attributes:{},index:null}}function d(E,L,F,I){let z=r.attributes,G=L.attributes,B=0,K=F.getAttributes();for(let q in K)if(K[q].location>=0){let it=z[q],bt=G[q];if(bt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),it===void 0||it.attribute!==bt||bt&&it.data!==bt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function v(E,L,F,I){let z={},G=L.attributes,B=0,K=F.getAttributes();for(let q in K)if(K[q].location>=0){let it=G[q];it===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(it=E.instanceColor));let bt={};bt.attribute=it,it&&it.data&&(bt.data=it.data),z[q]=bt,B++}r.attributes=z,r.attributesNum=B,r.index=I}function g(){let E=r.newAttributes;for(let L=0,F=E.length;L<F;L++)E[L]=0}function p(E){m(E,0)}function m(E,L){let F=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;F[E]=1,I[E]===0&&(s.enableVertexAttribArray(E),I[E]=1),z[E]!==L&&(s.vertexAttribDivisor(E,L),z[E]=L)}function y(){let E=r.newAttributes,L=r.enabledAttributes;for(let F=0,I=L.length;F<I;F++)L[F]!==E[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function S(E,L,F,I,z,G,B){B===!0?s.vertexAttribIPointer(E,L,F,z,G):s.vertexAttribPointer(E,L,F,I,z,G)}function x(E,L,F,I){g();let z=I.attributes,G=F.getAttributes(),B=L.defaultAttributeValues;for(let K in G){let q=G[K];if(q.location>=0){let $=z[K];if($===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&($=E.instanceColor)),$!==void 0){let it=$.normalized,bt=$.itemSize,vt=t.get($);if(vt===void 0)continue;let Wt=vt.buffer,zt=vt.type,Yt=vt.bytesPerElement,Y=zt===s.INT||zt===s.UNSIGNED_INT||$.gpuType===Ba;if($.isInterleavedBufferAttribute){let tt=$.data,dt=tt.stride,Lt=$.offset;if(tt.isInstancedInterleavedBuffer){for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt,tt.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let xt=0;xt<q.locationSize;xt++)S(q.location+xt,bt/q.locationSize,zt,it,dt*Yt,(Lt+bt/q.locationSize*xt)*Yt,Y)}else{if($.isInstancedBufferAttribute){for(let tt=0;tt<q.locationSize;tt++)m(q.location+tt,$.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let tt=0;tt<q.locationSize;tt++)p(q.location+tt);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let tt=0;tt<q.locationSize;tt++)S(q.location+tt,bt/q.locationSize,zt,it,bt*Yt,bt/q.locationSize*tt*Yt,Y)}}else if(B!==void 0){let it=B[K];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(q.location,it);break;case 3:s.vertexAttrib3fv(q.location,it);break;case 4:s.vertexAttrib4fv(q.location,it);break;default:s.vertexAttrib1fv(q.location,it)}}}}y()}function b(){T();for(let E in i){let L=i[E];for(let F in L){let I=L[F];for(let z in I){let G=I[z];for(let B in G)h(G[B].object),delete G[B];delete I[z]}}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let L=i[E.id];for(let F in L){let I=L[F];for(let z in I){let G=I[z];for(let B in G)h(G[B].object),delete G[B];delete I[z]}}delete i[E.id]}function A(E){for(let L in i){let F=i[L];for(let I in F){let z=F[I];if(z[E.id]===void 0)continue;let G=z[E.id];for(let B in G)h(G[B].object),delete G[B];delete z[E.id]}}}function _(E){for(let L in i){let F=i[L],I=E.isInstancedMesh===!0?E.id:0,z=F[I];if(z!==void 0){for(let G in z){let B=z[G];for(let K in B)h(B[K].object),delete B[K];delete z[G]}delete F[I],Object.keys(F).length===0&&delete i[L]}}}function T(){C(),o=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function Zg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==je&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let _=A===Ne&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Mi&&A!==pi&&!_&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:M}}function tx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new _i,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let v=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||v===null||v.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,S=y*4,x=m.clippingState||null;l.value=x,x=h(v,f,S,d);for(let b=0;b!==S;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,v){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,v!==!0||p===null){let m=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,x=d;S!==g;++S,x+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var fr=4,ex=6,ix=20,nx=256,co=new zi,hd=new Nt,zh=null,kh=0,Oh=0,Bh=!1,sx=new N,ys=new N,pr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=sx}=r;zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(zh,kh,Oh),this._renderer.xr.enabled=Bh,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zn||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oe,minFilter:oe,generateMipmaps:!1,type:Ne,format:je,colorSpace:fs,depthBuffer:!1},n=ud(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=rx(r)),this._blurMaterial=ax(r,t,e),this._ggxMaterial=ox(r,t,e)}return n}_compileMaterial(t){let e=new Zt(new Se,t);this._renderer.compile(e,co)}_sceneToCubeUV(t,e,i,n,r){let l=new ii(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hd),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new $n,new Pn({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,p=g.material,m=!1,y=t.background;y?y.isColor&&(p.color.copy(y),t.background=null,m=!0):(p.color.copy(hd),m=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let b=this._cubeSize;ur(n,x*b,S>2?b:0,b,b),u.setRenderTarget(n),m&&u.render(g,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Zn||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ur(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,co)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=c*1.25,d=u*f,{_lodMax:v}=this,g=this._sizeLods[i],p=3*g*(i>v-fr?i-v+fr:0),m=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=v-e,ur(r,p,m,3*g,2*g),n.setRenderTarget(r),n.render(a,co),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-i,ur(t,p,m,3*g,2*g),n.setRenderTarget(t),n.render(a,co)}_blur(t,e,i,n){let r=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,n,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[n];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],u=3*h*(n>this._lodMax-fr?n-this._lodMax+fr:0),f=4*(this._cubeSize-h);ur(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(l,co)}};function rx(s){let t=[],e=[],i=s,n=s-fr+1+ex;for(let r=0;r<n;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,f=6,d=3,v=new Float32Array(d*f*u),g=new Float32Array(d*f*u);for(let m=0;m<u;m++){let y=m%3*2/3-1,S=m>2?0:-1,x=[y,S,0,y+2/3,S,0,y+2/3,S+1,0,y,S,0,y+2/3,S+1,0,y,S+1,0];v.set(x,d*f*m);for(let b=0;b<f;b++){let M=h[b*2]*2-1,A=h[b*2+1]*2-1;m===0?ys.set(1,A,M):m===1?ys.set(-M,1,-A):m===2?ys.set(-M,A,1):m===3?ys.set(-1,A,-M):m===4?ys.set(-M,-1,A):ys.set(M,A,-1),ys.toArray(g,(m*f+b)*d)}}let p=new Se;p.setAttribute("position",new ve(v,d)),p.setAttribute("outputDirection",new ve(g,d)),e.push(new Zt(p,null)),i>fr&&i--}return{lodMeshes:e,sizeLods:t}}function ud(s,t,e){let i=new Re(s,t,e);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ur(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function ox(s,t,e){return new ae({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:nx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ax(s,t,e){return new ae({name:"SphericalGaussianBlur",defines:{SAMPLES:ix,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function fd(){return new ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function dd(){return new ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Cl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Al=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new $r(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new $n(5,5,5),r=new ae({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:ki});r.uniforms.tEquirect.value=e;let o=new Zt(n,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=oe),new Ua(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}};function lx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===gs||d===ka)if(t.has(f)){let v=t.get(f).texture;return a(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let g=new Al(v.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,v=d===gs||d===ka,g=d===Zn||d===vs;if(v||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new pr(s)),p=v?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return v&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new pr(s)),p=v?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===gs?f.mapping=Zn:d===ka&&(f.mapping=vs),f}function l(f){let d=0,v=6;for(let g=0;g<v;g++)f[g]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function cx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&us("WebGLRenderer: "+i+" extension not supported."),n}}}function hx(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,v=u.attributes.position,g=0;if(v===void 0)return;if(d!==null){let y=d.array;g=d.version;for(let S=0,x=y.length;S<x;S+=3){let b=y[S+0],M=y[S+1],A=y[S+2];f.push(b,M,M,A,A,b)}}else{let y=v.array;g=v.version;for(let S=0,x=y.length/3-1;S<x;S+=3){let b=S+0,M=S+1,A=S+2;f.push(b,M,M,A,A,b)}}let p=new(v.count>=65535?Xr:qr)(f,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ux(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ot("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function dx(s,t,e){let i=new WeakMap,n=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let x=a.attributes.position.count*S,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*b*4*u),A=new Gr(M,x,b,u);A.type=pi,A.needsUpdate=!0;let _=S*4;for(let C=0;C<u;C++){let E=p[C],L=m[C],F=y[C],I=x*b*4*C;for(let z=0;z<E.count;z++){let G=z*_;d===!0&&(n.fromBufferAttribute(E,z),M[I+G+0]=n.x,M[I+G+1]=n.y,M[I+G+2]=n.z,M[I+G+3]=0),v===!0&&(n.fromBufferAttribute(L,z),M[I+G+4]=n.x,M[I+G+5]=n.y,M[I+G+6]=n.z,M[I+G+7]=0),g===!0&&(n.fromBufferAttribute(F,z),M[I+G+8]=n.x,M[I+G+9]=n.y,M[I+G+10]=n.z,M[I+G+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:A,size:new At(x,b)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function px(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var mx={[xh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Mh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function vx(s,t,e,i,n,r){let o=new Re(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Se;c.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ke([0,2,0,0,2,0],2));let h=new or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(c,h),f=new zi(-1,1,1,-1,0,1),d=null,v=null,g=!1,p,m=null,y=[],S=!1;this.setSize=function(x,b){o.setSize(x,b),a!==null&&a.setSize(x,b),l!==null&&l.setSize(x,b);for(let M=0;M<y.length;M++){let A=y[M];A.setSize&&A.setSize(x,b)}},this.setEffects=function(x){y=x,S=y.length>0&&y[0].isRenderPass===!0;let b=o.width,M=o.height;y.length>0&&a===null&&(a=new Re(b,M,{type:Ne,depthBuffer:!1,stencilBuffer:!1}),l=new Re(b,M,{type:Ne,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<y.length;A++){let _=y[A];_.setSize&&_.setSize(b,M)}},this.begin=function(x,b){if(g||x.toneMapping===Li&&y.length===0)return!1;if(m=b,b!==null){let M=b.width,A=b.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return S===!1&&x.setRenderTarget(o),p=x.toneMapping,x.toneMapping=Li,!0},this.hasRenderPass=function(){return S},this.end=function(x,b){x.toneMapping=p,g=!0;let M=o,A=a;for(let _=0;_<y.length;_++){let T=y[_];T.enabled!==!1&&(T.render(x,A,M,b),T.needsSwap!==!1&&(M=A,A=A===a?l:a))}if(d!==x.outputColorSpace||v!==x.toneMapping){d=x.outputColorSpace,v=x.toneMapping,h.defines={},ie.getTransfer(d)===de&&(h.defines.SRGB_TRANSFER="");let _=mx[v];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(m),x.render(u,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Nd=new ti,Gh=new cn(1,1),Fd=new Gr,Dd=new tr,Ud=new $r,pd=[],md=[],vd=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function mr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=pd[n];if(r===void 0&&(r=new Float32Array(n),pd[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Pl(s,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function gx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function wx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;xd.set(i),s.uniformMatrix2fv(this.addr,!1,xd),Je(e,i)}}function bx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;gd.set(i),s.uniformMatrix3fv(this.addr,!1,gd),Je(e,i)}}function Sx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;vd.set(i),s.uniformMatrix4fv(this.addr,!1,vd),Je(e,i)}}function Mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function Rx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function Ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function Lx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Gh.compareFunction=e.isReversedDepthBuffer()?Ml:Sl,r=Gh):r=Nd,e.setTexture2D(t||r,n)}function Nx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Dd,n)}function Fx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ud,n)}function Dx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Fd,n)}function Ux(s){switch(s){case 5126:return gx;case 35664:return xx;case 35665:return yx;case 35666:return _x;case 35674:return wx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return Mx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Dx}}function zx(s,t){s.uniform1fv(this.addr,t)}function kx(s,t){let e=mr(t,this.size,2);s.uniform2fv(this.addr,e)}function Ox(s,t){let e=mr(t,this.size,3);s.uniform3fv(this.addr,e)}function Bx(s,t){let e=mr(t,this.size,4);s.uniform4fv(this.addr,e)}function Hx(s,t){let e=mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vx(s,t){let e=mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gx(s,t){let e=mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wx(s,t){s.uniform1iv(this.addr,t)}function qx(s,t){s.uniform2iv(this.addr,t)}function Xx(s,t){s.uniform3iv(this.addr,t)}function $x(s,t){s.uniform4iv(this.addr,t)}function Yx(s,t){s.uniform1uiv(this.addr,t)}function jx(s,t){s.uniform2uiv(this.addr,t)}function Kx(s,t){s.uniform3uiv(this.addr,t)}function Jx(s,t){s.uniform4uiv(this.addr,t)}function Zx(s,t,e){let i=this.cache,n=t.length,r=Pl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Gh:o=Nd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function Qx(s,t,e){let i=this.cache,n=t.length,r=Pl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Dd,r[o])}function ty(s,t,e){let i=this.cache,n=t.length,r=Pl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Ud,r[o])}function ey(s,t,e){let i=this.cache,n=t.length,r=Pl(e,n);Ke(i,r)||(s.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function iy(s){switch(s){case 5126:return zx;case 35664:return kx;case 35665:return Ox;case 35666:return Bx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return $x;case 5125:return Yx;case 36294:return jx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}var Wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function yd(s,t){s.seq.push(t),s.map[t.id]=t}function ny(s,t,e){let i=s.name,n=i.length;for(Hh.lastIndex=0;;){let r=Hh.exec(i),o=Hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){yd(e,c===void 0?new Wh(a,s,t):new qh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Xh(a),yd(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ny(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function _d(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var sy=37297,ry=0;function oy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wd=new Vt;function ay(s){ie._getMatrix(wd,ie.workingColorSpace,s);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+oy(s.getShaderSource(t),a)}else return r}function ly(s,t){let e=ay(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var cy={[xh]:"Linear",[yh]:"Reinhard",[_h]:"Cineon",[wh]:"ACESFilmic",[Sh]:"AgX",[Mh]:"Neutral",[bh]:"Custom"};function hy(s,t){let e=cy[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new N;function uy(){ie.getLuminanceCoefficients(Tl);let s=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function dy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function py(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function uo(s){return s!==""}function Sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(s){return s.replace(my,gy)}var vy=new Map;function gy(s,t){let e=$t[t];if(e===void 0){let i=vy.get(t);if(i!==void 0)e=$t[i],Dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return $h(e)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(s){return s.replace(xy,yy)}function yy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Td(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var _y={[Zr]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function wy(s){return _y[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var by={[Zn]:"ENVMAP_TYPE_CUBE",[vs]:"ENVMAP_TYPE_CUBE",[Qr]:"ENVMAP_TYPE_CUBE_UV"};function Sy(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":by[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var My={[vs]:"ENVMAP_MODE_REFRACTION"};function Ey(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":My[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ty={[gh]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function Ay(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ty[s.combine]||"ENVMAP_BLENDING_NONE"}function Ry(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wy(e),c=Sy(e),h=Ey(e),u=Ay(e),f=Ry(e),d=fy(e),v=dy(r),g=n.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(uo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(p=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[Td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?$t.tonemapping_pars_fragment:"",e.toneMapping!==Li?hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=$h(o),o=Sd(o,e),o=Md(o,e),a=$h(a),a=Sd(a,e),a=Md(a,e),o=Ed(o),a=Ed(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=y+p+o,x=y+m+a,b=_d(n,n.VERTEX_SHADER,S),M=_d(n,n.FRAGMENT_SHADER,x);n.attachShader(g,b),n.attachShader(g,M),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(E){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(b)||"",I=n.getShaderInfoLog(M)||"",z=L.trim(),G=F.trim(),B=I.trim(),K=!0,q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,M);else{let $=bd(n,b,"vertex"),it=bd(n,M,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+$+`
`+it)}else z!==""?Dt("WebGLProgram: Program Info Log:",z):(G===""||B==="")&&(q=!1);q&&(E.diagnostics={runnable:K,programLog:z,vertexShader:{log:G,prefix:p},fragmentShader:{log:B,prefix:m}})}n.deleteShader(b),n.deleteShader(M),_=new dr(n,g),T=py(n,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,sy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ry++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var Py=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Iy(s){return s===es||s===ro||s===oo}function Ly(s,t,e,i,n,r){let o=new er,a=new Yh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,C,E,L,F){let I=E.fog,z=L.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=t.get(_.envMap||G,B),q=K&&K.mapping===Qr?K.image.height:null,$=d[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let it=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=it!==void 0?it.length:0,vt=0;z.morphAttributes.position!==void 0&&(vt=1),z.morphAttributes.normal!==void 0&&(vt=2),z.morphAttributes.color!==void 0&&(vt=3);let Wt,zt,Yt,Y;if($){let Me=fn[$];Wt=Me.vertexShader,zt=Me.fragmentShader}else{Wt=_.vertexShader,zt=_.fragmentShader;let Me=a.getVertexShaderStage(_),ue=a.getFragmentShaderStage(_);a.update(_,Me,ue),Yt=Me.id,Y=ue.id}let tt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Lt=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,kt=!!_.map,Ce=!!_.matcap,jt=!!K,ne=!!_.aoMap,pe=!!_.lightMap,Jt=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,We=!!_.displacementMap,ai=!!_.emissiveMap,Pe=!!_.metalnessMap,qe=!!_.roughnessMap,k=_.anisotropy>0,li=_.clearcoat>0,me=_.dispersion>0,P=_.retroreflectivity>0,w=_.iridescence>0,O=_.sheen>0,W=_.transmission>0,j=k&&!!_.anisotropyMap,st=li&&!!_.clearcoatMap,rt=li&&!!_.clearcoatNormalMap,J=li&&!!_.clearcoatRoughnessMap,et=w&&!!_.iridescenceMap,ot=w&&!!_.iridescenceThicknessMap,Rt=O&&!!_.sheenColorMap,ht=O&&!!_.sheenRoughnessMap,at=!!_.specularMap,Ct=!!_.specularColorMap,Ft=!!_.specularIntensityMap,Xt=W&&!!_.transmissionMap,U=W&&!!_.thicknessMap,lt=!!_.gradientMap,Z=!!_.alphaMap,ct=_.alphaTest>0,mt=!!_.alphaHash,nt=!!_.extensions,It=Li;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(It=s.toneMapping);let Et={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Wt,fragmentShader:zt,defines:_.defines,customVertexShaderID:Yt,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&L.instanceColor!==null,instancingMorph:Lt&&L.morphTexture!==null,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Ce,envMap:jt,envMapMode:jt&&K.mapping,envMapCubeUVHeight:q,aoMap:ne,lightMap:pe,bumpMap:Jt,normalMap:we,displacementMap:We,emissiveMap:ai,normalMapObjectSpace:we&&_.normalMapType===$f,normalMapTangentSpace:we&&_.normalMapType===bl,packedNormalMap:we&&_.normalMapType===bl&&Iy(_.normalMap.format),metalnessMap:Pe,roughnessMap:qe,anisotropy:k,anisotropyMap:j,clearcoat:li,clearcoatMap:st,clearcoatNormalMap:rt,clearcoatRoughnessMap:J,dispersion:me,retroreflection:P,iridescence:w,iridescenceMap:et,iridescenceThicknessMap:ot,sheen:O,sheenColorMap:Rt,sheenRoughnessMap:ht,specularMap:at,specularColorMap:Ct,specularIntensityMap:Ft,transmission:W,transmissionMap:Xt,thicknessMap:U,gradientMap:lt,opaque:_.transparent===!1&&_.blending===lr&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:mt,combine:_.combine,mapUv:kt&&v(_.map.channel),aoMapUv:ne&&v(_.aoMap.channel),lightMapUv:pe&&v(_.lightMap.channel),bumpMapUv:Jt&&v(_.bumpMap.channel),normalMapUv:we&&v(_.normalMap.channel),displacementMapUv:We&&v(_.displacementMap.channel),emissiveMapUv:ai&&v(_.emissiveMap.channel),metalnessMapUv:Pe&&v(_.metalnessMap.channel),roughnessMapUv:qe&&v(_.roughnessMap.channel),anisotropyMapUv:j&&v(_.anisotropyMap.channel),clearcoatMapUv:st&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&v(_.sheenRoughnessMap.channel),specularMapUv:at&&v(_.specularMap.channel),specularColorMapUv:Ct&&v(_.specularColorMap.channel),specularIntensityMapUv:Ft&&v(_.specularIntensityMap.channel),transmissionMapUv:Xt&&v(_.transmissionMap.channel),thicknessMapUv:U&&v(_.thicknessMap.channel),alphaMapUv:Z&&v(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||k),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(kt||Z),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:ai&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===ni,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)T.push(C),T.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(T,_),y(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function y(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let T=d[_.type],C;if(T){let E=fn[T];C=ad.clone(E.uniforms)}else C=_.uniforms;return C}function x(_,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new Cy(s,T,_,n),c.push(C),h.set(T,C)),C}function b(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:x,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:A}}function Ny(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Fy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ad(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,v,g,p,m){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:v,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=v,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,d,v,g,p,m,y){y.reversedDepth===!0&&(p=-p);let S=a(f,d,v,g,p,m);v.transmission>0?i.push(S):v.transparent===!0?n.push(S):e.push(S)}function c(f,d,v,g,p,m){let y=a(f,d,v,g,p,m);v.transmission>0?i.unshift(y):v.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Fy),i.length>1&&i.sort(d||Ad),n.length>1&&n.sort(d||Ad)}function u(){for(let f=t,d=s.length;f<d;f++){let v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Dy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Rd,s.set(i,[o])):n>=r.length?(o=new Rd,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Uy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Nt};break;case"SpotLight":e={position:new N,direction:new N,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function zy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ky=0;function Oy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function By(s){let t=new Uy,e=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,r=new Bt,o=new Bt;function a(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,v=0,g=0,p=0,m=0,y=0,S=0,x=0,b=0,M=0,A=0,_=0,T=0,C=0;c.sort(Oy);for(let L=0,F=c.length;L<F;L++){let I=c[L],z=I.color,G=I.intensity,B=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===es?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*G,u+=z.g*G,f+=z.b*G;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],G);C++}else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,it=e.get(I);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[v]=it,i.sunShadowMap[v]=K;let bt=$.getViewportCount();for(let vt=0;vt<bt;vt++)i.sunShadowMatrix[g+vt]=$.getMatrix(vt),i.sunShadowCascade[g+vt]=$._cascadeData[vt];g+=bt,v++}i.sun[d]=q,d++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,it=e.get(I);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=I.shadow.matrix,b++}i.directional[p]=q,p++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(G),q.distance=B,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[y]=q;let $=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,$.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[y]=$.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=K,A++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(z).multiplyScalar(G),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=q,S++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let $=I.shadow,it=e.get(I);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,it.shadowCameraNear=$.camera.near,it.shadowCameraFar=$.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=I.shadow.matrix,M++}i.point[m]=q,m++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(G),q.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[x]=q,x++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==S||E.hemiLength!==x||E.numSunShadows!==v||E.numDirectionalShadows!==b||E.numPointShadows!==M||E.numSpotShadows!==A||E.numSpotMaps!==_||E.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=S,i.point.length=m,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,E.sunLength=d,E.directionalLength=p,E.pointLength=m,E.spotLength=y,E.rectAreaLength=S,E.hemiLength=x,E.numSunShadows=v,E.numDirectionalShadows=b,E.numPointShadows=M,E.numSpotShadows=A,E.numSpotMaps=_,E.numLightProbes=C,i.version=ky++)}function l(c,h){let u=0,f=0,d=0,v=0,g=0,p=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let x=c[y];if(x.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),f++}else if(x.isSpotLight){let b=i.spot[v];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(m),v++}else if(x.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Cd(s){let t=new By(s),e=[],i=[],n=[];function r(f){u.camera=f,e.length=0,i.length=0,n.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function l(f){n.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Hy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Cd(s),t.set(n,[a])):r>=o.length?(a=new Cd(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Wy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],qy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Pd=new Bt,ho=new N,Vh=new N;function Xy(s,t,e){let i=new sr,n=new At,r=new At,o=new _t,a=new ba,l=new Sa,c={},h=e.maxTextureSize,u={[hn]:ni,[ni]:hn,[Le]:Le},f=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Vy,fragmentShader:Gy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new Se;v.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Zt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let m=this.type;this.render=function(M,A,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Tf&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let T=s.getRenderTarget(),C=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ki),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=m!==this.type;F&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=M.length;I<z;I++){let G=M[I],B=G.shadow;if(B===void 0){Dt("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let K=B.getFrameExtents();n.multiply(K),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,B.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ar){if(G.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Re(n.x,n.y,{format:es,type:Ne,minFilter:oe,magFilter:oe,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new cn(n.x,n.y,pi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=on,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie}else G.isPointLight?(B.map=new Al(n.x),B.map.depthTexture=new _a(n.x,Ni)):(B.map=new Re(n.x,n.y),B.map.depthTexture=new cn(n.x,n.y,Ni)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=on,this.type===Zr?(B.map.depthTexture.compareFunction=q?Ml:Sl,B.map.depthTexture.minFilter=oe,B.map.depthTexture.magFilter=oe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,_);for(let it=0;it<$;it++){let bt=B.getCamera(it);if(G.isPointLight){let vt=B.camera,Wt=B.matrix,zt=G.distance||vt.far;zt!==vt.far&&(vt.far=zt,vt.updateProjectionMatrix()),ho.setFromMatrixPosition(G.matrixWorld),vt.position.copy(ho),Vh.copy(vt.position),Vh.add(Wy[it]),vt.up.copy(qy[it]),vt.lookAt(Vh),vt.updateMatrixWorld(),Wt.makeTranslation(-ho.x,-ho.y,-ho.z),Pd.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Pd,vt.coordinateSystem,vt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,it),s.clear();else{it===0&&(s.setRenderTarget(B.map),s.clear());let vt=B.getViewport(it);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),L.viewport(o)}i=B.getFrustum(it),x(A,_,bt,G,this.type)}B.isPointLightShadow!==!0&&this.type===ar&&y(B,_),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(T,C,E)};function y(M,A){let _=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Re(n.x,n.y,{format:es,type:Ne}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,_,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,_,d,g,null)}function S(M,A,_,T){let C=null,E=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)C=E;else if(C=_.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=C.uuid,F=A.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let z=I[F];z===void 0&&(z=C.clone(),I[F]=z,A.addEventListener("dispose",b)),C=z}if(C.visible=A.visible,C.wireframe=A.wireframe,T===ar?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:u[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=s.properties.get(C);L.light=_}return C}function x(M,A,_,T,C){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===ar)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let F=t.update(M),I=M.material;if(Array.isArray(I)){let z=F.groups;for(let G=0,B=z.length;G<B;G++){let K=z[G],q=I[K.materialIndex];if(q&&q.visible){let $=S(M,q,T,C);M.onBeforeShadow(s,M,A,_,F,$,K),s.renderBufferDirect(_,null,F,$,M,K),M.onAfterShadow(s,M,A,_,F,$,K)}}}else if(I.visible){let z=S(M,I,T,C);M.onBeforeShadow(s,M,A,_,F,z,null),s.renderBufferDirect(_,null,F,z,M,null),M.onAfterShadow(s,M,A,_,F,z,null)}}let L=M.children;for(let F=0,I=L.length;F<I;F++)x(L[F],A,_,T,C)}function b(M){M.target.removeEventListener("dispose",b);for(let _ in c){let T=c[_],C=M.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function $y(s,t){function e(){let U=!1,lt=new _t,Z=null,ct=new _t(0,0,0,0);return{setMask:function(mt){Z!==mt&&!U&&(s.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){U=mt},setClear:function(mt,nt,It,Et,Me){Me===!0&&(mt*=Et,nt*=Et,It*=Et),lt.set(mt,nt,It,Et),ct.equals(lt)===!1&&(s.clearColor(mt,nt,It,Et),ct.copy(lt))},reset:function(){U=!1,Z=null,ct.set(-1,0,0,0)}}}function i(){let U=!1,lt=!1,Z=null,ct=null,mt=null;return{setReversed:function(nt){if(lt!==nt){let It=t.get("EXT_clip_control");nt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),lt=nt;let Et=mt;mt=null,this.setClear(Et)}},getReversed:function(){return lt},setTest:function(nt){nt?tt(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(nt){Z!==nt&&!U&&(s.depthMask(nt),Z=nt)},setFunc:function(nt){if(lt&&(nt=rd[nt]),ct!==nt){switch(nt){case aa:s.depthFunc(s.NEVER);break;case la:s.depthFunc(s.ALWAYS);break;case ca:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case ua:s.depthFunc(s.GEQUAL);break;case fa:s.depthFunc(s.GREATER);break;case da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=nt}},setLocked:function(nt){U=nt},setClear:function(nt){mt!==nt&&(mt=nt,lt&&(nt=1-nt),s.clearDepth(nt))},reset:function(){U=!1,Z=null,ct=null,mt=null,lt=!1}}}function n(){let U=!1,lt=null,Z=null,ct=null,mt=null,nt=null,It=null,Et=null,Me=null;return{setTest:function(ue){U||(ue?tt(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!U&&(s.stencilMask(ue),lt=ue)},setFunc:function(ue,$i,en){(Z!==ue||ct!==$i||mt!==en)&&(s.stencilFunc(ue,$i,en),Z=ue,ct=$i,mt=en)},setOp:function(ue,$i,en){(nt!==ue||It!==$i||Et!==en)&&(s.stencilOp(ue,$i,en),nt=ue,It=$i,Et=en)},setLocked:function(ue){U=ue},setClear:function(ue){Me!==ue&&(s.clearStencil(ue),Me=ue)},reset:function(){U=!1,lt=null,Z=null,ct=null,mt=null,nt=null,It=null,Et=null,Me=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},f={},d=new WeakMap,v=[],g=null,p=!1,m=null,y=null,S=null,x=null,b=null,M=null,A=null,_=new Nt(0,0,0),T=0,C=!1,E=null,L=null,F=null,I=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=K>=2);let $=null,it={},bt=s.getParameter(s.SCISSOR_BOX),vt=s.getParameter(s.VIEWPORT),Wt=new _t().fromArray(bt),zt=new _t().fromArray(vt);function Yt(U,lt,Z,ct){let mt=new Uint8Array(4),nt=s.createTexture();s.bindTexture(U,nt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<Z;It++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(lt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return nt}let Y={};Y[s.TEXTURE_2D]=Yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(s.DEPTH_TEST),o.setFunc(Ks),Jt(!1),we(fh),tt(s.CULL_FACE),ne(ki);function tt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function dt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Lt(U,lt){return f[U]!==lt?(s.bindFramebuffer(U,lt),f[U]=lt,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=lt),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function xt(U,lt){let Z=v,ct=!1;if(U){Z=d.get(lt),Z===void 0&&(Z=[],d.set(lt,Z));let mt=U.textures;if(Z.length!==mt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,It=mt.length;nt<It;nt++)Z[nt]=s.COLOR_ATTACHMENT0+nt;Z.length=mt.length,ct=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,ct=!0);ct&&s.drawBuffers(Z)}function kt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let Ce={[Oi]:s.FUNC_ADD,[Af]:s.FUNC_SUBTRACT,[Rf]:s.FUNC_REVERSE_SUBTRACT};Ce[Cf]=s.MIN,Ce[Pf]=s.MAX;let jt={[If]:s.ZERO,[ei]:s.ONE,[Lf]:s.SRC_COLOR,[vh]:s.SRC_ALPHA,[kf]:s.SRC_ALPHA_SATURATE,[Uf]:s.DST_COLOR,[Ff]:s.DST_ALPHA,[Nf]:s.ONE_MINUS_SRC_COLOR,[Nn]:s.ONE_MINUS_SRC_ALPHA,[zf]:s.ONE_MINUS_DST_COLOR,[Df]:s.ONE_MINUS_DST_ALPHA,[Of]:s.CONSTANT_COLOR,[Bf]:s.ONE_MINUS_CONSTANT_COLOR,[Hf]:s.CONSTANT_ALPHA,[Vf]:s.ONE_MINUS_CONSTANT_ALPHA};function ne(U,lt,Z,ct,mt,nt,It,Et,Me,ue){if(U===ki){p===!0&&(dt(s.BLEND),p=!1);return}if(p===!1&&(tt(s.BLEND),p=!0),U!==di){if(U!==m||ue!==C){if((y!==Oi||b!==Oi)&&(s.blendEquation(s.FUNC_ADD),y=Oi,b=Oi),ue)switch(U){case lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dh:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",U);break}else switch(U){case lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ph:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",U);break}S=null,x=null,M=null,A=null,_.set(0,0,0),T=0,m=U,C=ue}return}mt=mt||lt,nt=nt||Z,It=It||ct,(lt!==y||mt!==b)&&(s.blendEquationSeparate(Ce[lt],Ce[mt]),y=lt,b=mt),(Z!==S||ct!==x||nt!==M||It!==A)&&(s.blendFuncSeparate(jt[Z],jt[ct],jt[nt],jt[It]),S=Z,x=ct,M=nt,A=It),(Et.equals(_)===!1||Me!==T)&&(s.blendColor(Et.r,Et.g,Et.b,Me),_.copy(Et),T=Me),m=U,C=!1}function pe(U,lt){U.side===Le?dt(s.CULL_FACE):tt(s.CULL_FACE);let Z=U.side===ni;lt&&(Z=!Z),Jt(Z),U.blending===lr&&U.transparent===!1?ne(ki):ne(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ct=U.stencilWrite;a.setTest(ct),ct&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ai(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(U){E!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),E=U)}function we(U){U!==Mf?(tt(s.CULL_FACE),U!==L&&(U===fh?s.cullFace(s.BACK):U===Ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),L=U}function We(U){U!==F&&(B&&s.lineWidth(U),F=U)}function ai(U,lt,Z){U?(tt(s.POLYGON_OFFSET_FILL),(I!==lt||z!==Z)&&(I=lt,z=Z,o.getReversed()&&(lt=-lt),s.polygonOffset(lt,Z))):dt(s.POLYGON_OFFSET_FILL)}function Pe(U){U?tt(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function qe(U){U===void 0&&(U=s.TEXTURE0+G-1),$!==U&&(s.activeTexture(U),$=U)}function k(U,lt,Z){Z===void 0&&($===null?Z=s.TEXTURE0+G-1:Z=$);let ct=it[Z];ct===void 0&&(ct={type:void 0,texture:void 0},it[Z]=ct),(ct.type!==U||ct.texture!==lt)&&($!==Z&&(s.activeTexture(Z),$=Z),s.bindTexture(U,lt||Y[U]),ct.type=U,ct.texture=lt)}function li(){let U=it[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function me(){try{s.compressedTexImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function P(){try{s.compressedTexImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function w(){try{s.texSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function O(){try{s.texSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function j(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function st(){try{s.texStorage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function rt(){try{s.texStorage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function J(){try{s.texImage2D(...arguments)}catch(U){Ot("WebGLState:",U)}}function et(){try{s.texImage3D(...arguments)}catch(U){Ot("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function Rt(U,lt){u[U]!==lt&&(s.pixelStorei(U,lt),u[U]=lt)}function ht(U){Wt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Wt.copy(U))}function at(U){zt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),zt.copy(U))}function Ct(U,lt){let Z=c.get(lt);Z===void 0&&(Z=new WeakMap,c.set(lt,Z));let ct=Z.get(U);ct===void 0&&(ct=s.getUniformBlockIndex(lt,U.name),Z.set(U,ct))}function Ft(U,lt){let ct=c.get(lt).get(U);l.get(lt)!==ct&&(s.uniformBlockBinding(lt,ct,U.__bindingPointIndex),l.set(lt,ct))}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,it={},f={},d=new WeakMap,v=[],g=null,p=!1,m=null,y=null,S=null,x=null,b=null,M=null,A=null,_=new Nt(0,0,0),T=0,C=!1,E=null,L=null,F=null,I=null,z=null,Wt.set(0,0,s.canvas.width,s.canvas.height),zt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:dt,bindFramebuffer:Lt,drawBuffers:xt,useProgram:kt,setBlending:ne,setMaterial:pe,setFlipSided:Jt,setCullFace:we,setLineWidth:We,setPolygonOffset:ai,setScissorTest:Pe,activeTexture:qe,bindTexture:k,unbindTexture:li,compressedTexImage2D:me,compressedTexImage3D:P,texImage2D:J,texImage3D:et,pixelStorei:Rt,getParameter:ot,updateUBOMapping:Ct,uniformBlockBinding:Ft,texStorage2D:st,texStorage3D:rt,texSubImage2D:w,texSubImage3D:O,compressedTexSubImage2D:W,compressedTexSubImage3D:j,scissor:ht,viewport:at,reset:Xt}}function Yy(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u=new Set,f,d=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return v?new OffscreenCanvas(P,w):Vr("canvas")}function p(P,w,O){let W=1,j=me(P);if((j.width>O||j.height>O)&&(W=O/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let st=Math.floor(W*j.width),rt=Math.floor(W*j.height);f===void 0&&(f=g(st,rt));let J=w?g(st,rt):f;return J.width=st,J.height=rt,J.getContext("2d").drawImage(P,0,0,st,rt),Dt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+rt+")."),J}else return"data"in P&&Dt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function m(P){return P.generateMipmaps}function y(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(P,w,O,W,j,st=!1){if(P!==null){if(s[P]!==void 0)return s[P];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt;W&&(rt=t.get("EXT_texture_norm16"),rt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===s.RED&&(O===s.FLOAT&&(J=s.R32F),O===s.HALF_FLOAT&&(J=s.R16F),O===s.UNSIGNED_BYTE&&(J=s.R8),O===s.UNSIGNED_SHORT&&rt&&(J=rt.R16_EXT),O===s.SHORT&&rt&&(J=rt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.R8UI),O===s.UNSIGNED_SHORT&&(J=s.R16UI),O===s.UNSIGNED_INT&&(J=s.R32UI),O===s.BYTE&&(J=s.R8I),O===s.SHORT&&(J=s.R16I),O===s.INT&&(J=s.R32I)),w===s.RG&&(O===s.FLOAT&&(J=s.RG32F),O===s.HALF_FLOAT&&(J=s.RG16F),O===s.UNSIGNED_BYTE&&(J=s.RG8),O===s.UNSIGNED_SHORT&&rt&&(J=rt.RG16_EXT),O===s.SHORT&&rt&&(J=rt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RG8UI),O===s.UNSIGNED_SHORT&&(J=s.RG16UI),O===s.UNSIGNED_INT&&(J=s.RG32UI),O===s.BYTE&&(J=s.RG8I),O===s.SHORT&&(J=s.RG16I),O===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGB8UI),O===s.UNSIGNED_SHORT&&(J=s.RGB16UI),O===s.UNSIGNED_INT&&(J=s.RGB32UI),O===s.BYTE&&(J=s.RGB8I),O===s.SHORT&&(J=s.RGB16I),O===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),O===s.UNSIGNED_INT&&(J=s.RGBA32UI),O===s.BYTE&&(J=s.RGBA8I),O===s.SHORT&&(J=s.RGBA16I),O===s.INT&&(J=s.RGBA32I)),w===s.RGB&&(O===s.UNSIGNED_SHORT&&rt&&(J=rt.RGB16_EXT),O===s.SHORT&&rt&&(J=rt.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),w===s.RGBA){let et=st?Hr:ie.getTransfer(j);O===s.FLOAT&&(J=s.RGBA32F),O===s.HALF_FLOAT&&(J=s.RGBA16F),O===s.UNSIGNED_BYTE&&(J=et===de?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&rt&&(J=rt.RGBA16_EXT),O===s.SHORT&&rt&&(J=rt.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(P,w){let O;return P?w===null||w===Ni||w===hr?O=s.DEPTH24_STENCIL8:w===pi?O=s.DEPTH32F_STENCIL8:w===cr&&(O=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ni||w===hr?O=s.DEPTH_COMPONENT24:w===pi?O=s.DEPTH_COMPONENT32F:w===cr&&(O=s.DEPTH_COMPONENT16),O}function M(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ie&&P.minFilter!==oe?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=P.target;w.removeEventListener("dispose",A),T(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function _(P){let w=P.target;w.removeEventListener("dispose",_),E(w)}function T(P){let w=i.get(P);if(w.__webglInit===void 0)return;let O=P.source,W=d.get(O);if(W){let j=W[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(P),Object.keys(W).length===0&&d.delete(O)}i.remove(P)}function C(P){let w=i.get(P);s.deleteTexture(w.__webglTexture);let O=P.source,W=d.get(O);delete W[w.__cacheKey],o.memory.textures--}function E(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let j=0;j<w.__webglFramebuffer[W].length;j++)s.deleteFramebuffer(w.__webglFramebuffer[W][j]);else s.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)s.deleteFramebuffer(w.__webglFramebuffer[W]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let O=P.textures;for(let W=0,j=O.length;W<j;W++){let st=i.get(O[W]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(O[W])}i.remove(P)}let L=0;function F(){L=0}function I(){return L}function z(P){L=P}function G(){let P=L;return P>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function B(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function K(P,w){let O=i.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){let W=P.image;if(W===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(O,P,w);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+w)}function q(P,w){let O=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){dt(O,P,w);return}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+w)}function $(P,w){let O=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){dt(O,P,w);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+w)}function it(P,w){let O=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&O.__version!==P.version){Lt(O,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+w)}let bt={[rn]:s.REPEAT,[Ye]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},vt={[Ie]:s.NEAREST,[qf]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[oe]:s.LINEAR,[Oa]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},Wt={[jf]:s.NEVER,[td]:s.ALWAYS,[Kf]:s.LESS,[Sl]:s.LEQUAL,[Jf]:s.EQUAL,[Ml]:s.GEQUAL,[Zf]:s.GREATER,[Qf]:s.NOTEQUAL};function zt(P,w){if(w.type===pi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===oe||w.magFilter===Oa||w.magFilter===to||w.magFilter===wi||w.minFilter===oe||w.minFilter===Oa||w.minFilter===to||w.minFilter===wi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,bt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,bt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,bt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,vt[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,vt[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ie||w.minFilter!==to&&w.minFilter!==wi||w.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Yt(P,w){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let W=w.source,j=d.get(W);j===void 0&&(j={},d.set(W,j));let st=B(w);if(st!==P.__cacheKey){j[st]===void 0&&(j[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[st].usedTimes++;let rt=j[P.__cacheKey];rt!==void 0&&(j[P.__cacheKey].usedTimes--,rt.usedTimes===0&&C(w)),P.__cacheKey=st,P.__webglTexture=j[st].texture}return O}function Y(P,w,O){return Math.floor(Math.floor(P/O)/w)}function tt(P,w,O,W){let st=P.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,O,W,w.data);else{st.sort((Rt,ht)=>Rt.start-ht.start);let rt=0;for(let Rt=1;Rt<st.length;Rt++){let ht=st[rt],at=st[Rt],Ct=ht.start+ht.count,Ft=Y(at.start,w.width,4),Xt=Y(ht.start,w.width,4);at.start<=Ct+1&&Ft===Xt&&Y(at.start+at.count-1,w.width,4)===Ft?ht.count=Math.max(ht.count,at.start+at.count-ht.start):(++rt,st[rt]=at)}st.length=rt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Rt=0,ht=st.length;Rt<ht;Rt++){let at=st[Rt],Ct=Math.floor(at.start/4),Ft=Math.ceil(at.count/4),Xt=Ct%w.width,U=Math.floor(Ct/w.width),lt=Ft,Z=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,Xt,U,lt,Z,O,W,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function dt(P,w,O){let W=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=s.TEXTURE_3D);let j=Yt(P,w),st=w.source;e.bindTexture(W,P.__webglTexture,s.TEXTURE0+O);let rt=i.get(st);if(st.version!==rt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Z=ie.getPrimaries(ie.workingColorSpace),ct=w.colorSpace===Oe?null:ie.getPrimaries(w.colorSpace),mt=w.colorSpace===Oe||Z===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let et=p(w.image,!1,n.maxTextureSize);et=li(w,et);let ot=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),ht=x(w.internalFormat,ot,Rt,w.normalized,w.colorSpace,w.isVideoTexture);zt(W,w);let at,Ct=w.mipmaps,Ft=w.isVideoTexture!==!0,Xt=rt.__version===void 0||j===!0,U=st.dataReady,lt=M(w,et);if(w.isDepthTexture)ht=b(w.format===Qn,w.type),Xt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,ht,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,ht,et.width,et.height,0,ot,Rt,null));else if(w.isDataTexture)if(Ct.length>0){Ft&&Xt&&e.texStorage2D(s.TEXTURE_2D,lt,ht,Ct[0].width,Ct[0].height);for(let Z=0,ct=Ct.length;Z<ct;Z++)at=Ct[Z],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,at.width,at.height,ot,Rt,at.data):e.texImage2D(s.TEXTURE_2D,Z,ht,at.width,at.height,0,ot,Rt,at.data);w.generateMipmaps=!1}else Ft?(Xt&&e.texStorage2D(s.TEXTURE_2D,lt,ht,et.width,et.height),U&&tt(w,et,ot,Rt)):e.texImage2D(s.TEXTURE_2D,0,ht,et.width,et.height,0,ot,Rt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ft&&Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ht,Ct[0].width,Ct[0].height,et.depth);for(let Z=0,ct=Ct.length;Z<ct;Z++)if(at=Ct[Z],w.format!==je)if(ot!==null)if(Ft){if(U)if(w.layerUpdates.size>0){let mt=Uh(at.width,at.height,w.format,w.type);for(let nt of w.layerUpdates){let It=at.data.subarray(nt*mt/at.data.BYTES_PER_ELEMENT,(nt+1)*mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,nt,at.width,at.height,1,ot,It)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,at.width,at.height,et.depth,ot,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,ht,at.width,at.height,et.depth,0,at.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,at.width,at.height,et.depth,ot,Rt,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,ht,at.width,at.height,et.depth,0,ot,Rt,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ft&&Xt&&e.texStorage2D(s.TEXTURE_2D,lt,ht,Ct[0].width,Ct[0].height);for(let Z=0,ct=Ct.length;Z<ct;Z++)at=Ct[Z],w.format!==je?ot!==null?Ft?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,at.width,at.height,ot,at.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,ht,at.width,at.height,0,at.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,at.width,at.height,ot,Rt,at.data):e.texImage2D(s.TEXTURE_2D,Z,ht,at.width,at.height,0,ot,Rt,at.data)}else if(w.isDataArrayTexture)if(Ft){if(Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ht,et.width,et.height,et.depth),U)if(w.layerUpdates.size>0){let Z=Uh(et.width,et.height,w.format,w.type);for(let ct of w.layerUpdates){let mt=et.data.subarray(ct*Z/et.data.BYTES_PER_ELEMENT,(ct+1)*Z/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,et.width,et.height,1,ot,Rt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ot,Rt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,et.width,et.height,et.depth,0,ot,Rt,et.data);else if(w.isData3DTexture)Ft?(Xt&&e.texStorage3D(s.TEXTURE_3D,lt,ht,et.width,et.height,et.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ot,Rt,et.data)):e.texImage3D(s.TEXTURE_3D,0,ht,et.width,et.height,et.depth,0,ot,Rt,et.data);else if(w.isFramebufferTexture){if(Xt)if(Ft)e.texStorage2D(s.TEXTURE_2D,lt,ht,et.width,et.height);else{let Z=et.width,ct=et.height;for(let mt=0;mt<lt;mt++)e.texImage2D(s.TEXTURE_2D,mt,ht,Z,ct,0,ot,Rt,null),Z>>=1,ct>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let Z=s.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),et.parentNode!==Z){Z.appendChild(et),u.add(w),Z.onpaint=ct=>{let mt=ct.changedElements;for(let nt of u)mt.includes(nt.image)&&(nt.needsUpdate=!0)},Z.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,et);else{let mt=s.RGBA,nt=s.RGBA,It=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,mt,nt,It,et)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Ft&&Xt){let Z=me(Ct[0]);e.texStorage2D(s.TEXTURE_2D,lt,ht,Z.width,Z.height)}for(let Z=0,ct=Ct.length;Z<ct;Z++)at=Ct[Z],Ft?U&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,ot,Rt,at):e.texImage2D(s.TEXTURE_2D,Z,ht,ot,Rt,at);w.generateMipmaps=!1}else if(Ft){if(Xt){let Z=me(et);e.texStorage2D(s.TEXTURE_2D,lt,ht,Z.width,Z.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Rt,et)}else e.texImage2D(s.TEXTURE_2D,0,ht,ot,Rt,et);m(w)&&y(W),rt.__version=st.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Lt(P,w,O){if(w.image.length!==6)return;let W=Yt(P,w),j=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+O);let st=i.get(j);if(j.version!==st.__version||W===!0){e.activeTexture(s.TEXTURE0+O);let rt=ie.getPrimaries(ie.workingColorSpace),J=w.colorSpace===Oe?null:ie.getPrimaries(w.colorSpace),et=w.colorSpace===Oe||rt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Rt=w.image[0]&&w.image[0].isDataTexture,ht=[];for(let nt=0;nt<6;nt++)!ot&&!Rt?ht[nt]=p(w.image[nt],!0,n.maxCubemapSize):ht[nt]=Rt?w.image[nt].image:w.image[nt],ht[nt]=li(w,ht[nt]);let at=ht[0],Ct=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),Xt=x(w.internalFormat,Ct,Ft,w.normalized,w.colorSpace),U=w.isVideoTexture!==!0,lt=st.__version===void 0||W===!0,Z=j.dataReady,ct=M(w,at);zt(s.TEXTURE_CUBE_MAP,w);let mt;if(ot){U&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Xt,at.width,at.height);for(let nt=0;nt<6;nt++){mt=ht[nt].mipmaps;for(let It=0;It<mt.length;It++){let Et=mt[It];w.format!==je?Ct!==null?U?Z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Et.width,Et.height,Ct,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,Xt,Et.width,Et.height,0,Et.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,0,0,Et.width,Et.height,Ct,Ft,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It,Xt,Et.width,Et.height,0,Ct,Ft,Et.data)}}}else{if(mt=w.mipmaps,U&&lt){mt.length>0&&ct++;let nt=me(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Xt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Rt){U?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ht[nt].width,ht[nt].height,Ct,Ft,ht[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,ht[nt].width,ht[nt].height,0,Ct,Ft,ht[nt].data);for(let It=0;It<mt.length;It++){let Me=mt[It].image[nt].image;U?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Me.width,Me.height,Ct,Ft,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,Xt,Me.width,Me.height,0,Ct,Ft,Me.data)}}else{U?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct,Ft,ht[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Xt,Ct,Ft,ht[nt]);for(let It=0;It<mt.length;It++){let Et=mt[It];U?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,0,0,Ct,Ft,Et.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,It+1,Xt,Ct,Ft,Et.image[nt])}}}m(w)&&y(s.TEXTURE_CUBE_MAP),st.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function xt(P,w,O,W,j,st){let rt=r.convert(O.format,O.colorSpace),J=r.convert(O.type),et=x(O.internalFormat,rt,J,O.normalized,O.colorSpace),ot=i.get(w),Rt=i.get(O);if(Rt.__renderTarget=w,!ot.__hasExternalTextures){let ht=Math.max(1,w.width>>st),at=Math.max(1,w.height>>st);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,st,et,ht,at,w.depth,0,rt,J,null):e.texImage2D(j,st,et,ht,at,0,rt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),qe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,j,Rt.__webglTexture,0,Pe(w)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,j,Rt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(P,w,O){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let W=w.depthTexture,j=W&&W.isDepthTexture?W.type:null,st=b(w.stencilBuffer,j),rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;qe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe(w),st,w.width,w.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe(w),st,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,st,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,P)}else{let W=w.textures;for(let j=0;j<W.length;j++){let st=W[j],rt=r.convert(st.format,st.colorSpace),J=r.convert(st.type),et=x(st.internalFormat,rt,J,st.normalized,st.colorSpace);qe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe(w),et,w.width,w.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe(w),et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(P,w,O){let W=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(w.depthTexture);if(j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W){if(j.__webglInit===void 0&&(j.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),j.__webglTexture===void 0){j.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),zt(s.TEXTURE_CUBE_MAP,w.depthTexture);let ot=r.convert(w.depthTexture.format),Rt=r.convert(w.depthTexture.type),ht;w.depthTexture.format===on?ht=s.DEPTH_COMPONENT24:w.depthTexture.format===Qn&&(ht=s.DEPTH24_STENCIL8);for(let at=0;at<6;at++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,w.width,w.height,0,ot,Rt,null)}}else K(w.depthTexture,0);let st=j.__webglTexture,rt=Pe(w),J=W?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,et=w.depthTexture.format===Qn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===on)qe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,J,st,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,et,J,st,0);else if(w.depthTexture.format===Qn)qe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,J,st,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,et,J,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){let w=i.get(P),O=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=W}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)Ce(w.__webglFramebuffer[W],P,W);else{let W=P.texture.mipmaps;W&&W.length>0?Ce(w.__webglFramebuffer[0],P,0):Ce(w.__webglFramebuffer,P,0)}else if(O){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=s.createRenderbuffer(),kt(w.__webglDepthbuffer[W],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,st)}}else{let W=P.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),kt(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,w,O){let W=i.get(P);w!==void 0&&xt(W.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&jt(P)}function pe(P){let w=P.texture,O=i.get(P),W=i.get(w);P.addEventListener("dispose",_);let j=P.textures,st=P.isWebGLCubeRenderTarget===!0,rt=j.length>1;if(rt||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=w.version,o.memory.textures++),st){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let et=0;et<w.mipmaps.length;et++)O.__webglFramebuffer[J][et]=s.createFramebuffer()}else O.__webglFramebuffer[J]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)O.__webglFramebuffer[J]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(rt)for(let J=0,et=j.length;J<et;J++){let ot=i.get(j[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&qe(P)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let et=j[J];O.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ot=r.convert(et.format,et.colorSpace),Rt=r.convert(et.type),ht=x(et.internalFormat,ot,Rt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),at=Pe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,ht,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,O.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),zt(s.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)xt(O.__webglFramebuffer[J][et],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,et);else xt(O.__webglFramebuffer[J],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(w)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let J=0,et=j.length;J<et;J++){let ot=j[J],Rt=i.get(ot),ht=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,Rt.__webglTexture),zt(ht,ot),xt(O.__webglFramebuffer,P,ot,s.COLOR_ATTACHMENT0+J,ht,0),m(ot)&&y(ht)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,W.__webglTexture),zt(J,w),w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)xt(O.__webglFramebuffer[et],P,w,s.COLOR_ATTACHMENT0,J,et);else xt(O.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,J,0);m(w)&&y(J),e.unbindTexture()}P.depthBuffer&&jt(P)}function Jt(P){let w=P.textures;for(let O=0,W=w.length;O<W;O++){let j=w[O];if(m(j)){let st=S(P),rt=i.get(j).__webglTexture;e.bindTexture(st,rt),y(st),e.unbindTexture()}}}let we=[],We=[];function ai(P){if(P.samples>0){if(qe(P)===!1){let w=P.textures,O=P.width,W=P.height,j=s.COLOR_BUFFER_BIT,st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=i.get(P),J=w.length>1;if(J)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let et=P.texture.mipmaps;et&&et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let Rt=i.get(w[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,O,W,0,0,O,W,j,s.NEAREST),l===!0&&(we.length=0,We.length=0,we.push(s.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(we.push(st),We.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,We)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,rt.__webglColorRenderbuffer[ot]);let Rt=i.get(w[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Pe(P){return Math.min(n.maxSamples,P.samples)}function qe(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function k(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function li(P,w){let O=P.colorSpace,W=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==fs&&O!==Oe&&(ie.getTransfer(O)===de?(W!==je||j!==Mi)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",O)),w}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.getTextureUnits=I,this.setTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=it,this.rebindTextures=ne,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ai,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function jy(s,t){function e(i,n=Oe){let r,o=ie.getTransfer(n);if(i===Mi)return s.UNSIGNED_BYTE;if(i===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return s.BYTE;if(i===Ah)return s.SHORT;if(i===cr)return s.UNSIGNED_SHORT;if(i===Ba)return s.INT;if(i===Ni)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===Ne)return s.HALF_FLOAT;if(i===Ph)return s.ALPHA;if(i===Ih)return s.RGB;if(i===je)return s.RGBA;if(i===on)return s.DEPTH_COMPONENT;if(i===Qn)return s.DEPTH_STENCIL;if(i===ts)return s.RED;if(i===Ga)return s.RED_INTEGER;if(i===es)return s.RG;if(i===Wa)return s.RG_INTEGER;if(i===qa)return s.RGBA_INTEGER;if(i===eo||i===io||i===no||i===so)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===$a||i===Ya||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===Ja||i===Za||i===Qa||i===tl||i===ro||i===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ka||i===Ja)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qa)return r.COMPRESSED_R11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return r.COMPRESSED_RG11_EAC;if(i===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===il||i===nl||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===il)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vl||i===gl||i===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===_l||i===oo||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ae({vertexShader:Ky,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ps(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends an{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null,g=typeof XRWebGLBinding<"u",p=new Kh,m={},y=e.getContextAttributes(),S=null,x=null,b=[],M=[],A=new At,_=null,T=null,C=new ii;C.viewport=new _t;let E=new ii;E.viewport=new _t;let L=[C,E],F=new za,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=b[Y];return tt===void 0&&(tt=new ir,b[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=b[Y];return tt===void 0&&(tt=new ir,b[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=b[Y];return tt===void 0&&(tt=new ir,b[Y]=tt),tt.getHandSpace()};function G(Y){let tt=M.indexOf(Y.inputSource);if(tt===-1)return;let dt=b[tt];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,c||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",K);for(let Y=0;Y<b.length;Y++){let tt=M[Y];tt!==null&&(M[Y]=null,b[Y].disconnect(tt))}I=null,z=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(S),d=null,f=null,u=null,n=null,x=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",B),n.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Lt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Qn:on,Lt=y.stencil?hr:Ni);let kt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Re(f.textureWidth,f.textureHeight,{format:je,type:Mi,depthTexture:new cn(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,dt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Re(d.framebufferWidth,d.framebufferHeight,{format:je,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Yt.setContext(n),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let tt=0;tt<Y.removed.length;tt++){let dt=Y.removed[tt],Lt=M.indexOf(dt);Lt>=0&&(M[Lt]=null,b[Lt].disconnect(dt))}for(let tt=0;tt<Y.added.length;tt++){let dt=Y.added[tt],Lt=M.indexOf(dt);if(Lt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=M.length){M.push(dt),Lt=kt;break}else if(M[kt]===null){M[kt]=dt,Lt=kt;break}if(Lt===-1)break}let xt=b[Lt];xt&&xt.connect(dt)}}let q=new N,$=new N;function it(Y,tt,dt){q.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(dt.matrixWorld);let Lt=q.distanceTo($),xt=tt.projectionMatrix.elements,kt=dt.projectionMatrix.elements,Ce=xt[14]/(xt[10]-1),jt=xt[14]/(xt[10]+1),ne=(xt[9]+1)/xt[5],pe=(xt[9]-1)/xt[5],Jt=(xt[8]-1)/xt[0],we=(kt[8]+1)/kt[0],We=Ce*Jt,ai=Ce*we,Pe=Lt/(-Jt+we),qe=Pe*-Jt;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qe),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let k=Ce+Pe,li=jt+Pe,me=We-qe,P=ai+(Lt-qe),w=ne*jt/li*k,O=pe*jt/li*k;Y.projectionMatrix.makePerspective(me,P,w,O,k,li),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function bt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let tt=Y.near,dt=Y.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(dt=p.depthFar)),F.near=E.near=C.near=tt,F.far=E.far=C.far=dt,(I!==F.near||z!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,z=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,E.layers.mask=F.layers.mask&-3;let Lt=Y.parent,xt=F.cameras;bt(F,Lt);for(let kt=0;kt<xt.length;kt++)bt(xt[kt],Lt);xt.length===2?it(F,C,E):F.projectionMatrix.copy(C.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),vt(Y,F,Lt)};function vt(Y,tt,dt){dt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=va*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let Wt=null;function zt(Y,tt){if(h=tt.getViewerPose(c||o),v=tt,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Lt=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,Lt=!0);for(let jt=0;jt<dt.length;jt++){let ne=dt[jt],pe=null;if(d!==null)pe=d.getViewport(ne);else{let we=u.getViewSubImage(f,ne);pe=we.viewport,jt===0&&(t.setRenderTargetTextures(x,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(x))}let Jt=L[jt];Jt===void 0&&(Jt=new ii,Jt.layers.enable(jt),Jt.viewport=new _t,L[jt]=Jt),Jt.matrix.fromArray(ne.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ne.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(pe.x,pe.y,pe.width,pe.height),jt===0&&(F.matrix.copy(Jt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Lt===!0&&F.cameras.push(Jt)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let jt=u.getDepthInformation(dt[0]);jt&&jt.isValid&&jt.texture&&p.init(jt,n.renderState)}if(xt&&xt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let jt=0;jt<dt.length;jt++){let ne=dt[jt].camera;if(ne){let pe=m[ne];pe||(pe=new ds,m[ne]=pe);let Jt=u.getCameraImage(ne);pe.sourceTexture=Jt}}}}for(let dt=0;dt<b.length;dt++){let Lt=M[dt],xt=b[dt];Lt!==null&&xt!==void 0&&xt.update(Lt,tt,c||o)}Wt&&Wt(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),v=null}let Yt=new Id;Yt.setAnimationLoop(zt),this.setAnimationLoop=function(Y){Wt=Y},this.dispose=function(){}}},Zy=new Bt,zd=new Vt;zd.set(-1,0,0,0,1,0,0,0,1);function Qy(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Nh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ni&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ni&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,x=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function t1(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){let M=b.program;i.uniformBlockBinding(x,M)}function c(x,b){let M=n[x.id];M===void 0&&(p(x),M=h(x),n[x.id]=M,x.addEventListener("dispose",y));let A=b.program;i.updateUBOMapping(x,A);let _=t.render.frame;r[x.id]!==_&&(f(x),r[x.id]=_)}function h(x){let b=u();x.__bindingPointIndex=b;let M=s.createBuffer(),A=x.__size,_=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let b=n[x.id],M=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let _=0,T=M.length;_<T;_++){let C=M[_];if(Array.isArray(C))for(let E=0,L=C.length;E<L;E++)d(C[E],_,E,A);else d(C,_,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,b,M,A){if(g(x,b,M,A)===!0){let _=x.__offset,T=x.value;if(Array.isArray(T)){let C=0;for(let E=0;E<T.length;E++){let L=T[E],F=m(L);v(L,x.__data,C),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(T,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,x.__data)}}function v(x,b,M){typeof x=="number"||typeof x=="boolean"?b[0]=x:x.isMatrix3?(b[0]=x.elements[0],b[1]=x.elements[1],b[2]=x.elements[2],b[3]=0,b[4]=x.elements[3],b[5]=x.elements[4],b[6]=x.elements[5],b[7]=0,b[8]=x.elements[6],b[9]=x.elements[7],b[10]=x.elements[8],b[11]=0):ArrayBuffer.isView(x)?b.set(new x.constructor(x.buffer,x.byteOffset,b.length)):x.toArray(b,M)}function g(x,b,M,A){let _=x.value,T=b+"_"+M;if(A[T]===void 0)return typeof _=="number"||typeof _=="boolean"?A[T]=_:ArrayBuffer.isView(_)?A[T]=_.slice():A[T]=_.clone(),!0;{let C=A[T];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return A[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(x){let b=x.uniforms,M=0,A=16;for(let T=0,C=b.length;T<C;T++){let E=Array.isArray(b[T])?b[T]:[b[T]];for(let L=0,F=E.length;L<F;L++){let I=E[L],z=Array.isArray(I.value)?I.value:[I.value];for(let G=0,B=z.length;G<B;G++){let K=z[G],q=m(K),$=M%A,it=$%q.boundary,bt=$+it;M+=it,bt!==0&&A-bt<q.storage&&(M+=A-bt),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=q.storage}}}let _=M%A;return _>0&&(M+=A-_),x.__size=M,x.__cache={},this}function m(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",x),b}function y(x){let b=x.target;b.removeEventListener("dispose",y);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function S(){for(let x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:l,update:c,dispose:S}}var e1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function i1(){return un===null&&(un=new In(e1,16,16,es,Ne),un.name="DFG_LUT",un.minFilter=oe,un.magFilter=oe,un.wrapS=Ye,un.wrapT=Ye,un.generateMipmaps=!1,un.needsUpdate=!0),un}var Rl=class{constructor(t={}){let{canvas:e=id(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let g=d,p=new Set([qa,Wa,Ga]),m=new Set([Mi,Ni,cr,hr,Ha,Va]),y=new Uint32Array(4),S=new Int32Array(4),x=new N,b=null,M=null,A=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,L=null,F=null,I=null,z=null;this._outputColorSpace=yi;let G=0,B=0,K=null,q=-1,$=null,it=new _t,bt=new _t,vt=null,Wt=new Nt(0),zt=0,Yt=e.width,Y=e.height,tt=1,dt=null,Lt=null,xt=new _t(0,0,Yt,Y),kt=new _t(0,0,Yt,Y),Ce=!1,jt=new sr,ne=!1,pe=!1,Jt=new Bt,we=new N,We=new _t,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function qe(){return K===null?tt:1}let k=i;function li(R,D){return e.getContext(R,D)}let me,P,w,O,W,j,st,rt,J,et,ot,Rt,ht,at,Ct,Ft,Xt,U,lt,Z,ct,mt,nt;try{let R={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",$i,!1),k===null){let D="webgl2";if(k=li(D,R),k===null)throw li(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(R){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",$i,!1),Ot("WebGLRenderer: "+R.message),R}function It(){me=new cx(k),me.init(),ct=new jy(k,me),P=new Qg(k,me,t,ct),w=new $y(k,me),P.reversedDepthBuffer&&f&&w.buffers.depth.setReversed(!0),F=k.createFramebuffer(),I=k.createFramebuffer(),z=k.createFramebuffer(),O=new fx(k),W=new Ny,j=new Yy(k,me,w,W,P,ct,O),st=new lx(C),rt=new pm(k),mt=new Jg(k,rt),J=new hx(k,rt,O,mt),et=new px(k,J,rt,mt,O),U=new dx(k,P,j),Ct=new tx(W),ot=new Ly(C,st,me,P,mt,Ct),Rt=new Qy(C,W),ht=new Dy,at=new Hy(me),Xt=new Kg(C,st,w,et,v,l),Ft=new Xy(C,et,P),nt=new t1(k,O,P,w),lt=new Zg(k,me,O),Z=new ux(k,me,O),O.programs=ot.programs,C.capabilities=P,C.extensions=me,C.properties=W,C.renderLists=ht,C.shadowMap=Ft,C.state=w,C.info=O}g!==Mi&&(T=new vx(g,e.width,e.height,a,n,r));let Et=new Jh(C,k);this.xr=Et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(R){R!==void 0&&(tt=R,this.setSize(Yt,Y,!1))},this.getSize=function(R){return R.set(Yt,Y)},this.setSize=function(R,D,X=!0){if(Et.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Yt=R,Y=D,e.width=Math.floor(R*tt),e.height=Math.floor(D*tt),X===!0&&(e.style.width=R+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,D)},this.getDrawingBufferSize=function(R){return R.set(Yt*tt,Y*tt).floor()},this.setDrawingBufferSize=function(R,D,X){Yt=R,Y=D,tt=X,e.width=Math.floor(R*X),e.height=Math.floor(D*X),this.setViewport(0,0,R,D)},this.setEffects=function(R){if(g===Mi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let D=0;D<R.length;D++)if(R[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(it)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,D,X,H){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,D,X,H),w.viewport(it.copy(xt).multiplyScalar(tt).round())},this.getScissor=function(R){return R.copy(kt)},this.setScissor=function(R,D,X,H){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,D,X,H),w.scissor(bt.copy(kt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){w.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){Lt=R},this.getClearColor=function(R){return R.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(R=!0,D=!0,X=!0){let H=0;if(R){let V=!1;if(K!==null){let pt=K.texture.format;V=p.has(pt)}if(V){let pt=K.texture.type,wt=m.has(pt),ft=Xt.getClearColor(),St=Xt.getClearAlpha(),Tt=ft.r,Kt=ft.g,Qt=ft.b;wt?(y[0]=Tt,y[1]=Kt,y[2]=Qt,y[3]=St,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=Tt,S[1]=Kt,S[2]=Qt,S[3]=St,k.clearBufferiv(k.COLOR,0,S))}else H|=k.COLOR_BUFFER_BIT}D&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",$i,!1),Xt.dispose(),ht.dispose(),at.dispose(),W.dispose(),st.dispose(),et.dispose(),mt.dispose(),nt.dispose(),ot.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Hu),Et.removeEventListener("sessionend",Vu),os.stop()};function Me(R){R.preventDefault(),Lh("WebGLRenderer: Context Lost."),E=!0}function ue(){Lh("WebGLRenderer: Context Restored."),E=!1;let R=O.autoReset,D=Ft.enabled,X=Ft.autoUpdate,H=Ft.needsUpdate,V=Ft.type;It(),O.autoReset=R,Ft.enabled=D,Ft.autoUpdate=X,Ft.needsUpdate=H,Ft.type=V}function $i(R){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function en(R){let D=R.target;D.removeEventListener("dispose",en),_p(D)}function _p(R){wp(R),W.remove(R)}function wp(R){let D=W.get(R).programs;D!==void 0&&(D.forEach(function(X){ot.releaseProgram(X)}),R.isShaderMaterial&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,D,X,H,V,pt){D===null&&(D=ai);let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=Mp(R,D,X,H,V);w.setMaterial(H,wt);let St=X.index,Tt=1;if(H.wireframe===!0){if(St=J.getWireframeAttribute(X),St===void 0)return;Tt=2}let Kt=X.drawRange,Qt=X.attributes.position,Mt=Kt.start*Tt,fe=(Kt.start+Kt.count)*Tt;pt!==null&&(Mt=Math.max(Mt,pt.start*Tt),fe=Math.min(fe,(pt.start+pt.count)*Tt)),St!==null?(Mt=Math.max(Mt,0),fe=Math.min(fe,St.count)):Qt!=null&&(Mt=Math.max(Mt,0),fe=Math.min(fe,Qt.count));let Xe=fe-Mt;if(Xe<0||Xe===1/0)return;mt.setup(V,H,ft,X,St);let Te,be=lt;if(St!==null&&(Te=rt.get(St),be=Z,be.setIndex(Te)),V.isMesh)H.wireframe===!0?(w.setLineWidth(H.wireframeLinewidth*qe()),be.setMode(k.LINES)):be.setMode(k.TRIANGLES);else if(V.isLine){let ci=H.linewidth;ci===void 0&&(ci=1),w.setLineWidth(ci*qe()),V.isLineSegments?be.setMode(k.LINES):V.isLineLoop?be.setMode(k.LINE_LOOP):be.setMode(k.LINE_STRIP)}else V.isPoints?be.setMode(k.POINTS):V.isSprite&&be.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(me.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ci=V._multiDrawStarts,yt=V._multiDrawCounts,xi=V._multiDrawCount,re=St?rt.get(St).bytesPerElement:1,Fi=W.get(H).currentProgram.getUniforms();for(let nn=0;nn<xi;nn++)Fi.setValue(k,"_gl_DrawID",nn),be.render(ci[nn]/re,yt[nn])}else if(V.isInstancedMesh)be.renderInstances(Mt,Xe,V.count);else if(X.isInstancedBufferGeometry){let ci=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,yt=Math.min(X.instanceCount,ci);be.renderInstances(Mt,Xe,yt)}else be.render(Mt,Xe)};function Bu(R,D,X,H){L!==null&&R.isNodeMaterial&&L.setObject(H,R),ne===!0&&Ct.setState(R,X,!1),R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=ni,R.needsUpdate=!0,Uo(R,D,H),R.side=hn,R.needsUpdate=!0,Uo(R,D,H),R.side=Le):Uo(R,D,H)}this.compile=function(R,D,X=null){X===null&&(X=R),L!==null&&L.renderStart(R,D,X),M=at.get(X),M.init(D),_.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),R!==X&&R.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),pe=this.localClippingEnabled,ne=Ct.init(this.clippingPlanes,pe),ne===!0&&Ct.setGlobalState(this.clippingPlanes,D),L!==null&&Ft.render(M.state.shadowsArray,X,D);let H=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){let ft=pt[wt];Bu(ft,X,D,V),H.add(ft)}else Bu(pt,X,D,V),H.add(pt)}),M=_.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(R,D,X=null){let H=this.compile(R,D,X);return new Promise(V=>{function pt(){if(H.forEach(function(wt){let St=W.get(wt).currentProgram;(St===void 0||St.isReady())&&H.delete(wt)}),H.size===0){V(R);return}setTimeout(pt,10)}me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Lc=null;function bp(R){Lc&&Lc(R)}function Hu(){os.stop()}function Vu(){os.start()}let os=new Id;os.setAnimationLoop(bp),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){Lc=R,Et.setAnimationLoop(R),R===null?os.stop():os.start()},Et.addEventListener("sessionstart",Hu),Et.addEventListener("sessionend",Vu),this.render=function(R,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(R,D);let X=Et.enabled===!0&&Et.isPresenting===!0,H=T!==null&&(K===null||X)&&T.begin(C,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(D),D=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,D,K),M=at.get(R,_.length),M.init(D),M.state.textureUnits=j.getTextureUnits(),_.push(M),Jt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),jt.setFromProjectionMatrix(Jt,Ji,D.reversedDepth),pe=this.localClippingEnabled,ne=Ct.init(this.clippingPlanes,pe),b=ht.get(R,A.length),b.init(),A.push(b),Et.enabled===!0&&Et.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&Nc(wt,D,-1/0,C.sortObjects)}Nc(R,D,0,C.sortObjects),b.finish(),L!==null&&L.updateLights(M.state.lightsArray),C.sortObjects===!0&&b.sort(dt,Lt),Pe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Pe&&Xt.addToRenderList(b,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ne===!0&&Ct.beginShadows();let V=M.state.shadowsArray;if(Ft.render(V,R,D),ne===!0&&Ct.endShadows(),(H&&T.hasRenderPass())===!1){let wt=b.opaque,ft=b.transmissive;if(M.setupLights(),D.isArrayCamera){let St=D.cameras;if(ft.length>0)for(let Tt=0,Kt=St.length;Tt<Kt;Tt++){let Qt=St[Tt];Wu(wt,ft,R,Qt)}Pe&&Xt.render(R);for(let Tt=0,Kt=St.length;Tt<Kt;Tt++){let Qt=St[Tt];Gu(b,R,Qt,Qt.viewport)}}else ft.length>0&&Wu(wt,ft,R,D),Pe&&Xt.render(R),Gu(b,R,D)}K!==null&&B===0&&(j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K)),H&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,D),mt.resetDefaultState(),q=-1,$=null,_.pop(),_.length>0?(M=_[_.length-1],j.setTextureUnits(M.state.textureUnits),ne===!0&&Ct.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,L!==null&&L.renderEnd()};function Nc(R,D,X,H){if(R.visible===!1)return;if(R.layers.test(D.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(D);else if(R.isLightProbeGrid)M.pushLightProbeGrid(R);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(jt)){H&&We.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Jt);let wt=et.update(R),ft=R.material;ft.visible&&b.push(R,wt,ft,X,We.z,null,D)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(jt))){let wt=et.update(R),ft=R.material;if(H&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),We.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),We.copy(wt.boundingSphere.center)),We.applyMatrix4(R.matrixWorld).applyMatrix4(Jt)),Array.isArray(ft)){let St=wt.groups;for(let Tt=0,Kt=St.length;Tt<Kt;Tt++){let Qt=St[Tt],Mt=ft[Qt.materialIndex];Mt&&Mt.visible&&b.push(R,wt,Mt,X,We.z,Qt,D)}}else ft.visible&&b.push(R,wt,ft,X,We.z,null,D)}}let pt=R.children;for(let wt=0,ft=pt.length;wt<ft;wt++)Nc(pt[wt],D,X,H)}function Gu(R,D,X,H){let{opaque:V,transmissive:pt,transparent:wt}=R;M.setupLightsView(X),ne===!0&&Ct.setGlobalState(C.clippingPlanes,X),H&&w.viewport(it.copy(H)),V.length>0&&Do(V,D,X),pt.length>0&&Do(pt,D,X),wt.length>0&&Do(wt,D,X),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Wu(R,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Mt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Re(1,1,{generateMipmaps:!0,type:Mt?Ne:Mi,minFilter:wi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let pt=M.state.transmissionRenderTarget[H.id],wt=H.viewport||it;pt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),St=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(Wt),zt=C.getClearAlpha(),zt<1&&C.setClearColor(16777215,.5),C.clear(),Pe&&Xt.render(X);let Kt=C.toneMapping;C.toneMapping=Li;let Qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),ne===!0&&Ct.setGlobalState(C.clippingPlanes,H),Do(R,X,H),j.updateMultisampleRenderTarget(pt),j.updateRenderTargetMipmap(pt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let fe=0,Xe=D.length;fe<Xe;fe++){let Te=D[fe],{object:be,geometry:ci,material:yt,group:xi}=Te;if(yt.side===Le&&be.layers.test(H.layers)){let re=yt.side;yt.side=ni,yt.needsUpdate=!0,qu(be,X,H,ci,yt,xi),yt.side=re,yt.needsUpdate=!0,Mt=!0}}Mt===!0&&(j.updateMultisampleRenderTarget(pt),j.updateRenderTargetMipmap(pt))}C.setRenderTarget(ft,St,Tt),C.setClearColor(Wt,zt),Qt!==void 0&&(H.viewport=Qt),C.toneMapping=Kt}function Do(R,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,pt=R.length;V<pt;V++){let wt=R[V],{object:ft,geometry:St,group:Tt}=wt,Kt=wt.material;Kt.allowOverride===!0&&H!==null&&(Kt=H),ft.layers.test(X.layers)&&qu(ft,D,X,St,Kt,Tt)}}function qu(R,D,X,H,V,pt){L!==null&&V.isNodeMaterial&&L.setObject(R,V),R.onBeforeRender(C,D,X,H,V,pt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(C,D,X,H,R,pt),V.transparent===!0&&V.side===Le&&V.forceSinglePass===!1?(V.side=ni,V.needsUpdate=!0,C.renderBufferDirect(X,D,H,V,R,pt),V.side=hn,V.needsUpdate=!0,C.renderBufferDirect(X,D,H,V,R,pt),V.side=Le):C.renderBufferDirect(X,D,H,V,R,pt),R.onAfterRender(C,D,X,H,V,pt)}function Uo(R,D,X){D.isScene!==!0&&(D=ai);let H=W.get(R),V=M.state.lights,pt=M.state.shadowsArray,wt=V.state.version,ft=ot.getParameters(R,V.state,pt,D,X,M.state.lightProbeGridArray),St=ot.getProgramCacheKey(ft),Tt=H.programs;H.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Kt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;H.envMap=st.get(R.envMap||H.environment,Kt),H.envMapRotation=H.environment!==null&&R.envMap===null?D.environmentRotation:R.envMapRotation,Tt===void 0&&(R.addEventListener("dispose",en),Tt=new Map,H.programs=Tt);let Qt=Tt.get(St);if(Qt!==void 0){if(H.currentProgram===Qt&&H.lightsStateVersion===wt)return $u(R,ft),Qt}else ft.uniforms=ot.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,X,ft),R.onBeforeCompile(ft,C),Qt=ot.acquireProgram(ft,St),Tt.set(St,Qt),H.uniforms=ft.uniforms;let Mt=H.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Mt.clippingPlanes=Ct.uniform),$u(R,ft),H.needsLights=Tp(R),H.lightsStateVersion=wt,H.needsLights&&(Mt.ambientLightColor.value=V.state.ambient,Mt.lightProbe.value=V.state.probe,Mt.sunLights.value=V.state.sun,Mt.sunLightShadows.value=V.state.sunShadow,Mt.directionalLights.value=V.state.directional,Mt.directionalLightShadows.value=V.state.directionalShadow,Mt.spotLights.value=V.state.spot,Mt.spotLightShadows.value=V.state.spotShadow,Mt.rectAreaLights.value=V.state.rectArea,Mt.ltc_1.value=V.state.rectAreaLTC1,Mt.ltc_2.value=V.state.rectAreaLTC2,Mt.pointLights.value=V.state.point,Mt.pointLightShadows.value=V.state.pointShadow,Mt.hemisphereLights.value=V.state.hemi,Mt.sunShadowMatrix.value=V.state.sunShadowMatrix,Mt.sunShadowCascade.value=V.state.sunShadowCascade,Mt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Mt.spotLightMatrix.value=V.state.spotLightMatrix,Mt.spotLightMap.value=V.state.spotLightMap,Mt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=M.state.lightProbeGridArray.length>0,H.currentProgram=Qt,H.uniformsList=null,Qt}function Xu(R){if(R.uniformsList===null){let D=R.currentProgram.getUniforms();R.uniformsList=dr.seqWithValue(D.seq,R.uniforms)}return R.uniformsList}function $u(R,D){let X=W.get(R);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Sp(R,D){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;x.setFromMatrixPosition(D.matrixWorld);for(let X=0,H=R.length;X<H;X++){let V=R[X];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function Mp(R,D,X,H,V){D.isScene!==!0&&(D=ai),j.resetTextureUnits();let pt=D.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,ft=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ie.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Tt=st.get(H.envMap||wt,St),Kt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,Xe=!!X.morphAttributes.color,Te=Li;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Te=C.toneMapping);let be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ci=be!==void 0?be.length:0,yt=W.get(H),xi=M.state.lights;if(ne===!0&&(pe===!0||R!==$)){let Ee=R===$&&H.id===q;Ct.setState(H,R,Ee)}let re=!1;H.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==xi.state.version||yt.outputColorSpace!==ft||V.isBatchedMesh&&yt.batching===!1||!V.isBatchedMesh&&yt.batching===!0||V.isBatchedMesh&&yt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&yt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&yt.instancing===!1||!V.isInstancedMesh&&yt.instancing===!0||V.isSkinnedMesh&&yt.skinning===!1||!V.isSkinnedMesh&&yt.skinning===!0||V.isInstancedMesh&&yt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&yt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&yt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&yt.instancingMorph===!1&&V.morphTexture!==null||yt.envMap!==Tt||H.fog===!0&&yt.fog!==pt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Ct.numPlanes||yt.numIntersection!==Ct.numIntersection)||yt.vertexAlphas!==Kt||yt.vertexTangents!==Qt||yt.morphTargets!==Mt||yt.morphNormals!==fe||yt.morphColors!==Xe||yt.toneMapping!==Te||yt.morphTargetsCount!==ci||!!yt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(re=!0):(re=!0,yt.__version=H.version);let Fi=yt.currentProgram;re===!0&&(Fi=Uo(H,D,V),L&&H.isNodeMaterial&&L.onUpdateProgram(H,Fi,yt));let nn=!1,zn=!1,Ns=!1,xe=Fi.getUniforms(),He=yt.uniforms;if(w.useProgram(Fi.program)&&(nn=!0,zn=!0,Ns=!0),H.id!==q&&(q=H.id,zn=!0),yt.needsLights){let Ee=Sp(M.state.lightProbeGridArray,V);yt.lightProbeGrid!==Ee&&(yt.lightProbeGrid=Ee,zn=!0)}if(nn||$!==R){w.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",R.projectionMatrix),xe.setValue(k,"viewMatrix",R.matrixWorldInverse);let On=xe.map.cameraPosition;On!==void 0&&On.setValue(k,we.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,zn=!0,Ns=!0)}if(yt.needsLights&&(xi.state.sunShadowMap.length>0&&xe.setValue(k,"sunShadowMap",xi.state.sunShadowMap,j),xi.state.directionalShadowMap.length>0&&xe.setValue(k,"directionalShadowMap",xi.state.directionalShadowMap,j),xi.state.spotShadowMap.length>0&&xe.setValue(k,"spotShadowMap",xi.state.spotShadowMap,j),xi.state.pointShadowMap.length>0&&xe.setValue(k,"pointShadowMap",xi.state.pointShadowMap,j)),V.isSkinnedMesh){xe.setOptional(k,V,"bindMatrix"),xe.setOptional(k,V,"bindMatrixInverse");let Ee=V.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),xe.setValue(k,"boneTexture",Ee.boneTexture,j))}V.isBatchedMesh&&(xe.setOptional(k,V,"batchingTexture"),xe.setValue(k,"batchingTexture",V._matricesTexture,j),xe.setOptional(k,V,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",V._indirectTexture,j),xe.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",V._colorsTexture,j));let kn=X.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&U.update(V,X,Fi),(zn||yt.receiveShadow!==V.receiveShadow)&&(yt.receiveShadow=V.receiveShadow,xe.setValue(k,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=i1()),zn){if(xe.setValue(k,"toneMappingExposure",C.toneMappingExposure),yt.needsLights&&Ep(He,Ns),pt&&H.fog===!0&&Rt.refreshFogUniforms(He,pt),Rt.refreshMaterialUniforms(He,H,tt,Y,M.state.transmissionRenderTarget[R.id]),yt.needsLights&&yt.lightProbeGrid){let Ee=yt.lightProbeGrid;He.probesSH.value=Ee.texture,He.probesMin.value.copy(Ee.boundingBox.min),He.probesMax.value.copy(Ee.boundingBox.max),He.probesResolution.value.copy(Ee.resolution)}dr.upload(k,Xu(yt),He,j)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(dr.upload(k,Xu(yt),He,j),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(k,"center",V.center),xe.setValue(k,"modelViewMatrix",V.modelViewMatrix),xe.setValue(k,"normalMatrix",V.normalMatrix),xe.setValue(k,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ee=H.uniformsGroups;for(let On=0,Fs=Ee.length;On<Fs;On++){let ju=Ee[On];nt.update(ju,Fi),nt.bind(ju,Fi)}}return Fi}function Ep(R,D){R.ambientLightColor.needsUpdate=D,R.lightProbe.needsUpdate=D,R.sunLights.needsUpdate=D,R.sunLightShadows.needsUpdate=D,R.directionalLights.needsUpdate=D,R.directionalLightShadows.needsUpdate=D,R.pointLights.needsUpdate=D,R.pointLightShadows.needsUpdate=D,R.spotLights.needsUpdate=D,R.spotLightShadows.needsUpdate=D,R.rectAreaLights.needsUpdate=D,R.hemisphereLights.needsUpdate=D}function Tp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,D,X){let H=W.get(R);H.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),W.get(R.texture).__webglTexture=D,W.get(R.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,D){let X=W.get(R);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(R,D=0,X=0){K=R,G=D,B=X;let H=null,V=!1,pt=!1;if(R){let ft=W.get(R);if(ft.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),it.copy(R.viewport),bt.copy(R.scissor),vt=R.scissorTest,w.viewport(it),w.scissor(bt),w.setScissorTest(vt),q=-1;return}else if(ft.__webglFramebuffer===void 0)j.setupRenderTarget(R);else if(ft.__hasExternalTextures)j.rebindTextures(R,W.get(R.texture).__webglTexture,W.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Kt=R.depthTexture;if(ft.__boundDepthTexture!==Kt){if(Kt!==null&&W.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(R)}}let St=R.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let Tt=W.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Tt[D])?H=Tt[D][X]:H=Tt[D],V=!0):R.samples>0&&j.useMultisampledRTT(R)===!1?H=W.get(R).__webglMultisampledFramebuffer:Array.isArray(Tt)?H=Tt[X]:H=Tt,it.copy(R.viewport),bt.copy(R.scissor),vt=R.scissorTest}else it.copy(xt).multiplyScalar(tt).floor(),bt.copy(kt).multiplyScalar(tt).floor(),vt=Ce;if(X!==0&&(H=F),w.bindFramebuffer(k.FRAMEBUFFER,H)&&w.drawBuffers(R,H),w.viewport(it),w.scissor(bt),w.setScissorTest(vt),V){let ft=W.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,X)}else if(pt){let ft=D;for(let St=0;St<R.textures.length;St++){let Tt=W.get(R.textures[St]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+St,Tt.__webglTexture,X,ft)}}else if(R!==null&&X!==0){let ft=W.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,X)}q=-1};function Yu(R){let D=W.get(R);return(D.__readFormat!==R.format||D.__readType!==R.type)&&(D.__readFormat=R.format,D.__readType=R.type,D.__formatReadable=P.textureFormatReadable(R.format),D.__typeReadable=P.textureTypeReadable(R.type)),D}this.readRenderTargetPixels=function(R,D,X,H,V,pt,wt,ft=0){if(!(R&&R.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),St){w.bindFramebuffer(k.FRAMEBUFFER,St);try{let Tt=R.textures[ft],Kt=Tt.format,Qt=Tt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Mt=Yu(Tt);if(Mt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=R.width-H&&X>=0&&X<=R.height-V&&k.readPixels(D,X,H,V,ct.convert(Kt),ct.convert(Qt),pt)}finally{let Tt=K!==null?W.get(K).__webglFramebuffer:null;w.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,D,X,H,V,pt,wt,ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt]),St)if(D>=0&&D<=R.width-H&&X>=0&&X<=R.height-V){w.bindFramebuffer(k.FRAMEBUFFER,St);let Tt=R.textures[ft],Kt=Tt.format,Qt=Tt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Mt=Yu(Tt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(D,X,H,V,ct.convert(Kt),ct.convert(Qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Xe=K!==null?W.get(K).__webglFramebuffer:null;w.bindFramebuffer(k.FRAMEBUFFER,Xe);let Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sd(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fe),k.deleteSync(Te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,D=null,X=0){let H=Math.pow(2,-X),V=Math.floor(R.image.width*H),pt=Math.floor(R.image.height*H),wt=D!==null?D.x:0,ft=D!==null?D.y:0;j.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,wt,ft,V,pt),w.unbindTexture()},this.copyTextureToTexture=function(R,D,X=null,H=null,V=0,pt=0){let wt,ft,St,Tt,Kt,Qt,Mt,fe,Xe,Te=R.isCompressedTexture?R.mipmaps[pt]:R.image;if(X!==null)wt=X.max.x-X.min.x,ft=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,Kt=X.min.y,Qt=X.isBox3?X.min.z:0;else{let He=Math.pow(2,-V);wt=Math.floor(Te.width*He),ft=Math.floor(Te.height*He),R.isDataArrayTexture?St=Te.depth:R.isData3DTexture?St=Math.floor(Te.depth*He):St=1,Tt=0,Kt=0,Qt=0}H!==null?(Mt=H.x,fe=H.y,Xe=H.z):(Mt=0,fe=0,Xe=0);let be=ct.convert(D.format),ci=ct.convert(D.type),yt;D.isData3DTexture?(j.setTexture3D(D,0),yt=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(j.setTexture2DArray(D,0),yt=k.TEXTURE_2D_ARRAY):(j.setTexture2D(D,0),yt=k.TEXTURE_2D),w.activeTexture(k.TEXTURE0),w.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),w.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),w.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);let xi=w.getParameter(k.UNPACK_ROW_LENGTH),re=w.getParameter(k.UNPACK_IMAGE_HEIGHT),Fi=w.getParameter(k.UNPACK_SKIP_PIXELS),nn=w.getParameter(k.UNPACK_SKIP_ROWS),zn=w.getParameter(k.UNPACK_SKIP_IMAGES);w.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),w.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),w.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),w.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),w.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);let Ns=R.isDataArrayTexture||R.isData3DTexture,xe=D.isDataArrayTexture||D.isData3DTexture;if(R.isDepthTexture){let He=W.get(R),kn=W.get(D),Ee=W.get(He.__renderTarget),On=W.get(kn.__renderTarget);w.bindFramebuffer(k.READ_FRAMEBUFFER,Ee.__webglFramebuffer),w.bindFramebuffer(k.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Fs=0;Fs<St;Fs++)Ns&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,W.get(R).__webglTexture,V,Qt+Fs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,W.get(D).__webglTexture,pt,Xe+Fs)),k.blitFramebuffer(Tt,Kt,wt,ft,Mt,fe,wt,ft,k.DEPTH_BUFFER_BIT,k.NEAREST);w.bindFramebuffer(k.READ_FRAMEBUFFER,null),w.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||W.has(R)){let He=W.get(R),kn=W.get(D);w.bindFramebuffer(k.READ_FRAMEBUFFER,I),w.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Ee=0;Ee<St;Ee++)Ns?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.__webglTexture,V,Qt+Ee):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,He.__webglTexture,V),xe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kn.__webglTexture,pt,Xe+Ee):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kn.__webglTexture,pt),V!==0?k.blitFramebuffer(Tt,Kt,wt,ft,Mt,fe,wt,ft,k.COLOR_BUFFER_BIT,k.NEAREST):xe?k.copyTexSubImage3D(yt,pt,Mt,fe,Xe+Ee,Tt,Kt,wt,ft):k.copyTexSubImage2D(yt,pt,Mt,fe,Tt,Kt,wt,ft);w.bindFramebuffer(k.READ_FRAMEBUFFER,null),w.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xe?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(yt,pt,Mt,fe,Xe,wt,ft,St,be,ci,Te.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(yt,pt,Mt,fe,Xe,wt,ft,St,be,Te.data):k.texSubImage3D(yt,pt,Mt,fe,Xe,wt,ft,St,be,ci,Te):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,Mt,fe,wt,ft,be,ci,Te.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,Mt,fe,Te.width,Te.height,be,Te.data):k.texSubImage2D(k.TEXTURE_2D,pt,Mt,fe,wt,ft,be,ci,Te);w.pixelStorei(k.UNPACK_ROW_LENGTH,xi),w.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),w.pixelStorei(k.UNPACK_SKIP_PIXELS,Fi),w.pixelStorei(k.UNPACK_SKIP_ROWS,nn),w.pixelStorei(k.UNPACK_SKIP_IMAGES,zn),pt===0&&D.generateMipmaps&&k.generateMipmap(yt),w.unbindTexture()},this.initRenderTarget=function(R){W.get(R).__webglFramebuffer===void 0&&j.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?j.setTextureCube(R,0):R.isData3DTexture?j.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?j.setTexture2DArray(R,0):j.setTexture2D(R,0),w.unbindTexture()},this.resetState=function(){G=0,B=0,K=null,w.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var n1=new zi(-1,1,1,-1,0,1),Qh=new Se;Qh.setAttribute("position",new ve(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var s1=`
in vec3 position; out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,r1=`precision highp float; precision highp int; precision highp sampler2D; uniform float uDither;
// GPUs round down when they store half floats, which would quietly drain mass and energy a little at every step.
// store() rounds to a representable value up or down at random, so the average stays right.
vec4 store(vec4 v) {
  // The gap between neighbouring half floats comes straight from the exponent bits. exp2 and log2 are allowed to
  // be off by a hair, and then every stored value lands just below a half float and loses a whole step: about 3% a second.
  uvec4 e = (floatBitsToUint(max(abs(v), vec4(6.2e-5))) & 0x7f800000u) - 0x05000000u; vec4 ulp = uintBitsToFloat(e), inv = uintBitsToFloat(0x7f000000u - e); vec3 p = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973) + uDither); p += dot(p, p.yzx + 33.33);
  return floor(v * inv + fract((p.xxyx + p.yzzz) * p.zyxy)) * ulp;
}
`,o1={value:0},Zh=new Set,kd=()=>{let s=new Ci;for(let t of Zh)s.add(new Zt(Qh,t.material));return s},Fe=class{constructor(t,e,i={},{blending:n=null,outputs:r=1,defines:o={}}={}){let a=r===1?`layout(location = 0) out vec4 o0;
`:Array.from({length:r},(l,c)=>`layout(location = ${c}) out vec4 o${c};
`).join("");this.u={};for(let l in i)this.u[l]={value:i[l]};this.u.uDither=o1,this.material=new or({name:t,glslVersion:ao,vertexShader:`precision highp float;
`+s1,fragmentShader:r1+a+`in vec2 vUv;
`+e,uniforms:this.u,defines:o,depthTest:!1,depthWrite:!1,blending:n||ki,transparent:!!n}),n===di&&(this.material.blendSrc=ei,this.material.blendDst=ei,this.material.blendEquation=Oi),this.mesh=new Zt(Qh,this.material),this.mesh.frustumCulled=!1,this.scene=new Ci,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,Zh.add(this)}set(t){for(let e in t){let i=this.u[e];if(!i)throw new Error(`${this.material.name}: no uniform ${e}`);let n=t[e];i.value=n}return this}render(t,e){let i=t.autoClear;t.autoClear=!1,e!==void 0&&t.setRenderTarget(e),t.render(this.scene,n1),t.autoClear=i}dispose(){this.material.dispose(),Zh.delete(this)}};function De(s,t,{type:e=Ne,format:i=je,filter:n=oe,count:r=1,wrap:o=Ye,mip:a=!1}={}){return new Re(s,t,{type:e,format:i,magFilter:n,minFilter:a?wi:n,wrapS:o,wrapT:o,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:a,count:r,colorSpace:Oe})}var Il=class{constructor(t,e,i){this.r=De(t,e,i),this.w=De(t,e,i)}swap(){let t=this.r;this.r=this.w,this.w=t}get tex(){return this.r.texture}clear(t){for(let e of[this.r,this.w])t.setRenderTarget(e),t.setClearColor(0,0),t.clear(!0,!1,!1)}dispose(){this.r.dispose(),this.w.dispose()}},_s=()=>{let s=new ds;return s.colorSpace=Oe,s};var Ve={fov:30,sun:{azimuth:-118,elevation:34,color:[1,.8,.585],irradiance:11,angle:1},window:{bars:[-.145,.215],rails:[-.17,.205],half:.013,s:[-.52,.58],t:[-.4,.46]},roomTurn:-.361,jug:{park:[-.15,0,-.092]},lightmap:{x:[-.55,.55],z:[-.55,.45]},views:{hero:{eye:[.115,.325,.44],at:[.004,.04,.002],fstop:5.6},top:{eye:[.01,.505,.105],at:[0,.06,0],fstop:8},close:{eye:[-.055,.175,.205],at:[.004,.064,-.004],fstop:5.6},side:{eye:[.06,.092,.47],at:[0,.052,0],fstop:5.6},room:{eye:[.33,.3,.69],at:[-.015,.052,-.05],fstop:4}}};var eu=Math.PI/180,fo=Ve.sun,ye=Ve.window,Ll=fo.azimuth*eu,tu=fo.elevation*eu,_e=new N(Math.cos(tu)*Math.cos(Ll),Math.sin(tu),Math.cos(tu)*Math.sin(Ll)),dn=new N(-Math.sin(Ll),0,Math.cos(Ll)),Qi=new N().crossVectors(dn,_e);Qi.y<0&&Qi.negate();var Fl=new N(...fo.color).multiplyScalar(fo.irradiance),ge=s=>{let t=String(+(+s).toFixed(6));return/[.e]/.test(t)?t:t+".0"},ws=s=>`vec3(${ge(s.x)}, ${ge(s.y)}, ${ge(s.z)})`,Od=`vec2 windowSeen(vec3 d) {
  float k = dot(d, ${ws(_e)}); if (k < 0.3) return vec2(0.0); vec2 q = vec2(dot(d, ${ws(dn)}), dot(d, ${ws(Qi)})) * 1.7 / k; const float b = 0.004, f = 0.055;
  vec2 lo = vec2(${ge(ye.s[0])}, ${ge(ye.t[0])}), hi = vec2(${ge(ye.s[1])}, ${ge(ye.t[1])}), i = smoothstep(lo - b, lo + b, q) * (1.0 - smoothstep(hi - b, hi + b, q)), o = smoothstep(lo - f - b, lo - f + b, q) * (1.0 - smoothstep(hi + f - b, hi + f + b, q)); float a = i.x * i.y;
  ${ye.bars.map(s=>`a *= smoothstep(${ge(ye.half)} - b, ${ge(ye.half)} + b, abs(q.x - ${ge(s)}));`).join(" ")} ${ye.rails.map(s=>`a *= smoothstep(${ge(ye.half)} - b, ${ge(ye.half)} + b, abs(q.y - ${ge(s)}));`).join(" ")} return vec2(a, o.x * o.y); }`,vi=`
const vec3 SUN_DIR = ${ws(_e)}; const vec3 SUN_X = ${ws(dn)}; const vec3 SUN_Y = ${ws(Qi)}; const vec3 SUN_E = ${ws(Fl)};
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
`,Nl=class{constructor(t,e,i){this.renderer=t,this.half=.3,this.center=new At(.01,.055),this.rt=new Re(e,e,{type:t.extensions.get("EXT_color_buffer_float")?pi:Ne,format:ts,minFilter:Ie,magFilter:Ie}),this.uniforms={uShadowMap:{value:this.rt.texture},uShadowSpan:{value:new _t(this.center.x,this.center.y,this.half,2*this.half/e)},uShadowSet:{value:new _t(18,Math.tan(.5*fo.angle*eu),1,0)},uSun:{value:1}};let n=this.camera=new zi(-this.half,this.half,this.half,-this.half,.1,3),r=dn.clone().multiplyScalar(this.center.x).addScaledVector(Qi,this.center.y),o=new Bt().makeBasis(dn,Qi,new N().crossVectors(dn,Qi));this.flip=new N().crossVectors(dn,Qi).dot(_e)<0,this.flip&&(o.makeBasis(dn.clone().negate(),Qi,_e),n.left=this.half,n.right=-this.half),n.quaternion.setFromRotationMatrix(o),n.position.copy(r).addScaledVector(_e,1.5),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.material=new ae({side:Le,uniforms:{uSunDir:{value:_e},uTime:{value:0},uWind:{value:1}},fragmentShader:"varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }",vertexShader:`varying float vH; attribute float aBend; uniform vec3 uSunDir; uniform float uTime, uWind; ${i}
      void main() { vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      p = modelMatrix * p; p.xyz += sway(p.xyz, aBend, uTime) * uWind; vH = dot(p.xyz, uSunDir); gl_Position = projectionMatrix * viewMatrix * p; }`}),this.material.defaultAttributeValues.aBend=[0]}render(t,e,i){let n=this.renderer,r=t.overrideMaterial,o=t.background,a=t.environment;this.camera.layers.set(e),t.overrideMaterial=this.material,t.background=null,t.environment=null,n.setRenderTarget(this.rt);let l=n.getContext(),c=n.autoClear;n.state.buffers.depth.setMask(!0),n.state.buffers.color.setMask(!0),l.clearBufferfv(l.COLOR,0,[-9,0,0,1]),l.clearBufferfv(l.DEPTH,0,[1]),n.autoClear=!1,n.render(t,this.camera),t.overrideMaterial=r,i&&(this.camera.layers.enableAll(),n.render(i,this.camera)),n.autoClear=c,t.background=o,t.environment=a,n.setRenderTarget(null)}};var l1=`float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
vec3 outdoors(vec3 d, float off) { vec2 q = vec2(dot(d, SX), dot(d, SY)) / max(0.05, dot(d, SZ)) * 57.3; /* degrees from the sun, to the right and up */ float big = n2(q * 0.16 + 3.0) + 0.5 * n2(q * 0.37 + 9.0), leaf = n2(q * 0.95) * 0.5 + n2(q * 2.1 + 5.0) * 0.32 + n2(q * 4.6 + 1.0) * 0.18, tree = 0.62 * q.x + 0.78 * q.y - 6.5 + 7.0 * (big - 0.75), hedge = -q.y - 9.5 + 3.0 * (big - 0.75), t = max(tree, hedge);
  float shut = smoothstep(-3.0, 5.0, t + 9.0 * (leaf - 0.5)); vec3 sky = vec3(0.94, 1.0, 1.08) + vec3(1.0, 0.92, 0.80) * 2.4 * exp(-off / 0.11), green = mix(vec3(0.045, 0.060, 0.022), vec3(0.30, 0.36, 0.10), leaf * leaf * 1.5 * exp(-max(t, 0.0) * 0.06)); return mix(sky, green, shut); }`,c1=`vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; c /= max(1.0 - max(c.r, max(c.g, c.b)), 0.012); float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)); vec2 w = windowSeen(d) * step(0.001, uSky);
  float off = acos(clamp(dot(d, vec3(${_e.toArray().map(s=>s.toFixed(6)).join(", ")})), -1.0, 1.0)); c = mix(mix(c, vec3(0.250, 0.228, 0.195), w.y) /* white-painted wood in the light of the room */, outdoors(d, off) * uSky, w.x); o0 = vec4(c, 1.0);`;function Bd(s,t){let n=document.createElement("canvas");n.width=128,n.height=64;let r=n.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0,128,64);let o=r.getImageData(0,0,128,64).data,a=Array.from({length:9},()=>[0,0,0]);for(let h=0;h<64;h++)for(let u=0;u<128;u++){let f=Math.PI*(h+.5)/64,d=((u+.5)/128-.5)*2*Math.PI,v=Math.sin(f)*Math.cos(d),g=Math.cos(f),p=Math.sin(f)*Math.sin(d),m=Math.sin(f)*(Math.PI/64)*(2*Math.PI/128),y=t&&g<0,S=(h*128+u)*4,x=y?t:[o[S],o[S+1],o[S+2]].map(A=>(A/255)**2),b=y?1:1/Math.max(1-Math.max(...x),.012),M=[.282095,.488603*g,.488603*p,.488603*v,1.092548*v*g,1.092548*g*p,.315392*(3*p*p-1),1.092548*v*p,.546274*(v*v-g*g)];for(let A=0;A<9;A++)for(let _=0;_<3;_++)a[A][_]+=x[_]*b*M[A]*m}let l=[Math.PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398],c=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];return a.map((h,u)=>new N(...h).multiplyScalar(l[u]*c[u]))}var Bi=`
uniform vec3 uSH[9];
vec3 skyIrradiance(vec3 n) { return max(vec3(0.0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3.0 * n.z * n.z - 1.0) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }`,Hd="vec3 roomGlow(vec3 d, float g) { vec3 a = uSH[0] * 0.31831, b = (uSH[1] * d.y + uSH[2] * d.z + uSH[3] * d.x) * 0.477465, c = (uSH[4] * d.x * d.y + uSH[5] * d.y * d.z + uSH[6] * (3.0 * d.z * d.z - 1.0) + uSH[7] * d.x * d.z + uSH[8] * (d.x * d.x - d.y * d.y)) * 1.273240; return max(0.2 * a, a + g * b + g * g * c); }",Hi=`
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
vec3 cardSeen(vec3 d) { float k = dot(d, CARD); if (k < 0.3) return vec3(0.0); vec3 a = normalize(vec3(CARD.z, 0.0, -CARD.x)), b = cross(CARD, a); vec2 q = abs(vec2(dot(d, a), dot(d, b)) / k); vec2 s = 1.0 - smoothstep(vec2(0.36, 0.26), vec2(0.42, 0.32), q); return vec3(1.0, 0.975, 0.93) * 3.3 * uCard * s.x * s.y; }`,iu=`
uniform sampler2D uAbove; uniform vec4 uAboveAt; // centre x and z, 1 / its width in metres, its pixels
vec4 fromAbove(vec2 xz, float width) { vec2 u = vec2(xz.x - uAboveAt.x, uAboveAt.y - xz.y) * uAboveAt.z + 0.5, e = min(u, 1.0 - u); return vec4(textureLod(uAbove, u, log2(max(1.0, width * uAboveAt.z * uAboveAt.w))).rgb, smoothstep(0.0, 0.04, min(e.x, e.y))); }`,Dl=iu+`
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
}`,h1=[.14,.075,.04],u1=[3.38,2.7,1.98];function nu(s,t,e,i=1.55){let n=new ti(t);n.generateMipmaps=!1,n.minFilter=n.magFilter=oe,n.colorSpace=Oe,n.needsUpdate=!0;let r=De(t.width,t.height,{mip:!0,wrap:rn});r.texture.wrapT=Ye,r.texture.mapping=gs;let o=new Fe("room-decode","uniform sampler2D uSrc; uniform float uSky; "+Od+l1.replace(/S([XYZ])\b/g,(g,p)=>`vec3(${{X:dn,Y:Qi,Z:_e}[p].toArray().map(y=>y.toFixed(6)).join(", ")})`)+" void main() {"+c1+"}",{uSrc:n,uSky:i});o.render(s,r),s.setRenderTarget(null),o.dispose(),n.dispose();let a=Bd(e||t),l=[0,1,2].map(g=>{let p=m=>m.getComponent(g);return p(a[0])+p(a[1])-p(a[6])-p(a[8])}),c=l.map((g,p)=>h1[p]*(g+u1[p])/Math.PI),h=De(1024,512,{wrap:rn});h.texture.wrapT=Ye,h.texture.mapping=gs;let u=new Fe("room-over-table","uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }",{uSrc:r.texture,uWood:new N(...c)});u.render(s,h),s.setRenderTarget(null),u.dispose();let f=new pr(s),d=s.debug.checkShaderErrors;s.debug.checkShaderErrors=!1;let v=f.fromEquirectangular(h.texture);return s.debug.checkShaderErrors=d,f.dispose(),h.dispose(),{texture:r.texture,env:v.texture,sh:Bd(e||t,c),dispose(){r.dispose(),v.dispose()}}}function Vd(s){let t=new DataView(s);if(t.getUint32(0,!1)!==1129664561)throw new Error("scene.bin: wrong header");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,r={};for(let o of i.meshes){let a=o.stride/2,l=new Uint16Array(s,n+o.at,o.v*a),c=new Int16Array(s,n+o.at,o.v*a),h=new Float32Array(o.v*3),u=new Int16Array(o.v*4),f=o.uv.map(()=>new Float32Array(o.v*2));for(let v=0;v<o.v;v++){let g=v*a;for(let p=0;p<3;p++)h[v*3+p]=o.lo[p]+l[g+p]/65535*(o.hi[p]-o.lo[p]),u[v*4+p]=c[g+3+p];o.uv.forEach(([p,m],y)=>{for(let S=0;S<2;S++)f[y][v*2+S]=p[S]+l[g+6+y*2+S]/65535*(m[S]-p[S])})}let d=new Se;d.setAttribute("position",new ve(h,3)),d.setAttribute("normal",new ve(u,4,!0)),d.setAttribute("uv",new ve(f[0],2)),f[1]&&d.setAttribute("uv1",new ve(f[1],2)),d.setIndex(new ve(o.wide?new Uint32Array(s,n+o.iat,o.i):new Uint16Array(s,n+o.iat,o.i),1)),d.computeBoundingSphere(),r[o.name]=d}return{geo:r,beans:i.beans,leaves:i.leaves,pot:i.pot,candle:i.candle}}var su=(s,t)=>new DataView(s.buffer,s.byteOffset).getUint32(t,!0),f1=s=>{let t=su(s,4);return{base:8+t,meshes:JSON.parse(new TextDecoder().decode(s.subarray(8,8+t))).meshes}};function Gd(s){let t=new Uint8Array(s);if(su(t,0)!==1515214147)throw new Error("scene: wrong header");let e=new Uint8Array(su(t,4)),i=new DataView(e.buffer),{base:n,meshes:r}=f1(t.subarray(8));e.set(t.subarray(8,8+n));let o=8+n;for(let a of r){let l=a.stride/2;for(let h=0;h<l;h++){let u=0,f=n+a.at+h*2;for(let d=0;d<a.v;d++,f+=a.stride){let v=t[o+d]|t[o+a.v+d]<<8;u=u+(v>>1^-(v&1))&65535,i.setUint16(f,u,!0)}o+=2*a.v}let c=0;for(let h=0;h<a.i;h++){let u=(t[o+h]|t[o+a.i+h]<<8|t[o+2*a.i+h]<<16|t[o+3*a.i+h]<<24)>>>0;c+=u>>>1^-(u&1),a.wide?i.setUint32(n+a.iat+h*4,c,!0):i.setUint16(n+a.iat+h*2,c,!0)}o+=4*a.i}return e.buffer}function d1(s){let t=new Uint8Array(4194304),e=0,i=2,n=0,r=0,o=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],a=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],c=d=>{for(;r<d;)n|=s[i++]<<r,r+=8;let v=n&(1<<d)-1;return n>>>=d,r-=d,v},h=d=>{if(e+d>t.length){let v=new Uint8Array(Math.max(t.length*2,e+d));v.set(t),t=v}},u=d=>{let v=new Uint16Array(16),g=new Uint16Array(16),p=new Uint16Array(d.length);for(let m of d)v[m]++;v[0]=0;for(let m=1;m<16;m++)g[m]=g[m-1]+v[m-1];return d.forEach((m,y)=>{m&&(p[g[m]++]=y)}),{count:v,sym:p}},f=d=>{let v=0,g=0,p=0;for(let m=1;m<16;m++){v|=c(1);let y=d.count[m];if(v-g<y)return d.sym[p+v-g];p+=y,g=g+y<<1,v<<=1}throw new Error("scene: damaged file")};for(let d=0;!d;){d=c(1);let v=c(2),g,p;if(v===0){n=r=0;let m=s[i]|s[i+1]<<8;i+=4,h(m),t.set(s.subarray(i,i+m),e),e+=m,i+=m;continue}if(v===1)g=u(Array.from({length:288},(m,y)=>y<144?8:y<256?9:y<280?7:8)),p=u(new Array(30).fill(5));else{let m=c(5)+257,y=c(5)+1,S=c(4)+4,x=new Array(19).fill(0);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,S).forEach(A=>{x[A]=c(3)});let b=u(x),M=[];for(;M.length<m+y;){let A=f(b);if(A<16)M.push(A);else{let _=A===16?M.at(-1):0;for(let T=A===16?3+c(2):A===17?3+c(3):11+c(7);T--;)M.push(_)}}g=u(M.slice(0,m)),p=u(M.slice(m))}for(;;){let m=f(g);if(m===256)break;if(m<256){h(1),t[e++]=m;continue}let y=o[m-257]+c(a[m-257]),S=f(p),x=l[S]+c(S<4?0:(S>>1)-1);h(y);for(let b=0;b<y;b++,e++)t[e]=t[e-x]}}return t.slice(0,e).buffer}var vr=async s=>typeof DecompressionStream=="function"?new Response(s.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer():d1(new Uint8Array(await s.arrayBuffer()));var se=Object.freeze({points:96,frames:128,reach:.014,jet:.028,end:110,hits:4}),Ul=se.points*se.frames*4,p1=`let up; onmessage = ({ data: q }) => { if (q.wasm) { up = WebAssembly.instantiate(q.wasm, {}).then((r) => r.instance.exports); up.catch((e) => postMessage({ error: String(e) })); return; } up.then((x) => { const p = x.run(...q.args), m = new Float32Array(x.memory.buffer, p), n = ${Ul}, data = m.slice(0, n), events = m.slice(n + 2, n + 2 + 5 * m[n + 1]); postMessage({ id: q.id, ok: m[n] > 0, data, events }, [data.buffer]); }).catch((e) => postMessage({ id: q.id, error: String(e) })); };`,ou=Object.freeze({tap:{r:.0021,v:1.4,many:2},jug:{r:.0016,v:1.12,many:1},drip:{r:.00142,v:.75,many:1},last:{r:.0025,v:1.32,many:1}}),ru=(s,t)=>2*Math.abs(Math.log(s.sigma/s.rho/(t.sigma/t.rho)))+.25*Math.abs(Math.log(s.nu/t.nu)),Wd=.09,m1=s=>Math.min(8,Math.max(1.5,2+(73e-6-s)*1e5)),v1=17e-7,g1=(s,t,e=Math.random)=>{let i=ou[s],n=o=>1+o*(2*e()-1),r=t.sigma/t.rho;return[i.r*n(.02),i.v*n(.015),r,t.nu+v1,Math.min(25e-5,i.r*.12),.0012,m1(r)*n(.12)]};function qd(s,t){if(!s.rim){let n=s.data,r=s.rim=new Float32Array(se.frames),o=se.points,a=u=>(u/(o-1))**1.5*se.reach,l=s.r,c=0,h=u=>n[(u*o+0)*4+2];for(let u=1;u<45;u++)h(u)<h(c)&&(c=u);for(let u=0;u<se.frames;u++){let f=g=>n[(u*o+g)*4+2],d=0;for(let g=1;g<o&&a(g)<.009;g++)f(g)<f(d)&&(d=g);let v=0;if(u<=c&&f(d)<-3e-4){let g=d;for(;g<o-1&&f(g)<.05*f(d);)g++;v=Math.min(a(g),.0085)}l=r[u]=Math.max(v,l*(u>c?.99:1))}}let e=Math.min(se.frames-2,Math.floor(Math.max(0,t))),i=Math.min(1,t-e);return s.rim[e]+(s.rim[e+1]-s.rim[e])*i}var x1=s=>{let t=[];for(let e=0;e+4<s.length;e+=5){let i=s[e]*1e3,n=s[e+3];i<92&&n>3e-4&&n<.0035&&t.push({t:i,what:s[e+1]===1?"bead":"bubble",z:s[e+2],r:n,v:s[e+4]})}return t},y1=.028/32767;function Xd(s){let t=new Uint8Array(s),e=new DataView(s).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=4+e;return i.map(r=>{let o=new Float32Array(Ul);for(let a=0,l=0;a<4;a++)for(let c=0;c<se.frames;c++){let h=0;for(let u=0;u<se.points;u++,l++){let f=t[n+l]|t[n+Ul+l]<<8;h=h+(f>>1^-(f&1))<<16>>16,o[(c*se.points+u)*4+a]=h*y1}}return n+=2*Ul,{...r,data:o,used:0}})}var au=class{constructor(t=Math.random){this.shown=!0,this.films=[],this.wants=[],this.job=null,this.count=0,this.rnd=t,this.waiting=[],this.off=!1}start(t){try{this.worker=new Worker(URL.createObjectURL(new Blob([p1],{type:"text/javascript"}))),this.worker.onmessage=({data:e})=>this._done(e),this.worker.onerror=()=>this.stop(),this.worker.postMessage({wasm:t},[t])}catch{this.stop()}this._next()}add(t){this.films.push(...t.map(e=>({id:++this.count,...e})))}stop(){this.off=!0,this.worker?.terminate(),this.worker=null;for(let t of this.waiting.splice(0))t()}want(t){this.wants=t.map(([e,i])=>({kind:i,l:e})),this._next()}_need(){for(let t of[0,1])for(let e of this.wants){let i=this.films.filter(r=>r.kind===e.kind&&ru(r.l,e.l)<Wd),n=i.filter(r=>!r.used).length;if(t?n<ou[e.kind].many:!i.length)return e}return null}_next(){if(this.job||!this.worker)return;let t=this._need();if(!t){for(let e of this.waiting.splice(0))e();return}this.job={...t,id:++this.count,args:g1(t.kind,t.l,this.rnd)},this.worker.postMessage({id:this.job.id,args:this.job.args})}_done(t){let e=this.job;if(!e){t.error&&this.stop();return}if(this.job=null,t.error){this.stop();return}if(t.ok){let i=this.films.filter(r=>r.kind===e.kind&&ru(r.l,e.l)<Wd),n=i.length>=ou[e.kind].many?i.filter(r=>r.used).sort((r,o)=>r.used-o.used)[0]:null;for(n&&this.films.splice(this.films.indexOf(n),1),this.films.push({id:e.id,l:e.l,kind:e.kind,r:e.args[0],v:e.args[1],data:t.data,events:x1(t.events),used:0});this.films.length>16;)this.films.splice(Math.max(0,this.films.findIndex(r=>r.used)),1);this.failed=0}else if((this.failed=(this.failed||0)+1)>5){this.stop();return}this._next()}pick(t,e,i){if(!this.shown)return null;let n=null,r=.24;for(let o of this.films){let a=ru(o.l,i)+Math.abs(Math.log(t/o.r))+Math.abs(Math.log(e/o.v))+Math.min(.1,.03*o.used);a<r&&(r=a,n=o)}return n&&(n.used++,this._next()),n}ready(){return this.off||this.worker&&!this.job&&!this._need()?Promise.resolve():new Promise(t=>this.waiting.push(t))}},Ti=new au;var lu=s=>({rho:1e3*(1-(s+288.9414)/(508929.2*(s+68.12963))*(s-3.9863)**2),mu:2414e-8*10**(247.8/(s+273.15-140)),sigma:.07564-1391e-7*s-3e-7*s*s}),$d=(s,t)=>.001*Math.exp(-8.9+.1*t+2721.5/(s+273.15)),jd={water:lu,coffee:s=>{let t=lu(s);return{rho:t.rho+4,mu:1.12*t.mu,sigma:t.sigma-.011,rest:t.sigma-.02}},espresso:s=>{let t=lu(s);return{rho:t.rho+22,mu:1.45*t.mu,sigma:t.sigma-.015,rest:t.sigma-.02}},cream:s=>({rho:1027-.38*s,mu:$d(s,10.5),sigma:.0478-3e-5*s,rest:.0497-13e-5*s}),milk:s=>({rho:1036.5-.37*s,mu:$d(s,3.25),sigma:.0478-3e-5*s,rest:.0497-13e-5*s}),honey:s=>({rho:1435-.6*s,mu:10**(-3.161+315.1/(s+50)),sigma:.0565-6e-5*s})},gr=s=>s==="cream"?"milk":s;function Vi(s,t){let{rho:e,mu:i,sigma:n}=jd[s](Math.min(99,Math.max(1,t)));return{rho:e,nu:i/e,sigma:n}}var Yd=(s,t)=>{let e=jd[s](Math.min(99,Math.max(1,t)));return e.rest??e.sigma};function Kd(s,t,e,i=e-5){let n=Vi(s,e),r=Vi(t||s,e),o=Vi(t||s,Math.abs(i-e)<1?e-5:i);return{thin:Math.log(r.nu/n.nu),warm:Math.log(o.nu/r.nu)/(Math.abs(i-e)<1?-5:i-e),slack:(Yd(s,e)-Yd(t||s,e))/n.rho,cool:15e-5/n.rho}}var Q=Object.freeze({R:.053,RIM_R:.0532,DEPTH:.05,INNER_H:.062,FLOOR_Y:.0185,WALL:.0042,N:3,M:2.4}),Ut=Q.FLOOR_Y+Q.DEPTH,Be=Q.FLOOR_Y+Q.INNER_H;function gi(s){let t=Math.min(1,Math.max(0,s/Q.INNER_H));return Q.RIM_R*Math.pow(Math.max(0,1-Math.pow(1-t,Q.N)),1/Q.M)}var po=(()=>{let s=0,t=2e3;for(let e=0;e<t;e++)s+=gi((e+.5)/t*Q.DEPTH)**2;return s*Math.PI*Q.DEPTH/t*1e6})(),xr=Q.RIM_R,pn=`
float cupInnerRadius(float y) {
  float t = clamp(y / ${Q.INNER_H.toFixed(5)}, 0.0, 1.0);
  return ${Q.RIM_R.toFixed(5)} * pow(max(1e-7, 1.0 - ${Q.N===3?"(1.0 - t) * (1.0 - t) * (1.0 - t)":`pow(max(1e-7, 1.0 - t), ${Q.N.toFixed(2)})`}), ${(1/Q.M).toFixed(6)});
}`,Gi=`
#define R_CUP ${Q.R.toFixed(5)}
#define H_CUP ${Q.DEPTH.toFixed(5)}
#define BOX ${Q.RIM_R.toFixed(5)}
${pn}`,mo=Object.freeze({coffee:78,water:78,honey:26,cream:62}),zl=5,bs=Object.freeze(Object.fromEntries(Object.entries(mo).map(([s,t])=>[s,Vi(gr(s),t)]))),si=9.81;var mn=`
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// h31 at four corners of a cell at once: the same numbers, a quarter of the code, which the Windows compiler would otherwise copy 128 times
vec4 h4(vec4 x, vec4 y, float z) { vec4 k = x * (z + 31.32) + y * (y + 31.32) + z * (x + 31.32); return fract((x + y + 2.0 * k) * (z + k)); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p), a = fract(i * 0.1031), b = fract((i + 1.0) * 0.1031); f = f * f * (3.0 - 2.0 * f); vec4 x = vec2(a.x, b.x).xyxy, y = vec2(a.y, b.y).xxyy, h = mix(h4(x, y, a.z), h4(x, y, b.z), f.z); h.xy = mix(h.xz, h.yw, f.x); return mix(h.x, h.y, f.y); }
float fbm(vec3 p) { float a = 0.5, s = 0.0; int n = p.x < 1e8 ? 4 : 1; /* always 4, but the Windows compiler cannot know that and leaves the loop a loop */ for (int i = 0; i < n; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 wavy(vec3 n, vec3 p, float f, float h) { p *= f; float c = vnoise(p); vec3 g = (vec3(vnoise(p + vec3(0.12, 0, 0)), vnoise(p + vec3(0, 0.12, 0)), vnoise(p + vec3(0, 0, 0.12))) - c) * (h * f / 0.12); return normalize(n - g + n * dot(g, n)); }
// distance to the nearest of a set of scattered points: speckles, bubbles, pores
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 o = vec3(x, y, z), c = i + o; vec3 r = o + vec3(h31(c), h31(c + 17.0), h31(c + 43.0)) - f; float q = dot(r, r); if (q < d) { d = q; id = h31(c + 91.0); } } return vec2(sqrt(d), id); }
`,cu=Ve.lightmap.x,hu=Ve.lightmap.z,vo=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},kl=Bi+`
#ifndef SELF_JUG
#define SELF_JUG 0
#endif
uniform sampler2D uLmTable, uLmJug; uniform vec4 uLmRange; uniform float uGI, uJugDown; uniform vec4 uBounce;
vec3 tableLight(vec3 p) { // light arriving on the table at p, baked; the parked jug's shade fades as it is lifted
  vec2 q = vec2((p.x - (${vo(cu[0])})) / ${vo(cu[1]-cu[0])}, (p.z - (${vo(hu[0])})) / ${vo(hu[1]-hu[0])}); q = clamp(q, 0.004, 0.996);
  vec3 a = texture2D(uLmTable, q).rgb, b = texture2D(uLmJug, q).rgb; return 3.14159265 * mix(a * a * uLmRange.x, b * b * uLmRange.y, SELF_JUG > 0 ? 0.0 : uJugDown);
}
vec3 bounceFromCup(vec3 p, vec3 n) { // color thrown back by the lit surface of the drink. The cup's own wall works it out for itself
  if (length(p.xz) < ${(Q.RIM_R+2e-4).toFixed(4)}) return vec3(0.0);
  vec3 d = vec3(0.0, ${Ut.toFixed(4)}, 0.0) - p; float l = length(d); float k = max(0.0, dot(n, d / l)) * max(0.0, p.y - ${(Ut-.002).toFixed(4)}) / l; return uBounce.rgb * k * ${(Q.R*Q.R).toFixed(6)} / (l * l + ${(Q.R*Q.R).toFixed(6)}) * 3.14159265;
}`,uu=`
vec3 sway(vec3 w, float k, float t) {
  if (k <= 0.0) return vec3(0.0);
  if (k > 1.5) return vec3(0.0, (k - 2.0) * 0.0011 * (0.5 + 0.5 * sin(t * 0.9 + w.x * 34.0 + w.z * 21.0)), 0.0);
  float h = max(0.0, w.y - 0.078), g = 0.55 + 0.45 * sin(t * 0.37) * sin(t * 0.23 + 1.0); vec2 a = vec2(sin(t * 1.3 + w.x * 9.0), cos(t * 1.07 + w.z * 11.0)) * 0.21 * h * h + vec2(0.12 * h * h, 0.05 * h * h);
  return g * k * vec3(a.x, 0.0, a.y) + k * g * smoothstep(0.0, 0.03, h) * 0.0009 * vec3(sin(t * 5.1 + w.z * 90.0), sin(t * 6.3 + w.x * 80.0), cos(t * 4.7 + w.y * 95.0));
}`;function Jd(s,t,e){return{...t.uniforms,uSH:{value:s.sh},uCupSky:{value:new N(1,1,1)},uRoom:{value:s.texture},uLmTable:{value:e.lmTable},uLmJug:{value:e.lmJug},uLmObj:{value:e.lmObjects},uLmRange:{value:new _t(e.range.lm_table,e.range.lm_table_jug,e.range.lm_objects,0)},uGI:{value:1},uDish:{value:new _t(.8,.775,.73,0)},uJugDown:{value:1},uSpread:{value:6e-4},uBounce:{value:new _t(0,0,0,0)},uCard:{value:1},uAbove:{value:null},uAboveAt:{value:new _t(0,0,1,1)},uLain:{value:new _t(0,0,0,0)},uLainUp:{value:new N(0,1,0)},uTime:{value:0},uTick:{value:0},uWind:{value:1},uRim:{value:1},uSSS:{value:1},uNormals:{value:1},uDecals:{value:1},uCaustics:{value:1},uProc:{value:1},uTexel:{value:new At(1,1)},uVP:{value:new Bt},uCandle:{value:new _t(0,0,0,0)}}}var Zd=$t.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunV * sunTint;");if(!Zd.includes("sunV"))throw new Error("three.js light chunk changed");function Wi(s,t,{lm:e="none",vertex:i="",vertexPars:n="",pars:r="",detail:o="",after:a="",specular:l="",light:c="",world:h="",uniforms:u={},spec:f=1,self:d=0,lift:v="",key:g}={}){return s.envMapIntensity=1,s.customProgramCacheKey=()=>g||s.name,s.onBeforeCompile=p=>{Object.assign(p.uniforms,t,u),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uWind;
${uu}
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
${vi}
${kl}
${mn}

        vec3 bump(vec3 n, float h, float k) { vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, n), b = cross(n, dx); float d = dot(dx, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * uNormals * g); }
${r}`).replace("#include <lights_physical_fragment>",`vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float occl = 1.0;
${o}
normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normalize((viewMatrix * vec4(mix(normalize(vWN) * faceDirection, wN, 0.25), 0.0)).xyz);
        #endif
        #include <lights_physical_fragment>
        float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP${v}, normalize(vWN) * faceDirection, ign(gl_FragCoord.xy) * 6.2832); vec3 sunTint = vec3(1.0);
${c}`).replace("#include <lights_fragment_begin>",Zd).replace("#include <lights_fragment_maps>",`
        vec3 open = skyIrradiance(wN); vec3 tl = tableLight(vWP); vec3 up = skyIrradiance(vec3(0.0, 1.0, 0.0));
        ${d?"vec3 baked = open * 0.42 + up * 0.50;":e==="objects"?"vec3 lmT = texture2D(uLmObj, vLm).rgb; vec3 baked = 3.14159265 * lmT * lmT * uLmRange.z;"+(g==="napkin"?" if (!gl_FrontFacing) baked = open * 0.30 + up * vec3(0.16, 0.14, 0.12) + SUN_E * SUN_DIR.y * uSun * windowLight(vWP) * vec3(0.045, 0.036, 0.027);":""):e==="table"?"vec3 baked = tl;":`
        float hi = clamp(vWP.y / 0.09, 0.0, 1.0); vec3 baked = open * mix(clamp(dot(tl, vec3(0.333)) / dot(up, vec3(0.333)), 0.0, 1.2), 1.0, hi * hi) + max(0.0, 0.5 - 0.5 * wN.y) * vec3(0.062, 0.026, 0.012) * (tl + SUN_E * SUN_DIR.y * uSun * windowLight(vWP)) * exp(-vWP.y * 7.0);`}
        vec3 gi = mix(open * 0.14, baked, uGI) + bounceFromCup(vWP, wN) * uGI; irradiance += gi * occl;
        float so = ${vo(f)} * occl * mix(1.0, clamp(pow(max(0.0, dot(baked, vec3(0.333)) / max(dot(open, vec3(0.333)), 0.05) * 1.1), 1.4), 0.08, 1.0), 0.90 * uGI);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * so;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * so;
        #endif
        ${l}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 cd = uCandle.xyz - vWP; float c2 = dot(cd, cd) + 0.0004; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.52, 0.16) * uCandle.w * max(0.0, 0.3 + 0.7 * dot(wN, cd * inversesqrt(c2))) / c2 * 0.31830989; }
${a}`)},s}var Ze=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},Ol=6.283185307179586,Qd=64,t0=-3.6,yr=.25,e0=`uniform sampler2D uEdge; float edgeAt(vec2 n) { int w = textureSize(uEdge, 0).x; float u = (atan(n.y, n.x) / ${Ze(Ol)} + 0.5) * float(w) - 0.5, i = floor(u); vec4 a = texelFetch(uEdge, ivec2((int(i) + w) % w, 0), 0), b = texelFetch(uEdge, ivec2((int(i) + 1 + w) % w, 0), 0); return mix(a.x - a.y, b.x - b.y, u - i) * 0.001; }`,i0=`uniform sampler2D uWetMap; vec4 wallFilm(vec2 d, float y) { vec2 n = vec2(textureSize(uWetMap, 0)), t = vec2(atan(d.y, d.x) / ${Ze(Ol)} + 0.5, (((y - ${Ze(Ut)}) * 1000.0 - ${Ze(t0)}) / ${Ze(yr)} + 1.0) / n.y); if (t.y < 1.6 / n.y || t.y > 1.0) return vec4(0); vec2 e = 1.0 / n, k = vec2(${Ze(Ol*Q.R*1e3)} / n.x, ${Ze(yr)}); vec4 a = textureLod(uWetMap, t, 0.0); return vec4(a.xy, (textureLod(uWetMap, vec2(fract(t.x + e.x), t.y), 0.0).x - textureLod(uWetMap, vec2(fract(t.x - e.x), t.y), 0.0).x) / (2.0 * k.x), (textureLod(uWetMap, t + vec2(0, e.y), 0.0).x - textureLod(uWetMap, t - vec2(0, e.y), 0.0).x) / (2.0 * k.y)); }`,Bl=class{constructor(t,e,i,n){this.g=t,this.map=t.pair(e,Qd,"rgba16",!0),this.sort={rest:1.9,low:1,high:2.75,dry:6e-4},this.p=t.program("wall-film",`${n} uniform sampler2D uW, uSlope, uC; uniform vec4 uLine; uniform float uDt, uNu, uSt, uDry; out vec4 o; const int W = ${e}, K = ${Qd}; vec4 at(ivec2 c) { return texelFetch(uW, ivec2((c.x + W) % W, c.y), 0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float bumps(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
/** Flow down the wall: thickness times mean speed, in mm2/s, for a film h mm thick. Uneven glaze lets some places run ahead, which is how fingers start. */
float flow(ivec2 c, float h) { if (c.y >= K) return 0.0; float v = ${Ze(si)} * h * h * 1e-3 / (3.0 * uNu) * (0.35 + 1.3 * bumps(vec2(c) * vec2(0.45, 0.06))); return h * min(v, 0.45 * ${Ze(yr)} / uDt); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float a = (gl_FragCoord.x / float(W) - 0.5) * ${Ze(Ol)}; vec2 d = vec2(cos(a), sin(a)); vec4 line = at(ivec2(c.x, 0)); float E = textureLod(uSlope, d * ${Ze(Q.R-.0016)} / ${Ze(.109)} + 0.5, 0.0).x * ${Ze(i*1e3)};
  if (c.y == 0) { float z = line.w < 0.5 ? E + uLine.x : line.x; z = mix(z, 0.5 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x), line.w < 0.5 ? 0.0 : 0.12); float r = z - E; r += (uLine.x - r) * min(1.0, uDt * 0.7); r = clamp(r, uLine.y, uLine.z); z = min(E + r, 11.8); o = vec4(z, min(E, z), mix(line.z, line.w < 0.5 ? 0.0 : (z - line.x) / uDt, 0.5), 1); return; }
  float y = (float(c.y) - 0.5) * ${Ze(yr)} + ${Ze(t0)}; vec4 w = at(c); if (y < line.x) { float U = clamp(-line.z * 0.001, 0.003, 0.6); o = vec4(min(0.94 * 1000.0 * sqrt(uSt / ${Ze(si)}) * pow(uNu * U / uSt, 0.6667), 0.45), dyeAt(uC, d * ${Ze(Q.R*.95)}, 0.0004).x, 0, 0); return; }
  vec4 up = c.y + 1 < K ? at(c + ivec2(0, 1)) : vec4(0); float in_ = flow(c + ivec2(0, 1), up.x) * uDt / ${Ze(yr)}, out_ = flow(c, w.x) * uDt / ${Ze(yr)}, h = w.x + in_ - out_; h += 0.02 * (at(c + ivec2(1, 0)).x + at(c - ivec2(1, 0)).x - 2.0 * w.x); o = vec4(max(0.0, h - uDry * uDt), h > 1e-6 ? ((w.x - out_) * w.y + in_ * up.y) / max(1e-6, w.x + in_ - out_) : 0.0, 0, 0); }`)}clear(){this.g.clear(this.map.r,this.map.w)}step(t,{slope:e,dye:i,nu:n,sigma:r,rho:o,uniforms:a}){let l=this.sort,c=this.map;this.g.run(this.p,c.w,{...a,uW:c.r,uSlope:e,uC:i,uLine:[l.rest,l.low,l.high,0],uDt:t,uNu:n,uSt:r/o,uDry:l.dry}),c.swap()}};var _1=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) { vec3 a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); vec3 x = cross(b, n), y = cross(n, a), T = x * c.x + y * d.x, B = x * c.y + y * d.y; float s = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return mat3(T * s, B * s, n); }`,Hl=`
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
}`,Vl="sunTint = glassTint(vWP) * glassLight(vWP); if (uUnderOn > 0.0 && max(abs(vWP.x), abs(vWP.z)) < 0.159) sunTint = max(sunTint + uUnderOn * uCaustics * uPhotonTint * textureLod(uUnder, vWP.xz / 0.32 + 0.5, 0.0).r, 0.0);";function n0(s,t){let e={},i=c=>new Yr(c),n={uPhotons:{value:t.photons},uPhotonOn:{value:new _t(1,0,0,0)},uJugAt:{value:new At},uPhotonTint:{value:new N(1,1,1)},uUnder:{value:null},uUnderOn:{value:0}};e.photons=n;let r=e.wet={uWetMap:{value:null},uWetColor:{value:new N(1,1,1)},uWetMilk:{value:new _t(0,0,0,0)}},o={uMark:{value:t.mark}},a=`
    { vec3 q = vLP; vec2 c = cells(q * 760.0), c2 = cells(q * 330.0 + 5.0); float speck = (1.0 - smoothstep(0.16, 0.30, c.x)) * step(0.80, c.y) * 0.75 + (1.0 - smoothstep(0.12, 0.26, c2.x)) * step(0.90, c2.y);
      float pool = fbm(q * 95.0); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.965, 0.955, 0.93), pool * uProc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc);
      roughnessFactor = mix(roughnessFactor, 0.10 + 0.09 * pool, uProc); wN = wavy(wN, q, 150.0, 0.000085 * uProc * uNormals); wN = wavy(wN, q, 420.0, 0.000014 * uProc * uNormals); }`;e.cup=Wi(i({name:"cup",color:new Nt(.8,.775,.73),roughness:.13}),s,{lm:"objects",uniforms:{...r,...o},pars:i0+"uniform vec3 uWetColor; uniform vec4 uWetMilk; uniform sampler2D uMark; float edge;",detail:`${a}
      float y = vWP.y, rr = length(vWP.xz); edge = smoothstep(${(Be-.0022).toFixed(4)}, ${(Be+.0012).toFixed(4)}, y + 0.0009 * (fbm(vLP * 160.0) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), edge * 0.80 * uProc); // iron-rich glaze breaks brown where it runs thin
      vec2 mc = vec2(atan(abs(vLP.x), vLP.z) * 0.056 / 0.082, y / 0.0205), mx = dFdx(mc), my = dFdy(mc); float raw = 1.0 - smoothstep(0.0098, 0.0106, y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.385, 0.27), raw); roughnessFactor = mix(roughnessFactor, 0.82, raw);
      if (rr > ${(Q.RIM_R-.004).toFixed(4)} * smoothstep(0.012, 0.05, y) && dot(wN.xz, vWP.xz) > 0.0) { // the equation, printed under the glaze on the outside
        float a = atan(vWP.x, vWP.z) - 0.02; vec2 m = vec2(a * 0.056 / 0.082 + 0.5, (y - 0.0425) / 0.0205 + 0.5); if (min(m.x, m.y) > 0.0 && max(m.x, m.y) < 1.0) { float ink = 0.72 * textureGrad(uMark, m, mx, my).r + 0.28 * textureGrad(uMark, m, mx + vec2(0.006, 0.0), my + vec2(0.0, 0.024)).r, thin = fbm(vLP * 105.0 + 2.0), rub = fbm(vLP * 420.0 + 8.0); ink = clamp(ink * (0.86 + 0.40 * thin) - 0.30 * smoothstep(0.60, 0.80, rub) * uProc, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.46, 0.55, 0.74), vec3(0.075, 0.115, 0.24), ink), smoothstep(0.0, 0.35, ink) * uDecals); } /* cobalt under the glaze: it bled a little in the kiln, took unevenly, and has pinholes */ }
      if (length(vLP.xz) < ${(Q.RIM_R+2e-4).toFixed(4)} && y > ${(Ut-.004).toFixed(4)} && y < ${Be.toFixed(4)}) { vec4 f = wallFilm(vLP.xz, y); float w = smoothstep(0.0003, 0.0025, f.x), t = uWetMilk.w / max(0.001, 1.0 - uWetMilk.w) * f.x * 20.0; vec3 bare = diffuseColor.rgb * pow(uWetColor, vec3(f.x * 87.0)); diffuseColor.rgb = mix(bare, uWetMilk.rgb, t / (1.0 + t)); roughnessFactor = mix(roughnessFactor, 0.035, w); vec2 o = normalize(vLP.xz); wN = normalize(wN - clamp(f.z, -0.5, 0.5) * vec3(-o.y, 0.0, o.x) - clamp(f.w, -0.5, 0.5) * vec3(0.0, 1.0, 0.0)); } // the film left by the drink: glossy, tinted by its thickness, and lens-like at its lower edge`,after:`{ float up = vWP.y - ${Ut.toFixed(4)}, rr = length(vLP.xz); if (up > -0.002 && dot(wN.xz, vLP.xz) < 0.0 && rr < ${(Q.RIM_R+2e-4).toFixed(4)}) { up = max(up, 0.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.31830989 * uBounce.rgb / 3.4 * 0.5 * (1.0 - up / sqrt(up * up + ${(4*Q.R*Q.R).toFixed(5)})) * (SUN_E * SUN_DIR.y * uSun * 0.8 + skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.6) * uGI; } /* a milky drink lights the wall above it */
    }`,key:"cup"}),e.saucer=Wi(i({name:"saucer",color:new Nt(.8,.775,.73),roughness:.13}),s,{lm:"objects",uniforms:{...n,uC:{value:t.walnutColor},uD:{value:t.walnutDetail}},pars:Hl+"uniform sampler2D uC, uD;",light:Vl,detail:`if (uDish.w > 0.5) { mat2 turn = mat2(0.469, 0.883, -0.883, 0.469); vec2 uv = turn * vLP.xz / 0.60 + vec2(0.37, 0.61); vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; float r = length(vLP.xz), cut = fbm(vec3(r * 1400.0, 3.0, 7.0)) /* what the turning tool left */; diffuseColor.rgb = c * uDish.rgb * 2.2 * mix(1.0, 0.86 + 0.28 * cut, uProc); vec2 n = (d.xy * 2.0 - 1.0) * 0.45 * uNormals * max(0.0, wN.y); n = n * turn; wN = normalize(wN + vec3(n.x, 0.0, n.y)); roughnessFactor = mix(0.48, d.z, 0.45) + 0.05 * (cut - 0.5) * uProc; } else { ${a} float r = length(vLP.xz), e = smoothstep(0.0786, 0.0806, r + 0.0008 * (fbm(vLP * 160.0) - 0.5)); if (uDish.w > 0.1) { /* one dark, matt glaze: a little uneven, and thinner over the edge */ vec2 q = vLP.xz / max(r, 1e-4); e = smoothstep(0.0768, 0.0802, r + 0.0022 * (fbm(vec3(q * 9.0, r * 60.0)) - 0.5) + 0.0010 * (fbm(vLP * 420.0) - 0.5)); diffuseColor.rgb = uDish.rgb * (1.0 + uProc * (0.24 * (fbm(vLP * 46.0) - 0.5) + 0.30 * (fbm(vLP * 420.0) - 0.5))); roughnessFactor = 0.47 + 0.08 * uProc * (fbm(vLP * 90.0 + 4.0) - 0.5); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.115, 0.085), e * 0.4 * uProc); } else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), e * 0.8 * uProc); }`,specular:"if (uDish.w > 0.5) { vec3 r = reflect(-wV, wN), d = vec3(0.0, 0.048, 0.0) - vWP; float l = length(d); radiance *= (1.0 - 0.8 * smoothstep(-0.30, 0.30, 0.056 / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0))))) * mix(0.42, 1.0, 1.0 - smoothstep(0.26, 0.52, dot(wN, wV))); } /* wood mirrors the room like the table does: less where the cup stands in the way */",key:"saucer"}),e.drops={uDrops:{value:Array.from({length:12},()=>new _t)},uDropTint:{value:Array.from({length:12},()=>new _t)}},e.tableMirror={uTableMirror:{value:null},uTableMirrorOn:{value:0}},e.table=Wi(i({name:"table",color:16777215,roughness:.5,clearcoat:.38,clearcoatRoughness:.17}),s,{lm:"table",uniforms:{uC:{value:t.walnutColor},uD:{value:t.walnutDetail},...n,...e.drops,...e.tableMirror},pars:Hl+"uniform sampler2D uC, uD, uTableMirror; uniform float uTableMirrorOn; uniform vec4 uDrops[12], uDropTint[12]; float coatR;",light:Vl,detail:`{ vec3 c = texture2D(uC, vUv0).rgb, d = texture2D(uD, vUv0).rgb; diffuseColor.rgb = c * vec3(0.34, 0.25, 0.19); vec2 n = (d.xy * 2.0 - 1.0) * 0.7 * uNormals; if (vWN.y > 0.7) wN = normalize(vec3(n.x, 1.0, -n.y)); roughnessFactor = d.z; coatR = 0.17 + 0.10 * fbm(vec3(vWP.xz * 26.0, 2.0)) * uProc;
      // old coffee ring, a second faint one, and fresh drops
      if (vWN.y > 0.7) {
        vec2 p = vWP.xz; float st = 0.0; for (int i = 0; i < 2; i++) { vec2 o = i == 0 ? vec2(0.170, 0.232) : vec2(0.205, 0.214); float R = i == 0 ? 0.0310 : 0.0302, a = atan(p.y - o.y, p.x - o.x), r = length(p - o) + 0.0006 * (vnoise(vec3(p * 900.0, 1.0)) - 0.5) + 0.0010 * sin(a * 2.0 + float(i)); float gap = smoothstep(0.25, 0.55, vnoise(vec3(cos(a) * 1.7, sin(a) * 1.7, float(i) * 5.0 + 2.0)));
          float ring = exp(-pow(abs(r - R) / 0.00085, 2.0)) + 0.35 * exp(-pow(abs(r - R + 0.0022) / 0.0022, 2.0)) + 0.55 * exp(-pow(abs(r - R - 0.0010) / 0.00035, 2.0)); st += ring * gap * (i == 0 ? 0.80 : 0.45); }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.25, 0.15), clamp(st, 0.0, 1.0) * uDecals); coatR += 0.18 * clamp(st, 0.0, 1.0) * uDecals;
        for (int i = 0; i < 12; i++) { vec4 q = uDrops[i]; if (q.w <= 0.0) continue; vec2 e = p - q.xy; float a = atan(e.y, e.x), r = length(e) * (1.0 + 0.07 * sin(a * 3.0 + q.x * 900.0) + 0.04 * sin(a * 5.0 + q.y * 700.0)) / q.z; if (r > 1.3) continue; float in_ = (1.0 - smoothstep(0.94, 1.0, r)) * q.w * uDecals; float th = 1.0 - exp(-2.2 * uDropTint[i].w * sqrt(max(0.0, 1.0 - r * r)) - 0.6 * smoothstep(0.75, 0.98, r));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.55, uDropTint[i].rgb, th), in_); roughnessFactor = mix(roughnessFactor, 0.05, in_); coatR = mix(coatR, 0.03, in_); vec2 dn = e / q.z * pow(clamp(r, 0.0, 1.0), 3.0) * 0.75; wN = normalize(mix(wN, normalize(vec3(dn.x, 1.0, dn.y)), in_)); occl *= 1.0 - 0.35 * (1.0 - smoothstep(1.0, 1.25, r)) * smoothstep(0.93, 1.0, r) * q.w; }
      } }`,specular:`material.clearcoatRoughness = clamp(coatR, 0.03, 0.6); if (uTableMirrorOn > 0.5 && vWN.y > 0.7) { vec2 su = gl_FragCoord.xy * uTexel; vec2 to = normalize(wV.xz + 1e-6); vec4 mr = textureLod(uTableMirror, vec2(1.0 - su.x, su.y) - vec2(dot(wN.xz, vec2(to.y, -to.x)), dot(wN.xz, to)) * 0.10, coatR * 13.0); clearcoatRadiance = mix(clearcoatRadiance, mr.rgb / max(mr.a, 1e-3), clamp(mr.a, 0.0, 1.0)); vec2 mu = vec2(1.0 - su.x, su.y); vec4 wide = vec4(0.0); for (int i = -1; i <= 1; i++) wide += textureLod(uTableMirror, mu + vec2(0.0, float(i) * 0.055), 4.6) / 3.0; radiance = mix(radiance, wide.rgb / max(wide.a, 1e-3), clamp(wide.a * 1.25, 0.0, 1.0)); }
      else if (vWN.y > 0.7) { vec3 r = reflect(-wV, vec3(0.0, 1.0, 0.0)); float open_ = 1.0; for (int i = 0; i < 3; i++) { vec4 b = i == 0 ? vec4(0.0, 0.048, 0.0, 0.056) : i == 1 ? vec4(uJugAt.x, 0.040, uJugAt.y, 0.036) : vec4(-0.150, 0.130, -0.200, 0.075); vec3 d = b.xyz - vWP; float l = length(d); open_ *= 1.0 - smoothstep(-0.30, 0.30, b.w / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0)))) * 0.92; } radiance *= open_; clearcoatRadiance *= open_; } if (vWN.y > 0.7) radiance *= mix(0.42, 1.0, 1.0 - smoothstep(0.26, 0.52, dot(wN, wV)));`,key:"table"}),e.napkin=Wi(i({name:"napkin",color:16777215,roughness:.9,side:Le,sheen:.35,sheenRoughness:.6,sheenColor:new Nt(.9,.86,.78)}),s,{lm:"objects",uniforms:{uC:{value:t.linenColor},uD:{value:t.linenDetail},...n},light:Vl,pars:Hl+_1+"uniform sampler2D uC, uD;",detail:`{ vec2 uv = vUv0 * 1.55; vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; diffuseColor.rgb = c * vec3(2.12, 1.32, 0.73); vec2 e = min(vUv0, vec2(0.6383, 1.5089) - vUv0); float m = min(e.x, e.y); float stitch = (1.0 - smoothstep(0.0, 0.004, abs(m - 0.045))) * smoothstep(0.35, 0.55, abs(fract((e.x < e.y ? vUv0.y : vUv0.x) * 74.0) - 0.5)); // hem and its stitches
        diffuseColor.rgb *= 1.0 - 0.10 * (1.0 - smoothstep(0.043, 0.047, m)) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.20), stitch * 0.5 * uProc); vec2 n = (d.xy * 2.0 - 1.0) * uNormals; mat3 F = cotangent(wN, vWP, uv); wN = normalize(F * vec3(n, 1.0)); roughnessFactor = d.z; }`,after:"{ float b = max(0.0, dot(-wN, SUN_DIR)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * SUN_E * uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0) * b * 0.20 * uSSS * 0.31830989; }",key:"napkin"}),e.rodState={uDip:{value:0},uFilmTint:{value:new N(1,1,1)},uFilmMilk:{value:new _t(0,0,0,0)},uBeadTint:{value:new N(1,1,1)},uBeads:{value:new At(0,0)},uRodUp:{value:new N(0,1,0)}},e.rod=Wi(i({name:"rod",color:new Nt(.86,.63,.3),metalness:1,roughness:.2}),s,{lift:" + SUN_DIR * 0.0045",uniforms:e.rodState,pars:"uniform float uDip; uniform vec3 uFilmTint, uBeadTint, uRodUp; uniform vec4 uFilmMilk; uniform vec2 uBeads;"+iu,detail:`{ float a = fbm(vLP * vec3(240.0, 60.0, 240.0)), b = fbm(vLP * 900.0); float pat = smoothstep(0.42, 0.72, a) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.31, 0.14), pat * 0.55); roughnessFactor = 0.16 + 0.22 * pat + 0.08 * b * uProc; float w = 1.0 - smoothstep(uDip - 0.002, uDip + 0.001, vLP.y + 0.002 * vnoise(vLP * 700.0)), veil = w * uFilmMilk.w * (0.55 + 0.9 * fbm(vLP * vec3(320.0, 90.0, 320.0)));
      diffuseColor.rgb *= mix(vec3(1.0), uFilmTint, w); roughnessFactor = mix(roughnessFactor, 0.07, w); // the film that clings is a few hundredths of a millimetre thick: coffee only makes the brass shine, cream leaves a white veil on it
      if (w > 0.5 && uBeads.x > 0.0 && vLP.y > 0.0062) { // the rest runs together into beads that slide down and stop
        vec2 u = vec2(atan(vLP.z, vLP.x) * 0.95493, (vLP.y + uBeads.y) / 0.00199), c = floor(u), f = u - c; float id = h31(vec3(c, 3.0)); if (id < 0.42 * uBeads.x) { float r = 0.15 + 0.27 * h31(vec3(c, 7.0)); vec2 o = r + (1.0 - 2.0 * r) * vec2(h31(vec3(c, 11.0)), h31(vec3(c, 13.0))), d = (f - o) / r; float l = dot(d, d); if (l < 1.0) { vec3 n = normalize(vWN); wN = normalize(n * (0.55 + 0.45 * sqrt(1.0 - l)) + (cross(n, uRodUp) * d.x + uRodUp * d.y) * 0.75 * uNormals); roughnessFactor = 0.04; diffuseColor.rgb *= pow(uBeadTint, vec3(r * sqrt(1.0 - l) * 3.0)); veil = mix(veil, 1.0, step(0.01, uFilmMilk.w) * uFilmMilk.w); } } }
      diffuseColor.rgb = mix(diffuseColor.rgb, uFilmMilk.rgb, min(veil, 1.0)); metalnessFactor = 1.0 - min(veil, 1.0); roughnessFactor = max(roughnessFactor, min(0.45, 0.45 * length(fwidth(wN)))); }`,specular:`{ vec3 r = reflect(-wV, wN); float turn = 2.0 * length(fwidth(wN)); if (r.y < -0.005) { // brass mirrors what lies below it: the sunlit table, the saucer, the drink
        float t = vWP.y / -r.y; vec3 h = vWP + r * min(t, 1.5), a = vec3(0.115, 0.062, 0.034); vec2 c = (vWP + r * max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y)).xz; float fw = min(t, 0.5) * turn; a = mix(vec3(0.72, 0.69, 0.64), a, smoothstep(0.0805 - fw, 0.0806 + fw, length(h.xz))); h.xz = mix(vWP.xz, h.xz, smoothstep(0.030, 0.060, vWP.y)); // lying down, one pixel of the thin rod mirrors a wide patch: use the light just below it, not at one far point
        vec3 g = a * 0.31830989 * (tableLight(h) + SUN_E * SUN_DIR.y * uSun * windowLight(h) * softShadow(h + vec3(0.0, 0.026, 0.0), vec3(0.0, 1.0, 0.0), 0.0)); if (vWP.y > 0.045) { float far = min(t, 1.5); vec4 seen = fromAbove((vWP + r * far).xz, far * (turn + 0.12 + material.roughness * 0.5)); g = mix(g, seen.rgb, seen.w * smoothstep(0.045, 0.060, vWP.y)); } // held up, it mirrors the table as it is
        float fc = min(max(0.0, (vWP.y - ${Ut.toFixed(4)}) / -r.y), 0.5) * turn + 1e-5, lc = length(c); if (vWP.y > ${Ut.toFixed(4)} && lc < ${Q.RIM_R.toFixed(4)} + fc) { // the cup below, blended over the width that one pixel mirrors
          vec3 q = vec3(c.x, ${Ut.toFixed(4)}, c.y), k = mix(uBounce.rgb / 3.4 + 0.02, vec3(0.72, 0.69, 0.64), smoothstep(${(Q.R-5e-4).toFixed(4)} - fc, ${Q.R.toFixed(4)} + fc, lc)); g = mix(k * 0.31830989 * (tableLight(q) + SUN_E * SUN_DIR.y * uSun * windowLight(q) * 0.7), g, smoothstep(${Q.RIM_R.toFixed(4)} - fc, ${Q.RIM_R.toFixed(4)} + fc, lc)); }
        radiance = mix(radiance, g, smoothstep(0.005, 0.10, -r.y)); } }`,key:"rod"});let l=(c,h,u="0.006")=>`{ float nl = dot(wN, SUN_DIR), wrap = max(0.0, (nl + 0.55) / 1.55); vec3 bleed = mix(vec3(max(0.0, nl)), vec3(wrap), vec3(${h})); reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * ${u}, SUN_DIR, 0.0) * max(vec3(0.0), bleed - max(0.0, nl)) * ${c} * uSSS * 0.31830989; }`;e.wax=Wi(i({name:"wax",color:new Nt(.9,.82,.66),roughness:.42,side:Le}),s,{lm:"objects",uniforms:{},detail:"if (length(vLP.xz - vec2(0.235, -0.215)) < 0.0013 && vLP.y > 0.0182) { diffuseColor.rgb = vec3(0.02); roughnessFactor = 1.0; }",after:l("0.9","1.0, 0.60, 0.32")+"{ vec3 q = vWP - vec3(0.235, 0.0215, -0.215); totalEmissiveRadiance += vec3(1.0, 0.42, 0.10) * uCandle.w * 170.0 * exp(-length(q) / 0.0085) * step(0.0014, length(q.xz)); }",key:"wax"}),e.bean=Wi(i({name:"bean",color:new Nt(.072,.031,.0135),roughness:.42,clearcoat:.34,clearcoatRoughness:.24}),s,{spec:.8,after:"reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * up * 0.55 * occl * uGI * 0.31830989;",uniforms:n,pars:Hl,light:Vl,detail:"{ float n = fbm(vLP * 1900.0), w = fbm(vLP * 620.0); diffuseColor.rgb *= 0.65 + 0.9 * w * uProc; float crease = vLP.y < 0.0 ? exp(-pow(abs(vLP.z - 0.00066 * sin(vLP.x * 550.0)) / 0.00042, 2.0)) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.115, 0.055), crease * 0.55); roughnessFactor = 0.36 + 0.30 * n; wN = bump(wN, n * 0.00016, uProc); occl = mix(0.72, 1.0, smoothstep(-0.0005, 0.0060, vWP.y + wN.y * 0.0018)) * (1.0 - 0.5 * crease); }",key:"bean"}),e.pot=Wi(i({name:"pot",color:new Nt(.36,.165,.095),roughness:.85}),s,{lm:"objects",detail:"{ vec3 q = vWP; float a = fbm(q * vec3(38.0, 24.0, 38.0)), b = fbm(q * 420.0); diffuseColor.rgb *= mix(1.0, 0.72 + 0.55 * a, uProc); float salt = smoothstep(0.50, 0.78, fbm(q * vec3(55.0, 90.0, 55.0) + 9.0)) * (1.0 - smoothstep(0.02, 0.10, q.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.52, 0.44), salt * 0.45 * uProc); wN = bump(wN, b * 0.00030 + 0.00012 * sin(q.y * 2600.0), uProc); }",key:"pot"}),e.soil=Wi(i({name:"soil",color:new Nt(.04,.025,.016),roughness:.95,specularIntensity:.12}),s,{lm:"objects",detail:"{ vec2 c = cells(vWP * 420.0); diffuseColor.rgb *= 0.6 + 1.4 * c.y; wN = bump(wN, (1.0 - c.x) * 0.0016, 1.0); }",key:"soil"}),e.stems=Wi(i({name:"stems",color:new Nt(.12,.19,.05),roughness:.6}),s,{detail:"diffuseColor.rgb = mix(vec3(0.15, 0.115, 0.055), diffuseColor.rgb, smoothstep(0.08, 0.13, vWP.y)); occl = smoothstep(0.070, 0.115, vWP.y) * 0.7 + 0.3;",key:"stems"}),e.leaf=Wi(i({name:"leaf",color:new Nt(.075,.19,.03),roughness:.4,side:Le}),s,{pars:"float leafThin;",detail:"{ vec2 u = vec2(vUv0.x, abs(vUv0.y * 2.0 - 1.0)); float mid = exp(-pow(u.y / 0.045, 2.0)), rib = pow(max(0.0, 0.5 + 0.5 * cos((u.x * 11.0 - u.y * 2.6) * 6.2832 * 0.55)), 14.0) * (1.0 - mid) * (1.0 - smoothstep(0.6, 1.0, u.y)); float vein = max(mid, rib * 0.65); diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.6 * fbm(vec3(vUv0 * 14.0, 1.0))), vec3(0.19, 0.29, 0.075), vein * 0.55); if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.21, 0.07), 0.5); diffuseColor.rgb *= 0.72; leafThin = 1.0 - 0.6 * vein; roughnessFactor = 0.36 + 0.2 * vein; wN = bump(wN, -vein * 0.00028 + 0.00010 * fbm(vec3(vUv0 * 70.0, 3.0)), 1.0); occl = 0.45 + 0.55 * smoothstep(0.085, 0.17, vWP.y); }",after:"{ float b = max(0.0, -dot(wN, SUN_DIR)); float lit_ = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0); reflectedLight.directDiffuse += vec3(0.26, 0.50, 0.040) * leafThin * SUN_E * lit_ * b * 0.32 * uSSS * 0.31830989; reflectedLight.indirectDiffuse += vec3(0.20, 0.36, 0.04) * skyIrradiance(-wN) * occl * 0.22 * uSSS * 0.31830989; }",key:"leaf"});for(let c of Object.keys(e))e[c].isMaterial&&(e[c].defaultAttributeValues={aBend:[0],color:[1,1,1],uv:[0,0],uv1:[0,0]});return e}var Ue=3,ri=.38,Gl=1-ri,Wl=(8*Gl**3+24*Gl*Gl*ri+6*Math.PI*Gl*ri**2+4/3*Math.PI*ri**3)/8,fu=1003,ql=917,s0=9.81,r0=334e3,o0=(s,t,e)=>Math.min(e,Math.max(t,s)),Ms=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],a0=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Ss=(s,t,e=1)=>{let i=[e*s[0],e*s[1],e*s[2]],n=Ms(i,t).map(o=>2*o),r=Ms(i,n);return[t[0]+s[3]*n[0]+r[0],t[1]+s[3]*n[1]+r[1],t[2]+s[3]*n[2]+r[2]]};function l0(s,t,e){let i=t*(1-ri),n=s.map(l=>Math.abs(l)-i),r=n.map(l=>Math.max(l,0)),o=Math.hypot(...r);if(o>1e-9){for(let l=0;l<3;l++)e[l]=r[l]/o*Math.sign(s[l]||1);return o-t*ri}let a=n[0]>n[1]?n[0]>n[2]?0:2:n[1]>n[2]?1:2;return e[0]=e[1]=e[2]=0,e[a]=Math.sign(s[a]||1),n[a]-t*ri}var du=[];for(let s of[-1,0,1])for(let t of[-1,0,1])for(let e of[-1,0,1])Math.abs(s)+Math.abs(t)+Math.abs(e)>1&&du.push([s,t,e]);var c0=[];for(let s of[-1,0,1])for(let t of[-1,0,1])for(let e of[-1,0,1])c0.push([s*2/3,t*2/3,e*2/3]);var Xl=class{constructor(){this.b=[],this.knocks=[]}get n(){return this.b.length}serve(t=Math.random){this.b=Array.from({length:Ue},(e,i)=>{let n=2*Math.PI*(i+.35*t())/Ue+.9,r=.027+.003*t(),o=[t()-.5,2*t()-1,t()-.5,1],a=Math.hypot(...o);return{p:[r*Math.cos(n),Ut-.01,r*Math.sin(n)],v:[0,0,0],w:[0,0,0],q:o.map(l=>l/a),a:.013+.0012*(t()-.5)}});for(let e=0;e<240;e++)this._step(1/240,()=>w1,null,6);this.knocks.length=0}clear(){this.b.length=0}get mass(){return this.b.reduce((t,e)=>t+ql*8*e.a**3*Wl,0)}melt(t){let e=this.mass;if(!e||t<=0)return t;let i=t/r0;for(let n of this.b)n.a*=Math.cbrt(Math.max(0,1-i/e));return this.b=this.b.filter(n=>n.a>.002),Math.max(0,i-e)*r0}step(t,e,i){for(let n=0;n<4;n++)this._step(t/4,e,i&&{...i,a:i.a.map((r,o)=>r-i.v[o]*t*(3-n)/4)},0)}_step(t,e,i,n){for(let o of this.b){let a=8*o.a**3*Wl,l=ql*a,c=[0,0,0],h=[0,0,0],u=0;for(let v of c0){let g=Ss(o.q,v.map(E=>E*o.a)),p=o.p[0]+g[0],m=o.p[2]+g[2],y=e(p,m),S=Ut+y[2],x=o0((S-o.p[1]-g[1])/(o.a*.667)+.5,0,1);if(!x)continue;u+=x/27;let b=Ms(o.w,g),M=[y[0]-o.v[0]-b[0],(y[3]||0)-o.v[1]-b[1],y[1]-o.v[2]-b[2]],A=Math.hypot(...M),_=x/27*(.5*fu*1.05*4*o.a*o.a*A+.02+n*.01),T=[_*M[0],_*M[1]+x/27*fu*a*s0,_*M[2]],C=Ms(g,T);for(let E=0;E<3;E++)c[E]+=T[E],h[E]+=C[E]}c[1]-=l*s0;let f=1/(l+.5*fu*a*u),d=l*(2*o.a)**2/6*(1+.35*u);for(let v=0;v<3;v++)o.v[v]+=t*c[v]*f,o.w[v]=(o.w[v]+t*h[v]/d)*(1-t*(.8*u+n))}let r=this.b;for(let o of r){for(let m=0;m<3;m++)o.p[m]+=t*o.v[m];let[a,l,c]=o.w,[h,u,f,d]=o.q,v=t/2,g=[h+v*(a*d+l*f-c*u),u+v*(l*d+c*h-a*f),f+v*(c*d+a*u-l*h),d-v*(a*h+l*u+c*f)],p=Math.hypot(...g);o.q=g.map(m=>m/p)}for(let o=0;o<3;o++){for(let a=0;a<r.length;a++)for(let l=0;l<r.length;l++)a!==l&&Math.hypot(r[a].p[0]-r[l].p[0],r[a].p[1]-r[l].p[1],r[a].p[2]-r[l].p[2])<1.75*(r[a].a+r[l].a)&&this._meet(r[a],r[l]);if(i)for(let a of r)this._poke(a,i);for(let a of r)this._wall(a,.35)}for(let o of r)this._wall(o,1)}_push(t,e,i,n,r,o,a=.35){let l=r?.q?r:null,c=e.map((y,S)=>y-t.p[S]),h=l&&e.map((y,S)=>y-l.p[S]),u=(y,S)=>Ms(y.w,S).map((x,b)=>x+y.v[b]),f=u(t,c),d=l?u(l,h):r||[0,0,0],v=f.map((y,S)=>y-d[S]),g=a0(v,i),p=(y,S,x)=>{let b=ql*8*y.a**3*Wl,M=Ms(S,x);return 1.25/b*.65+a0(M,M)/(b*(2*y.a)**2/6*1.3)};if(g<0){let y=p(t,c,i)+(l?p(l,h,i):0),S=-(1+(g<-.05?.25:0))*g/y,x=v.map((T,C)=>T-g*i[C]),b=Math.hypot(...x),M=b>1e-6?Math.min(.04*S,b/y)/b:0,A=i.map((T,C)=>S*T-M*x[C]),_=(T,C,E)=>{let L=ql*8*T.a**3*Wl,F=Ms(C,A),I=L*(2*T.a)**2/6*1.3;for(let z=0;z<3;z++)T.v[z]+=E*A[z]/L*.8,T.w[z]+=E*F[z]/I};_(t,c,1),l&&_(l,h,-1),g<-.03&&o&&this.knocks.push({x:e[0],z:e[2],v:-g,on:o})}let m=a*Math.max(0,n-5e-5);for(let y=0;y<3;y++)t.p[y]+=(l?.5:1)*m*i[y],l&&(l.p[y]-=.5*m*i[y])}_meet(t,e){let i=t.a*(1-ri),n=[0,0,0],r=0,o,a;for(let l of du){let c=Ss(t.q,l.map(f=>f*i)),h=c.map((f,d)=>f+t.p[d]),u=l0(Ss(e.q,h.map((f,d)=>f-e.p[d]),-1),e.a,n)-t.a*ri;u<r&&(r=u,a=Ss(e.q,n),o=h.map((f,d)=>f-a[d]*t.a*ri))}r<0&&this._push(t,o,a,-r,e,"ice")}_poke(t,e){let i=[0,0,0],n=0,r,o;for(let a=0;a<12;a++){let l=a?.0035+.005*a:e.ball,c=a?e.r:e.ball,h=e.a.map((f,d)=>f+e.dir[d]*l),u=l0(Ss(t.q,h.map((f,d)=>f-t.p[d]),-1),t.a,i)-c;u<n&&(n=u,o=Ss(t.q,i).map(f=>-f),r=h.map((f,d)=>f+o[d]*c))}n<0&&this._push(t,r,o,Math.min(-n,.004)*1.8,e.v,"rod")}_wall(t,e){let i=t.a*(1-ri),n=t.a*ri;for(let r of du){let o=Ss(t.q,r.map(u=>u*i)),a=o.map((u,f)=>u+t.p[f]),l=Math.hypot(a[0],a[2]),c=a[1]-Q.FLOOR_Y,h=gi(o0(c,.001,Q.INNER_H))-n;l>h&&this._push(t,[a[0]*(1+n/l),a[1],a[2]*(1+n/l)],[-a[0]/l,0,-a[2]/l],l-h,null,"cup",e),c<n&&this._push(t,[a[0],a[1]-n,a[2]],[0,1,0],n-c,null,"cup",e)}}},w1=[0,0,0,0],_r=`uniform vec4 uIceAt[${Ue}], uIceQ[${Ue}]; uniform int uIceN; const float ICE_ROUND = ${ri.toFixed(3)};
vec3 iceIn(int i, vec3 v) { vec3 u = -uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
vec3 iceOut(int i, vec3 v) { vec3 u = uIceQ[i].xyz, t = 2.0 * cross(u, v); return v + uIceQ[i].w * t + cross(u, t); }
float iceBody(vec3 p) { vec3 q = abs(p) - 1.0 + ICE_ROUND; return length(max(q, vec3(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - ICE_ROUND; } // in units of half the width
float iceFar(int i, vec3 p) { return uIceAt[i].w * iceBody(iceIn(i, p - uIceAt[i].xyz) / uIceAt[i].w); }
/** Where a ray enters and leaves block i, as lengths along it. */
vec2 iceSpan(int i, vec3 p, vec3 d) { vec3 k = iceIn(i, d); k = 1.0 / (abs(k) + 1e-5) * vec3(k.x < 0.0 ? -1.0 : 1.0, k.y < 0.0 ? -1.0 : 1.0, k.z < 0.0 ? -1.0 : 1.0); vec3 m = -iceIn(i, p - uIceAt[i].xyz) * k, h = abs(k) * uIceAt[i].w * 0.965, a = m - h, b = m + h; float s = max(0.0003 /* a film of the drink in between, or the last pixel beside the ice looks into clear ice */, max(a.x, max(a.y, a.z))), e = min(b.x, min(b.y, b.z)); return e > s ? vec2(s, e) : vec2(0.0); }
`;var b1=`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`,h0=new WeakMap,$l=class{constructor(t){if(this.gl=t,this.vao=t.createVertexArray(),this.fbos=new Map,this.programs=[],this.textures=new Set,this.passes=0,!t.getExtension("EXT_color_buffer_float"))throw new Error("This device cannot render to float textures.");this.linear32=!!t.getExtension("OES_texture_float_linear"),this.F={r32:[t.R32F,t.RED,t.FLOAT,4],rg32:[t.RG32F,t.RG,t.FLOAT,8],rgba32:[t.RGBA32F,t.RGBA,t.FLOAT,16],r16:[t.R16F,t.RED,t.HALF_FLOAT,2],rg16:[t.RG16F,t.RG,t.HALF_FLOAT,4],rgba16:[t.RGBA16F,t.RGBA,t.HALF_FLOAT,8],rgba8:[t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,4]}}tex(t,e,i,n=!1,r=null){let o=this.gl,a=this.F[i],l=o.createTexture(),c=n&&(this.linear32||!i.endsWith("32"))?o.LINEAR:o.NEAREST;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,l),o.texStorage2D(o.TEXTURE_2D,1,a[0],t,e);for(let[u,f]of[[o.TEXTURE_MIN_FILTER,c],[o.TEXTURE_MAG_FILTER,c],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,u,f);r&&(o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_ALIGNMENT,1),o.texSubImage2D(o.TEXTURE_2D,0,0,0,t,e,a[1],a[2],r));let h={id:l,w:t,h:e,format:i,n:this.count=(this.count||0)+1,bytes:t*e*a[3]};return this.textures.add(h),h}pair(t,e,i,n){return{r:this.tex(t,e,i,n),w:this.tex(t,e,i,n),swap(){let r=this.r;this.r=this.w,this.w=r}}}get bytes(){let t=0;for(let e of this.textures)t+=e.bytes;return t}program(t,e,i){let n=[],r=e.replace(/(layout\(location = \d\) )?out vec4 (o\d?);/g,(a,l,c)=>(n.push(c),`${l||""}out vec4 ${c}_; vec4 ${c};`));r=r.replace("void main()","void body()")+`
void main() { body(); ${n.map(a=>`${a}_ = ${a};`).join(" ")} }`;let o={name:t,frag:r,vert:i};return this.programs.push(o),this._start(o),o}shared(t,e){let i=h0.get(this.gl)||new Map,n=i.get(e);if(h0.set(this.gl,i),n)return this.programs.push(n),n;let r=this.program(t,e);return r.shared=!0,i.set(e,r),r}_start(t){let e=this.gl,i=(r,o)=>{let a=e.createShader(r);return e.shaderSource(a,o),e.compileShader(a),a};this.vs||=i(e.VERTEX_SHADER,b1);let n=t.vert?i(e.VERTEX_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.vert):this.vs;t.fs=i(e.FRAGMENT_SHADER,`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`+t.frag),t.id=e.createProgram(),e.attachShader(t.id,n),e.attachShader(t.id,t.fs),e.linkProgram(t.id)}_finish(t){let e=this.gl;if(!e.getProgramParameter(t.id,e.LINK_STATUS))throw new Error(t.name+": "+(e.getShaderInfoLog(t.fs)||e.getProgramInfoLog(t.id)));e.useProgram(t.id),t.u={};let i=0,n=e.getProgramParameter(t.id,e.ACTIVE_UNIFORMS);for(let r=0;r<n;r++){let o=e.getActiveUniform(t.id,r),a=o.name.replace(/\[0\]$/,""),l=e.getUniformLocation(t.id,o.name),c={loc:l,type:o.type,size:o.size,unit:-1,last:null};o.type===e.SAMPLER_2D&&(c.unit=i,e.uniform1i(l,i++)),t.u[a]=c}t.ready=!0}begin(){let t=this.gl;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),t.bindVertexArray(this.vao),this.bound=[],this.cur=null,this.live=!0}end(){let t=this.gl;t.bindVertexArray(null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.live=!1,this.onEnd?.()}_fbo(t){let e=this.gl,i="";for(let o of t)i+=o.n+",";let n=this.fbos.get(i);if(n){e.bindFramebuffer(e.FRAMEBUFFER,n);return}if(n=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,n),t.forEach((o,a)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,o.id,0)),e.drawBuffers(t.map((o,a)=>e.COLOR_ATTACHMENT0+a)),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Incomplete framebuffer "+t.map(o=>o.format).join());this.fbos.set(i,n)}run(t,e,i,n){let r=this.gl;this._use(t,i);let o=Array.isArray(e)?e:[e],a=o[0];this._fbo(o),n?r.viewport(...n):r.viewport(0,0,a.w,a.h),n&&(r.enable(r.SCISSOR_TEST),r.scissor(...n)),r.drawArrays(r.TRIANGLES,0,3),n&&r.disable(r.SCISSOR_TEST),this.passes++}splat(t,e,i,n){let r=this.gl;this._use(t,i),this._fbo([e]),r.viewport(0,0,e.w,e.h),r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ONE),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,n),r.disable(r.BLEND),this.passes++}fill(t,e,i,n=0){let r=this.gl,o=this.F[t.format];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.id),this.bound[0]=t,r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_ALIGNMENT,1),r.texSubImage2D(r.TEXTURE_2D,0,0,n,t.w,i,o[1],o[2],e,0)}_use(t,e){let i=this.gl;t.ready?this.cur!==t&&(i.useProgram(t.id),this.cur=t):(this._finish(t),this.cur=t);for(let n in e){let r=t.u[n],o=e[n];if(r){if(r.unit>=0){this.bound[r.unit]!==o&&(i.activeTexture(i.TEXTURE0+r.unit),i.bindTexture(i.TEXTURE_2D,o.id),this.bound[r.unit]=o);continue}if(typeof o=="number"||typeof o=="boolean"){if(r.last===o)continue;r.last=o,r.type===i.FLOAT?i.uniform1f(r.loc,o):i.uniform1i(r.loc,o);continue}switch(r.type){case i.FLOAT:i.uniform1fv(r.loc,o);break;case i.FLOAT_VEC2:i.uniform2fv(r.loc,o);break;case i.FLOAT_VEC3:i.uniform3fv(r.loc,o);break;case i.FLOAT_VEC4:i.uniform4fv(r.loc,o);break;case i.INT_VEC2:i.uniform2iv(r.loc,o);break;case i.INT_VEC3:i.uniform3iv(r.loc,o);break;default:throw new Error(t.name+": uniform type of "+n)}}}}clear(...t){let e=this.gl;for(let i of t)this._fbo([i]),e.viewport(0,0,i.w,i.h),e.clearBufferfv(e.COLOR,0,[0,0,0,0])}read(t,e=0,i=0,n=t.w,r=t.h){let o=this.gl,a=new Float32Array(n*r*4);return this._fbo([t]),o.readPixels(e,i,n,r,o.RGBA,o.FLOAT,a),a}dispose(){let t=this.gl;for(let e of this.textures)t.deleteTexture(e.id);for(let e of this.fbos.values())t.deleteFramebuffer(e);for(let e of this.programs)e.shared||(t.deleteProgram(e.id),t.deleteShader(e.fs));t.deleteShader(this.vs),t.deleteVertexArray(this.vao),this.textures.clear(),this.fbos.clear()}};var Es=Math.PI;function S1(s){if(s<1e-9)return Math.sqrt(s);let t=1+s/2-Math.sqrt(s+s*s/4),e=0;for(let i=0;i<8;i++){let n=(i+.5)/8,r=1/(1+n*(1-t+s));e+=s*r*(n+.5+t/(1-t))}return e/8}var M1=s=>{let t=1+s/2-Math.sqrt(s+s*s/4);return s*(.5+t/(1-t))};function E1(s,t,{h:e,dt:i,g:n,st:r,nu:o,bulk:a=2,film:l,lim:c=.5}){let h=Math.hypot(s,t);if(h<1e-6)return[1,1,0];let u=4*(Math.sin(s/2)**2+Math.sin(t/2)**2),f=h/e,d=Math.sqrt(n*f+r*f*f*f),v=d*i/2,g=S1(u),p=Math.max(1,M1(u)/g),m=a*o*f*f+l*f*Math.sqrt(o*d)/(2*Math.SQRT2),y=Math.max(0,(h-.45*Es)/(.55*Es)),S=Math.min(m+.12/i*y*y,.2/i/p),x=Math.asin(Math.sqrt(c*(1-S*i*p)/p)),b=.6*x,M=v<b?v:b+(x-b)*Math.tanh((v-b)/(x-b)),A=h/g*(Math.sin(M)/v)**2;return[A,A*h*h/u,2*S*e/g]}function u0(s,t=4){let e=[];for(let d=0;d<=t;d++)for(let v=0;v<=d;v++)e.push([d,v]);let i=e.length,n=24,r=[],o=[[],[],[]],a=[],l=(d,v)=>e.map(([g,p])=>{let m=(y,S)=>(y?2*Math.cos(y*d):1)*(S?2*Math.cos(S*v):1);return g===p?m(g,p):m(g,p)+m(p,g)}),c=[];for(let d=0;d<=n;d++)for(let v=0;v<=d;v++)c.push([Es*d/n,Es*v/n,d===v?.5:1]);for(let d of[106,80,60,45,35,28])for(let v of[0,.2,.4,.6,.785]){let g=2*Es*s.h/(d/1e3);g<.6&&c.push([g*Math.cos(v),g*Math.sin(v),1])}for(let[d,v,g]of c){let p=Math.hypot(d,v),m=E1(d,v,s);r.push(l(d,v));for(let y=0;y<3;y++)o[y].push(m[y]);a.push([g*(p<1e-6?400:1)/(.02+(p/Es)**2),g*(p<1e-6?400:1)/(.02+(p/Es)**2),p<1e-6?0:g/(m[2]*m[2]+1e-8)])}let h=(d,v)=>{let g=Array.from({length:i},()=>new Float64Array(i+1));for(let p=0;p<r.length;p++)for(let m=0;m<i;m++){let y=a[p][v]*r[p][m];for(let S=0;S<i;S++)g[m][S]+=y*r[p][S];g[m][i]+=y*d[p]}for(let p=0;p<i;p++){g[p][p]*=1+1e-10;let m=p;for(let y=p+1;y<i;y++)Math.abs(g[y][p])>Math.abs(g[m][p])&&(m=y);[g[p],g[m]]=[g[m],g[p]];for(let y=0;y<i;y++)if(y!==p){let S=g[y][p]/g[p][p];for(let x=p;x<=i;x++)g[y][x]-=S*g[p][x]}}return g.map((p,m)=>p[i]/p[m])},u=o.map(h),f=new Float32Array(i*3);for(let d=0;d<i;d++)for(let v=0;v<3;v++)f[d*3+v]=u[v][d];return{r:t,taps:e,w:f,at:(d,v)=>{let g=l(d,v);return[0,1,2].map(p=>g.reduce((m,y,S)=>m+y*u[p][S],0))}}}var go=9.81,T1=(s,t,e)=>Math.min(e,Math.max(t,s)),d0={lite:{N:48,M:32,dt:1/60},low:{N:64,M:40,dt:1/120},medium:{N:96,M:64,dt:1/180},high:{N:128,M:80,dt:1/240},ultra:{N:128,M:80,dt:1/240}},jl=(s,t,e=2)=>{let i=[0];for(;i.length<s;){let n=i.length;i=i.flatMap(r=>[r,2*n-1-r])}return i.filter(n=>n<s).map(n=>1/((t+e)/2+(e-t)/2*Math.cos(Math.PI*(n+.5)/s)))},A1=jl(16,.02),R1=jl(2,1/3).reverse(),C1=jl(2,1/3),ce=.0545,Ts=`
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
`,pu=`
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
`,wr=`
uniform vec4 uA[2], uB[2]; uniform vec3 uVA[2], uVB[2]; // two capsules that push liquid: the rod, and the stream where it enters. Cells and m/s. uA.w: radius, uB.w: radius of the ball at the lower end (0: nothing there)
float capsule(int i, vec3 p, out float s, out vec3 n) { vec3 a = uA[i].xyz, b = uB[i].xyz - a, q = p - a; float o = length(q); s = clamp(dot(q, b) / dot(b, b), 0.0, 1.0); vec3 e = q - s * b; float l = length(e) - uA[i].w; if (o - uB[i].w < l) { n = q / max(o, 1e-4); return o - uB[i].w; } n = e / max(l + uA[i].w, 1e-4); return l; }
/** Part of a face (normal along axis k) that capsule i covers, and the capsule's speed there. */
bool by[2] = bool[2](true, true); /* is this cell close enough to capsule i to touch it? near_ finds out once for all faces of a cell */ void near_(ivec3 c) { for (int i = 0; i < 2; i++) { float s; vec3 n; by[i] = uB[i].w >= 0.5 && capsule(i, vec3(c) + 0.5, s, n) < 1.51; } }
float covered(int i, vec3 p, int k, out float v) { v = 0.0; if (!by[i] || uB[i].w < 0.5) return 0.0; float s; vec3 n; float d = capsule(i, p, s, n); if (d > 1.0) return 0.0; v = mix(uVA[i][k], uVB[i][k], s); vec3 m = abs(n); m[k] = 0.0; return clamp(0.5 - d / max(m.x + m.y + m.z, 0.4), 0.0, 1.0); }
const vec3 AX[3] = vec3[3](vec3(1, 0, 0), vec3(0, 1, 0), vec3(0, 0, 1)); const ivec3 IX[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1));
vec3 facePos(ivec3 c, int k) { return vec3(c) + 0.5 - 0.5 * AX[k]; }
/** Open part of the lower face k of cell c for liquid, and in f what the capsules carry through it. */
float open_(sampler2D wall, ivec3 c, int k, out float f) { float w = texelFetch(wall, at(c), 0)[k], v0, v1; if (w <= 0.0) { f = 0.0; return 0.0; } vec3 p = facePos(c, k); float a = covered(0, p, k, v0), b = covered(1, p, k, v1) * (1.0 - a); float g = 1.0 - a - b; if (g < 0.06 && a + b > 0.0) { a /= 1.0 - g; b /= 1.0 - g; g = 0.0; } f = w * (a * v0 + b * v1); return w * g; }
`,br=`
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
vec4 flat_(sampler2D t, vec2 xz, int y) { y = clamp(y, 0, M - 1); return textureLod(t, (clamp(xz, vec2(0.5), vec2(float(N) - 0.5)) + float(N) * vec2(y & 7, y >> 3)) / vec2(float(N * 8), float(N * ((M + 7) / 8))), 0.0); }
/** The same as vel() at the middle of the lower face k of cell c, where most look-ups fall on grid points. own: the velocities kept in cell c. */
vec3 velFace(sampler2D t, ivec3 c, int k, vec3 own) { vec2 p = vec2(c.xz); if (k == 0) return vec3(own.x, 0.5 * (flat_(t, p + vec2(0, 0.5), c.y).y + flat_(t, p + vec2(0, 0.5), c.y + 1).y), flat_(t, p + vec2(0, 1), c.y).z); if (k == 2) return vec3(flat_(t, p + vec2(1, 0), c.y).x, 0.5 * (flat_(t, p + vec2(0.5, 0), c.y).y + flat_(t, p + vec2(0.5, 0), c.y + 1).y), own.z); return vec3(0.5 * (flat_(t, p + vec2(1, 0.5), c.y - 1).x + flat_(t, p + vec2(1, 0.5), c.y).x), own.y, 0.5 * (flat_(t, p + vec2(0.5, 1), c.y - 1).z + flat_(t, p + vec2(0.5, 1), c.y).z)); }
`,f0=`
bool wet(ivec3 c, float E) { return float(c.y) + 0.5 < E; }
const float NEAR = 0.04;
`,Yl=class{constructor(t,e){let i=this.o={shape:"cup",cycles:2,precise:!0,fine:2,...e},{N:n,M:r}=i;this.g=t,this.N=n,this.M=r,this.dt=i.dt,this.h=2*ce/n;let o=i.cup;this.Y0=o.floorY-(1+(i.sub??0))*this.h,this.rest=this.E0=(o.floorY+o.depth-this.Y0)/this.h,this.levels=[];for(let c=n,h=r;this.levels.push({N:c,M:h,w:c*8,h:c*Math.ceil(h/8)}),!(c%2||h%2||c<=8);c/=2,h/=2);let a=this.levels[0],l=i.precise&&t.linear32?"rgba32":"rgba16";this.wall=t.tex(a.w,a.h,"rgba16"),this.vel=t.pair(a.w,a.h,l,!0),this.tmp=t.tex(a.w,a.h,l,!0),this.gain=t.tex(a.w,a.h,l,!0),this.vel16=t.tex(a.w,a.h,"rgba16",!0),this.way=t.tex(a.w,a.h,"rgba16"),this.way2=t.tex(a.w,a.h,"rgba16");for(let c of this.levels)c.phi=t.pair(c.w,c.h,c===a?"r32":"rg32"),c.rhs=t.tex(c.w,c.h,"r32"),c.coef=t.tex(c.w,c.h,"rgba16");this.none=t.tex(a.w,a.h,"rgba8"),this.height=t.pair(n,n,"rgba32"),this.surf=t.tex(n,n,"rgba32",!0),this.filtered=t.tex(n,n,"rgba32"),this.push=t.tex(n,n,"r32"),this.flux=t.tex(n,n,"rgba32"),this.column=t.tex(n,n,"rgba32"),this.sums=[];for(let c=n;c>1;)c=Math.ceil(c/4),this.sums.push(t.tex(c,c,"rg32"));this.A=new Float32Array(8),this.B=new Float32Array(8),this.VA=new Float32Array(6),this.VB=new Float32Array(6),this.shake=[0,0,0],this.hits=[],this.dug=[],this.time=0,this.dropTex=t.tex(se.points,se.frames*se.hits,"rgba32"),this.films=Ti,this.shown=[],this.broke=[],this.uHits={uDropT:this.dropTex,uHit:new Float32Array(4*se.hits),uHit2:new Float32Array(4*se.hits),uHit3:new Float32Array(4*se.hits)},this.drops=[],this.clock=0,this.volume=0,this.steps=0,this.setLiquid(i.liquid||{rho:978,nu:42e-8,sigma:.052},i.film??1),this._programs(),i.lazy||this.reset()}setLiquid(t,e=1){this.liquid=t,this.film=e;let i=n=>u0({h:this.h,dt:n,g:go,st:t.sigma/t.rho,nu:t.nu,bulk:1,film:e,lim:this.o.lim??.5});this.filter=i(this.dt),this.filterFine=i(this.dt/this.o.fine)}_programs(){let{N:t,M:e,h:i,Y0:n,o:r}=this,o=this.g,a=r.cup,l=m=>{let y=String(m);return/[.e]/.test(y)?y:y+".0"},c=`const int N = ${t}, M = ${e}; const float H = ${l(i)}, Y0 = ${l(n)}, X0 = ${l(-ce)};
${pu}`,h=`uniform int uN, uM;
#define N uN
#define M uM
${pu}`,u=this.p={},f=`uniform int uN, uM; uniform float uH, uY0;
#define N uN
#define M uM
#define H uH
#define Y0 uY0
const float X0 = ${l(-ce)};
${pu}`;this.size={uN:t,uM:e,uH:i,uY0:n};let d=[];if(r.shape==="cylinder")d.push([0,0],[a.R,0],[a.R,1]);else{for(let y=0;y<=28;y++){let S=a.RIM_R*.93*y/28,x=0,b=a.INNER_H;for(let M=0;M<50;M++){let A=(x+b)/2;a.innerRadius(A)<S?x=A:b=A}d.push([S,x])}let m=d[28][1];for(let y=1;y<=18;y++){let S=m+(a.INNER_H-m)*y/18;d.push([a.innerRadius(S),S])}d.push([a.RIM_R,1])}u.wall=o.program("wall",`${c}
const int K = ${d.length}; const vec2 Q[K] = vec2[K](${d.map(m=>`vec2(${l(m[0])}, ${l(m[1])})`).join(", ")});
out vec4 o; float sd(vec3 p, out vec3 n) { vec2 q = vec2(length(p.xz), p.y - ${l(a.floorY)}); float best = 1e9, side = 1.0; vec2 m = vec2(0); for (int i = 0; i < K - 1; i++) { vec2 a = Q[i], b = Q[i + 1] - a, w = q - a; float t = clamp(dot(w, b) / dot(b, b), 0.0, 1.0); vec2 e = w - t * b; float d = dot(e, e); if (d < best) { best = d; m = e; side = b.x * w.y - b.y * w.x > 0.0 ? -1.0 : 1.0; } } float d = sqrt(best); m = d > 1e-7 ? m / d * side : vec2(0, -1); n = vec3(q.x > 1e-6 ? p.xz / q.x * m.x : vec2(0), m.y).xzy; return side * d / H; }
float part(vec3 p, int k) { vec3 n; float d = sd(p, n); vec3 m = abs(n); m[k] = 0.0; float f = clamp(0.5 - d / max(m.x + m.y + m.z, 0.15), 0.0, 1.0); return f < 0.03 ? 0.0 : f; }
void main() { ivec3 c = cell(); vec3 p = vec3(X0, Y0, X0) + (vec3(c) + 0.5) * H, n; if (c.y >= M) { o = vec4(0, 0, 0, 9); return; } float e = 0.5 * H; o = vec4(c.x == 0 ? 0.0 : part(p - vec3(e, 0, 0), 0), c.y == 0 ? 0.0 : part(p - vec3(0, e, 0), 1), c.z == 0 ? 0.0 : part(p - vec3(0, 0, e), 2), sd(p, n)); }`),u.surf=o.program("surf",`${c}${br}
uniform sampler2D uE, uV, uC; uniform vec4 uA[2], uB[2]; uniform float uE0; out vec4 o;
float bil(vec2 q) { q = clamp(q - 0.5, vec2(0), vec2(float(N) - 1.001)); ivec2 i = ivec2(q); vec2 f = q - vec2(i); float s = 0.0, w = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1), j = i + d; float a = (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * (texelFetch(uC, j, 0).x > ${l(r.cut??.72)} ? 1.0 : 1e-5); s += a * texelFetch(uE, j, 0).x; w += a; } return s / w; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec2 p = gl_FragCoord.xy; float E = texelFetch(uE, c, 0).x; vec4 C = texelFetch(uC, c, 0); float inside = min(texelFetch(uE, c, 0).z, 0.45);
  if (C.x < ${l(r.cut??.72)}) { vec2 r = p - 0.5 * float(N); float l = length(r), R = C.y; float m = min(2.0 * R - l, R - 1.0); vec2 q = 0.5 * float(N) + r / l * m; E = bil(q); vec3 u = vel(uV, vec3(q.x, E - 0.75, q.y)); float U = dot(u.xz, vec2(-r.y, r.x)) / l; E += (l - m) * min(1.0, U * U / (${l(go)} * R * H)); inside = 1.0; }
  for (int i = 0; i < 2; i++) if (uB[i].w > 0.5) { vec3 a = uA[i].xyz, b = uB[i].xyz - a; float t = clamp((E - a.y) / b.y, 0.0, 1.0); if (i == 0 && E < a.y) continue; vec2 m = (a + b * t).xz; float d = length(p - m), R = uA[i].w; if (d < R + 0.35) { float s = 0.0, w = 0.0; for (int k = 0; k < 12; k++) { float q = 6.2831853 * float(k) / 12.0; vec2 x = m + (R + 1.1) * vec2(cos(q), sin(q)); float z = 1.0 / (0.05 + dot(x - p, x - p)); z *= z; s += z * bil(x); w += z; } E = s / w; inside = 1.0; } }
  o = vec4(E, tri(uV, vec3(p.x, E + 0.5, p.y)).y, inside, texelFetch(uE, c, 0).y); }`);let v=this.filter.taps.map(([m,y],S)=>{let x=new Set;for(let[b,M]of[[m,y],[y,m]])for(let A of[1,-1])for(let _ of[1,-1])x.add((b*A||0)+","+(M*_||0));return`s += uW[${S}] * (${[...x].map(b=>`f(ivec2(${b}))`).join(" + ")});`}).join(`
`);u.filter=o.program("filter",`${c} uniform sampler2D uS; uniform vec3 uW[${this.filter.taps.length}]; uniform float uE0; out vec4 o; ivec2 c; vec3 f(ivec2 d) { vec2 t = texelFetch(uS, clamp(c + d, ivec2(0), ivec2(N - 1)), 0).xy; return vec3(t.x - uE0, t.x - uE0, t.y); }
void main() { c = ivec2(gl_FragCoord.xy); vec3 s = vec3(0);
${v}
 o = vec4(s, 0); }`),u.push=o.program("push",`${c} uniform sampler2D uF; uniform float uSt, uDt; out vec4 o; float e(ivec2 c) { return texelFetch(uF, clamp(c, ivec2(0), ivec2(N - 1)), 0).y; }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec3 f = texelFetch(uF, c, 0).xyz; float a[9]; for (int k = 0; k < 9; k++) a[k] = e(c + ivec2(k % 3 - 1, k / 3 - 1));
  vec4 g = vec4(a[5] - a[4], a[4] - a[3], a[7] - a[4], a[4] - a[1]), t = 0.25 * vec4(a[7] + a[8] - a[1] - a[2], a[7] + a[6] - a[1] - a[0], a[5] + a[8] - a[3] - a[6], a[5] + a[2] - a[3] - a[0]); vec4 q = g / sqrt(1.0 + g * g + t * t);
  o = vec4((${l(go)} * H * f.x - uSt / H * (q.x - q.y + q.z - q.w) + f.z) * uDt / H, 0, 0, 0); }`);let g="uniform sampler2D uV, uV16; uniform float uDt; vec3 trace(ivec3 c, int k, vec3 own, float s) { vec3 p = vec3(c) + 0.5; p[k] -= 0.5; return p - s * uDt / H * vel(uV16, p - 0.5 * s * uDt / H * velFace(uV16, c, k, own)); }";u.carry=o.shared("carry",`${f}${br}${g} uniform sampler2D uS, uWall; layout(location = 0) out vec4 o; layout(location = 1) out vec4 o1; layout(location = 2) out vec4 o2;
void main() { ivec3 c = cell(); o = o1 = o2 = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 3.3 || float(c.y) > texelFetch(uS, c.xz, 0).x + 4.0) return; vec3 p = vec3(c) + 0.5, own = texelFetch(uV, at(c), 0).xyz, a = trace(c, 0, own, 1.0) + vec3(0.5, 0, 0), b = trace(c, 1, own, 1.0) + vec3(0, 0.5, 0), d = trace(c, 2, own, 1.0) + vec3(0, 0, 0.5); o = vec4(tri(uV, a).x, tri(uV, b).y, tri(uV, d).z, d.z - p.z); o1 = vec4(a - p, d.x - p.x); o2 = vec4(b - p, d.y - p.y); }`),u.sharpen=o.program("sharpen",`${c}${br}${g} const ivec3 IX_[3] = ivec3[3](ivec3(1, 0, 0), ivec3(0, 1, 0), ivec3(0, 0, 1)); uniform sampler2D uS, uWall, uV1, uMix; uniform float uSharp, uSmooth, uTurb; uniform vec2 uTop; uniform vec3 uBlend; out vec4 o;
float near(vec3 p) { ivec3 c = clamp(ivec3(floor(p)), ivec3(0), ivec3(N, M, N) - 1); return clamp(1.5 - texelFetch(uWall, at(c), 0).w, 0.0, 1.0) * clamp((texelFetch(uS, c.xz, 0).x - p.y + uTop.x) * uTop.y, 0.0, 1.0); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 v = texelFetch(uV, at(c), 0).xyz; o = vec4(v, texelFetch(uV1, at(c), 0).w); if (uSharp <= 0.0 || texelFetch(uWall, at(c), 0).w > 2.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 3.0) return; vec4 S = texelFetch(uS, c.xz, 0); float breaks = S.z < 0.5 ? S.z / 0.45 * exp(-max(0.0, S.x - float(c.y)) * H / 0.004) : 0.0;
  for (int k = 0; k < 3; k++) { vec3 e = 0.5 * vec3(k == 0, k == 1, k == 2), p = vec3(c) + 0.5 - e; float here = near(p); if (here <= 0.0) continue; vec3 q = trace(c, k, v, -1.0); o[k] += 0.5 * uSharp * (1.0 - breaks) * here * near(q) * (v[k] - tri(uV1, q + e)[k]); }
  if (uSmooth > 0.0 && texelFetch(uWall, at(c), 0).w < 1.0) { vec3 d = vec3(0), t = vec3(0); for (int k = 0; k < 3; k++) { ivec3 e = 2 * IX_[k]; if (any(lessThan(c - e, ivec3(0))) || any(greaterThanEqual(c + e, ivec3(N, M, N)))) continue; vec3 near2 = texelFetch(uV, at(c + IX_[k]), 0).xyz + texelFetch(uV, at(c - IX_[k]), 0).xyz; t += near2 - 2.0 * v; d += 6.0 * v - 4.0 * near2 + texelFetch(uV, at(c + e), 0).xyz + texelFetch(uV, at(c - e), 0).xyz; } vec2 m = texelFetch(uMix, at(c), 0).xz; /* share of what was poured in, and how much warmer than the drink it is */ o.xyz += min(0.16, uTurb * breaks + uBlend.x * exp(uBlend.y * m.x + uBlend.z * m.y)) * t - uSmooth / 16.0 * d; } /* eddies two or three cells wide are noise of the grid and only wrinkle the surface: they fade, larger ones do not notice */ }`),u.force=o.program("force",`${c}${br}${g}${wr} uniform vec4 uIce[${Ue}]; uniform vec3 uIceV[${Ue}], uIceW[${Ue}]; uniform sampler2D uS, uWall, uVs, uMix, uGain, uWay, uWay2; uniform float uTurn; uniform vec3 uShake, uPull; uniform vec4 uJet; uniform float uNu, uFriction, uCling, uLead, uClock; uniform vec2 uTens; out vec4 o;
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
    for (int i = 0; i < ${Ue}; i++) if (uIce[i].w > 0.1) { vec3 r = p - uIce[i].xyz; float f = clamp(uIce[i].w + 0.5 - length(r), 0.0, 1.0); a = mix(a, uIceV[i][k] + cross(uIceW[i], r)[k], 0.4 * f); } /* ice takes the liquid it stands in along */ o[k] = a; } }`),u.thick=o.program("thick",`${c}${wr} uniform sampler2D uB_, uX, uWall, uS; uniform float uA_, uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 b = texelFetch(uB_, at(c), 0), x = texelFetch(uX, at(c), 0); o = x; if (texelFetch(uWall, at(c), 0).w > 1.5 || float(c.y) > texelFetch(uS, c.xz, 0).x + 1.0) { o = b; return; } vec3 s = vec3(0), n = vec3(0); for (int i = 0; i < 6; i++) { ivec3 d = c + ((i & 1) == 0 ? IX[i >> 1] : -IX[i >> 1]); if (any(lessThan(d, ivec3(0))) || any(greaterThanEqual(d, ivec3(N, M, N)))) { n += 1.0; continue; } if (float(d.y) > texelFetch(uS, d.xz, 0).x + 0.5) continue; n += 1.0; float w = texelFetch(uWall, at(d), 0).w; if (w < 0.7) s += texelFetch(uX, at(d), 0).xyz; } near_(c);
  o.xyz = x.xyz + uOmega * ((b.xyz + uA_ * s) / (1.0 + uA_ * n) - x.xyz); for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); if (f > 0.5) o[k] = v; } }`),u.build=o.shared("build",`${f}${wr}${f0} uniform sampler2D uV, uWall, uS, uP; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec3 c = cell(); o0 = vec4(0); o1 = vec4(0); if (c.y >= M) return; float E = texelFetch(uS, c.xz, 0).x; if (!wet(c, E) || texelFetch(uWall, at(c), 0).w > 1.0) return; near_(c); float all = 0.0, y = float(c.y) + 0.5, D = 0.0, r = 0.0, top = 0.0, P = texelFetch(uP, c.xz, 0).x;
  for (int k = 0; k < 3; k++) for (int s = 0; s < 2; s++) { ivec3 f = c + s * IX[k], n = c + (2 * s - 1) * IX[k]; if (any(lessThan(f, ivec3(0))) || any(greaterThanEqual(f, ivec3(N, M, N)))) continue; float carry, a = open_(uWall, f, k, carry); r -= float(2 * s - 1) * (a * texelFetch(uV, at(f), 0)[k] + carry); if (a <= 0.0) continue; all += a;
    if (k == 1) { if (s == 1 && !wet(n, E)) { float t = max(E - y, NEAR); D += a / t; top += a / t * P; } else if (s == 0) o0.y = a; }
    else { float En = texelFetch(uS, n.xz, 0).x; if (!wet(n, En)) { float t = max((E - y) / (E - En), NEAR); D += a / t; top += a / t * mix(P, texelFetch(uP, n.xz, 0).x, t); } else if (s == 0) o0[k] = a; } }
  o0.w = unpackHalf2x16(packHalf2x16(vec2(D, 0.0))).x; o1.x = D > 0.0 ? r + top * o0.w / D : r; if (D == 0.0 && all == 6.0) o0.w = -1.0; /* marks a cell with open liquid on all sides: every link is 1 */ }`),u.coarsen=o.program("coarsen",`${h} uniform sampler2D uC; uniform int uFine; out vec4 o; ivec2 fine(ivec3 c) { return ivec2(c.x + uFine * (c.y & 7), c.z + uFine * (c.y >> 3)); } float half_(float b, float a) { return b >= a ? 0.5 / b : 0.5 * b / (a * a); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t[8]; for (int i = 0; i < 8; i++) t[i] = texelFetch(uC, fine(c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2)), 0);
  for (int k = 0; k < 3; k++) for (int i = 0; i < 8; i++) { if (((i >> k) & 1) == 1) continue; float a = t[i][k]; if (a <= 0.0) continue; ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); e[k] -= 1; float down = e[k] < 0 ? 0.0 : texelFetch(uC, fine(e), 0)[k]; o[k] += 1.0 / (1.0 / a + half_(t[i | (1 << k)][k], a) + half_(down, a)); }
  for (int i = 0; i < 8; i++) { float d = t[i].w, b = (i & 2) != 0 ? t[i].y : 0.0; if (d > 0.0) o.w += b > 0.0 ? 1.0 / (1.0 / d + 0.5 / b) : d; } }`);let p=`uniform sampler2D uC, uX, uR; uniform float uKeep; /* 0: start from nothing */ float X(ivec3 c) { return uKeep * texelFetch(uX, at(c), 0).x; }
/** Sum of the links, in q the pull of the neighbours, in top the link to the free surface. */
float row(ivec3 c, out float q, out float top) { vec4 a = texelFetch(uC, at(c), 0); top = max(a.w, 0.0); if (a.w < 0.0) { q = X(c - ivec3(1, 0, 0)) + X(c + ivec3(1, 0, 0)) + X(c - ivec3(0, 1, 0)) + X(c + ivec3(0, 1, 0)) + X(c - ivec3(0, 0, 1)) + X(c + ivec3(0, 0, 1)); return 6.0; } q = 0.0; float d = a.w; if (a.x > 0.0) { q += a.x * X(c - ivec3(1, 0, 0)); d += a.x; } if (a.y > 0.0) { q += a.y * X(c - ivec3(0, 1, 0)); d += a.y; } if (a.z > 0.0) { q += a.z * X(c - ivec3(0, 0, 1)); d += a.z; }
  if (c.x < N - 1) { float b = texelFetch(uC, at(c + ivec3(1, 0, 0)), 0).x; if (b > 0.0) { q += b * X(c + ivec3(1, 0, 0)); d += b; } } if (c.y < M - 1) { float b = texelFetch(uC, at(c + ivec3(0, 1, 0)), 0).y; if (b > 0.0) { q += b * X(c + ivec3(0, 1, 0)); d += b; } } if (c.z < N - 1) { float b = texelFetch(uC, at(c + ivec3(0, 0, 1)), 0).z; if (b > 0.0) { q += b * X(c + ivec3(0, 0, 1)); d += b; } } return d; }`;u.smooth=o.program("smooth",`${h}${p} uniform float uOmega; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, top, d = row(c, q, top); if (d <= 1e-4) return; float x = X(c), w = mix(uOmega, 1.0, top / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),u.smooth2=o.program("smooth2",`${h}${p} uniform vec2 uPair; out vec4 o; float one(ivec3 c) { float q, top, d = row(c, q, top); if (d <= 1e-4) return 0.0; float x = X(c), w = mix(uPair.x, 1.0, top / d); return x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 a = texelFetch(uC, at(c), 0); a.w = max(a.w, 0.0); float d = a.w, q = 0.0; for (int k = 0; k < 3; k++) { ivec3 e = ivec3(k == 0, k == 1, k == 2); if (a[k] > 0.0) { d += a[k]; q += a[k] * one(c - e); } ivec3 n = c + e; if (n[k] < (k == 1 ? M : N)) { float b = texelFetch(uC, at(n), 0)[k]; if (b > 0.0) { d += b; q += b * one(n); } } } if (d <= 1e-4) return; float x = one(c), w = mix(uPair.y, 1.0, a.w / d); o.xy = vec2(x + w * ((texelFetch(uR, at(c), 0).x + q) / d - x), 1.0); }`),u.restrict=o.program("restrict",`uniform int uFine, uFineM, uN, uM;
#define N uFine
#define M uFineM
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); }
${p} out vec4 o; void main() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / uN; ivec3 c = ivec3(f.x - t.x * uN, t.y * 8 + t.x, f.y - t.y * uN); o = vec4(0); if (c.y >= uM) return; for (int i = 0; i < 8; i++) { ivec3 e = c * 2 + ivec3(i & 1, (i >> 1) & 1, i >> 2); float q, top, d = row(e, q, top); if (d > 1e-4) o.x += texelFetch(uR, at(e), 0).x + q - d * X(e); } }`),u.prolong=o.program("prolong",`${h} uniform sampler2D uX, uY; uniform int uCoarse, uCoarseM; out vec4 o; ivec2 big(ivec3 e) { return ivec2(e.x + uCoarse * (e.y & 7), e.z + uCoarse * (e.y >> 3)); }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; o.x = texelFetch(uX, at(c), 0).x; ivec3 b = c / 2, d = 2 * (c & 1) - 1; vec2 own = texelFetch(uY, big(b), 0).xy; if (own.y < 0.5) return; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 z = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = clamp(b + z * d, ivec3(0), ivec3(uCoarse, uCoarseM, uCoarse) - 1); vec2 v = texelFetch(uY, big(e), 0).xy; if (v.y < 0.5) v.x = own.x; vec3 w = mix(vec3(0.75), vec3(0.25), vec3(z)); s += w.x * w.y * w.z * v.x; } o.x += s; o.y = 1.0; }`),u.project=o.shared("project",`${f}${wr}${f0} uniform sampler2D uV, uWall, uS, uP, uX; uniform float uFast; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec3 c = cell(); o0 = o1 = vec4(0); if (c.y >= M) return; near_(c); vec3 v = texelFetch(uV, at(c), 0).xyz, was = v; float E = texelFetch(uS, c.xz, 0).x, P = texelFetch(uP, c.xz, 0).x, y = float(c.y) + 0.5, x = texelFetch(uX, at(c), 0).x, ok = 0.0; bool me = wet(c, E);
  for (int k = 0; k < 3; k++) { ivec3 n = c - IX[k]; if (n[k] < 0) continue; float carry, a = open_(uWall, c, k, carry); if (a <= 0.0) continue; float En = k == 1 ? E : texelFetch(uS, n.xz, 0).x; bool it = wet(n, En); if (!me && !it) continue; float xn = texelFetch(uX, at(n), 0).x;
    if (me && it) v[k] -= x - xn; else if (k == 1) v.y -= (P - xn) / max(E - (y - 1.0), NEAR); else { float Pn = texelFetch(uP, n.xz, 0).x; if (me) { float t = max((E - y) / (E - En), NEAR); v[k] -= (x - mix(P, Pn, t)) / t; } else { float t = max((En - y) / (En - E), NEAR); v[k] -= (mix(Pn, P, t) - xn) / t; } }
    ok += float(1 << k); }
  // o1 is what the pressure just gave each face. Carrying first and pushing afterwards makes a swirl lag behind its own turn and lose speed, w0 / sqrt(1 + w0^2 dt t): small quick
  // eddies would die within a second. So what moves takes half of this push along (force), and the same half is taken off where it arrives. In gentle waves the two are equal and cancel
  o0 = vec4(v * min(1.0, uFast / max(length(v), 1e-6)), ok); if (ok > 6.5) o1 = vec4(o0.xyz - was, 1.0); /* nothing in a cup is faster, whichever way it goes. A gap thinner than the grid would otherwise squirt */ }`),u.extend=o.shared("extend",`${f}${wr} uniform sampler2D uV, uWall, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; vec4 o;
float look(int k, vec3 q, out float w) { vec3 g = q - 0.5 + 0.5 * AX[k]; ivec3 b = ivec3(floor(g)); vec3 f = g - vec3(b); w = 0.0; float s = 0.0; for (int i = 0; i < 8; i++) { ivec3 d = ivec3(i & 1, (i >> 1) & 1, i >> 2), e = b + d; if (any(lessThan(e, ivec3(0))) || any(greaterThanEqual(e, ivec3(N, M, N)))) continue; vec4 t = texelFetch(uV, at(e), 0); if (((int(t.w + 0.5) >> k) & 1) == 0) continue; vec3 z = mix(1.0 - f, f, vec3(d)); float a = z.x * z.y * z.z + 1e-4; s += a * t[k]; w += a; } return w > 0.0 ? s / w : 0.0; }
float dist(ivec3 c) { return texelFetch(uWall, at(clamp(c, ivec3(0), ivec3(N, M, N) - 1)), 0).w; }
void reach();
void main() { o = vec4(0); reach(); o0 = o; o1 = uintBitsToFloat((floatBitsToUint(o) + 0x1000u) & 0xffffe000u); } /* some cards cut numbers off when they store them in 16 bits, which would slow everything down a little. So they are rounded first */
void reach() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec4 t = texelFetch(uV, at(c), 0); int ok = int(t.w + 0.5); o = vec4(t.xyz, 0); near_(c); if (ok == 7) { for (int k = 0; k < 3; k++) for (int i = 0; i < 2; i++) { float v, f = covered(i, facePos(c, k), k, v); o[k] = mix(o[k], v, f); } return; } float sd = dist(c); if (sd > 4.0 || float(c.y) > texelFetch(uS, c.xz, 0).x + 7.0) { o = vec4(t.xyz * vec3(ok & 1, (ok >> 1) & 1, (ok >> 2) & 1), 0); return; } vec3 n = vec3(dist(c + IX[0]) - dist(c - IX[0]), dist(c + IX[1]) - dist(c - IX[1]), dist(c + IX[2]) - dist(c - IX[2])); n /= max(length(n), 0.1);
  for (int k = 0; k < 3; k++) { vec3 p = facePos(c, k); float v0, v1, f0 = covered(0, p, k, v0), f1 = covered(1, p, k, v1); if (((ok >> k) & 1) == 1) { o[k] = mix(mix(t[k], v0, f0), v1, f1); continue; } if (f0 > 0.5) { o[k] = v0; continue; } if (f1 > 0.5) { o[k] = v1; continue; } vec3 q = p; if (sd > -0.7) q -= n * (sd + 0.7); ivec2 i = clamp(ivec2(floor(q.xz)), ivec2(0), ivec2(N - 1)); float E = texelFetch(uS, i, 0).x; q.y = min(q.y, k == 1 ? E : E - 0.5); float w, s = look(k, q, w); if (w <= 0.0) { q.y -= 1.0; q.xz = 0.5 * float(N) + (q.xz - 0.5 * float(N)) * (1.0 - 1.2 / max(4.0, length(q.xz - 0.5 * float(N)))); s = look(k, q, w); } if (k != 1) s *= clamp(length(p.xz - 0.5 * float(N)) / max(length(q.xz - 0.5 * float(N)), 4.0), 1.0, 1.2); o[k] = s; } }`),u.flux=o.shared("flux",`${f}${wr} uniform sampler2D uV, uWall, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = texelFetch(uS, c, 0).x; o0 = vec4(0); o1 = vec4(0); for (int k = 0; k < 3; k += 2) { ivec2 n = c - IX[k].xz; if (min(n.x, n.y) < 0) continue; float e = 0.5 * (E + texelFetch(uS, n, 0).x), s = 0.0, u = 0.0; int top = min(M, int(ceil(e))); for (int j = 0; j < top; j++) { ivec2 q = at(ivec3(c.x, j, c.y)); u = texelFetch(uWall, q, 0)[k] * texelFetch(uV, q, 0)[k]; s += u * min(1.0, e - float(j)); } /* uV already holds the rod's and the stream's share of each face */ if (k == 0) o0.xy = vec2(s, u); else o0.zw = vec2(s, u); }
  int j = clamp(int(floor(E)) + 1, 0, M - 1); float carry, a = open_(uWall, ivec3(c.x, j, c.y), 1, carry); o1 = vec4(a, -carry, 0, 0); }`),u.lift=o.program("lift",`${c}${br} uniform sampler2D uS, uF, uC, uCol, uSum, uV; uniform float uDt, uLift, uArea; out vec4 o; float E0; float side(ivec2 c, ivec2 d, vec2 f, float me) { float ref = 0.5 * (texelFetch(uS, c, 0).x + texelFetch(uS, c - d, 0).x); return f.x - f.y * (ref - me); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy); vec4 S = texelFetch(uS, c, 0); float C = texelFetch(uC, c, 0).x, E = S.x; o = vec4(E, 0, S.z < 0.5 ? S.z : 0.0, 0); if (S.z < 0.5) { float d = 0.0; vec4 f = texelFetch(uF, c, 0); if (c.x < N - 1) d += side(c + ivec2(1, 0), ivec2(1, 0), texelFetch(uF, c + ivec2(1, 0), 0).xy, E); if (c.y < N - 1) d += side(c + ivec2(0, 1), ivec2(0, 1), texelFetch(uF, c + ivec2(0, 1), 0).zw, E); d -= side(c, ivec2(1, 0), f.xy, E) + side(c, ivec2(0, 1), f.zw, E); vec2 K = texelFetch(uCol, c, 0).xy; float k = uDt / H, up = -k * (d - K.y) / max(C, ${l(r.cut??.72)});
  /* on a steep front the sum over the column's sides overshoots. The surface cannot rise much faster than the liquid at the surface does; where a wave breaks, that speed alone decides. Next to the rod and the stream only a wide limit holds */
  if (abs(K.y) > 1e-4 || K.x < C - 0.04) up = clamp(up, -k, k); else { float w = k * tri(uV, vec3(gl_FragCoord.x, E + 0.5, gl_FragCoord.y)).y, room = 0.25 * k * (1.0 - S.z / 0.45); up = clamp(up, w - room, w + room); } o.x += up; } o.x = clamp(o.x + clamp(uLift - texelFetch(uSum, ivec2(0), 0).x / uArea, -0.5, 0.5), 2.0, ${l(r.shape==="cup"?(a.floorY+a.INNER_H-4e-4-n)/i:e-2.5)}); /* never higher than the rim: what would stand above it is spread over the rest */ }`),u.drift=o.program("drift",`${c}${br}${Ts} uniform sampler2D uE, uS, uV; uniform float uDt, uSteep; out vec4 o; float topple(ivec2 c, out float mark) { mark = 0.0; if (texelFetch(uS, c, 0).z > 0.5) return 0.0; vec4 e = texelFetch(uE, c, 0); float s = 0.0, m = 0.0, free_ = 1.0; for (int i = 0; i < 4; i++) { ivec2 n = c + ivec2(i == 0 ? 1 : i == 1 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (min(n.x, n.y) < 0 || max(n.x, n.y) >= N || texelFetch(uS, n, 0).z > 0.5) continue; float g = texelFetch(uE, n, 0).x - e.x, x = abs(g) - uSteep; if (x > 0.0) { s += sign(g) * 0.15 * x; m = max(m, x); } }
  if (m > 0.0) for (int i = 0; i < 2; i++) if (uHit[i].w > 0.0) free_ -= dropShare(i, length((vec2(c) + 0.5) * H + X0 - uHit[i].xy)); free_ = max(free_, 0.0); mark = max(0.45 * min(m, 1.0) * free_, e.z * exp(-uDt / 0.04)); return s * free_; } vec2 us(vec2 p) { ivec2 c = clamp(ivec2(p), ivec2(0), ivec2(N - 1)); vec3 q = vec3(p.x, texelFetch(uS, c, 0).x - 0.25, p.y); return vec2(tri(uV, q + vec3(0.5, 0, 0)).x, tri(uV, q + vec3(0, 0, 0.5)).z); }
vec4 w4(float t) { return vec4(t * (-0.5 + t * (1.0 - 0.5 * t)), 1.0 + t * t * (-2.5 + 1.5 * t), t * (0.5 + t * (2.0 - 1.5 * t)), t * t * (-0.5 + 0.5 * t)); }
void main() { vec2 p = gl_FragCoord.xy, k = us(p) * uDt / H; float mark, slide = topple(ivec2(p), mark); if (dot(k, k) < 1e-10) { o = vec4(texelFetch(uE, ivec2(p), 0).x + slide, 0, mark, 0); return; } vec2 q = clamp(p - uDt / H * us(p - 0.5 * k), vec2(0.5), vec2(float(N) - 0.5)) - 0.5, b = floor(q), f = q - b; vec4 X = w4(f.x), Y = w4(f.y); float s = 0.0, lo = 1e9, hi = -1e9; for (int j = 0; j < 4; j++) { float r = 0.0; for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; r += X[i] * e; if (i > 0 && i < 3 && j > 0 && j < 3) { lo = min(lo, e); hi = max(hi, e); } } s += Y[j] * r; } float slack = 0.25 * min(hi - lo, 1.0) * (1.0 - mark / 0.45); o = vec4(clamp(s, lo - slack, hi + slack) + slide, 0, mark, 0); }`),u.guide=o.program("guide",`${c}${Ts} uniform sampler2D uE; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); o = texelFetch(uE, c, 0); float was = o.x; vec2 xz = gl_FragCoord.xy * H + X0; for (int i = 0; i < HITS; i++) { if (uHit[i].w <= 0.0 || uHit2[i].y <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 g = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (dropRing(i, q) < 0.5) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; g += h * d; } if (n < 1.0) continue; m /= n; g = n > 11.0 ? g / 6.0 / R : vec2(0);
  float z = 0.0; for (int k = 0; k < 4; k++) z += 0.25 * dropHeight(i, length(e + (vec2(k & 1, k >> 1) - 0.5) * 0.5 * H)); o.x = mix(o.x, m + dot(g, e) + clamp(z, -0.0075, 0.0055) / H, w); } o.y = o.x - was; /* how far the flow is behind; force() makes it catch up, or the pressure under a shape that cannot give way would build up speed without end */ }`),u.column=o.program("column",`${c} uniform sampler2D uWall; uniform float uE0, uR; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy); int j = int(uE0); o = vec4(mix(texelFetch(uWall, at(ivec3(c.x, j, c.y)), 0).y, texelFetch(uWall, at(ivec3(c.x, j + 1, c.y)), 0).y, 0.5), uR, 0, 0); }`),u.sum=o.program("sum","uniform sampler2D uX, uC; uniform int uFirst; uniform float uE0; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); vec2 s = vec2(0); for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x >= z.x || q.y >= z.y) continue; vec2 t = texelFetch(uX, q, 0).xy; if (uFirst == 1) { float a = texelFetch(uC, q, 0).x; t = vec2((t.x - uE0) * a, a); } s += t; } o = vec4(s, 0, 0); }"),u.drop=o.program("drop",`${c} uniform sampler2D uE; uniform vec4 uDrop, uDrop2; out vec4 o; void main() { o = texelFetch(uE, ivec2(gl_FragCoord.xy), 0); vec2 e = gl_FragCoord.xy - uDrop.xy; float s = 0.0, R = uDrop.z, a = sqrt(R * R - uDrop.w * uDrop.w); for (int i = 0; i < 9; i++) { float r = length(e + vec2(i % 3 - 1, i / 3 - 1) / 3.0); s += r < a ? uDrop.w - sqrt(R * R - r * r) : uDrop2.z * a * a * a / (r * r * r); } o.x += uDrop2.w * s / 9.0; }`),u.strike=o.program("strike",`${c} uniform sampler2D uV, uE; uniform vec4 uDrop, uDrop2, uDrop3; out vec4 o; void main() { ivec3 c = cell(); o = texelFetch(uV, at(c), 0); if (c.y >= M) return; vec3 C = vec3(uDrop.x, uDrop3.x + uDrop.w, uDrop.y);
  for (int k = 0; k < 3; k++) { vec3 p = vec3(c) + 0.5 - 0.5 * vec3(k == 0, k == 1, k == 2) - C; float r = max(length(p), 0.01); vec3 n = p / r; r = max(r / uDrop.z, 0.85); vec3 u = uDrop2.x * n / (r * r) + 0.5 * uDrop2.y * (3.0 * -n.y * n + vec3(0, 1, 0)) / (r * r * r); o[k] += u[k] + (k == 0 ? uDrop3.y : k == 2 ? uDrop3.z : 0.0) / (r * r * r); } }`),u.scale=o.program("scale","uniform sampler2D uX; uniform float uK; out vec4 o; void main() { o = uK * texelFetch(uX, ivec2(gl_FragCoord.xy), 0); }"),u.fill=o.program("fill","uniform vec4 uValue; out vec4 o; void main() { o = uValue; }"),u.spin=o.program("spin",`${c} uniform float uSpin; uniform sampler2D uWall; out vec4 o; void main() { ivec3 c = cell(); vec3 p = (vec3(c) + 0.5 - 0.5 * float(N)) * H; o = vec4(-uSpin * p.z, 0, uSpin * p.x, 0); if (c.y >= M) o = vec4(0); }`),u.shape=o.program("shape",`${c} uniform sampler2D uE; uniform vec4 uWave; uniform float uE0; uniform int uKind; out vec4 o; void main() { vec2 p = (gl_FragCoord.xy - 0.5 * float(N)) * H; float r = length(p); float z = uKind == 0 ? uWave.x * cos(uWave.y * p.x + uWave.z * p.y) : uKind == 1 ? uWave.x * p.x / 0.053 : uWave.x * exp(-r * r / (uWave.y * uWave.y)); o = vec4(texelFetch(uE, ivec2(gl_FragCoord.xy), 0).x + z / H, 0, 0, 0); }`),u.residual=o.program("residual",`${h}${p} out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; float q, top, d = row(c, q, top); if (d > 1e-4) o = vec4(texelFetch(uR, at(c), 0).x + q - d * X(c), 1, X(c), d); }`)}reset(){let t=this.g,e=this.p;t.begin(),t.run(e.wall,this.wall,{}),t.run(e.column,this.column,{uWall:this.wall,uE0:this.E0,uR:(this.o.shape==="cylinder"?this.o.cup.R:this.o.cup.innerRadius(this.o.cup.depth))/this.h}),t.clear(this.vel.r,this.vel.w,this.tmp,this.surf,...this.sums);for(let i of this.levels)t.clear(i.phi.r,i.phi.w,i.rhs,i.coef);t.run(e.fill,this.height.r,{uValue:[this.E0,0,0,0]}),t.run(e.fill,this.height.w,{uValue:[this.E0,0,0,0]}),this._sum(),this.volume=0,this.steps=0,this.B[3]=this.B[7]=0,this.look(),t.end(),this.hits=[],this.uHits.uHit.fill(0),this.lastDt=this.dt,this.calm=0,this.time=0,this.dug=[],this.area=null,this.jet=null,this.drops.length=this.broke.length=0}look(){this.g.run(this.p.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:this.A,uB:this.B,uE0:this.E0})}get rise(){return this.area?this.volume/this.area*this.h:0}_sum(){let t=this.g,e=this.height.r;this.sums.forEach((i,n)=>{t.run(this.p.sum,i,{uX:e,uC:this.column,uFirst:n===0?1:0,uE0:this.E0}),e=i})}solid(t,e){let{A:i,B:n,VA:r,VB:o,h:a,Y0:l}=this;if(!e){n[t*4+3]=0,t===1&&(this.jet=null);return}let c=u=>[(u[0]+ce)/a,(u[1]-l)/a,(u[2]+ce)/a],h=Math.max(e.r/a,.75);i.set([...c(e.a),h],t*4),n.set([...c(e.b),Math.max((e.ball||0)/a,h)],t*4),r.set(e.va,t*3),o.set(e.vb,t*3)}stream(t){let{h:e}=this;if(!t){this.solid(1,null),this.jet=null;return}let i=.9*e,n=Math.max(t.r,i),r=t.flow??Math.PI*t.r*t.r*t.v,o=r/(Math.PI*n*n),a=(t.wobble??.12)*o,l=6.2832*.3*o/(2*n),c=this.clock+=this.dt,h=a*(Math.sin(l*c)+.7*Math.sin(.61*l*c+1)),u=a*(Math.cos(.83*l*c)+.7*Math.sin(.47*l*c+2));t={...t,vx:(t.vx||0)+h,vz:(t.vz||0)+u},this.jet=[(t.x+ce)/e,(t.z+ce)/e,n/e,Math.max(0,t.v-o)*r/(Math.PI*n*n*6*e)],this.solid(1,{a:[t.x,t.y-2.5*e,t.z],b:[t.x+(t.lx||0),t.y+6*e,t.z+(t.lz||0)],r:n,va:[t.vx||0,-o,t.vz||0],vb:[t.vx||0,-o,t.vz||0]}),this.volume+=r*this.dt/e**3}block(t){let e=this.ice||={uIce:new Float32Array(4*Ue),uIceV:new Float32Array(3*Ue),uIceW:new Float32Array(3*Ue)};if(!t)return this.icy&&(e.uIce.fill(0),this.icy=!1),e;this.icy=!0;for(let i=0;i<Ue;i++){let n=t[i];if(!n){e.uIce[i*4+3]=0;continue}let{h:r,Y0:o}=this;e.uIce.set([(n.p[0]+ce)/r,(n.p[1]-o)/r,(n.p[2]+ce)/r,1.12*n.a/r],i*4),e.uIceV.set(n.v,i*3),e.uIceW.set(n.w.map(a=>a*r),i*3)}return e}step(){let t=this.calm>0?this.o.fine:1;for(let e=0;e<t;e++)this._step(this.dt/t,t>1?this.filterFine:this.filter);this.calm-=this.dt}_deeper(t,e,i,n){let r=this.time;this.dug=this.dug.filter(l=>r-l.t<.02);let o=Math.max(0,n)**4;for(let l of this.dug){let c=Math.hypot(t-l.x,e-l.z)/(1.3*l.own);c<1&&(o+=(l.own*(1-c*c))**4)}this.dug.push({x:t,z:e,own:i,t:r});let a=o**.25;return((o+i**4)**.25-a)/i}_strike(t){let e=this.hits.length<se.hits&&this.liquid.nu<1e-5&&t.v>.6&&Math.hypot(t.x,t.z)<.0465?this.films.pick(t.r,t.v,this.liquid):null;if(e){let A=t.r/e.r,_=[0,1,2,3].find(E=>!this.hits.some(L=>L.row===E)),T=6.2831853*Math.random(),C=.05*Math.random();this.hits.push({x:t.x,z:t.z,film:e,row:_,size:A,slow:Math.sqrt(A),t:-(t.wait||0),next:0,kind:t.kind||0,more:4.18879*t.r**3/this.h**3,lean:[C*Math.cos(T)+.5*(t.vx||0)/t.v,C*Math.sin(T)+.5*(t.vz||0)/t.v],wobble:.015+.03*Math.random(),phase:6.2831853*Math.random()});return}let i=this.g,n=this.p,r=this.h,{rho:o,sigma:a}=this.liquid,l=4/3*Math.PI*t.r**3,c=Math.max(2*t.r,2.3*r),h=1.11*c,u=.23*c,f=Math.sqrt(h*h-u*u),d=Math.PI*(h-u)**2*(2*h+u)/3,v=.5*o*l*t.v*t.v,g=Math.PI*f*f*(o*go*h*h/4+a),p=Math.PI*o*h**3*(.17*.17+.27*.27/6)*t.v*t.v,m=8*Math.PI*o*this.liquid.nu*h*h*.17*t.v,y=T1(Math.sqrt(Math.max(0,.8*v-m)/(g+p)||0),.02,1),S=t.y!==void 0?this.E0+t.y/r:i.read(this.height.r,Math.floor((t.x+ce)/r),Math.floor((t.z+ce)/r),1,1)[0];this.liquid.nu<1e-5&&(y=Math.max(.05,y*this._deeper(t.x,t.z,.835*(8*t.r**3*t.v*t.v/(3*go))**.25,t.open||0)));let x=[(t.x+ce)/r,(t.z+ce)/r,h/r,u/r],b=[.17*t.v*y,.27*t.v*y,(d+l/y)/(2*Math.PI*f*f)/r,y],M=[S,(t.vx||0)*l/d,(t.vz||0)*l/d,0];i.run(n.drop,this.height.w,{uE:this.height.r,uDrop:x,uDrop2:b}),this.height.swap(),this.volume+=l/r**3,i.run(n.strike,this.vel.w,{uV:this.vel.r,uE:this.height.r,uDrop:x,uDrop2:b,uDrop3:M}),this.vel.swap(),this.calm=Math.max(this.calm,.07)}_step(t,e){this.time+=t;let i=this.g,n=this.p,r=this.levels,o=r[0],{A:a,B:l,VA:c,VB:h,E0:u,liquid:f,o:d}=this,v={uA:a,uB:l,uVA:c,uVB:h};if(this.area===null){let p=i.read(this.sums.at(-1),0,0,1,1);this.area=p[1]}for(;this.drops.length;)this._strike(this.drops.shift());let g=f.nu*t/(this.h*this.h);if(g>.03){let p=1/(1+6*g),m=jl(g>.3?6:2,p,2-p),y=this.vel.r,S=this.tmp,x=this.vel.w;for(let b of g>.3?[...m,...m]:m)i.run(n.thick,S,{uB_:this.vel.r,uX:y,uWall:this.wall,uS:this.surf,uA_:g,uOmega:b,...v}),y=S,[S,x]=[x,S];y===this.tmp?[this.tmp,this.vel.r]=[this.vel.r,this.tmp]:this.vel.swap()}i.run(n.surf,this.surf,{uE:this.height.r,uV:this.vel.r,uC:this.column,uA:a,uB:l,uE0:u}),i.run(n.filter,this.filtered,{uS:this.surf,uW:e.w,uE0:u}),i.run(n.push,this.push,{uF:this.filtered,uSt:f.sigma/f.rho,uDt:t}),t!==this.lastDt&&(i.run(n.scale,o.phi.w,{uX:o.phi.r,uK:t/this.lastDt}),o.phi.swap(),this.lastDt=t),i.run(n.build,[o.coef,o.rhs],{...this.size,uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,...v});for(let p=1;p<r.length;p++)i.run(n.coarsen,r[p].coef,{uC:r[p-1].coef,uFine:r[p-1].N,uN:r[p].N,uM:r[p].M});for(let p=this.settle>0?(this.settle--,-4):0;p<d.cycles;p++)this._cycle();i.run(n.project,[this.tmp,this.gain],{...this.size,uV:this.vel.r,uWall:this.wall,uS:this.surf,uP:this.push,uX:o.phi.r,uFast:d.fast??2.4,...v}),i.run(n.extend,[this.vel.w,this.vel16],{...this.size,uV:this.tmp,uWall:this.wall,uS:this.surf,...v}),i.run(n.carry,[this.tmp,this.way,this.way2],{...this.size,uV:this.vel.w,uV16:this.vel16,uDt:t,uS:this.surf,uWall:this.wall}),i.run(n.sharpen,this.vel.r,{uV:this.vel.w,uV16:this.vel16,uV1:this.tmp,uDt:t,uS:this.surf,uWall:this.wall,uSharp:d.sharp??1,uSmooth:d.smooth??Math.min(.25,24*t),uTurb:d.turb??.12,uMix:this.mix||this.none,uBlend:g>.03?[0,0,0]:[g,this.blend?.thin||0,this.blend?.warm||0],uTop:[d.top??-.5,d.ramp??.5]}),i.run(n.force,this.tmp,{uWay:this.way,uWay2:this.way2,uGain:this.gain,uTurn:d.turn??.5,uClock:(this.age||0)%64*.8,uV:this.vel.w,uV16:this.vel16,uVs:this.vel.r,uDt:t,uS:this.surf,uWall:this.wall,uShake:this.shake,uJet:this.jet?[this.jet[0],this.jet[1],this.jet[2],this.jet[3]*t]:[0,0,0,0],uMix:this.mix||this.none,uPull:this.mix?this.pull:[0,0,0],uTens:this.mix&&this.blend?[this.blend.slack*(this.uneven??1),this.blend.cool].map(p=>p*(d.tension??1)*(1-.6*this.film)):[0,0],uNu:f.nu,uFriction:d.friction??.003,uCling:d.cling??65,uLead:this.hits.length?(d.lead??.6)*this.h/t:0,...v,...this.ice||this.block(null)}),[this.tmp,this.vel.r]=[this.vel.r,this.tmp],this.shake=[0,0,0],i.run(n.flux,[this.flux,this.filtered],{...this.size,uV:this.vel.w,uWall:this.wall,uS:this.surf,...v}),i.run(n.lift,this.height.w,{uV:this.vel.w,uS:this.surf,uF:this.flux,uC:this.column,uCol:this.filtered,uSum:this.sums.at(-1),uDt:t,uLift:this.volume/this.area,uArea:this.area}),i.run(n.drift,this.height.r,{uE:this.height.w,uS:this.surf,uV:this.vel.w,uDt:t,uSteep:d.steep??1.3,...this.uHits}),this.hits.length&&(this._play(t),d.guide!==0&&(i.run(n.guide,this.height.w,{uE:this.height.r,...this.uHits}),this.height.swap())),this._sum(),this.steps++}_smooth(t,e,i=1){let n=this.g,r=t.N<=16,o=this.pair||=[0,0];for(let a=0;a<e.length;a+=r?2:1)o[0]=e[a],o[1]=e[a+1],n.run(r?this.p.smooth2:this.p.smooth,t.phi.w,{uC:t.coef,uX:t.phi.r,uR:t.rhs,uOmega:e[a],uPair:o,uKeep:i,uN:t.N,uM:t.M}),t.phi.swap(),i=1}_cycle(){let t=this.levels,e=this.g,i=this.p,n=t.length-1;for(let r=0;r<n;r++){let o=t[r],a=t[r+1];this._smooth(o,R1,r?0:1),e.run(i.restrict,a.rhs,{uKeep:1,uC:o.coef,uX:o.phi.r,uR:o.rhs,uFine:o.N,uFineM:o.M,uN:a.N,uM:a.M})}this._smooth(t[n],A1,0);for(let r=n-1;r>=0;r--){let o=t[r],a=t[r+1];e.run(i.prolong,o.phi.w,{uX:o.phi.r,uY:a.phi.r,uN:o.N,uM:o.M,uCoarse:a.N,uCoarseM:a.M}),o.phi.swap(),this._smooth(o,C1)}}_play(t){for(let e of this.broke)e.ago+=t;for(let e of this.hits){if(e.t+=t,e.t<0)continue;e.more&&(this.volume+=e.more,e.more=0),e.t<.07&&(this.calm=Math.max(this.calm,.02));let i=e.film.events;for(;e.next<i.length&&e.t*1e3/e.slow>=i[e.next].t;){let n=i[e.next++],r=n.z*e.size;this.broke.push({what:n.what,x:e.x+e.lean[0]*Math.max(0,r),z:e.z+e.lean[1]*Math.max(0,r),y:r,r:n.r*e.size,v:n.v*e.slow,kind:e.kind,ago:Math.min(t,(e.t*1e3/e.slow-n.t)*.001*e.slow)})}this.shown[e.row]!==e.film.id&&(this.g.fill(this.dropTex,e.film.data,se.frames,e.row*se.frames),this.shown[e.row]=e.film.id)}this._hits()}_hits(){let{uHit:t,uHit2:e,uHit3:i}=this.uHits;this.hits=this.hits.filter(n=>n.t*1e3/n.slow<se.end),t.fill(0),e.fill(0),i.fill(0),this.hits.forEach((n,r)=>{let o=Math.max(0,n.t*1e3/n.slow),a=Math.floor(o),l=n.film.events.find(c=>c.t>a&&c.t<=a+1);l&&(o=o<l.t?a:a+1),!(n.t<0)&&(t.set([n.x,n.z,o,n.size],r*4),e.set([n.row*se.frames,Math.min(1,(se.end-o)/20),n.kind,qd(n.film,o)*n.size],r*4),i.set([n.lean[0],n.lean[1],n.wobble,n.phase],r*4))})}get flow(){return this.vel.w}run(t){this.g.begin();for(let e=0;e<t;e++)this.step();this.g.end()}};var xo=.0545,yo=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},Sr=3,Kl=8;var Jl=class{constructor(t,e,i){this.g=t,this.n=e,this.radix=e===512?8:4,this.z=t.pair(e,e,"rg32"),this.life=0,this.gain=1,this.long=Math.max(.0042,5*i),this.kicks=[],this.push=[],this.seed=0;let n=`const int N = ${e}; const float D = ${yo(2*xo/e)}, L = ${yo(2*xo)};`;this.fft=t.program("ripple-fft",`${n} uniform sampler2D uX; uniform int uSpan, uAlong; uniform float uSign; out vec4 o; void main() { const int R = ${this.radix}; ivec2 p = ivec2(gl_FragCoord.xy); int i = uAlong == 0 ? p.x : p.y, w = i % (uSpan * R), j = i / (uSpan * R) * uSpan + w % uSpan; float a = uSign * 6.283185307179586 * float(w) / float(uSpan * R); vec2 t = vec2(cos(a), sin(a)), c = vec2(1, 0), s = vec2(0);
  for (int r = 0; r < R; r++) { int q = j + r * (N / R); vec2 v = texelFetch(uX, uAlong == 0 ? ivec2(q, p.y) : ivec2(p.x, q), 0).xy; s += vec2(c.x * v.x - c.y * v.y, c.y * v.x + c.x * v.y); c = vec2(c.x * t.x - c.y * t.y, c.y * t.x + c.x * t.y); } o = vec4(s, 0, 0); }`),this.start=t.program("ripple-start",`${n} uniform sampler2D uZ, uTop; uniform vec4 uKick[${Kl}]; uniform float uDt, uCells, uSeed, uStir, uWall; out vec4 o; vec2 get(ivec2 c) { return texelFetch(uZ, clamp(c, ivec2(0), ivec2(N - 1)), 0).xy; } vec4 w4(float f) { return vec4(((-0.5 * f + 1.0) * f - 0.5) * f, (1.5 * f - 2.5) * f * f + 1.0, ((-1.5 * f + 2.0) * f + 0.5) * f, (0.5 * f - 0.5) * f * f); }
float hash(ivec3 q) { uvec3 v = uvec3(q + 4096) * uvec3(1597334677u, 3812015801u, 2798796415u); uint h = (v.x ^ v.y ^ v.z) * 1597334677u; h ^= h >> 15; h *= 2246822519u; h ^= h >> 13; return float(h & 0xffffffu) / 8388607.5 - 1.0; }
float bumps(vec2 p, int s) { ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); int t = int(uSeed); return mix(mix(hash(ivec3(i, t + s)), hash(ivec3(i + ivec2(1, 0), t + s)), f.x), mix(hash(ivec3(i + ivec2(0, 1), t + s)), hash(ivec3(i + 1, t + s)), f.x), f.y); }
void main() { vec2 uv = gl_FragCoord.xy / float(N), xz = (uv - 0.5) * L, a = textureLod(uTop, uv, 0.0).xz; float r = length(xz), in_ = 1.0 - smoothstep(uWall - 0.0016, uWall, r); o = vec4(0); if (in_ <= 0.0) return;
  vec2 q = (uv + a / uCells) * float(N) - 0.5, b = floor(q), f = q - b; vec4 X = w4(f.x), Y = w4(f.y); vec2 z = vec2(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) z += X[i] * Y[j] * get(ivec2(b) + ivec2(i - 1, j - 1));
  float e = 0.0045 / L; vec2 dx = textureLod(uTop, uv + vec2(e, 0), 0.0).xz - textureLod(uTop, uv - vec2(e, 0), 0.0).xz, dz = textureLod(uTop, uv + vec2(0, e), 0.0).xz - textureLod(uTop, uv - vec2(0, e), 0.0).xz; float shear = length(vec4(dx, dz)) * L / uCells / uDt / 0.009; /* 1/s, across 9 mm */ float eddy = 0.096 * 0.003 * 0.003 * shear * shear; /* mean square speed of the eddies about 3 mm across (m2/s2), from the shear that feeds them */
  z.y -= 1000.0 * min(eddy, 0.02) * uStir * (bumps(xz / 0.0017, 0) + 0.7 * bumps(xz / 0.0009 + 31.0, 7919));
  for (int i = 0; i < ${Kl}; i++) { vec4 k = uKick[i]; if (k.w == 0.0) continue; vec2 d = (xz - k.xy) / k.z; float s = dot(d, d); if (s < 12.0) z.x += k.w * (1.0 - s) * exp(-s); } /* pushed aside, not removed */
  o = vec4(z * in_, 0, 0); }`),this.wave=t.program("ripple-wave",`${n} uniform sampler2D uX; uniform vec4 uFrom[${Sr}], uForm[${Sr}]; uniform float uDt, uSt, uNu, uFilm, uLong; out vec4 o; vec2 mul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); } vec2 turn(float a) { return vec2(cos(a), sin(a)); } vec2 span(float x) { float h = 0.5 * x * uDt; return uDt * (abs(h) < 1e-3 ? 1.0 : sin(h) / h) * turn(h); }
void main() { ivec2 c = ivec2(gl_FragCoord.xy), m = (ivec2(N) - c) % N, s = ivec2(c.x < N / 2 ? c.x : c.x - N, c.y < N / 2 ? c.y : c.y - N); vec2 kv = 6.283185307179586 / L * vec2(s); float k = length(kv); o = vec4(0); if (k < 1.0) return; vec2 a = texelFetch(uX, c, 0).xy, b = texelFetch(uX, m, 0).xy * vec2(1, -1), h = 0.5 * (a + b), d = 0.5 * (a - b), p = vec2(d.y, -d.x);
  float w = sqrt(k * (${yo(si)} + uSt * k * k)), q = k / w; p *= q; vec2 u = mul(h + vec2(-p.y, p.x), turn(-w * uDt)), v = mul(h - vec2(-p.y, p.x), turn(w * uDt));
  float short_ = smoothstep(6.2832 / uLong * 0.75, 6.2832 / uLong * 1.35, k), fine = 1.0 - smoothstep(0.55, 0.85, k * D / 3.14159); // the solver carries the long ones; the shortest the points can hold stay out
  for (int i = 0; i < ${Sr}; i++) { vec4 f = uForm[i]; if (f.x == 0.0 && f.y == 0.0) continue; vec2 go = uFrom[i].zw; float V = length(go), z = k * f.z, si = dot(kv, go), c2 = V > 1e-5 ? 2.0 * (si / V / k) * (si / V / k) - 1.0 : 0.0; // pressure round an upright cylinder in a stream, V^2 (a^2 cos 2t / r^2 - a^4 / 2 r^4), and its transform
    float P = -6.2832 * f.z * f.z * (f.x * c2 * exp(-z * z / 8.0) * 0.5 + 0.5 * f.x * 0.5 * exp(-z * z / 6.0) + f.y * exp(-z * z / 4.0) * 0.5) * short_ / (D * D) * 1000.0; vec2 F0 = P * turn(-dot(kv, uFrom[i].xy + 0.5 * L - 0.5 * D)); vec2 gu = mul(turn(-w * uDt), span(w - si)), gv = mul(turn(w * uDt), span(-w - si)), fu = mul(F0, gu) * q, fv = mul(F0, gv) * q; u += vec2(fu.y, -fu.x); v += vec2(-fv.y, fv.x); }
  float die = exp(-(2.0 * uNu * k * k + uFilm * k * sqrt(uNu * w) * 0.35355) * uDt) * fine * mix(1.0, short_, min(1.0, 8.0 * uDt)); h = 0.5 * (u + v); vec2 t = 0.5 * (u - v); p = vec2(t.y, -t.x) / q; o = vec4(vec2(h.x - p.y, h.y + p.x) * die / float(N * N), 0, 0); }`)}kick(t,e,i,n){this.kicks.length<Kl&&this.kicks.push([t,e,Math.max(i,1.6*2*xo/this.n),-n*1e3]),this.life=Math.max(this.life,.6)}press(t,e,i,n,r,o,a=0){this.push.length<Sr&&this.push.push([t,e,i,n,r,o,a]),(o>.02||a)&&(this.life=.9)}clear(){this.g.clear(this.z.r,this.z.w),this.life=0,this.kicks.length=this.push.length=0}step(t,{top:e,cells:i,sigma:n,rho:r,nu:o,film:a,stir:l}){let c=this.g,h=this.n,u=this.z;if(o>1e-4){this.kicks.length=this.push.length=0;return}if(l>.02&&(this.life=.9),this.life<=0){this.kicks.length=this.push.length=0;return}let f=this.uKick||=new Float32Array(4*Kl),d=this.uFrom||=new Float32Array(4*Sr),v=this.uForm||=new Float32Array(4*Sr);f.fill(0),d.fill(0),v.fill(0),this.kicks.forEach((g,p)=>f.set(g,p*4)),this.push.forEach(([g,p,m,y,S,x,b],M)=>{d.set([g,p,(m-g)/t,(y-p)/t],M*4),v.set([.6*x*this.gain,b*this.gain,S,0],M*4)}),this.kicks.length=this.push.length=0,this.seed=(this.seed+1)%4e3,c.run(this.start,u.w,{uZ:u.r,uTop:e,uKick:f,uDt:t,uCells:i,uSeed:this.seed,uStir:this.gain*Math.sqrt(.02*t),uWall:Q.R-6e-4}),u.swap(),this._turn(-1),c.run(this.wave,u.w,{uX:u.r,uFrom:d,uForm:v,uDt:t,uSt:n/r,uNu:o,uFilm:a,uLong:this.long}),u.swap(),this._turn(1),this.life-=t,this.life<=0&&this.clear()}_turn(t){let e=this.g,i=this.z;for(let n of[0,1])for(let r=1;r<this.n;r*=this.radix)e.run(this.fft,i.w,{uX:i.r,uSpan:r,uAlong:n,uSign:t}),i.swap()}get on(){return this.life>0}},p0=`uniform sampler2D uRip; uniform float uRipOn; vec3 ripples(vec2 xz) { if (uRipOn < 0.5) return vec3(0); int n = textureSize(uRip, 0).x; vec2 q = (xz / ${yo(2*xo)} + 0.5) * float(n) - 0.5, b = floor(q), f = q - b, g = 1.0 - f; vec4 X = vec4(g.x * g.x * g.x, 4.0 - 6.0 * f.x * f.x + 3.0 * f.x * f.x * f.x, 4.0 - 6.0 * g.x * g.x + 3.0 * g.x * g.x * g.x, f.x * f.x * f.x) / 6.0, Y = vec4(g.y * g.y * g.y, 4.0 - 6.0 * f.y * f.y + 3.0 * f.y * f.y * f.y, 4.0 - 6.0 * g.y * g.y + 3.0 * g.y * g.y * g.y, f.y * f.y * f.y) / 6.0, dX = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, 1.0 + 2.0 * f.x - 3.0 * f.x * f.x, f.x * f.x) * 0.5, dY = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, 1.0 + 2.0 * f.y - 3.0 * f.y * f.y, f.y * f.y) * 0.5;
  vec3 s = vec3(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { float e = texelFetch(uRip, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(n - 1)), 0).x * 0.001; s += e * vec3(X[i] * Y[j], dX[i] * Y[j], X[i] * dY[j]); } s.yz *= float(n) / ${yo(2*xo)}; float l = length(s.yz); return s / (1.0 + max(0.0, l - 0.35)); /* no capillary wave is steeper than about 0.7: it curls and swallows a bubble instead */ }`;var ze=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},vn={w:.16,h:.24},P1={lite:20,low:24,medium:28,high:32,ultra:40},mu=(s,t)=>{let e=t*3/2;return`
const int ${s}N = ${t}, ${s}M = ${e}; ivec3 ${s}cell() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / ${t}; return ivec3(g.x - t.x * ${t}, t.y * 8 + t.x, g.y - t.y * ${t}); } ivec2 ${s}at(ivec3 c) { return ivec2(c.x + ${t} * (c.y & 7), c.z + ${t} * (c.y >> 3)); }
vec4 ${s}tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(${ze(t-.5)})); float y = clamp(q.y - 0.5, 0.0, ${ze(e-1.001)}), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(${ze(t*8)}, ${ze(t*Math.ceil(e/8))}); return mix(textureLod(t, (a + ${ze(t)} * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + ${ze(t)} * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }`},As=s=>1324.5*Math.exp(17.62*s/(243.12+s))/(s+273.15),m0=s=>As(s)*(4283.8/(243.12+s)**2-1/(s+273.15)),Mr=2.23,vu=.65,gu=(s,t,e=18,i=vu)=>{let n=i*As(e)*(1-s)+As(t)*s,r=e+(t-e)*s,o=n-As(r);if(o<=0)return 0;let a=o/(1+Mr*m0(r)),l=r+Mr*a;return Math.max(0,a+(n-a-As(l))/(1+Mr*m0(l)))},v0=`float holds(float T) { return 1324.5 * exp(17.62 * T / (243.12 + T)) / (T + 273.15); } float grows(float T) { float a = 243.12 + T; return holds(T) * (4283.8 / (a * a) - 1.0 / (T + 273.15)); }
float fogOf(float f, vec2 t) { float q = ${ze(vu)} * holds(t.y) * (1.0 - f) + holds(t.x) * f, T = mix(t.y, t.x, f), s = q - holds(T); if (s <= 0.0) return 0.0; float d = s / (1.0 + ${ze(Mr)} * grows(T)), U = T + ${ze(Mr)} * d; return max(0.0, d + (q - d - holds(U)) / (1.0 + ${ze(Mr)} * grows(U))); }`,g0=`uniform sampler2D uDamp; uniform vec4 uDampN; float dampAt(vec3 p) { vec2 a = clamp((p.xz / ${ze(vn.w)} + 0.5) * uDampN.x, vec2(0.5), vec2(uDampN.x - 0.5)); float y = clamp(p.y / ${ze(vn.h)} * uDampN.y - 0.5, 0.0, uDampN.y - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125);
  return mix(textureLod(uDamp, (a + uDampN.x * vec2(j - 8.0 * r.x, r.x)) * uDampN.zw, 0.0).x, textureLod(uDamp, (a + uDampN.x * vec2(i - 8.0 * r.y, r.y)) * uDampN.zw, 0.0).x, y - j); }`,I1={puffs:[.022,.6,.1,1.8],eddies:[.03,1.3,.7],keep:.28,turns:16,sharp:1,give:[3,.005],stirred:.3,tow:.002},Zl=class{constructor(t,e){let i=this.n=P1[e]||32,n=i*3/2,r=Math.ceil(n/8),o=Math.ceil(2*n/8);this.g=t,this.time=0,this.idle=!0,this.size=[2*i,2*n,1/(2*i*8),1/(2*i*o)],this.vel=t.pair(i*8,i*r,"rgba16",!0),this.glide=t.tex(i*8,i*r,"rgba16",!0),this.curl=t.tex(i*8,i*r,"rgba16"),this.div=t.tex(i*8,i*r,"r16"),this.p=t.pair(i*8,i*r,"r16"),this.damp=t.pair(2*i*8,2*i*o,"r16",!0),this.try_=t.tex(2*i*8,2*i*o,"r16",!0);let a=vn.w/i,l=`const float H = ${ze(a)};`+mu("",i),c=ze(Be-Ut),h=26e-6,u="float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); } float bumps(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }",f=this.prog={};f.curl=t.program("air-curl",`${l} uniform sampler2D uV; out vec4 o; vec3 v(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).xyz; } void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); vec3 x = v(c + e.xyy) - v(c - e.xyy), y = v(c + e.yxy) - v(c - e.yxy), z = v(c + e.yyx) - v(c - e.yyx), w = vec3(y.z - z.y, z.x - x.z, x.y - y.x) / (2.0 * H); o = vec4(w, length(w)); }`),f.glide=t.program("air-glide",`${l} uniform sampler2D uV; uniform float uDt; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 p = vec3(c) + 0.5; o = tri(uV, p - uDt / H * tri(uV, p - 0.5 * uDt / H * texelFetch(uV, at(c), 0).xyz).xyz); }`),f.move=t.program("air-move",`${l}${u}${mu("f",2*i)} uniform sampler2D uV, uCurl, uTop, uGlide, uC; uniform vec3 uEddies; uniform float uDt, uTime, uLift, uKeep, uSharp; uniform vec4 uRod, uRodD, uRodV, uJug, uJugV, uFall; uniform vec2 uDraught; uniform float uTow; out vec4 o; vec4 v4(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0); } float w(ivec3 c) { return texelFetch(uCurl, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).w; }
void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; vec3 p = vec3(c) + 0.5, u = texelFetch(uV, at(c), 0).xyz, q = p - uDt / H * tri(uV, p - 0.5 * uDt / H * u).xyz; vec4 v = tri(uV, q); if (uSharp > 0.5) { /* what the look-up smeared is put back, as far as the cells round there allow (Selle 2008): a plume that is smeared rises slowly and stays as wide as the cup */ vec4 e = v + 0.5 * (texelFetch(uV, at(c), 0) - tri(uGlide, p + uDt / H * tri(uV, p + 0.5 * uDt / H * u).xyz)), lo = vec4(9.0), hi = vec4(-9.0); ivec3 b = ivec3(floor(q - 0.5)); for (int i = 0; i < 8; i++) { vec4 a = v4(b + ivec3(i & 1, i >> 1 & 1, i >> 2)); lo = min(lo, a); hi = max(hi, a); } v = clamp(e, lo, hi); } vec3 x = vec3((p.x / float(N) - 0.5) * ${ze(vn.w)}, p.y * H, (p.z / float(N) - 0.5) * ${ze(vn.w)}); float r = length(x.xz);
  v.w = ftri(uC, 2.0 * p).x; // the mean of the eight finer cells in this one
  const ivec2 e = ivec2(1, 0); v += min(0.15, uDt * ${ze(h)} / (H * H)) * (v4(c + e.xyy) + v4(c - e.xyy) + v4(c + e.yxy) + v4(c - e.yxy) + v4(c + e.yyx) + v4(c - e.yyx) - 6.0 * v4(c)); vec3 n = vec3(w(c + e.xyy) - w(c - e.xyy), w(c + e.yxy) - w(c - e.yxy), w(c + e.yyx) - w(c - e.yyx)); n /= length(n) + 1e-4; v.xyz += uDt * uKeep * H * cross(n, texelFetch(uCurl, at(c), 0).xyz);
  v.y += uDt * uLift * v.w; v.xz += (uDraught - v.xz) * uDt * 0.8 * smoothstep(0.05, 0.075, max(r, 0.35 * x.y)); v.xyz += uDt * uEddies.z * (vec3(bumps(x / uEddies.x + vec3(0, -uTime * uEddies.y, 0)), 0.5, bumps(x / uEddies.x + vec3(40.0, -uTime * uEddies.y, 7.0))) - 0.5) * smoothstep(0.0, 0.05, x.y) * min(1.0, 8.0 * v.w); // air is never still: eddies of the room, smaller than the cells
  if (uRod.w > 0.0) { vec3 a = x - uRod.xyz; float t = clamp(dot(a, uRodD.xyz), 0.0, 0.13), d = length(a - uRodD.xyz * t); v.xyz = mix(v.xyz, uRodV.xyz + cross(uRodV.w * uRodD.xyz, a), 0.85 * (1.0 - smoothstep(0.003, 0.011, d))); }
  if (uJug.w > 0.0) { float d = length(x - uJug.xyz) / uJug.w; v.xyz = mix(v.xyz, uJugV.xyz, 0.9 * (1.0 - smoothstep(0.75, 1.25, d))); }
  if (uFall.z > 0.0) { float d = length(x.xz - uFall.xy); v.y = mix(v.y, -0.6, uFall.z * (1.0 - smoothstep(0.002, 0.010, d)) * step(x.y, 0.066)); } // a stream drags air down with it
  if (c.y == 0) { if (r < ${ze(Q.R)}) { vec2 s = textureLod(uTop, vec2(x.x, x.z) / 0.109 * vec2(1.0, 0.5) + vec2(0.5, 0.25), 0.0).xy; v.xz = mix(v.xz, uTow * s, 0.6); v.y = max(0.0, v.y); } }
  if (x.y < ${c} && r > ${ze(Q.R-.001)} && r < ${ze(Q.RIM_R+.0055)}) v.xyz = vec3(0); o = vec4(clamp(v.xyz, -1.5, 1.5), clamp(v.w, 0.0, 1.0)); }`),f.div=t.program("air-div",`${l} uniform sampler2D uV; out vec4 o; vec3 v(ivec3 c) { return texelFetch(uV, at(clamp(c, ivec3(0), ivec3(N - 1, M - 1, N - 1))), 0).xyz; } void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); float low = c.y == 0 && length(vec2(c.xz) + 0.5 - 0.5 * float(N)) * H < 0.0585 ? -v(c).y : v(c - e.yxy).y; o.x = 0.5 * H * (v(c + e.xyy).x - v(c - e.xyy).x + v(c + e.yxy).y - low + v(c + e.yyx).z - v(c - e.yyx).z); }`);let d="uniform sampler2D uP; float near(ivec3 c, float me) { if (c.x < 0 || c.z < 0 || c.x >= N || c.z >= N || c.y >= M) return 0.0; if (c.y < 0) return length(vec2(c.xz) + 0.5 - 0.5 * float(N)) * H < 0.0585 ? me : 0.0; return texelFetch(uP, at(c), 0).x; }";f.press=t.program("air-press",`${l}${d} uniform sampler2D uDiv; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); float me = texelFetch(uP, at(c), 0).x; o.x = (near(c + e.xyy, me) + near(c - e.xyy, me) + near(c + e.yxy, me) + near(c - e.yxy, me) + near(c + e.yyx, me) + near(c - e.yyx, me) - texelFetch(uDiv, at(c), 0).x) / 6.0; }`),f.free=t.program("air-free",`${l}${d} uniform sampler2D uV; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M) return; const ivec2 e = ivec2(1, 0); vec4 v = texelFetch(uV, at(c), 0); float me = texelFetch(uP, at(c), 0).x; v.xyz -= 0.5 / H * vec3(near(c + e.xyy, me) - near(c - e.xyy, me), near(c + e.yxy, me) - near(c - e.yxy, me), near(c + e.yyx, me) - near(c - e.yyx, me)); o = v; }`);let v=`${l}${mu("f",2*i)} uniform sampler2D uV, uC; uniform float uDt; vec3 back(vec3 p, float s) { vec3 a = tri(uV, 0.5 * p).xyz; return p - s * 2.0 * uDt / H * tri(uV, 0.5 * p - 0.5 * s * uDt / H * a).xyz; }`;f.guess=t.program("damp-guess",`${v} out vec4 o; void main() { ivec3 c = fcell(); o = vec4(0); if (c.y >= fM) return; vec3 q = back(vec3(c) + 0.5, 1.0), w = max(-q, q - vec3(fN, fM, fN)); o.x = max(w.x, w.z) > 0.0 ? 0.0 : ftri(uC, q).x; }`),f.carry=t.program("damp-carry",`${v}${u} uniform sampler2D uTry, uTop; uniform vec4 uPuffs; uniform vec3 uGive; uniform float uTime; out vec4 o; void main() { ivec3 c = fcell(); o = vec4(0); if (c.y >= fM) return; vec3 p = vec3(c) + 0.5, q = back(p, 1.0); float v = texelFetch(uTry, fat(c), 0).x + 0.5 * (texelFetch(uC, fat(c), 0).x - ftri(uTry, back(p, -1.0)).x);
  ivec3 b = ivec3(floor(q - 0.5)); float lo = 1.0, hi = 0.0; for (int i = 0; i < 8; i++) { float a = texelFetch(uC, fat(clamp(b + ivec3(i & 1, i >> 1 & 1, i >> 2), ivec3(0), ivec3(fN - 1, fM - 1, fN - 1))), 0).x; lo = min(lo, a); hi = max(hi, a); } v = clamp(v, lo, hi); { const ivec2 e = ivec2(1, 0); float s = -6.0 * texelFetch(uC, fat(c), 0).x; ivec3 top = ivec3(fN - 1, fM - 1, fN - 1); s += texelFetch(uC, fat(min(c + e.xyy, top)), 0).x + texelFetch(uC, fat(max(c - e.xyy, ivec3(0))), 0).x + texelFetch(uC, fat(min(c + e.yxy, top)), 0).x + texelFetch(uC, fat(max(c - e.yxy, ivec3(0))), 0).x + texelFetch(uC, fat(min(c + e.yyx, top)), 0).x + texelFetch(uC, fat(max(c - e.yyx, ivec3(0))), 0).x; v += min(0.15, uDt * ${ze(4*h)} / (H * H)) * s; } vec3 w = max(-q, q - vec3(fN, fM, fN)); if (max(w.x, w.z) > 0.0) v = 0.0;
  vec2 x = (p.xz / float(fN) - 0.5) * ${ze(vn.w)}; float y = p.y * 0.5 * H; if (y < 5.0 * uGive.y && length(x) < ${ze(Q.R)}) { vec2 s = textureLod(uTop, x / 0.109 * vec2(1.0, 0.5) + vec2(0.5, 0.25), 0.0).xy; v += (1.0 - v) * min(1.0, uDt * uGive.x * exp(-y / uGive.y) * (uPuffs.z + uPuffs.w * bumps(vec3(x / uPuffs.x, uTime * uPuffs.y))) * (1.0 + uGive.z * min(1.0, length(s) * 3.0))); } /* a little more where the drink moves */ o.x = clamp(v, 0.0, 1.0); }`)}clear(){let t=this.g;t.begin(),t.clear(this.vel.r,this.vel.w,this.p.r,this.p.w,this.damp.r,this.damp.w),t.end(),this.idle=!0}step(t,{T:e,room:i=18,top:n,rod:r,jug:o,fall:a}){let l=this.g,c=this.prog,h=I1;if(e<i+12){this.idle||this.clear();return}this.idle=!1,t=Math.min(t,.05),this.time+=t;let u=this.time,f=e-3,d=(f-i)/293+.6*(As(f)-As(i)*vu)/1200,v=[.02*Math.sin(u*.37)+.012*Math.sin(u*1.13+1),.016*Math.cos(u*.29+2)+.01*Math.sin(u*.91)];l.begin(),l.run(c.curl,this.curl,{uV:this.vel.r}),h.sharp&&l.run(c.glide,this.glide,{uV:this.vel.r,uDt:t}),l.run(c.move,this.vel.w,{uV:this.vel.r,uCurl:this.curl,uTop:n,uDt:t,uTime:u%500,uLift:9.81*d,uKeep:h.keep,uGlide:this.glide,uSharp:h.sharp,uTow:Math.min(1,h.tow*this.n/vn.w),uC:this.damp.r,uEddies:h.eddies,uDraught:v,uRod:r?[...r.a,1]:[0,0,0,0],uRodD:r?[...r.dir,0]:[0,1,0,0],uRodV:r?[...r.v,0]:[0,0,0,0],uJug:o?[...o.at,o.r]:[0,0,0,0],uJugV:o?[...o.v,0]:[0,0,0,0],uFall:a?[...a,0]:[0,0,0,0]}),this.vel.swap(),l.run(c.div,this.div,{uV:this.vel.r});for(let g=0;g<h.turns;g++)l.run(c.press,this.p.w,{uP:this.p.r,uDiv:this.div}),this.p.swap();l.run(c.free,this.vel.w,{uV:this.vel.r,uP:this.p.r}),this.vel.swap(),l.run(c.guess,this.try_,{uV:this.vel.r,uC:this.damp.r,uDt:t}),l.run(c.carry,this.damp.w,{uV:this.vel.r,uC:this.damp.r,uTry:this.try_,uTop:n,uPuffs:h.puffs,uGive:[...h.give,h.stirred],uDt:t,uTime:u%500}),this.damp.swap(),l.end()}};var L1={lite:{rip:0,n:160,l:32,map:224,glow:40,gl:12,skin:192},low:{rip:256,n:192,l:40,map:256,glow:48,gl:16,skin:256},medium:{rip:256,n:256,l:48,map:384,glow:56,gl:24,skin:384},high:{rip:256,n:384,l:72,map:512,glow:64,gl:32,skin:512},ultra:{rip:512,n:512,l:88,map:768,glow:80,gl:40,skin:768}},ee=s=>{let t=String(s);return/[.e]/.test(t)?t:t+".0"},x0=.058,y0=2.2,N1=4e-8,Fn=64,xu=1024,gn=6,F1=[.72,1.45,.86,1.18],Er=`
uniform vec4 uDyeN; const float DYE_HALF = ${ee(ce)};
float layerOf(vec4 P, float d) { return P.y * log(1.0 + max(d, 0.0) * P.w) / P.z; }
float depthOf(vec4 P, float l) { return (exp(P.z * l / P.y) - 1.0) / P.w; }
vec2 tileOf(vec4 P, float j, vec2 q) { float row = floor((j + 0.5) / 8.0); return (q + vec2(j - 8.0 * row, row) * P.x) / vec2(8.0 * P.x, ceil((P.y - 0.5) / 8.0) * P.x); }
vec2 cellOf(vec4 P, vec2 xz) { return clamp((xz / DYE_HALF * 0.5 + 0.5) * P.x, vec2(0.5), vec2(P.x - 0.5)); }
float slotOf(vec4 P, float d) { return clamp(layerOf(P, d) - 0.5, 0.0, P.y - 1.001); }
`,Tr=`
#define layered(S_, P_, XZ_, D_) mix(textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)), cellOf(P_, XZ_)), 0.0), textureLod(S_, tileOf(P_, floor(slotOf(P_, D_)) + 1.0, cellOf(P_, XZ_)), 0.0), fract(slotOf(P_, D_)))
#define dyeAt(S_, XZ_, D_) layered(S_, uDyeN, XZ_, D_)
`,_o=`
uniform vec4 uBaseA, uBaseS, uPourA, uPourS;
vec4 absorbs(float c) { return mix(uBaseA, uPourA, c); }
vec4 scatters(float c) { return mix(uBaseS, uPourS, c); }
`,D1=[0,0,0,1],U1={uIceN:0,uIceAt:new Float32Array(4*Ue),uIceQ:new Float32Array(4*Ue)},wo=class{constructor(t,{tier:e="high",liquid:i,film:n=1,spread:r=y0,lazy:o=!1,...a}){let l=d0[e],c=this.D=L1[e];this.tier=e;let h=this.g=new $l(t);this.flow=new Yl(h,{...l,cup:{R:Q.R,RIM_R:Q.RIM_R,INNER_H:Q.INNER_H,depth:Q.DEPTH,floorY:Q.FLOOR_Y,innerRadius:gi},liquid:i,film:n,lazy:o,...a});let{N:u,M:f}=this.flow,d=u*8,v=u*Math.ceil(f/8);this.dye=h.pair(c.n*8,c.n*Math.ceil(c.l/8),"r16",!0),this.path=h.pair(d,v,"rgba16",!0),this.top=h.tex(u,u,"rgba16",!0),this.slope=h.tex(u,u,"rgba16",!0),this.mix=h.pair(d,v,"rgba16",!0),this.even=h.pair(1,1,"rgba32",!1),this.map=h.tex(c.map,c.map,h.linear32?"rgba32":"rgba16",!0),this.drift=h.tex(Fn,2*Fn,"rgba32"),this.even2=h.tex(u,u,"rg32"),this.dents=h.tex(c.map,c.map,"rgba16",!0),this.list=h.tex(64,xu/64,"rgba32"),this.listed=new Float32Array(xu*4),this.floats=0;{let g=c.glow,p=c.gl,m=g*8,y=g*Math.ceil(p/8);this.uGlowN=[g,p,3.6,(Math.exp(3.6)-1)/x0],this.thin=h.tex(m,y,"r16",!0),this.load=h.tex(g,g,"r16",!0),this.beam=h.tex(m,y,"rgba16",!0),this.phi=h.pair(m,y,"rgba16",!0),this.glow=h.tex(m,y,"rgba16",!0),this.turn=0}this.skin=h.pair(c.skin,c.skin,"r16",!0),this.rip=c.rip?new Jl(h,c.rip,this.flow.h):null,this.pressed={},this.wall=new Bl(h,c.n<200?256:512,this.flow.h,`${Er}${Tr}`),this.steam=new Zl(h,e),this.optics={uBaseA:[.87,.29,.147,.076],uBaseS:[.0038,.0035,.0034,.0031],uPourA:[.0579,.0295,.0215,.016],uPourS:[6.87,5.86,5.44,5.07],uSunIn:[0,1,0],uWallLoss:.04,uSide:0},this.sums=[];for(let g=c.n/4;g>1;)g=Math.ceil(g/4),this.sums.push(h.tex(g,g,"rg32"));this.columns=h.tex(c.n/4,c.n/4,"rg32"),this.weight=[0,0],this.heatPull=0,this.spread=r,this.near=new Float32Array(8*Fn*Fn),this.sources=[],this.cream=0,this.time=0,this.activity=0,this._programs(),o||this.reset()}set spread(t){let e=this.D;this.uDyeN=[e.n,e.l,t,(Math.exp(t)-1)/x0]}_programs(){let{N:t,M:e,h:i,Y0:n}=this.flow,r=this.g,o=this.D,a=this.p={},l=`const int N = ${t}, M = ${e}; const float H = ${ee(i)}, Y0 = ${ee(n)}, X0 = ${ee(-ce)}, FLOOR = ${ee(Q.FLOOR_Y)};
ivec2 at(ivec3 c) { return ivec2(c.x + N * (c.y & 7), c.z + N * (c.y >> 3)); } ivec3 cell() { ivec2 f = ivec2(gl_FragCoord.xy), t = f / N; return ivec3(f.x - t.x * N, t.y * 8 + t.x, f.y - t.y * N); }
vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }
vec3 vel(sampler2D t, vec3 p) { return vec3(tri(t, p + vec3(0.5, 0, 0)).x, tri(t, p + vec3(0, 0.5, 0)).y, tri(t, p + vec3(0, 0, 0.5)).z); }
`,c=`const int D = ${o.n}, L = ${o.l};
${Er}${Tr}`;a.path=r.program("path",`${l} uniform sampler2D uV, uS, uWall, uWas; uniform float uDt, uMore, uThins, uNu, uClock, uGusts; out vec4 o; float E, own;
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
void main() { ivec3 c = cell(); o = vec4(0); E = texelFetch(uS, c.xz, 0).x; float sd = texelFetch(uWall, at(c), 0).w; if (c.y >= M || sd > 3.0 || float(c.y) > E + 2.5) return; own = E > 2.0 ? uThins * smoothstep(0.0, -1.5, sd) : 0.0; vec3 p = vec3(c) + 0.5, q = p; float s = uDt / H / 3.0; for (int i = 0; i < 3; i++) q -= s * go(q - 0.5 * s * go(q)); if (uGusts > 0.0) q -= gust(p, sd); o = vec4(q - p, 0); if (uMore > 0.5) o.xyz += tri(uWas, q).xyz; }`),a.top=r.program("top",`${l} uniform sampler2D uX, uS; layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); float E = e(c); o0 = vec4(tri(uX, vec3(gl_FragCoord.x, E, gl_FragCoord.y)).xyz, 0); o1 = vec4(E - ${ee(this.flow.E0)}, 0.5 * (e(c + ivec2(1, 0)) - e(c - ivec2(1, 0))), 0.5 * (e(c + ivec2(0, 1)) - e(c - ivec2(0, 1))), 0); }`),a.dye=r.program("dye",`${l}${c}${pn} uniform sampler2D uX, uTop, uSlope, uC, uEven; uniform vec4 uSrc[${gn}], uSrc2[${gn}]; out vec4 o;
// Cream does not go in evenly: the stream rolls up the coffee around it, and a drop's crater folds it in, in lumps a millimetre or two wide (Papanicolaou and List 1988: about a quarter up and down, more toward the edge)
float dice(ivec3 c) { uint h = uint(c.x + 4096) * 374761393u + uint(c.y + 4096) * 668265263u + uint(c.z + 4096) * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; return float((h ^ (h >> 16)) & 65535u) / 65535.0; }
float lumps(vec3 p) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p); f *= f * (3.0 - 2.0 * f); vec4 a = vec4(dice(i), dice(i + ivec3(1, 0, 0)), dice(i + ivec3(0, 1, 0)), dice(i + ivec3(1, 1, 0))), b = vec4(dice(i + ivec3(0, 0, 1)), dice(i + ivec3(1, 0, 1)), dice(i + ivec3(0, 1, 1)), dice(i + 1)); a = mix(a, b, f.z); a.xy = mix(a.xz, a.yw, f.x); return mix(a.x, a.y, f.y) * 2.0 - 1.0; } // from -1 to 1
uniform float uClock; float flat_, arm_; uniform float uFade; // the last look-up drawn with straight lines, and the mean a cell and a half away
float look(float j, vec2 q) { q = clamp(q, vec2(0.5), vec2(uDyeN.x - 0.5)); vec2 b = floor(q - 0.5) + 0.5, f = q - b, f2 = f * f, f3 = f2 * f, w0 = f2 - 0.5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1.0, w3 = 0.5 * (f3 - f2), w2 = 1.0 - w0 - w1 - w3, s = w1 + w2, m = b + w2 / s, a = b - 1.0, z = b + 2.0; vec2 lim = vec2(uDyeN.x - 0.5); a = clamp(a, vec2(0.5), lim); z = clamp(z, vec2(0.5), lim); m = clamp(m, vec2(0.5), lim);
  float k0 = s.x * w0.y, k1 = w0.x * s.y, k2 = s.x * s.y, k3 = w3.x * s.y, k4 = s.x * w3.y; float mid = textureLod(uC, tileOf(uDyeN, j, m), 0.0).x; vec4 e = vec4(textureLod(uC, tileOf(uDyeN, j, vec2(m.x, a.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(a.x, m.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(z.x, m.y)), 0.0).x, textureLod(uC, tileOf(uDyeN, j, vec2(m.x, z.y)), 0.0).x); arm_ = dot(e, vec4(0.25)); float v = (dot(vec4(k0, k1, k3, k4), e) + k2 * mid) / (k0 + k1 + k2 + k3 + k4);
  ivec2 t = ivec2(b - 0.5) + ivec2(int(j) & 7, int(j) >> 3) * D, u = min(ivec2(b + 0.5), ivec2(D - 1)) + ivec2(int(j) & 7, int(j) >> 3) * D; float p = texelFetch(uC, t, 0).x, r = texelFetch(uC, ivec2(u.x, t.y), 0).x, x = texelFetch(uC, ivec2(t.x, u.y), 0).x, y = texelFetch(uC, u, 0).x; flat_ = mix(mix(p, r, f.x), mix(x, y, f.x), f.y); return clamp(v, min(min(p, r), min(x, y)), max(max(p, r), max(x, y))); }
void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / D; int l = t.y * 8 + t.x; o = vec4(0); if (l >= L) return; vec2 q = vec2(g - t * D) + 0.5; float d = depthOf(uDyeN, float(l) + 0.5); vec2 xz = (q / uDyeN.x * 2.0 - 1.0) * DYE_HALF, uv = q / uDyeN.x; vec4 S = textureLod(uSlope, uv, 0.0); float E = S.x + ${ee(this.flow.E0)}, y = Y0 + E * H - d - FLOOR, r = length(xz);
  // outside the wall the volume repeats what is just inside, so that nothing false bleeds in
  float R = cupInnerRadius(max(y, 0.0008)) - 0.0002; if (r > R + 0.004) return; vec2 in_ = r > R ? xz * R / r : xz; vec3 p = vec3((in_.x - X0) / H, max(E - d / H, (FLOOR + 0.0003 - Y0) / H), (in_.y - X0) / H), a = tri(uX, p).xyz, s = textureLod(uTop, uv, 0.0).xyz; vec2 e = p.xz + a.xz; float dd = d + H * (s.y - a.y + dot(S.yz, a.xz - s.xz)), k = slotOf(uDyeN, dd), j = floor(k);
  vec2 c = clamp((e * H + X0) / DYE_HALF * 0.5 + 0.5, 0.0, 1.0) * uDyeN.x; float f = k - j, f2 = f * f, f3 = f2 * f; float A = look(j, c), even = flat_, far = arm_, B = look(j + 1.0, c), v = clamp((1.5 * f3 - 2.5 * f2 + 1.0) * A + (0.5 * f + 2.0 * f2 - 1.5 * f3) * B + (f2 - 0.5 * (f3 + f)) * textureLod(uC, tileOf(uDyeN, max(j - 1.0, 0.0), c), 0.0).x + 0.5 * (f3 - f2) * textureLod(uC, tileOf(uDyeN, min(j + 2.0, uDyeN.y - 1.0), c), 0.0).x, min(A, B), max(A, B)); vec4 bal = texelFetch(uEven, ivec2(0), 0); even = mix(even, flat_, f); v -= even; v = even + v * (1.0 - max(0.0, v > 0.0 ? bal.z : -bal.z)); v += bal.x * v;
  // A sharp look-up would dip below nothing beside a thread of cream. Those dips are cut off, but the peaks that belong to them are not, so every look-up made cream: half as much again in three seconds. The peaks (or, in cream, the dips) give up just as much as keeps the amount (bal.z)
  v = mix(v, mix(far, arm_, f), uFade); // cream spreads by itself, slowly
  for (int i = 0; i < ${gn}; i++) if (uSrc[i].w > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, d - uSrc[i].y, xz.y - uSrc[i].z); float lump = 0.7 * lumps(vec3(xz.x, z.y * 0.6 - 0.9 * uClock, xz.y) / 0.0017) + 0.5 * lumps(vec3(xz.y, z.y * 0.6 - 0.7 * uClock, xz.x) / 0.0008); z.y = max(abs(z.y) - uSrc2[i].x, 0.0) * uSrc2[i].w; z *= 1.0 + 0.3 * lump; float w = abs(uSrc2[i].z - 1.0) < 0.5 ? exp(-dot(z, z) / (uSrc[i].w * uSrc[i].w)) : 1.0 - smoothstep(uSrc[i].w - 0.0002, uSrc[i].w + 0.0002, length(z)); v = max(v, w * clamp(1.0 - 0.45 * max(0.0, lump + 0.1), 0.0, 1.0) * uSrc2[i].y * (uSrc2[i].z > 1.5 ? texelFetch(uEven, ivec2(0), 0).y : 1.0)); } // coffee that the stream draws in thins it: y tells how much
  o = vec4(clamp(v, 0.0, 1.0), 0, 0, 0); }`),a.mix=r.program("mix",`${l}${c} uniform sampler2D uC, uS, uX, uT, uWall; uniform vec4 uHeat; uniform vec4 uSrc[${gn}], uSrc2[${gn}]; out vec4 o; void main() { ivec3 c = cell(); o = vec4(0); if (c.y >= M || texelFetch(uWall, at(c), 0).w > 1.5) return; float E = texelFetch(uS, c.xz, 0).x; vec3 p = vec3(c) + 0.5; if (p.y > E + 2.0) return; vec2 xz = p.xz * H + X0; float d = max((E - p.y) * H, 0.0); float s = 0.0; for (int i = 0; i < 4; i++) s += 0.25 * dyeAt(uC, xz + (vec2(i & 1, i >> 1) - 0.5) * 0.5 * H, max(0.0, d + (float(i == 1 || i == 2) - 0.5) * 0.5 * H)).x;
  float T = tri(uT, p + tri(uX, p).xyz).z; for (int i = 0; i < ${gn}; i++) if (uSrc[i].w > 0.0 && uSrc2[i].y > 0.0) { vec3 z = vec3(xz.x - uSrc[i].x, max(abs(d - uSrc[i].y) - uSrc2[i].x, 0.0), xz.y - uSrc[i].z); T = mix(T, uHeat.x, clamp(1.5 - length(z) / uSrc[i].w, 0.0, 1.0)); }
  if (p.y > E - 1.0) T -= uHeat.y; o = vec4(s, 0, T, 0); }`),a.columns=r.program("columns",`${l}${c}${pn} uniform sampler2D uC, uSlope; out vec4 o; void main() { vec2 uv = gl_FragCoord.xy / float(D / 4), xz = (uv * 2.0 - 1.0) * DYE_HALF; float E = textureLod(uSlope, uv, 0.0).x + ${ee(this.flow.E0)}, y = Y0 + E * H - FLOOR, r = length(xz), s = 0.0; for (int l = 0; l < L; l++) { float a = depthOf(uDyeN, float(l)), b = depthOf(uDyeN, float(l) + 1.0); if (cupInnerRadius(max(0.0, y - 0.5 * (a + b))) < r || y < a) break; float t = 0.0; for (int i = 0; i < 4; i++) t += textureLod(uC, tileOf(uDyeN, float(l), uv * uDyeN.x + 2.0 * vec2(i & 1, i >> 1) - 1.0), 0.0).x; s += (min(b, y) - a) * 0.25 * t; } o = vec4(s * 1000.0, 0, 0, 0); }`),a.sum=r.program("sum","uniform sampler2D uX; out vec4 o; void main() { ivec2 c = ivec2(gl_FragCoord.xy) * 4, z = textureSize(uX, 0); vec2 s = vec2(0); for (int i = 0; i < 16; i++) { ivec2 q = c + ivec2(i & 3, i >> 2); if (q.x < z.x && q.y < z.y) s += texelFetch(uX, q, 0).xy; } o = vec4(s, 0, 0); }"),a.even=r.program("even","uniform sampler2D uX, uWas; uniform float uWant, uUnit, uTicks; out vec4 o; void main() { float have = texelFetch(uX, ivec2(0), 0).x * uUnit, s = (have - uWant) / max(uWant, 0.05), sum = clamp(texelFetch(uWas, ivec2(0), 0).w + 0.6 * uTicks * s, -1.0, 1.0); o = vec4(-clamp(0.15 * uTicks * sign(s) * max(abs(s) - 0.006, 0.0), -0.01, 0.01), clamp(1.0 - 14.0 * (have - uWant) / max(uWant, 1.0), 0.3, 1.0), uTicks > 0.0 ? clamp(sum + 8.0 * s, -1.0, 1.0) : 0.0, sum); }"),a.coef=r.program("coef",`${l} uniform sampler2D uS; out vec4 o; float e(ivec2 c) { return texelFetch(uS, clamp(c, ivec2(0), ivec2(N - 1)), 0).x - ${ee(this.flow.E0)}; } void main() { ivec2 c = ivec2(gl_FragCoord.xy); const float W[5] = float[5](-0.1041667, 0.25, 0.7083333, 0.25, -0.1041667); float m = 0.0; for (int j = 0; j < 5; j++) for (int i = 0; i < 5; i++) m += W[i] * W[j] * e(c + ivec2(i - 2, j - 2)); o = vec4(m, texelFetch(uS, c, 0).y, 0, 0); }`),a.map=r.program("map",`${l}${Ts}${p0}${e0}${_r} uniform sampler2D uE, uDents; uniform float uDented; uniform vec4 uRise, uPin, uHeap; out vec4 o; void main() { vec2 xz = (gl_FragCoord.xy / float(${o.map}) - 0.5) * ${ee(2.06*Q.R)}, q = (xz - X0) / H - 0.5, b = floor(q), f = q - b, g = 1.0 - f; vec4 X = vec4(g.x * g.x * g.x, 4.0 - 6.0 * f.x * f.x + 3.0 * f.x * f.x * f.x, 4.0 - 6.0 * g.x * g.x + 3.0 * g.x * g.x * g.x, f.x * f.x * f.x) / 6.0, Y = vec4(g.y * g.y * g.y, 4.0 - 6.0 * f.y * f.y + 3.0 * f.y * f.y * f.y, 4.0 - 6.0 * g.y * g.y + 3.0 * g.y * g.y * g.y, f.y * f.y * f.y) / 6.0, dX = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, 1.0 + 2.0 * f.x - 3.0 * f.x * f.x, f.x * f.x) * 0.5, dY = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, 1.0 + 2.0 * f.y - 3.0 * f.y * f.y, f.y * f.y) * 0.5; vec3 s = vec3(0); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) { float e = texelFetch(uE, clamp(ivec2(b) + ivec2(i - 1, j - 1), ivec2(0), ivec2(N - 1)), 0).x; s += e * vec3(X[i] * Y[j], dX[i] * Y[j], X[i] * dY[j]); }
  // around a drop, the exact curve: laid on the level the liquid has there
  for (int i = 0; i < HITS; i++) { if (uHit[i].w <= 0.0) continue; vec2 e = xz - uHit[i].xy; float r = length(e), w = dropShare(i, r); if (w <= 0.0) continue; float R = DROP_REACH * uHit[i].w, m = 0.0, n = 0.0, far = dropHeight(i, R) / H; vec2 t = vec2(0); for (int k = 0; k < 12; k++) { float a = 6.2831853 * float(k) / 12.0; vec2 d = vec2(cos(a), sin(a)), q = uHit[i].xy + d * R; if (dropRing(i, q) < 0.5) continue; float h = texelFetch(uE, ivec2((q - X0) / H), 0).x - far; m += h; n += 1.0; t += h * d; } if (n < 1.0) continue; m /= n; t = n > 11.0 ? t / 6.0 / R : vec2(0); float z = dropHeight(i, r), l = 0.00012, dz = (dropHeight(i, r + l) - dropHeight(i, max(0.0, r - l))) / (r < l ? r + l : 2.0 * l); s = mix(s, vec3(m + dot(t, e) + z / H, t * H + e / max(r, 1e-5) * dz), w); }
  vec3 fine = ripples(xz); for (int i = 0; i < HITS; i++) if (uHit[i].w > 0.0) fine *= 1.0 - dropShare(i, length(xz - uHit[i].xy)); s += vec3(fine.x / H, fine.yz); if (uHeap.z > 1e-5) { vec2 e = xz - uHeap.xy; float w = uHeap.w * uHeap.w, k = uHeap.z * exp(-dot(e, e) / w); s += vec3(k / H, -2.0 * k / w * e); }
  // surface tension pulls the edge of the liquid up the wall
  float r = length(xz), w = max(0.0, uRise.y - r); vec2 n = xz / max(r, 1e-5); // how high its edge stands is kept in wall.js
  float c = edgeAt(n) * exp(-w / uRise.z); vec2 g_ = s.yz + n * c / uRise.z;
  if (uPin.w > 0.0) { vec2 e = xz - uPin.xy; float d = max(length(e), 1e-5), q = 0.75 * uRise.x * uPin.w * exp(-max(0.0, d - uPin.z) / 0.0014); c += q; if (d > uPin.z) g_ -= e / d * q / 0.0014; }
  for (int i = 0; i < ${Ue}; i++) if (i < uIceN) { vec3 p = vec3(xz.x, s.x * H, xz.y); float d = iceFar(i, p), e = 0.0002; if (d < 0.012) { float q = 0.0011 * exp(-max(d, 0.0) / 0.0021); c += mix(-0.0015, q, smoothstep(-0.0016, 0.0, d)); /* inside the ice there is no drink: its level is kept low there, or the coarse mesh would show through the top of the cube */ if (d > -0.0015) /* it goes on under the edge of the ice: a surface that turned flat right there would mirror the whole sky again in a line one pixel wide */ g_ -= vec2(iceFar(i, p + vec3(e, 0, 0)) - d, iceFar(i, p + vec3(0, 0, e)) - d) / e * q / 0.0021; } } /* water climbs the side of ice, too */
  o = vec4((s.x * H + c) * 1000.0, g_, 0.0); if (uDented > 0.5) { vec3 e = texelFetch(uDents, ivec2(gl_FragCoord.xy), 0).xyz; float k = exp(-max(e.x, 0.0) / 0.4); o.xyz += vec3(0.4 * (1.0 - k), k * e.yz); } /* in a crowd it rises no higher than a film's height */ }`),a.dent=r.program("dent","in vec2 vP; flat in vec2 vA; out vec4 o; void main() { float l = max(length(vP), 1e-6), d = l - vA.x, e = vA.y * exp(-max(d, 0.0) / 0.0015); o = vec4(e * 1000.0, d > 0.0 ? -vP / l * e / 0.0015 : vec2(0.0), 0.0); }",`uniform sampler2D uList; out vec2 vP; flat out vec2 vA; void main() { /* vA: radius, height */
  vec4 q = texelFetch(uList, ivec2(gl_InstanceID & 63, gl_InstanceID >> 6), 0); vA = q.zw; vP = (vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0) * (vA.x + 0.006); gl_Position = vec4((q.xy + vP) / ${ee(1.03*Q.R)}, 0.0, 1.0); }`),a.skin=r.program("skin",`${l} uniform sampler2D uSkin, uTop; uniform float uDt, uMist; out vec4 o; void main() { vec2 uv = gl_FragCoord.xy / ${ee(o.skin)}, a = textureLod(uTop, uv, 0.0).xz; float v = textureLod(uSkin, uv + a / float(N), 0.0).x, speed = length(a) * H / uDt; o = vec4(v + (uMist * exp(-speed * 14.0) - v) * min(1.0, uDt * (0.35 + 20.0 * speed)), 0, 0, 0); }`);let h=`const int GN = ${o.glow}, GL = ${o.gl}; uniform vec4 uGlowN; ivec3 gcell() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / GN; return ivec3(g.x - t.x * GN, t.y * 8 + t.x, g.y - t.y * GN); } ivec2 gat(ivec3 c) { return ivec2(c.x + GN * (c.y & 7), c.z + GN * (c.y >> 3)); } vec2 gxz(ivec3 c) { return ((vec2(c.xz) + 0.5) / float(GN) * 2.0 - 1.0) * DYE_HALF; }`;a.thin=r.program("thin",`${l}${c}${h} uniform sampler2D uC; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c); float s = 0.0, w = 2.0 * DYE_HALF / float(GN); for (int j = 0; j < 2; j++) { float d = depthOf(uGlowN, float(c.y) + 0.25 + 0.5 * float(j)); for (int i = 0; i < 9; i++) s += dyeAt(uC, xz + w * vec2(i % 3 - 1, i / 3 - 1) / 3.0, d).x; } o = vec4(s / 18.0, 0, 0, 0); }`),a.load=r.program("load",`${l}${c}${h}${pn} uniform sampler2D uThin; out vec4 o; void main() { ivec2 p = ivec2(gl_FragCoord.xy); float r = length(gxz(ivec3(p.x, 0, p.y))), far = 0.0, s = 0.0, low = 0.0; for (int j = 0; j < GL; j++) { float a = depthOf(uGlowN, float(j)), b = depthOf(uGlowN, float(j + 1)); if (0.5 * (a + b) > ${ee(Q.DEPTH)} || r > cupInnerRadius(${ee(Q.DEPTH)} - 0.5 * (a + b))) break; low = texelFetch(uThin, gat(ivec3(p.x, j, p.y)), 0).x; s += low * (b - a) * 1000.0; far = b * 1000.0; } o = vec4(max(s - low * far, 0.0), 0, 0, 0); /* what floats on top, over and above what is stirred in down to the floor */ }`),a.beam=r.program("beam",`${l}${c}${h}${_o}${pn} uniform sampler2D uThin, uLit; uniform vec3 uSunIn; uniform float uSide; out vec4 o; void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; vec2 xz = gxz(c), lean = uSunIn.xz / uSunIn.y; float l = float(c.y), d = depthOf(uGlowN, l + 0.5), top = depthOf(uGlowN, l), a = 0.0; vec4 tau = vec4(0), sky = vec4(0); /* along the sun's path; the light of the room comes from all sides, in a cone that the surface narrows */
  if (c.y > 0) for (int i = 0; i < 6; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 6.0), m = 0.5 * (a + b); float q = layered(uThin, uGlowN, xz + lean * (d - m), m).x; tau += (absorbs(q) + scatters(q)) * (b - a) * 1000.0 * (uSide > 0.5 ? step(length(xz + lean * (d - m)), cupInnerRadius(max(0.0, ${ee(Q.DEPTH)} - m)) + 0.0005) : 1.0) /* sun that comes in through the side of a glass cup starts at the wall */; a = b; }
  for (int j = 0; j < 4; j++) { vec2 g = 0.55 * vec2(j == 0 ? 0.92 : j == 1 ? -0.92 : j == 2 ? 0.39 : -0.39, j == 0 ? 0.39 : j == 1 ? -0.39 : j == 2 ? -0.92 : 0.92), e = xz + g * d; vec4 t = vec4(0); a = 0.0; e *= min(1.0, ${ee(Q.R-.001)} / max(length(e), 1e-4)); if (c.y > 0) for (int i = 0; i < 4; i++) { float b = depthOf(uGlowN, l * float(i + 1) / 4.0), m = 0.5 * (a + b); float z = layered(uThin, uGlowN, mix(e, xz, m / d), m).x; t += (absorbs(z) + scatters(z)) * (b - a) * 1000.0; a = b; } sky += 0.25 * textureLod(uLit, e / DYE_HALF * 0.5 + 0.5, 0.0).y * exp(-1.25 * t); }
  vec2 in_ = xz + lean * d, L = textureLod(uLit, in_ / DYE_HALF * 0.5 + 0.5, 0.0).xy * max(uSide, 1.0 - smoothstep(${ee(Q.R-.001)}, ${ee(Q.R+.001)}, length(in_))); float h = texelFetch(uThin, gat(c), 0).x; vec4 own = max((absorbs(h) + scatters(h)) * (depthOf(uGlowN, l + 1.0) - top) * 1000.0, 1e-3), s1 = own / uSunIn.y, s2 = 1.25 * own;
  o = L.x / uSunIn.y * exp(-tau / uSunIn.y) * (1.0 - exp(-s1)) / s1 + 1.2 * sky * (1.0 - exp(-s2)) / s2; /* the mean over the layer, so that thick layers on small machines come out as bright as thin ones */ }`),a.phi=r.program("phi",`${l}${c}${h}${_o}${pn} uniform sampler2D uThin, uBeam, uPhi; uniform float uOmega, uWallLoss, uFill; out vec4 o; const float W = ${ee(2e3*ce/o.glow)};
bool in_(ivec3 c) { return c.x >= 0 && c.z >= 0 && c.y >= 0 && c.x < GN && c.z < GN && c.y < GL && length(gxz(c)) < cupInnerRadius(max(0.0, ${ee(Q.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) + 0.0004; } vec4 st(ivec3 c) { float m = texelFetch(uThin, gat(c), 0).x; return max(absorbs(m) + scatters(m), 0.02); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; if (!in_(c)) { float n = 0.0; for (int i = 0; i < 5; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.x < 0 || q.z < 0 || q.y < 0 || q.x >= GN || q.z >= GN) continue; vec4 v = texelFetch(uPhi, gat(q), 0); if (v.w > 0.0) { o += v; n += 1.0; } } o /= max(n, 1.0); return; }
  float m = texelFetch(uThin, gat(c), 0).x; vec4 A = absorbs(m), S = scatters(m), T = max(A + S, 0.02), x = texelFetch(uPhi, gat(c), 0); float l = float(c.y), t = 1000.0 * (depthOf(uGlowN, l + 1.0) - depthOf(uGlowN, l)), y = 1000.0 * depthOf(uGlowN, l + 0.5); vec4 num = S * texelFetch(uBeam, gat(c), 0) * t, den = A * t;
  for (int i = 0; i < 6; i++) { ivec3 q = c + ivec3(i == 0 ? 1 : i == 1 ? -1 : 0, i == 4 ? 1 : i == 5 ? -1 : 0, i == 2 ? 1 : i == 3 ? -1 : 0); if (q.y < 0) { den += 1.0 / (5.7 + 1.5 * t * T); continue; } float dist = i < 4 ? W : abs(1000.0 * depthOf(uGlowN, float(q.y) + 0.5) - y), area = i < 4 ? t / W : 1.0; if (!in_(q)) { den += area * uWallLoss * (i < 4 ? 1.0 : 1.0); continue; } vec4 v = texelFetch(uPhi, gat(q), 0), s = 0.5 * (T + st(q)), R = abs(v - x) / (dist * s * max(0.5 * (v + x), 1e-4)), D_ = 2.0 / (3.0 + sqrt(9.0 + 4.0 * R * R)) / s, w = area * D_ / dist * (i < 4 ? 1.0 : 1.0); num += w * v; den += w; }
  o = max(mix(x, num / den, uOmega), 1e-6); }`),a.glow=r.program("glow",`${l}${c}${h}${pn} uniform sampler2D uPhi, uBeam; uniform vec4 uShare; uniform float uFill; out vec4 o; float wall(ivec3 c) { return cupInnerRadius(max(0.0, ${ee(Q.DEPTH)} + uFill - depthOf(uGlowN, float(c.y) + 0.5))) - length(gxz(c)); } vec4 all_(ivec3 c) { ivec2 p = gat(c); return texelFetch(uPhi, p, 0) + uShare * texelFetch(uBeam, p, 0); }
void main() { ivec3 c = gcell(); o = vec4(0); if (c.y >= GL) return; const float W = 2.0 * DYE_HALF / float(GN); if (wall(c) > W) { o = all_(c); return; }
  vec4 here = vec4(0), up = vec4(0); float n = 0.0, m = 0.0; for (int i = 0; i < 25; i++) { ivec3 e = ivec3(i % 5 - 2, 0, i / 5 - 2), q = clamp(c + e, ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float a = wall(q), w = a >= 0.0 && a <= 1.5 * W ? exp(-0.35 * float(e.x * e.x + e.z * e.z)) : 0.0; here += w * all_(q); n += w; }
  for (int i = 0; i < 27; i++) { ivec3 q = clamp(c + ivec3(i % 3 - 1, -1 - i / 9, i / 3 % 3 - 1), ivec3(0), ivec3(GN - 1, GL - 1, GN - 1)); float w = wall(q) >= 0.0 ? (i < 9 ? 1.0 : i < 18 ? 0.01 : 0.0001) : 0.0; up += w * all_(q); m += w; } /* under a wall that slants away, the layers above */
  o = n > 0.0 ? here / n : m > 0.0 ? up / m : texelFetch(uPhi, gat(c), 0); }`),a.view=r.program("view",`${l} uniform sampler2D uV, uS; out vec4 o; void main() { vec2 p = gl_FragCoord.xy; vec3 u = vel(uV, vec3(p.x, texelFetch(uS, ivec2(p), 0).x - 1.0, p.y)); o = vec4(u.x, u.z, 0, 0); }`),a.near=r.program("near",`${l}${c} uniform sampler2D uV, uS, uC; out vec4 o; void main() { vec2 p = gl_FragCoord.xy / float(${Fn}) * float(N); if (p.y > float(N)) { o = vec4(dyeAt(uC, (p - vec2(0.0, N)) * H + X0, 0.0006).x, 0, 0, 0); return; } /* above the map of the flow: how much of what was poured is at the surface */ float E = texelFetch(uS, ivec2(p), 0).x; vec3 u = vel(uV, vec3(p.x, E - 1.0, p.y)); o = vec4(u.x, u.z, (E - ${ee(this.flow.E0)}) * H, u.y); }`)}setLiquid(t,e,{spread:i=y0,weight:n=[0,0],heat:r=0,blend:o=null}={}){this.flow.setLiquid(t,e),this.flow.blend=o,this.spread=i,this.weight=n,this.heatPull=r}reset(){this.flow.reset();let t=this.g;t.begin(),t.clear(this.dye.r,this.dye.w,this.path.r,this.path.w,this.top,this.slope,this.mix.r,this.mix.w,this.drift,this.skin.r,this.skin.w,this.phi.r,this.phi.w),this.rip?.clear(),this.wall.clear(),this.pressed={},this.fresh=!0,this.haze=0,this.moved=0,t.run(this.flow.p.fill,this.even.r,{uValue:[0,1,0,0]}),t.end(),this.cream=0,this.met=0,this.sources=[],this.near.fill(0),this.pending=null,this.steam.clear()}add(t){if(this.sources.length<gn)this.sources.push(t);else{let e=n=>(n.x-t.x)**2+(n.z-t.z)**2+(n.soft===t.soft&&n.amount===t.amount?0:1),i=this.sources.reduce((n,r)=>e(r)<e(n)?r:n);i.r=Math.hypot(i.r,.5*t.r)}}get brimming(){return this.sources.length>gn-3}move(t,e){let i=this.g,n=this.flow;i.begin(),n.mix=this.mix.r,n.age=this.time,n.pull=[this.weight[0],this.weight[1],this.heatPull],this.cream>0&&(this.met=(this.met||0)+t*n.dt);{let r=n.blend?.slack||0,o=1.15*(r*r*(this.met||0)**3/n.liquid.nu)**.25/Q.R;n.uneven=Math.max(0,1-o*o)}for(let r=0;r<t;r++)e?.(r),n.step();i.run(this.p.path,this.path.w,{uV:n.flow,uS:n.surf,uWall:n.wall,uWas:this.path.r,uDt:t*n.dt,uMore:this.moved?1:0,uThins:this.thins??1,uNu:n.liquid.nu,uClock:this.time%1e3,uGusts:this.gusts??.45}),this.path.swap(),this.moved=(this.moved||0)+t,i.end()}carry(){let t=this.moved||0;if(!t)return;this.moved=0;let e=this.g,i=this.p,n=this.flow,r=this.sources,o=new Float32Array(4*gn),a=new Float32Array(4*gn),l=t*n.dt,c=this.uDyeN;if(r.forEach((h,u)=>{o.set([h.x,h.d||0,h.z,h.r],u*4),a.set([h.tall||0,h.amount,h.soft?1:h.thins?2:0,h.flat||1],u*4)}),e.begin(),e.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:n.surf}),this.rip){for(let h of Object.values(this.pressed))this.rip.press(...h);this.pressed={},this.rip.step(l,{top:this.top,cells:n.N,...n.liquid,film:n.film})}if(this.haze=this.mist>0?20:Math.max(0,(this.haze||0)-l),this.haze>0&&(e.run(i.skin,this.skin.w,{uSkin:this.skin.r,uTop:this.top,uDt:l,uMist:this.mist||0}),this.skin.swap()),e.run(i.dye,this.dye.w,{uDyeN:c,uX:this.path.r,uTop:this.top,uSlope:this.slope,uC:this.dye.r,uEven:this.even.r,uSrc:o,uSrc2:a,uClock:this.time%64,uFade:Math.min(.4,4*N1*l/(1.5*2*ce/this.D.n)**2)}),this.dye.swap(),this.sources=[],e.run(i.mix,this.mix.w,{uDyeN:c,uC:this.dye.r,uS:n.surf,uX:this.path.r,uT:this.mix.r,uWall:n.wall,uHeat:[this.pourHeat??-60,(this.cooling||0)*l,0,0],uSrc:o,uSrc2:a}),this.mix.swap(),this.cream>0){e.run(i.columns,this.columns,{uDyeN:c,uC:this.dye.r,uSlope:this.slope});let h=this.columns;for(let u of this.sums)e.run(i.sum,u,{uX:h}),h=u;e.run(i.even,this.even.w,{uX:h,uWas:this.even.r,uWant:this.cream,uUnit:(2*ce/(this.D.n/4))**2*1e3,uTicks:Math.min(4,l*60)*(this.loose?0:1)}),this.even.swap()}this.wall.step(l,{slope:this.slope,dye:this.dye.r,...n.liquid,uniforms:{uDyeN:c}}),this.time+=l,e.end()}press(t,e,i,n,r,o,a,l=0,c=1/60){let h=0,u=0;for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=this.sample(n+.012*p,r+.012*m,this._s||=[0,0,0,0]);h+=.25*y[0],u+=.25*y[1]}let f=(n-e)/c-h,d=(r-i)/c-u,v=a<0?f*f+d*d:a,g=this.pressed[t];return this.rip&&(g?this.pressed[t]=[g[0]+n-g[2]-f*c,g[1]+r-g[3]-d*c,n,r,o,Math.max(g[5],v),l]:this.pressed[t]=[n-f*c,r-d*c,n,r,o,v,l]),Math.sqrt(v)}kick(t,e,i,n){this.rip?.kick(t,e,i,n)}step(t){this.move(t),this.carry()}shine(t,e=4){let i=this.g,n=this.p,r=this.optics,o=this.uDyeN,a=this.uGlowN;if(i.begin(),i.run(n.thin,this.thin,{uDyeN:o,uGlowN:a,uC:this.dye.r}),this.wantLoad&&i.run(n.load,this.load,{uGlowN:a,uThin:this.thin}),i.run(n.beam,this.beam,{uGlowN:a,uThin:this.thin,uLit:t,...r}),this.fresh){e=60,this.fresh=!1;let l=Math.min(1,this.cream/330),c=(f,d)=>f.map((v,g)=>v+(d[g]-v)*l),h=c(r.uBaseA,r.uPourA),u=c(r.uBaseS,r.uPourS);i.run(n.glow,this.phi.r,{uGlowN:a,uPhi:this.beam,uBeam:this.beam,uShare:h.map((f,d)=>2*Math.max(u[d]/(f+u[d]+1e-9),Math.exp(-50*f))-1),uFill:this.flow.rise})}for(let l=0;l<e;l++)i.run(n.phi,this.phi.w,{uGlowN:a,uThin:this.thin,uBeam:this.beam,uPhi:this.phi.r,uOmega:F1[this.turn++&3],uFill:this.flow.rise,...r}),this.phi.swap();i.run(n.glow,this.glow,{uGlowN:a,uPhi:this.phi.r,uBeam:this.beam,uShare:[1,1,1,1],uFill:this.flow.rise}),i.end()}float(t,e,i,n){this.floats<xu&&this.listed.set([t,e,i,n],this.floats++*4)}show(t=.0016,e=null,i=U1){let n=this.g,r=this.p,o=this.flow,a=this.floats,l=a?1:0;n.begin(),l&&(n.clear(this.dents),n.fill(this.list,this.listed,Math.ceil(a/64)),n.splat(r.dent,this.dents,{uList:this.list},a),this.floats=0),n.run(r.coef,this.even2,{uS:o.surf}),n.run(r.map,this.map,{uDents:this.dents,uDented:l,uE:this.even2,...o.uHits,uRip:this.rip?this.rip.z.r:this.even2,uRipOn:this.rip?.on&&!this.flat?1:0,uEdge:this.wall.map.r,uRise:[t,gi(Q.DEPTH),.0019,0],uPin:e?[e.x,e.z,e.r,e.on]:[0,0,0,0],uHeap:this.heap||D1,...i}),this._drift(),n.end()}_drift(){let t=this.g,e=t.gl;if(this.pending){if(e.clientWaitSync(this.pending,0,0)===e.TIMEOUT_EXPIRED)return;e.deleteSync(this.pending),this.pending=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.near),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let n=0;for(let r=3;r<this.near.length;r+=28)n=Math.max(n,Math.abs(this.near[r]));this.activity=n}t.run(this.p.near,this.drift,{uV:this.flow.flow,uS:this.flow.surf,uC:this.dye.r,uDyeN:this.uDyeN}),this.pbo||=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.pbo),e.bufferData(e.PIXEL_PACK_BUFFER,this.near.byteLength,e.STREAM_READ),t._fbo([this.drift]),e.readPixels(0,0,Fn,2*Fn,e.RGBA,e.FLOAT,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.pending=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0)}sample(t,e,i){let n=Fn,r=Math.min(n-1.001,Math.max(0,(t/ce*.5+.5)*n-.5)),o=Math.min(n-1.001,Math.max(0,(e/ce*.5+.5)*n-.5)),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=this.near;for(let f=0;f<4;f++){let d=(l*n+a)*4+f;i[f]=(u[d]*(1-c)+u[d+4]*c)*(1-h)+(u[d+n*4]*(1-c)+u[d+n*4+4]*c)*h}return i}shareAt(t,e){let i=Fn,n=r=>Math.min(i-1,Math.max(0,Math.floor((r/ce*.5+.5)*i)));return this.near[((i+n(e))*i+n(t))*4]}heightAt(t,e){return this.sample(t,e,this._s||=[0,0,0,0])[2]}measure(){let t=this.g,e=this.flow,i=this.p,n=(2*ce/(this.D.n/4))**2*1e3;t.begin(),t.run(i.top,[this.top,this.slope],{uX:this.path.r,uS:e.surf});let o=(()=>{t.run(i.columns,this.columns,{uDyeN:this.uDyeN,uC:this.dye.r,uSlope:this.slope});let h=this.columns;for(let u of this.sums)t.run(i.sum,u,{uX:h}),h=u;return t.read(h,0,0,1,1)[0]*n})(),a=t.read(e.surf),l=t.read(e.vel.w),c={cream:o,top:0,low:1/0,high:-1/0,bad:Number.isFinite(o)?0:1};for(let h=0;h<e.N*e.N;h++){let u=(h%e.N+.5)*e.h-ce,f=(Math.floor(h/e.N)+.5)*e.h-ce,d=(a[h*4]-e.E0)*e.h*1e3;Number.isFinite(d)?Math.hypot(u,f)<Q.R*.97&&(d<c.low&&(c.low=d,c.at=[u*1e3,f*1e3].map(v=>+v.toFixed(1))),c.high=Math.max(c.high,d)):c.bad++}for(let[h,u]of[[l,3],[t.read(this.glow),4],[t.read(this.skin.r),2]])for(let f=0;f<h.length;f+=4){let d=Math.hypot(h[f],h[f+1],u>2?h[f+2]:0);Number.isFinite(d)?h===l&&(c.top=Math.max(c.top,d)):c.bad++}return t.end(),c}breathe(t,e){this.steam.step(t,{top:this.drift,...e})}view(){let t=this.g;return this.speed||=t.tex(this.flow.N,this.flow.N,"rgba16",!0),t.begin(),t.run(this.p.view,this.speed,{uV:this.flow.flow,uS:this.flow.surf}),t.end(),this.speed}async ready(){let t=this.g.gl,e=t.getExtension("KHR_parallel_shader_compile");if(e)for(let i of this.g.programs)for(;!this.gone&&!t.getProgramParameter(i.id,e.COMPLETION_STATUS_KHR);)await new Promise(n=>setTimeout(n,8))}from(t){let e=this.g,i=this.flow,n=t.flow,r=this.D,o=v=>`const int N = ${v.N}, M = ${v.M}; const float H = ${ee(v.h)}, Y0 = ${ee(v.Y0)}, X0 = ${ee(-ce)};`,a="vec4 tri(sampler2D t, vec3 q) { vec2 a = clamp(q.xz, vec2(0.5), vec2(float(N) - 0.5)); float y = clamp(q.y - 0.5, 0.0, float(M) - 1.001), j = floor(y), i = j + 1.0; vec2 r = floor((vec2(j, i) + 0.5) * 0.125); const vec2 inv = 1.0 / vec2(float(N * 8), float(N * ((M + 7) / 8))); return mix(textureLod(t, (a + float(N) * vec2(j - 8.0 * r.x, r.x)) * inv, 0.0), textureLod(t, (a + float(N) * vec2(i - 8.0 * r.y, r.y)) * inv, 0.0), y - j); }",l=`const int NN = ${i.N}, MM = ${i.M}; const float K = ${ee(i.h/n.h)}; ivec2 f = ivec2(gl_FragCoord.xy), t = f / NN; ivec3 c = ivec3(f.x - t.x * NN, t.y * 8 + t.x, f.y - t.y * NN); vec3 p = (vec3(${ee(-ce)}, ${ee(i.Y0)}, ${ee(-ce)}) + (vec3(c) + 0.5) * ${ee(i.h)} - vec3(X0, Y0, X0)) / H; o = vec4(0); if (c.y >= MM) return;`,c=e.program("adopt-vel",`${o(n)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${l} float e = 0.5 - 0.5 * K; o = vec4(tri(uX, p + vec3(e, 0, 0)).x, tri(uX, p + vec3(0, e, 0)).y, tri(uX, p + vec3(0, 0, e)).z, 0); }`),h=e.program("adopt-mix",`${o(n)} ${a} uniform sampler2D uX; out vec4 o; void main() { ${l} o = tri(uX, p); }`),u=e.program("adopt-height",`uniform sampler2D uX; out vec4 o; void main() { vec2 q = gl_FragCoord.xy / ${ee(i.N)} * ${ee(n.N)} - 0.5; ivec2 i = ivec2(floor(q)); vec2 f = q - vec2(i); float s = 0.0; for (int k = 0; k < 4; k++) { ivec2 d = ivec2(k & 1, k >> 1); s += (d.x == 1 ? f.x : 1.0 - f.x) * (d.y == 1 ? f.y : 1.0 - f.y) * texelFetch(uX, clamp(i + d, ivec2(0), ivec2(${n.N-1})), 0).x; } o = vec4(${ee(i.E0)} + (s - ${ee(n.E0)}) * ${ee(n.h/i.h)}, 0, 0, 0); }`),f=e.program("adopt-dye",`${Er}${Tr} uniform sampler2D uX; uniform vec4 uNew; out vec4 o; void main() { ivec2 g = ivec2(gl_FragCoord.xy), t = g / ${r.n}; int l = t.y * 8 + t.x; o = vec4(0); if (l >= ${r.l}) return; vec2 xz = ((vec2(g - t * ${r.n}) + 0.5) / ${ee(r.n)} * 2.0 - 1.0) * DYE_HALF; for (int k = 0; k < 27; k++) o += dyeAt(uX, xz + vec2(k % 3 - 1, k / 3 % 3 - 1) * ${ee(2*ce/r.n/3)}, depthOf(uNew, float(l) + (float(k / 9) + 0.5) / 3.0)) / 27.0; }`),d=e.program("adopt-copy","uniform sampler2D uX; uniform vec2 uSize; out vec4 o; void main() { o = textureLod(uX, gl_FragCoord.xy / uSize, 0.0); }");this.take={old:t,height:u,vel:c,mix_:h,dye:f,copy:d}}adopt(t){this.take?.old!==t&&this.from(t);let{height:e,vel:i,mix_:n,dye:r,copy:o}=this.take,a=this.g,l=this.flow,c=t.flow,h=this.D;this.take=null,a.begin(),a.run(e,l.height.r,{uX:c.height.r}),a.run(i,l.vel.r,{uX:c.vel.r}),a.run(i,l.vel.w,{uX:c.vel.w}),a.run(n,this.mix.r,{uX:t.mix.r}),a.run(r,this.dye.r,{uDyeN:t.uDyeN,uNew:this.uDyeN,uX:t.dye.r}),a.run(o,this.skin.r,{uX:t.skin.r,uSize:[h.skin,h.skin]}),l._sum(),l.look(),a.end(),l.volume=c.volume*(c.h/l.h)**3,l.hits=c.hits,l.hits.length&&l._hits(),l.settle=3,l.calm=c.calm,l.clock=c.clock,l.drops=c.drops,l.shake=c.shake;for(let u of["cream","met","activity","mist","cooling","pourHeat","haze","sources"])this[u]=t[u];this.near.set(t.near),Object.assign(this.optics,t.optics),this.fresh=!0}dispose(){this.gone=!0;let t=this.g.gl;this.pbo&&t.deleteBuffer(this.pbo),this.pending&&t.deleteSync(this.pending),this.g.dispose()}};var _0={a:[.018,.003,.0016,.001],s:[6.874,5.859,5.436,5.067]},Ql={coffee:{a:[.866,.29,.147,.0763],s:[.0038,.0035,.0034,.0031],ior:1.335,pour:_0},water:{a:[0,0,1e-4,3e-4],s:[0,0,0,0],ior:1.333,pour:_0},honey:{a:[.11,.033,.0145,.0062],s:[.01,.01,.01,.01],ior:1.49,pour:{a:[.11,.033,.0145,.0062],s:[.01,.01,.01,.01]}},cream:{a:[.0235,.0105,.0074,.0055],s:[4.103,3.231,2.879,2.576],ior:1.348,pour:{a:[5.77,1.94,.98,.51],s:[.9,.8,.75,.7]}}},yu=[[.0372,-.6312,1.0243,.5697],[-.0488,.8098,.2734,-.0344],[1.057,.0166,-.0668,-.0068]],Rs=(s,t)=>yu.map(e=>Math.max(0,e.reduce((i,n,r)=>i+n*Math.exp(-s[r]*t),0))),Cs=(s,t)=>{let e=s.map((i,n)=>{i+=.002;let r=Math.sqrt(i/(i+t[n])),o=(1-r)*(1-.139*r)/(1+1.17*r);return o/(2.77-o*(2.59-.918*o))});return yu.map(i=>Math.max(0,i.reduce((n,r,o)=>n+r*e[o],0)))};var Ar=`
vec4 gridGain(vec4 w, vec4 x, float n) { return (1.0 + smoothstep(0.15, 0.5, x) * (-0.081 + 1.136 * w - 0.704 * w * w)) * (1.0 + smoothstep(2.5, 5.0, x) * (0.0075 * n - 0.51)); } // see gridGain above; w: root of the share that is swallowed, x: extinction per mm
vec3 bandsToRGB(vec4 t) { return max(vec3(${yu.map(s=>`dot(vec4(${s.map(t=>t.toFixed(4)).join(", ")}), t)`).join(", ")}), 0.0); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`;var w0=`uniform vec3 uCupSky; vec3 cupSky(vec2 xz, float glass) { vec2 p = xz / R_CUP; p *= min(1.0, 0.97 / max(length(p), 1e-4)); float r = dot(p, p), q = r * r, d = p.y * p.y - p.x * p.x, rq = r * q; vec3 c = vec3(0.0);
  if (glass < 1.0) c = vec3(2.279, 2.170, 1.996) + p.x * (vec3(0.279, 0.343, 0.422) + q * vec3(-0.022, -0.008, -0.016)) + p.y * (vec3(0.673, 0.864, 1.047) + q * vec3(0.411, 0.438, 0.426)) - r * vec3(0.916, 1.256, 1.567) + p.x * p.y * vec3(0.033, 0.067, 0.113) - d * vec3(0.012, 0.008, 0.012) + rq * vec3(0.644, 1.057, 1.423);
  else c = vec3(2.725, 2.592, 2.378) + p.x * (vec3(0.183, 0.251, 0.324) - q * vec3(0.018, 0.033, 0.053)) + p.y * (vec3(-0.008, 0.002, 0.021) + q * vec3(0.053, 0.042, 0.020)) - r * vec3(0.279, 0.364, 0.420) + p.x * p.y * vec3(0.033, 0.047, 0.059) + d * vec3(0.014, 0.018, 0.025) + rq * vec3(0.053, 0.134, 0.198); /* the glass cup, with the white card's share */ return uCupSky * c; }`,bo=`
${Er}${Tr}${_o}${Ar}${_r}
uniform sampler2D uDye, uGlow, uWander, uSkin, uSurf, uSpark, uLit; uniform vec4 uGlowN; uniform float uSteps, uIor, uGlassCup, uAmb, uGrain; /* uGrain: 1 where grounds or fat nudge light forward many times before it turns back, 0 where the little that scatters goes all ways, as in clear honey */
uniform sampler2D uCupLight; uniform float uClear, uOpen; uniform vec3 uMeanTint; vec2 wallUv(vec3 q) { return vec2(atan(q.z, q.x) * 0.15915494 + 0.5, (length(q.xz) + q.y) / (R_CUP + H_CUP)); }
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; } vec2 gridUv(vec2 p) { return p / DYE_HALF * 0.5 + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
float gTop = H_CUP; // height of the liquid where this pixel looks, above the inner floor
/** Light from the room that reaches the drink inside the cup, with everything that stands around it: a fit to a light meter laid on the drink in Cycles (drinks.py, meter), good to 5 % in glass and 10 % in stoneware, where the wall's shadow has an edge. */
${w0}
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
`,_u=Dl+`
uniform mat4 uVP; const float LEVEL = ${Ut.toFixed(5)}, FLOOR_CUP = ${Q.FLOOR_Y.toFixed(4)};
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
`,b0=24,wu=_u+`
#define BUBS ${b0}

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
  vec4 A = absorbs(dyeAt(uDye, h.xz, down).x) * 1000.0; return gold * (mix(side * bandsToRGB(exp(-A * 0.022)), up > 0.0 ? room(o, 3.0) * bandsToRGB(exp(-A * down / max(0.3, r.y))) : vec3(0.0), up));
}
/** The same for bubbles that are still under way to the surface. */
uniform vec4 uBub[BUBS]; uniform int uBubN;
float bubbleHit(vec3 p, vec3 t, float len, float px, out vec3 n, out float cover) { n = vec3(0.0, 1.0, 0.0); cover = 0.0; float best = len; for (int i = 0; i < BUBS; i++) { if (i >= uBubN) break; vec3 e = p - uBub[i].xyz; float R = uBub[i].w, m = dot(t, e), q = dot(e, e) - m * m; if (q > (R + px) * (R + px)) continue; float far = sqrt(max(q, 0.0)), s = -m - sqrt(max(0.0, R * R - q)); if (s > 0.0 && s < best) { best = s; cover = clamp((R - far) / px + 0.5, 0.0, 1.0); n = normalize(e + t * s); } } return best; }
/** Air in a liquid is a mirror toward its edge: past the critical angle all light turns round. xyz: what it shows; w: how much of the light that is. */
vec4 bubbleLooks(vec3 h, vec3 n, vec3 t, vec3 amb) { float F = mirrored(max(0.0, -dot(t, n))); vec3 r = reflect(t, n), o = refract(r, vec3(0.0, -1.0, 0.0), uIor); vec3 low = uGlassCup > 0.5 ? room(normalize(vec3(r.x, max(r.y, -0.2), r.z)), 4.0) : uFloorColor * 0.31830989 * amb * mix(0.22, 0.9, uClear); vec4 A = absorbs(dyeAt(uDye, h.xz, max(0.0, gTop - h.y)).x) * 1000.0; vec3 up = dot(o, o) > 0.1 ? room(o, 2.0) * bandsToRGB(exp(-A * max(0.0, gTop - h.y) / max(0.3, r.y))) : low; return vec4(mix(low * bandsToRGB(exp(-A * 0.02)), up, smoothstep(-0.05, 0.05, r.y)), F); }
float pixelAt(vec3 w) { return 2.0 * length(cameraPosition - w) / (float(textureSize(uBack, 0).y) * length(vec3(uVP[0][1], uVP[1][1], uVP[2][1]))); }`,z1=`
uniform sampler2D uSurf; centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
${Gi}
${Ts}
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
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP; float h = mapAt(p), wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${Q.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${Ut.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vDrop = vec4(0.0); vN = vec3(0.0, 1.0, 0.0); vClip = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position = vClip;
}
#endif`,k1=`
centroid varying vec3 vWP; centroid varying vec4 vClip; centroid varying float vEdge; varying vec4 vDrop; varying vec3 vN;
uniform int uPatch; uniform float uLensR, uTime, uMirrorOn, uRim, uProc, uCaustics, uNormals, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform vec2 uTexel;
${Gi}
${vi}
${kl}
${mn}
${Hi}
${bo}
${wu}
${Ts}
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
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(Q.RIM_R*Q.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wp = vec3(xz + d * t, y).xzy, wn = normalize(vec3(-wp.x, 0.0, -wp.z)), wc = uFloorColor * 0.31830989 * (skyIrradiance(wn) * 0.55 + amb * 0.35 + SUN_E * uSun * windowLight(wp) * max(0.0, dot(wn, SUN_DIR))); float inWall = (1.0 - smoothstep(${(Be-.0012).toFixed(4)}, ${(Be+8e-4).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); float steep = smoothstep(0.35, 0.9, length(slope)); refl = mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a * uMirrorOn * (1.0 - steep));
    // where the mirrored ray meets the cup's wall is known exactly, so its light is read from that very spot of the mirror picture, however the surface slopes; the picture shows only the wall that faces it
    if (uMirrorOn > 0.5 && inWall > 0.0) { vec4 q = uVP * vec4(wp.x, 2.0 * LEVEL - wp.y, wp.z, 1.0); vec2 m = q.xy / max(q.w, 1e-4) * 0.5 + 0.5, e = abs(m - 0.5); vec3 eye = vec3(cameraPosition.x, 2.0 * LEVEL - cameraPosition.y, cameraPosition.z); vec4 w = textureLod(uMirror, vec2(1.0 - m.x, m.y), ml); wc = mix(wc, w.rgb / max(w.a, 1e-3), w.a * smoothstep(0.03, 0.15, dot(wn, normalize(eye - wp))) * (1.0 - smoothstep(0.47, 0.50, max(e.x, e.y)))); }
    refl = mix(refl, wc, inWall);
  }
  // the sun's own mirror image, spread over the size of the sun and over the slopes that one pixel covers
  vec3 H = normalize(V + SUN_DIR), nx = dFdx(N), ny = dFdy(N); float a2 = 0.0000025 + min(0.25 * (dot(nx, nx) + dot(ny, ny)), 0.02), nh = max(0.05, dot(N, H)); vec3 nhx = cross(N, H); float t2 = dot(nhx, nhx) / (nh * nh), D = exp(-min(t2 / a2, 60.0)) / (3.14159265 * a2 * nh * nh * nh * nh); /* a bell curve, not the usual long-tailed one: still liquid is a true mirror and has no haze around the sun */ vec3 glint = SUN_E * sunV * D * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * smoothstep(0.0, 0.04, cosI);
  float mist = textureLod(uSkin, gridUv(xz), 0.0).x, veil = mist > 0.01 ? mist * mistVeil(xz) * uProc : 0.0;
  col = col * (1.0 - F) + refl * F * (1.0 - 0.25 * veil) + min(glint, vec3(90.0)); float ahead = max(0.0, dot(-V, SUN_DIR)); col += veil * 0.31830989 * (amb * 0.004 + SUN_E * sunV * (0.002 + 0.030 * ahead * ahead)) / max(0.30, NV);
  gl_FragColor = vec4(col, 1.0);
}`;function S0(s=176,t=.2){let e=new Float32Array(s*s),i=420,n=120,r=_e,o=Q.DEPTH,a=Q.INNER_H;for(let v=0;v<i*4;v++)for(let g=0;g<n;g++){let p=2*Math.PI*(v+Math.random())/(i*4),m=o+(a-o)*(g+Math.random())/n,y=gi(m),S=-Math.cos(p),x=-Math.sin(p),M=(gi(m+1e-4)-gi(m-1e-4))/2e-4,A=Math.hypot(1,M),_=[S/A,M/A,x/A],T=_[0]*r.x+_[1]*r.y+_[2]*r.z;if(T<=0)continue;let C=-S*y,E=-x*y,L=C*r.x+E*r.z,F=r.x*r.x+r.z*r.z,I=(-L+Math.sqrt(Math.max(0,L*L-F*(y*y-Q.RIM_R*Q.RIM_R))))/F;if(m+r.y*I<a)continue;let z=.04+.96*(1-T)**5,G=T*y*(z+t*.12),B=[2*T*_[0]-r.x,2*T*_[1]-r.y,2*T*_[2]-r.z];for(let Y=0;Y<3;Y++)B[Y]+=(Math.random()+Math.random()-1)*.035;if(B[1]>=-.02)continue;let K=(m-o)/-B[1],q=C+B[0]*K,$=E+B[2]*K;if(Math.hypot(q,$)>Q.R)continue;let it=(q/(2*xr)+.5)*s-.5,bt=($/(2*xr)+.5)*s-.5,vt=Math.floor(it),Wt=Math.floor(bt),zt=it-vt,Yt=bt-Wt;for(let[Y,tt,dt]of[[0,0,(1-zt)*(1-Yt)],[1,0,zt*(1-Yt)],[0,1,(1-zt)*Yt],[1,1,zt*Yt]]){let Lt=(Wt+tt)*s+vt+Y;Lt>=0&&Lt<e.length&&(e[Lt]+=G*dt)}}let l=2*Math.PI/(i*4)*((a-o)/n),c=(2*xr/s)**2,h=[.06,.24,.4,.24,.06],u=new Float32Array(e.length);for(let[v,g,p]of[[e,u,1],[u,e,s]])for(let m=0;m<e.length;m++){let y=0;for(let S=-2;S<=2;S++)y+=h[S+2]*(v[m+S*p]||0);g[m]=y}let f=new Uint16Array(e.length);for(let v=0;v<e.length;v++)f[v]=Wr.toHalfFloat(Math.min(8,.75*e[v]*l/c));let d=new In(f,s,s,ts,Ne);return d.minFilter=d.magFilter=oe,d.needsUpdate=!0,d}function O1(s=96,t=192){let e=[0,0,0],i=[];for(let r=1;r<=s;r++){let o=1-Math.pow(1-r/s,1.35);for(let a=0;a<t;a++){let l=2*Math.PI*a/t;e.push(o*Math.cos(l),0,o*Math.sin(l))}}for(let r=0;r<t;r++)i.push(0,1+(r+1)%t,1+r);for(let r=0;r<s-1;r++)for(let o=0;o<t;o++){let a=1+r*t+o,l=1+r*t+(o+1)%t;i.push(a,l,a+t,l,l+t,a+t)}let n=new Se;return n.setAttribute("position",new ke(e,3)),n.setIndex(i),n.boundingSphere=new Pi(new N(0,Ut,0),.08),n}function B1(s=se.points,t=72){let e=[],i=[];for(let r=0;r<s;r++)for(let o=0;o<=t;o++)e.push(r/(s-1)*(se.points-1),0,2*Math.PI*o/t);for(let r=0;r<s-1;r++)for(let o=0;o<t;o++){let a=r*(t+1)+o,l=a+t+1;i.push(a,a+1,l,a+1,l+1,l)}let n=new Se;return n.setAttribute("position",new ke(e,3)),n.setIndex(i),n}function M0(s){let t=()=>({value:new _t}),e=()=>({value:_s()}),i=()=>({value:Array.from({length:se.hits},()=>new _t)}),n={...s,uDye:e(),uGlow:e(),uWander:e(),uSkin:e(),uSurf:e(),uDropT:e(),uWetMap:e(),uFlowTex:e(),uSpark:{value:null},uWall:{value:null},uLit:{value:null},uDyeN:t(),uGlowN:t(),uHit:i(),uHit2:i(),uHit3:i(),uBaseA:t(),uBaseS:t(),uPourA:t(),uPourS:t(),uSteps:{value:20},uIor:{value:1.335},uGlassCup:{value:0},uAmb:{value:.88},uGrain:{value:1},uCupLight:{value:null},uClear:{value:0},uOpen:{value:0},uRodA:t(),uRodD:{value:new N(0,1,0)},uMeanTint:{value:new N(...(()=>{let c=Fl?[1.1,.98,.83]:[1,1,1],h=.2126*c[0]+.7152*c[1]+.0722*c[2];return c.map(u=>u/h)})())},uBub:{value:Array.from({length:b0},()=>new _t)},uBubN:{value:0},uIceAt:{value:Array.from({length:Ue},()=>new _t)},uIceQ:{value:Array.from({length:Ue},()=>new _t(0,0,0,1))},uIceN:{value:0},uMirrorOn:{value:1},uMirror:{value:null},uBack:{value:null},uLensR:{value:0},uActivity:{value:0},uFlowView:{value:0},uFlowN:{value:128},uFloorColor:{value:new N(.8,.775,.73)}},r=(c,h,u)=>new ae({name:c,uniforms:h,defines:u,vertexShader:z1,fragmentShader:k1,side:Le}),o=new Zt(O1(),r("drink",n,{}));o.frustumCulled=!1,o.name="drink";let a=B1(),l=Array.from({length:se.hits},(c,h)=>h).map(c=>{let h=new Zt(a,r("drink-drop",{...n,uPatch:{value:c}},{PATCH:1}));return h.frustumCulled=!1,h.visible=!1,h.name="drink-drop",h});return{mesh:o,drops:l,u:n,early:r("drink-early",n,{EARLY:1}),earlyDrops:l.map(c=>r("drink-drop-early",c.material.uniforms,{PATCH:1,EARLY:1}))}}var E0=`
#define texture2D texture
${Gi}${vi}${kl}${Ar} uniform sampler2D uWall, uSurf; uniform float uCaustics, uMilk, uPorcelain; ${w0} void main() { vec2 xz = (vUv * 2.0 - 1.0) * ${ce.toFixed(5)}; float r = length(xz); if (r > R_CUP) { xz *= R_CUP / r; r = R_CUP; } vec4 s = textureLod(uSurf, xz / (2.06 * R_CUP) + 0.5, 0.0); vec3 p = vec3(xz.x, ${Ut.toFixed(5)} + s.x * 0.001, xz.y), N = normalize(vec3(-s.y, 1.0, -s.z)); float v = uSun * windowLight(p); if (v > 0.001) v *= softShadow(p, vec3(0.0, 1.0, 0.0), ign(gl_FragCoord.xy) * 6.2832);
  // the wall above the drink: lit by the sun and by the drink itself, and white enough to matter within a finger's width of it
  float wall = 0.0, high = max(0.001, ${Be.toFixed(5)} - p.y), pool = lum(SUN_E) * uSun * SUN_DIR.y * 0.8; for (int i = 0; i < 16; i++) { float a = 6.2831853 * (float(i) + 0.5) / 16.0; vec2 d = vec2(cos(a), sin(a)); float b = dot(xz, d), t = -b + sqrt(max(0.0, b * b + R_CUP * R_CUP - r * r)); vec3 q = vec3(xz.x + d.x * t, p.y + 0.5 * high, xz.y + d.y * t), n = normalize(vec3(-q.x, 0.0, -q.z)); wall += high * high / (high * high + t * t) * (lum(SUN_E) * uSun * windowLight(q) * max(0.0, dot(n, SUN_DIR)) + 0.45 * uMilk * pool); } wall *= 0.5 * 6.2831853 / 16.0 * 0.51 * 0.31830989 * uPorcelain;
  o0 = vec4(lum(SUN_E) * (v * max(0.0, dot(N, SUN_DIR)) + uSun * textureLod(uWall, xz / (2.0 * BOX) + 0.5, 0.0).x * uCaustics * windowLight(p)) * 0.97, lum(cupSky(xz, 1.0 - uPorcelain)) * 0.93 + wall * 0.93, wall, 1.0); }`,tc=class{constructor(t,e=320,i=230){this.renderer=t;let n={type:Ne,format:je,minFilter:oe,magFilter:oe,depthBuffer:!1,colorSpace:Oe};this.rt=new Re(e,e,n);let r=[];for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=(u+.5)/i*2-1,d=(h+.5)/i*2-1;f*f+d*d<1&&r.push(f,d,1,f,d,-1)}let o=new Se,a=r.length/6,l=2.4;o.setAttribute("position",new ve(new Float32Array(r),3)),this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:l},uGain:{value:Q.R*Q.R*Math.PI/a/(.32/e)**2/(Math.PI*l*l/8)}};let c=new ae({name:"underlight",uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:di,blendSrc:ei,blendDst:ei,blendEquation:Oi,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize, uGain; varying float vPower; ${Gi} const vec3 L = vec3(${_e.x.toFixed(5)}, ${_e.y.toFixed(5)}, ${_e.z.toFixed(5)});
        float passes(float c, float a, float b) { float k = 1.0 - (a / b) * (a / b) * (1.0 - c * c); if (k <= 0.0) return 0.0; k = sqrt(k); float s = (a * c - b * k) / (a * c + b * k), p = (a * k - b * c) / (a * k + b * c); return 1.0 - 0.5 * (s * s + p * p); }
        void main() {
          vec2 p = position.xy * R_CUP; vec4 s = position.z > 0.0 ? textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0) : vec4(0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float power = passes(max(0.0, dot(n, L)), 1.0, uIor) * max(0.0, dot(n, L)) / (n.y * L.y);
          float a = 0.0, b = q.y / max(0.05, -t.y); for (int i = 0; i < 15; i++) { float d = 0.5 * (a + b); vec3 e = q + t * d; if (length(e.xz) < cupInnerRadius(e.y)) a = d; else b = d; } vec3 e = q + t * a; // the wall or the floor, whichever the light meets
          float y = max(e.y, 0.0002), h = min(0.0002, 0.5 * y), slope = (cupInnerRadius(y + h) - cupInnerRadius(y - h)) / (2.0 * h); vec3 o = normalize(vec3(e.xz / max(length(e.xz), 1e-5), -slope).xzy), g = refract(t, -o, uIor / 1.5); float c = dot(g, o); vec3 w = refract(g, -o, 1.5); // through the glass
          power *= passes(dot(t, o), uIor, 1.5) * passes(c, 1.5, 1.0); vec3 from = e + g * (0.0032 / max(c, 0.2)) + vec3(0.0, ${Q.FLOOR_Y.toFixed(5)}, 0.0); vPower = position.z * uGain * power; /* the saucer gives it the drink's colour, the same as the still light it changes */ gl_PointSize = uSize;
          gl_Position = power <= 0.0 || w.y > -0.03 ? vec4(9.0, 9.0, 0.0, 1.0) : vec4((from.xz - w.xz * from.y / w.y) / 0.16, 0.0, 1.0);
        }`,fragmentShader:"varying float vPower; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; gl_FragColor = vec4(vec3(vPower * max(0.0, 1.0 - dot(q, q))), 0.0); }"});this.points=new Xn(o,c),this.points.frustumCulled=!1,this.scene=new Ci,this.scene.add(this.points),this.cam=new Jn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let n=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=n,i.setRenderTarget(null)}get tex(){return this.rt.texture}},ec=class{constructor(t,e=256,i=300){this.renderer=t;let n=()=>new Re(e,e,{type:Ne,format:je,minFilter:wi,magFilter:oe,generateMipmaps:!0,depthBuffer:!1,colorSpace:Oe});this.rt=n();let r=i*i,o=new Float32Array(r*3*2),a=0,l=0;for(let f=0;f<i;f++)for(let d=0;d<i;d++){let v=(d+.5)/i*2-1,g=(f+.5)/i*2-1;if(!(v*v+g*g>1)){l++;for(let p=0;p<2;p++)o[a++]=v,o[a++]=g,o[a++]=p}}let c=new Se;c.setAttribute("position",new ve(o.slice(0,a),3));let h=Q.R*Q.R*Math.PI/l/(2*xr/e)**2;this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:2.4},uGain:{value:h/4.2}};let u=new ae({uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:di,blendSrc:ei,blendDst:ei,blendEquation:Oi,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${Gi} const vec3 L = vec3(${_e.x.toFixed(5)}, ${_e.y.toFixed(5)}, ${_e.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,fragmentShader:"uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }"});this.points=new Xn(c,u),this.points.frustumCulled=!1,this.scene=new Ci,this.scene.add(this.points),this.cam=new Jn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let n=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=n,i.setRenderTarget(null)}get tex(){return this.rt.texture}},T0=`${Gi}${Er}${Tr}${_o} uniform sampler2D uLit, uWas, uThin, uLoad, uGlow; uniform vec4 uGlowN; uniform vec3 uSunIn; uniform float uIor, uWhite; const float HALF_ = ${ce.toFixed(5)};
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
  o0 = sum / K * 3.14159265; }`;var le=.0019,oi=.0036,H1=.045,Su=(s,t)=>Math.PI*9.81/(8*t)*Math.max(0,s**4*(4*Math.log(s/le)-3)+4*le*le*s*s-le**4),A0=(s,t)=>{let e=le,i=.005;for(let n=0;n<30;n++){let r=(e+i)/2;9.81*(r*r*(2*Math.log(r/le)-1)+le*le)<2*t*s?e=r:i=r}return e},So=s=>Math.sqrt(le*le+s/(Math.PI*H1)),ic=.007,bu=(s,t)=>{let e=Math.hypot(s[0],s[1]);return e>t?[s[0]*t/e,s[1]*t/e]:s};function R0(s,t=0){let e=Q.DEPTH+t-ic,i=Q.INNER_H-Q.DEPTH-t,n=.3+s.x*5+s.vx*.16+(s.lx||0),r=.42+s.z*4+s.vz*.16+(s.lz||0),o=Math.min(1,Math.max(0,(s.in-.5)/.5)),a=.088*(1-o*o*(3-2*o)-.9*o*(1-o)*(1-o)),l=bu([s.x-n*e,s.z-r*e],gi(ic)-oi-2e-4),c=bu([s.x+n*i,s.z+r*i],Q.RIM_R-le-2e-4),h=[c[0]-l[0],e+i,c[1]-l[1]],u=Math.hypot(...h),f=h.map(v=>v/u),d=bu([l[0]+f[0]*a,l[1]+f[2]*a],gi(ic)-oi-2e-4);return{tip:[d[0],Q.FLOOR_Y+ic+f[1]*a,d[1]],dir:f,x:l[0]+h[0]*e/(e+i),z:l[1]+h[2]*e/(e+i)}}var Mo=[[.004,.0282],[.01,.0294],[.018,.0298],[.026,.0295],[.034,.0282],[.04,.0266],[.046,.0249],[.052,.0232],[.058,.021],[.064,.0206],[.07,.022],[.076,.024],[.082,.027],[.087,.03]],C0=42,P0=Mo[0][0],Mu=(Mo.at(-1)[0]-P0)/C0,V1=Array.from({length:C0},(s,t)=>{let e=P0+(t+.5)*Mu,i=1;for(;Mo[i][0]<e;)i++;let[n,r]=Mo[i-1],[o,a]=Mo[i];return[e,r+(a-r)*(e-n)/(o-n)]}),G1=(s,t,e)=>{let i=0;for(let[n,r]of V1){if(e<1e-4){i+=Math.PI*r*r*Math.min(1,Math.max(0,(s/t-n)/Mu+.5));continue}let o=(n*t-s)/e;i+=o<=-r?Math.PI*r*r:o>=r?0:r*r*Math.acos(o/r)-o*Math.sqrt(r*r-o*o)}return i*Mu};function Rr(s,t){let e=Math.cos(t),i=Math.sin(t),n=s*1e-6,r=-.05,o=.1;for(let a=0;a<22;a++){let l=(r+o)/2;G1(l,e,i)<n?r=l:o=l}return(r+o)/2}var is=[.0281,.0295,.0299,.0299,.0297,.0292,.0282,.0268,.0253,.0236,.0218,.0206,.02,.0204,.0216,.023,.0244],Eu=s=>{let t=Math.max(0,(s-.0547)/.03)**2,e=Math.max(0,Math.min(15.999,(s-.0026*t-.004)/.005)),i=Math.floor(e);return is[i]+(is[i+1]-is[i])*(e-i)+.0105*t},W1=Array.from({length:81},(s,t)=>{let e=.0872-t*5e-4;return[Eu(e),e]}),Tu=s=>{let t=Math.cos(s),e=Math.sin(s),i=[-1,0,0];for(let[n,r]of W1){let o=r*t-n*e;o>i[0]&&(i=[o,n,r])}return i};function I0(s){let t=0,e=2;for(let i=0;i<18;i++){let n=(t+e)/2;Rr(s,n)<Tu(n)[0]?t=n:e=n}return(t+e)/2}var q1=(s,t)=>{let e=[s[0],...s,s.at(-1)],i=[];for(let n=1;n<e.length-2;n++)for(let r=0;r<t;r++){let o=r/t,[a,l,c,h]=[e[n-1],e[n],e[n+1],e[n+2]];i.push([0,1].map(u=>.5*(2*l[u]+(c[u]-a[u])*o+(2*a[u]-5*l[u]+4*c[u]-h[u])*o*o+(3*l[u]-a[u]-3*c[u]+h[u])*o**3)))}return i.push(s.at(-1)),i};function X1(){let e=Array.from({length:41},(r,o)=>{let a=Q.INNER_H*(1-Math.cos(Math.PI/2*o/40));return[o?gi(a):0,Q.FLOOR_Y+a]}),i=[];for(let r=3;r<24;r++){let o=e[r-1],a=e[r+1],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c),u=.004-.0016*(r/40)**.8,f=[e[r][0]+c/h*u,e[r][1]-l/h*u];f[1]>Q.FLOOR_Y-.001&&f[0]>.029+.003&&i.push(f)}let n=[[.029+.0016,i[0][1]-.0022],[.029+6e-4,.0082+.0028],[.029+2e-4,.0082+8e-4],[.029-8e-4,.0082],[.029-.0024,.0082+2e-5],[.029-.0034,.0082+9e-4],[.029-.0044,.0082+.0032],[.029-.008,.0082+.0044],[0,.0082+.0047]];return{out:[...i.filter((r,o)=>o%3===0).slice(1).reverse(),...q1([i[0],...n],2)],ins:[0,2,4,6,9,12,16,20].map(r=>e[r]),join:i[0][1]}}var nc=X1(),L0=s=>s.map(([t,e],i)=>{let n=s[Math.max(0,i-1)],r=s[Math.min(s.length-1,i+1)],o=r[0]-n[0],a=r[1]-n[1],l=Math.hypot(o,a);return new _t(t,e,t<1e-6?0:-a/l,t<1e-6?Math.sign(o):o/l)}),sc=[...L0(nc.out),...L0(nc.ins)],N0=nc.out.length-1,Eo=nc.join,F0=`uniform vec4 uFoot[${sc.length}]; uniform float uDrinkIor;
vec3 drawnAt(vec3 p) { vec4 v = uVP * vec4(p, 1.0); return textureLod(uBack, clamp(v.xy / v.w * 0.5 + 0.5, 0.001, 0.999), 1.0).rgb; }
vec3 throughFoot(vec3 p, vec3 t, vec3 own) {
  vec3 sum = vec3(0.0); float left = 1.0;
  for (int b = 0; b < 5; b++) if (left > 0.02) {
    float best = 1.0, inside = 0.0, A = dot(t.xz, t.xz), B = dot(p.xz, t.xz), C = dot(p.xz, p.xz); vec2 n = vec2(0.0, -1.0);
    for (int i = 0; i < ${sc.length-1}; i++) if (i != ${N0}) {
      vec4 a = uFoot[i], c = uFoot[i + 1]; float dy = c.y - a.y; if (abs(dy) < 1e-5) dy = 1e-5; float k = (c.x - a.x) / dy, m = a.x - k * a.y, e = m + k * p.y, qa = A - k * k * t.y * t.y, qb = B - k * t.y * e, q = qb * qb - qa * (C - e * e);
      if (q > 0.0 && abs(qa) > 1e-9) { vec2 s = (-qb + vec2(-1.0, 1.0) * sqrt(q)) / qa, y = p.y + t.y * s, f = (y - a.y) / dy, ok = step(vec2(2e-5), s) * step(vec2(0.0), f) * step(f, vec2(1.0)) * step(vec2(-1e-6), m + k * y); s = mix(vec2(1.0), s, ok); float d = min(s.x, s.y); if (d < best) { best = d; n = mix(a.zw, c.zw, s.x < s.y ? f.x : f.y); inside = i > ${N0} ? 1.0 : 0.0; } }
    }
    if (best > 0.99) { sum += left * (b == 0 ? own : drawnAt(p + t * 0.003)); left = 0.0; } // up between the walls, where it soon ends in the drink
    else {
      p += t * best; vec3 o = normalize(vec3(p.xz / max(length(p.xz), 1e-5) * n.x, n.y).xzy); float c = max(0.02, dot(t, o)), eta = inside > 0.5 ? 1.5 / uDrinkIor : 1.5, k = 1.0 - eta * eta * (1.0 - c * c), F = 1.0;
      if (k > 0.0) { k = sqrt(k); float r = (eta * c - k) / (eta * c + k), q = (eta * k - c) / (eta * k + c); F = 0.5 * (r * r + q * q); vec3 w; if (inside > 0.5) w = drawnAt(p); else w = beyond(p, normalize(eta * t + (k - eta * c) * o), 0.6); sum += left * (1.0 - F) * w; }
      left *= F * 0.99; t = normalize(t - 2.0 * dot(t, o) * o); p -= o * 1e-5;
    }
  }
  return sum + left * drawnAt(p); /* still caught inside after five turns: it leaks out about there */
}`;var Ps="uniform float uSpread; float rim(float c, float r, vec3 p) { return max(c, 0.9 * sqrt(min(1.0, uSpread * length(cameraPosition - p) / r))); } float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }",Cr="vec3 glint(vec3 N, vec3 V, float al, float sv, float n) { vec3 H = normalize(V + SUN_DIR); float nh = min(1.0, max(0.0, dot(N, H))), d = nh * nh * (al * al - 1.0) + 1.0, D = al * al / (3.14159265 * d * d); return SUN_E * sv * D * 0.25 * fresnel(max(0.02, dot(V, H)), n) / max(0.12, dot(N, V)) * smoothstep(0.0, 0.05, dot(N, SUN_DIR)); }",z0=`varying vec3 vWP, vWN, vLP; void main() { vec4 p = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
p = modelMatrix * p; vWP = p.xyz; vLP = position; vWN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`,$1=`uniform float uCold, uFillTo; vec4 dew(vec3 p) {
  float on = uCold * (1.0 - smoothstep(-0.0015, 0.0035, p.y - uFillTo + 0.004 * (vnoise(p * 160.0) - 0.5))) * smoothstep(0.0165, 0.0215, p.y); vec4 r = vec4(0.0, 0.0, 0.0, on * (0.62 + 0.38 * vnoise(p * vec3(90.0, 45.0, 90.0)))); if (on <= 0.0) return r; float turn_ = atan(p.z, p.x) * 0.15915494 + 0.5;
  for (int l = 0; l < 3; l++) { float n = l == 0 ? 310.0 : l == 1 ? 150.0 : 74.0, size = 0.355 / n; vec2 q = vec2(turn_ * n, p.y / size + 0.37 * float(l)), c = floor(q); c.x = mod(c.x, n); float h = h31(vec3(c, float(l) + 0.5)), k = h31(vec3(c.yx, float(l) + 4.5)), R = (0.17 + 0.25 * k) * step(h, on * (l == 0 ? 0.75 : l == 1 ? 0.42 : 0.20)); vec2 e = fract(q) - 0.5 - (vec2(k, h31(vec3(c, float(l) + 8.5))) - 0.5) * 0.36; e.y *= e.y > 0.0 ? 0.80 : 1.0; /* weight pulls it down */ e.x *= 1.0 + 0.25 * sin(e.y * 9.0 + 6.0 * k); float d = dot(e, e) / max(R * R, 1e-5); if (d < 1.0) r = vec4(e / R / max(0.45, sqrt(1.0 - 0.8 * d)), 1.0, 0.0); }
  return r; }`,Y1=z0.replace("varying","centroid varying"),j1=s=>`float handled(vec3 p) {
  vec2 d = normalize(p.xz + 1e-6); float film = 0.0015 * smoothstep(0.35, 0.75, fbm(vec3(d.x * 5.0, p.y * 260.0 + 2.0 * d.y, d.y * 5.0))); vec2 q = vec2(atan(p.z, p.x) * 24.0, p.y * 420.0), c = floor(q); float h = h31(vec3(c, 3.0)), e = length(fract(q) - 0.5 - 0.3 * (vec2(h31(vec3(c, 5.0)), h31(vec3(c, 7.0))) - 0.5)); float R = 0.07 + 0.20 * h31(vec3(c, 9.0)); film += step(h, 0.030) * (0.004 + 0.009 * h31(vec3(c, 11.0))) * (smoothstep(R, R - 0.06, e) * 0.35 + exp(-pow((e - R) / 0.03, 2.0))); // a dried drop keeps its lime at the edge
  ${s?"{ vec2 f = vec2(atan(p.z, p.x) - 0.62, 0.0) * length(p.xz) + vec2(0.0, p.y - 0.0665); f = vec2(0.94 * f.x + 0.34 * f.y, 0.94 * f.y - 0.34 * f.x); float l = length(f / vec2(0.0062, 0.0088)); if (l < 1.0 && dot(p.xz, p.xz) < 0.0036) { float ridge = length(f * vec2(1.25, 1.0) - vec2(0.0, 0.0016)) * 13000.0 + 1.4 * vnoise(vec3(f * 500.0, 2.0)), fine = 1.0 - smoothstep(1.2, 3.0, fwidth(ridge)); film += 0.006 * smoothstep(1.0, 0.72, l + 0.25 * (vnoise(vec3(f * 900.0, 6.0)) - 0.5)) * mix(0.5, 0.5 + 0.5 * sin(ridge), fine); } }":""}
  return film; }`;function k0(s,t,{tint:e=[.985,.995,.99],thick:i=.0022,frost:n=0,glow:r=0,solid:o="0.0",card:a=!1,foot:l=!1}={}){let c={...s,uBack:{value:null},uTint:{value:new N(...e)},uThick:{value:i},uGlow:{value:r},uFrost:{value:n},uAxis:{value:new At(0,0)},...l?{uFoot:{value:sc},uDrinkIor:{value:1.333},uCold:{value:0},uFillTo:{value:.0685}}:{}},h=g=>`centroid varying vec3 vWP, vWN, vLP; uniform sampler2D uBack; uniform vec3 uTint; uniform vec2 uTexel; uniform float uThick, uGlow, uFrost, uRim, uTime, uProc; uniform vec4 uCandle; uniform vec2 uAxis;
    ${vi} ${Bi} ${Hi} ${mn} ${Ps} ${Cr} ${pn} ${g?_u:Dl} ${g&&l?F0+$1:""} ${g?j1(l):""}
    void main() { ${l?"if (vLP.y < 0.0150 && dot(vLP.xz, vLP.xz) < 0.000756) discard; /* the hollow under the foot is only ever seen through the glass, and throughFoot finds it there */ ":""}vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float c = max(0.03, dot(N, V)), F = fresnel(c, 1.5); F = mix(0.04, F, uRim); vec3 M_ = vLP * 40.0, R = reflect(-V, normalize(N + uProc * (0.105 * (vec3(vnoise(M_), vnoise(M_ + 7.3), vnoise(M_ + 15.1)) - 0.5) + 0.030 * (vec3(vnoise(2.9 * M_), vnoise(2.9 * M_ + 5.7), vnoise(2.9 * M_ + 11.9)) - 0.5)))); /* pressed glass is never quite even: slow waves of a degree or two bend what it mirrors, so that no edge in it runs straight */ float sv = uSun * windowLight(vWP); if (sv > 0.0) sv *= mix(1.0, softShadow(vWP, SUN_DIR * 3.0, 0.0), 0.7);
      float ang = max(length(dFdx(R)), length(dFdy(R))); vec3 refl = min(room(R, log2(max(1.0, ang * float(textureSize(uRoom, 0).x) * 0.16))), vec3(14.0)); if (R.y < 0.0) refl = mix(refl, vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10 * windowLight(vWP - vec3(0.0, vWP.y, 0.0))), smoothstep(0.0, 0.25, -R.y)); ${a?"refl += cardSeen(R);":""} if (dot(vWN.xz, vWP.xz - uAxis) > 0.0) refl = downOnTable(vWP, R, ang, refl); /* the outside mirrors the table, the inside does not */ vec3 spec = refl * F * (1.0 - 0.45 * smoothstep(0.62, 0.95, 1.0 - c) * uRim) + min(glint(N, V, sqrt(0.0009 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, 1.5), vec3(16.0)) /* a tight edge inside one pixel spreads its glint, or the rim turns into a row of dots */;
      spec += vec3(1.0, 0.45, 0.12) * uGlow * uCandle.w * 26.0 * exp(-abs(vWP.y - 0.026) / 0.018) * (0.4 + 0.6 * (1.0 - c));
      ${g?`float path = uThick / max(0.16, c); vec3 absorb = pow(uTint, vec3(path * 420.0)); vec2 uv = gl_FragCoord.xy * uTexel; vec3 vn = (viewMatrix * vec4(N, 0.0)).xyz; float edge = pow(max(1e-6, 1.0 - c), 2.2), rod = ${o}; vec2 off = vn.xy * vec2(uTexel.x / uTexel.y, 1.0) * -(0.0025 + 0.030 * edge * edge); // walls bend light most near their silhouette
        vec3 back = textureLod(uBack, uv + off, uFrost + edge * 1.5).rgb; if (rod > 0.0) { vec3 t = refract(-V, N, 1.0 / 1.5); vec3 n2 = normalize(N + 2.0 * max(0.0, -dot(t, N)) * t), o = refract(t, -n2, 1.5); if (dot(o, o) < 0.1) o = reflect(t, -n2); back = mix(back, beyond(vWP, normalize(o), 0.6), rod); } /* a round rod: in through the front, out through the back, as a thick lens turns the picture over */ ${l?"if (uCold > 0.0 && rod < 0.5 && dot(vWN.xz, vWP.xz) > 0.0) { vec4 w = dew(vLP); if (w.z > 0.5) { vec2 lean = w.x * (viewMatrix * vec4(normalize(vec3(-vWP.z, 0.0, vWP.x)), 0.0)).xy + w.y * (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xy; back = textureLod(uBack, uv - lean * vec2(uTexel.x / uTexel.y, 1.0) * 0.022, uFrost + 1.0).rgb * (1.0 - 0.35 * dot(w.xy, w.xy) * step(w.y, 0.0)); vec3 M = normalize(N + 0.75 * (w.x * normalize(vec3(-vWP.z, 0.0, vWP.x)) + vec3(0.0, w.y, 0.0))); spec += min(glint(M, V, 0.09, sv, 1.33), vec3(14.0)) + min(room(reflect(-V, M), 3.0), vec3(8.0)) * 0.03; } else back = mix(back, textureLod(uBack, uv, 4.0).rgb * 0.86 + skyIrradiance(N) * 0.31830989 * 0.12, 0.72 * w.w); }":""} float smear = uProc * handled(vLP); back = mix(back, 0.31830989 * (skyIrradiance(N) + SUN_E * sv * (0.35 + 0.65 * abs(dot(N, SUN_DIR))) * 1.6), smear); /* what clings to glass is thin, throws light mostly onward, and shows where the sun crosses it */ ${l?`float low = 1.0 - smoothstep(${(Eo-.0022).toFixed(5)}, ${(Eo-2e-4).toFixed(5)}, vLP.y);`:"const float low = 0.0;"} back *= (1.0 - mix(0.93, 0.25, rod) * smoothstep(0.42, 0.88, 1.0 - c) * uRim); ${l?"if (low > 0.0) { back = mix(back, throughFoot(vWP, refract(-V, N, 1.0 / 1.5), textureLod(uBack, uv, 1.0).rgb), low); absorb = mix(absorb, vec3(1.0), low); }":""} gl_FragColor = vec4(back * absorb * (1.0 - F) + spec, 1.0);`:`float dark = 0.05 + 0.72 * pow(max(1e-6, 1.0 - c), 2.2) * uRim; gl_FragColor = vec4(spec * 0.8, dark)${l?` * smoothstep(${(Eo-.0022).toFixed(5)}, ${(Eo+8e-4).toFixed(5)}, vLP.y)`:""};`} }`,u={uniforms:c,vertexShader:Y1,depthWrite:!1},f=new Zt(t,new ae({...u,name:"glass-far",fragmentShader:h(!1),side:ni,transparent:!0,premultipliedAlpha:!0,blending:di,blendSrc:ei,blendDst:Nn})),d=new Zt(t,new ae({...u,name:"glass-near",fragmentShader:h(!0),side:hn})),v=new Zt(t,new Pn({colorWrite:!1}));return v.name="glass-depth",{back:f,front:d,depth:v,u:c}}var K1=`
vec3 saucerBounce(vec3 p) {
  float a = atan(p.z, p.x), r = length(p.xz), h = max(0.002, p.y - 0.0095); vec3 E = vec3(0.0), sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75;
  for (int i = 0; i < 8; i++) { float t = a + (float(i & 3) - 1.5) * 0.42, b = i < 4 ? 0.057 : 0.071; vec3 w = vec3(cos(t) * b, 0.0100, sin(t) * b), q = shadowUv(w); float sun = uSun * windowLight(w) * (uShadowSet.z < 0.5 || textureLod(uShadowMap, q.xy, 0.0).x < q.z + 0.003 ? 1.0 : 0.0); E += (sky + SUN_E * SUN_DIR.y * sun) * 0.125; }
  float d = max(0.0, 0.078 - r); return uDish.rgb * E * 0.5 * (1.0 - h / sqrt(h * h + d * d)); /* the share of what this side sees that is saucer */
}`;function O0(s,t){let n=[],r=[];for(let c=0;c<=48;c++)for(let h=0;h<=128;h++)n.push(c/48,0,2*Math.PI*h/128);for(let c=0;c<48;c++)for(let h=0;h<128;h++){let u=c*129+h;r.push(u,u+128+1,u+1,u+1,u+128+1,u+128+2)}let o=new Se;o.setAttribute("position",new ke(n,3)),o.setIndex(r),o.boundingSphere=new Pi(new N(0,.045,0),.08);let a=new ae({name:"drink-body",uniforms:t,side:Le,vertexShader:`uniform sampler2D uSurf; centroid varying vec3 vWP, vWN; ${Gi}
      void main() { float t = position.x, a = position.z; vec2 d = vec2(cos(a), sin(a)); float h = textureLod(uSurf, d * R_CUP / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, y = (1.0 - pow(max(1e-6, 1.0 - t), 1.6)) * (H_CUP + h), r = cupInnerRadius(y); float s = (cupInnerRadius(y + 0.0003) - cupInnerRadius(max(0.0, y - 0.0003))) / 0.0006; vWN = normalize(vec3(d.x, -min(s, 30.0), d.y)); r += 0.0001; vWP = vec3(d.x * r, ${Q.FLOOR_Y.toFixed(4)} + y, d.y * r); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`centroid varying vec3 vWP, vWN; uniform float uCaustics; uniform sampler2D uBack; uniform vec2 uTexel; ${Gi} ${vi} ${Bi} ${Hi} ${bo} ${wu} ${K1} ${Ps}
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
        gl_FragColor = vec4(col, 1.0); }`}),l=new Zt(o,a);return l.name="drink-body",l.frustumCulled=!1,l}var J1=(s,t,e="max(0.10, dot(N, V))")=>`centroid varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uTintB; uniform float uMilky, uSSS; ${s} ${vi} ${Bi} ${Hi} ${Ps} ${Cr}
void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.004, SUN_DIR, 0.0), nl = dot(N, SUN_DIR); vec3 tint = uTintA; ${t}
  vec3 wrap = max(vec3(0.0), (nl + vec3(0.55, 0.42, 0.30) * uSSS) / (1.0 + vec3(0.55, 0.42, 0.30) * uSSS)); vec3 col = tint * 0.31830989 * (SUN_E * sv * wrap + (skyIrradiance(N) + uDish.rgb * (skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.75 + SUN_E * SUN_DIR.y * 0.35 * uSun) * (0.5 - 0.5 * N.y) * 0.175) * 0.92 /* cup and saucer below throw light up */ + skyIrradiance(-N) * 0.10 * uSSS + SUN_E * sv * max(0.0, -nl) * vec3(0.42, 0.37, 0.29) * uSSS); float F = fresnel(${e}, 1.35); vec3 R = reflect(-V, N); gl_FragColor = vec4(col * (1.0 - F) + min(room(R, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(5.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)), 1.0); }`,Z1=`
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
    gl_FragColor.rgb = seen * (1.0 - F) + min(room(R, max(2.0, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16)))), vec3(8.0)) * F + min(glint(N, V, 0.05, sv, 1.34), vec3(30.0)); } }`,B0=J1("centroid varying float vKind, vR; uniform float uIor, uThick; uniform vec4 uAbs, uSca, uBounce; const float LEVEL = "+Ut.toFixed(5)+`;
#ifdef ON_ROD
centroid varying vec3 vAxis;
#endif
`+Ar,"tint = mix(uTintB, uTintA, clamp(vKind, 0.0, 1.0));","rim(max(0.10, dot(N, V)), vR, vWP)").replace(/\}$/,Z1),rc=class{constructor(t){this.n=256,this.lead=10,this.seg=24;let e=3,i=(this.n-1)*e+1,n=[],r=[],o=this.seg+1;this.each=e*this.seg*6;for(let h=0;h<i;h++)for(let u=0;u<=this.seg;u++)n.push(h,2*Math.PI*u/this.seg,0);for(let h=0;h<i-1;h++)for(let u=0;u<this.seg;u++){let f=h*o+u,d=f+1;r.push(f,d,f+o,d,d+o,f+o)}let a=this.g=new Se;a.setAttribute("position",new ke(n,3)),a.setIndex(r),this.rows=new Float32Array(this.n*8),this.at=this.rows.subarray(0,this.n*4),this.age=this.rows.subarray(this.n*4),this.tex=new In(this.rows,this.n,2,je,pi),this.tex.minFilter=this.tex.magFilter=Ie,this.u={...t,uPath:{value:this.tex},uFall:{value:.1},uTintA:{value:new N(.95,.915,.85)},uTintB:{value:new N},uMilky:{value:1},uAbs:{value:new _t},uSca:{value:new _t},uIor:{value:1.333},uThick:{value:0},uWide:{value:new N(0,.02,1)}};let l=`uniform sampler2D uPath; uniform float uFall; uniform vec3 uWide; /* level, across the jug's spout */ centroid varying float vKind, vR; centroid varying vec3 vWP, vWN, vLP, vAxis; vec4 P(int i) { return texelFetch(uPath, ivec2(clamp(i, 0, ${this.n-1}), 0), 0); } vec4 old(int i) { return texelFetch(uPath, ivec2(clamp(i, 0, ${this.n-1}), 1), 0); }
      void main() { int k = int(position.x + 0.5), i = k / ${e}; float f = float(k - ${e} * i) / ${e}.0, A = position.y; vec4 a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2); if (b.w == 0.0) a = b; if (c.w == 0.0) d = c;
        vec4 q = b + 0.5 * f * (c - a + f * (2.0 * a - 5.0 * b + 4.0 * c - d + f * (3.0 * (b - c) + d - a))), g = 0.5 * (c - a) + f * (2.0 * a - 5.0 * b + 4.0 * c - d) + 1.5 * f * f * (3.0 * (b - c) + d - a); if (b.w == 0.0 && c.w == 0.0) { q = b; g = vec4(0, -1, 0, 0); } q.w = clamp(q.w, 0.0, 1.1 * max(b.w, c.w));
        float l = length(g.xyz); vec3 t = l > 1e-7 ? g.xyz / l : vec3(0, -1, 0), s = normalize(cross(t, uWide)), e = cross(s, t); vec4 o = old(c.w == 0.0 ? i : i + 1), o0 = b.w == 0.0 ? o : old(i); float fall = clamp(mix(o0.x, o.x, f) / uFall, 0.0, 1.0), E = exp(mix(o0.z, o.z, f)), C = cos(A), S = sin(A), dz = (o.z - o0.z) / max(distance(b.xyz, c.xyz), 1e-4); // an ellipse of always the same area, E times as wide along s
        vAxis = t; vWN = normalize(s * C / E + e * S * E - t * clamp((l > 1e-7 ? g.w / l : 0.0) + q.w * dz * (C * C - S * S), -8.0, 8.0)); vKind = o.y; vR = q.w; vWP = q.xyz + q.w * (s * C * E + e * S / E); vLP = vec3(fall, A, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`;this.mesh=new Zt(a,new ae({name:"stream",defines:{ON_ROD:1},uniforms:this.u,vertexShader:l,fragmentShader:B0})),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let c=new Zt(a,new ae({name:"stream-shade",uniforms:{...this.u,uSunDir:{value:_e}},vertexShader:l,fragmentShader:"centroid varying vec3 vWP; uniform vec3 uSunDir; void main() { gl_FragColor = vec4(dot(vWP, uSunDir), 0.0, 0.0, 1.0); }",side:Le}));c.frustumCulled=!1,this.shade=new Ci,this.shade.add(c)}set(t,e,i,n,r,o,a=0,l=.0552){let c=this.at,h=Math.cos(i),u=Math.sin(i),f=t.feed,d=f&&(f.s>.12||r)?this.lead:0,v=0,g=d&&!r?-t.sheet*Math.cos(t.phase):0;if(this.u.uWide.value.set(u,.02,h),d)for(let S=0;S<d;S++){let x=1-S/d,[b,M]=this._spout((.0872-l+.003)*x,a),A=4*v++;c[A]=f.p[0]+h*b,c[A+1]=f.p[1]+M,c[A+2]=f.p[2]-u*b,c[A+3]=S?f.r*(1+.8*Math.sqrt(x)):0,this.age[A]=0,this.age[A+1]=r?0:1,this.age[A+2]=g-(.75+g)*Math.min(1,4*x)}v=t.outline(c,this.age,this.n,v,d>0,r?0:1,r?0:1);let p=e.pieces.some(S=>S.held&&S.n>1),m=0;o&&o.V>2e-8&&(m=this._coat(o,v,p),v=this.next);let y=v;if(v=e.outline(c,this.age,this.n,v,m>0&&p,0,0),m&&p)for(let S=y;S<v&&c[S*4+3]>0;S++){let x=Math.hypot(c[S*4]-c[y*4],c[S*4+1]-c[y*4+1],c[S*4+2]-c[y*4+2])/(1.3*m);if(x>3)break;c[S*4+3]+=Math.max(0,m-c[S*4+3])*Math.exp(-x*x)}this.mesh.visible=v>1,!(v<2)&&(this.g.setDrawRange(0,(v-1)*this.each),this.u.uFall.value=Math.max(.03,n||.1),this.u.uThick.value=r?1:0,this.tex.needsUpdate=!0)}_spout(t,e){let i=Eu,n=.0872-t,r=.001,o=(i(n+r)-i(n-r))/(2*r),a=Math.hypot(1,o),l=Math.min(1,t/.006)*.0012,c=i(n)-i(.0872)-l/a,h=-t+l*o/a,u=Math.cos(e),f=Math.sin(e);return[c*u+h*f,-c*f+h*u]}_coat({at:t,dir:e,V:i},n,r){let o=So(i)-le,a=(h,u,f)=>{let d=4*n++;this.at[d]=t[0]+e[0]*h,this.at[d+1]=t[1]+e[1]*h,this.at[d+2]=t[2]+e[2]*h,this.at[d+3]=u,this.age[d]=0,this.age[d+1]=2+f*100,this.age[d+2]=0},l=h=>(h=Math.max(0,Math.min(1,h)),h*h*(3-2*h));a(.0515,0,le);for(let h=0;h<=13;h++){let u=(h/13)**1.6,f=.0515-.0425*u;a(f,le+3e-5+1.42*o*Math.sqrt(u)*l(u*6+.25),le)}for(let h of[.0072,.0058,.0044,.003,.0016,5e-4]){let u=Math.sqrt(Math.max(0,oi*oi-(h-oi)**2));a(h,Math.max(u+1.1*o,.8*(le+1.3*o))+4e-5,Math.max(le,u))}this.next=n;let c=Math.max(.8*(le+1.3*o),.6*oi);return r||(a(-.6*o,Math.max(.55*oi,.75*(le+o))*Math.min(1,o/6e-4)+2e-4,0),a(-1.1*o-2e-4,0,0),this.next=n),c}},Q1=`
const float JUG_R[17] = float[17](${is.map(s=>s.toFixed(4)).join(", ")});
/** How far inside the jug's wall a point of its own frame is, in metres. */
float jugIn(vec3 q) { float th = atan(q.z, q.x), b = exp(-th * th / 0.1764), y = q.y, k = pow(max(0.0, (y - 0.052) / 0.030), 2.0); y -= 0.0026 * k * b; k = pow(max(0.0, (y - 0.052) / 0.030), 2.0); float r = (length(q.xz) - 0.0105 * k * b) / (1.0 - 0.025 * k * (1.0 - cos(2.0 * th))), u = clamp((y - 0.004) / 0.005, 0.0, 15.999); int i = int(u); return y < 0.0045 ? -1.0 : mix(JUG_R[i], JUG_R[i + 1], u - float(i)) - 0.0002 - r; }`,oc=class{constructor(t,e){this.u={...t,uCut:{value:new _t(0,.024,1,0)},uLevel:{value:1},uTintA:{value:new N(.86,.825,.76)},uAbs:{value:new _t},uGlassy:{value:0},uMilky:{value:1},uFilmA:{value:new At(0,1)},uFilmB:{value:new _t(0,1,0,1)},uFilmK:{value:new N(4e-6,4.1,1)},uOver:{value:new At(1,0)}};let i=12,n=72,r=[],o=[];for(let u=0;u<=i;u++)for(let f=0;f<=n;f++)r.push(u/i,2*Math.PI*f/n,0);for(let u=0;u<i;u++)for(let f=0;f<n;f++){let d=u*(n+1)+f;o.push(d,d+1,d+n+1,d+1,d+n+2,d+n+1)}let a=new Se;a.setAttribute("position",new ke(r,3)),a.setIndex(o);let l=u=>`varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uFilmK; uniform vec4 uAbs, uFilmB; uniform vec2 uFilmA; uniform float uLevel, uGlassy, uSSS, uTime; uniform vec4 uCut; uniform vec2 uOver; float dips(float x) { x = max(0.0, x - uOver.x); return uOver.y * x * x; } ${vi} ${Bi} ${Hi} ${mn} ${Ps} ${Cr} ${Ar}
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
      void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float sv = uSun * windowLight(vWP + SUN_DIR * 0.03) * softShadow(vWP + SUN_DIR * 0.060, SUN_DIR, 0.0) * 0.86; /* through the glass */ ${u} }`,c=(u,f,d,v={})=>new ae({name:u,uniforms:this.u,vertexShader:f,fragmentShader:d,...v});this.top=new Zt(a,c("jug-top",`uniform vec4 uCut; uniform vec2 uOver; varying vec3 vWP, vWN, vLP; ${Q1}
      float past(vec3 q) { return max(0.0, dot(q.xy, uCut.zw) - uOver.x); } /* where it runs over into the spout the surface dips */
      vec3 vWP_(vec3 q) { return (modelMatrix * vec4(q, 1.0)).xyz; }
      void main() { float a = position.y, u = 1.0 - (1.0 - position.x) * (1.0 - position.x); vec3 dir = vec3(uCut.z, uCut.w, 0.0) * cos(a) + vec3(0.0, 0.0, sin(a)), up = vec3(-uCut.w, uCut.z, 0.0), c = vec3(uCut.xy, 0.0), q; float s, lo = 0.0, hi = 0.070; for (int i = 0; i < 40; i++) { float t = 0.070 * float(i + 1) / 40.0; q = c + dir * t; s = past(q); if (jugIn(q - up * uOver.y * s * s) < 0.0) { hi = t; break; } lo = t; } for (int i = 0; i < 8; i++) { float m = 0.5 * (lo + hi); q = c + dir * m; s = past(q); if (jugIn(q - up * uOver.y * s * s) > 0.0) lo = m; else hi = m; }
        float d = lo * (1.0 - u), rise = 0.0012 * exp(-d / 0.0017); q = c + dir * lo * u; s = past(q); q += up * (rise - uOver.y * s * s); vLP = vec3(d, lo, 0.0); vec2 mid = (vWP_(q) - vWP_(c)).xz / 0.029; vLP.yz = mid; vWN = mat3(modelMatrix) * normalize(up - dir * rise / 0.0017 + 2.0 * uOver.y * s * vec3(uCut.zw, 0.0)); vWP = (modelMatrix * vec4(q, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,l(`if (dot(N, V) < 0.0) N = normalize(N - 1.02 * dot(N, V) * V); vec3 R = reflect(-V, N); float F = fresnel(max(0.05, dot(N, V)), mix(1.35, 1.49, uGlassy)); vec3 col;
      if (uGlassy > 0.5) { vec3 T = refract(-V, N, 0.671); float h = max(0.004, uLevel * 0.5); col = bandsToRGB(exp(-uAbs * 1000.0 * (h / max(0.25, -T.y) + 0.012))) * (vec3(0.115, 0.062, 0.034) * 0.31830989 * SUN_E * SUN_DIR.y * sv + 0.35 * skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.31830989); } else col = milk(vec3(0.0, 1.0, 0.0), sv) * vec3(1.12, 1.15, 1.11) * exp(-vLP.z * vec3(0.52, 0.75, 1.06)) * (1.0 + 0.09 * vLP.y); /* the window lights its far side: against exact pictures of the jug */
      gl_FragColor = vec4(col * (1.0 - F) + pastPlant(vWP, R, min(room(R, 1.5), vec3(8.0))) * F * 0.85 + min(glint(N, V, sqrt(0.00016 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)) /* a calm surface: the sun is a small spot, not a glow */, sv, 1.34), vec3(20.0)), 1.0);`),{side:Le}));let h=z0;this.side=new Zt(e,c("jug-side",h,l(`float top = uLevel - dips(vLP.x * uCut.z + vLP.y * uCut.w) + 0.0012; if (vWP.y > top) discard; vec3 col; // against the glass there is no air, so no sheen of its own
      if (uGlassy > 0.5) { vec3 T = refract(-V, N, 0.671), A = normalize(cross(vec3(0.0, 0.0, 1.0), vec3(1.0, 0.0, 0.0))); float r = length(vLP.xz), h2 = max(1e-3, dot(T.xz, T.xz)), path = clamp(2.0 * r * max(0.0, -dot(N.xz, T.xz)) / h2, 0.0, 0.075); vec3 N2 = normalize(vec3(N.xz * r + T.xz * path, 0.0)).xzy, O = refract(T, -N2, 1.49); if (dot(O, O) < 0.01) O = reflect(T, -N2); col = bandsToRGB(exp(-uAbs * 1000.0 * path)) * below(O); }
      else { col = milk(N, sv) * vec3(0.80, 0.95, 1.05) + uTintA * 0.31830989 * skyIrradiance(vec3(0.0, 1.0, 0.0)) * (0.03 + 0.25 * max(0.0, 1.0 - dot(N, vec3(0.23, 0.0, 0.97)))); /* milk hardly absorbs: what the window sends into its far side wanders round to the near one. Against exact pictures of the jug */ float skin = max(0.0, top - vWP.y); col *= 1.0 + 0.30 * exp(-skin / 0.008); } /* light from the top comes out here again */ gl_FragColor = vec4(col, 1.0);`))),this.film=new Zt(e,c("jug-film",h,l(`if (vWP.y < uLevel + 0.0006 || uFilmK.z <= 0.0) discard; float th = atan(vLP.z, vLP.x), rag = fbm(vec3(th * 9.0, 1.0, 2.0)) - 0.5;
      // liquid that ran down for t seconds from an edge x above it is sqrt(nu x / g t) thick (Jeffreys); it gathers into streaks as it goes
      float xa = uFilmA.x - vLP.y + 0.0016 * rag, xb = uFilmB.x - (vLP.y * uFilmB.y - vLP.x * uFilmB.z) + 0.0016 * rag, h = max(xa > 0.0 ? sqrt(uFilmK.x * xa / (9.81 * uFilmA.y)) : 0.0, xb > 0.0 ? sqrt(uFilmK.x * xb / (9.81 * uFilmB.w)) : 0.0) * 1000.0; if (h <= 0.0) discard;
      float streak = 0.80 + 0.40 * fbm(vec3(th * 4.0, vLP.y * 60.0, 4.0)); float a = (1.0 - exp(-uFilmK.y * h * streak)) * uFilmK.z; vec3 n = N; if (dot(n, V) < 0.0) n = -n; gl_FragColor = vec4(milk(n, sv) * a, a);`),{side:Le,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:di,blendSrc:ei,blendDst:Nn}));for(let[u,f]of[[this.top,"jug-top"],[this.side,"jug-side"],[this.film,"jug-film"]])u.name=f,u.frustumCulled=!1}look({tint:t,a:e,glassy:i=0,nu:n,white:r}){let o=this.u;o.uTintA.value.set(...t),o.uAbs.value.set(...e),o.uGlassy.value=i,o.uFilmK.value.set(n,r,1),this.film.visible=!i}set(t,e,i,n,r,o,a){let l=this.u,c=Math.cos(i),h=Math.sin(i);l.uLevel.value=t;let u=1/0,f=-1/0;for(let g=0;g<=60;g++){let p=-.034+g*.00125,m=(e+p*h)/Math.max(c,.001),y=m<.0046||m>.0845?0:t_(m)+(p>0?.0105*Math.max(0,(m-.052)/.03)**2:0);Math.abs(p)<y&&(u=Math.min(u,p),f=Math.max(f,p))}a&&a[1]>u&&(f=Math.min(f,a[1]));let d=u<f?(u+f)/2:0;l.uOver.value.set(a?a[1]*c+a[2]*h-.006:1,a?62*Math.min(1,Math.max(0,(e-a[0])/.001+.5)):0),l.uCut.value.set(d,(e+d*h)/Math.max(c,.001),c,h);let v=this.was||={};(o||v.a===void 0)&&(v.a=n,v.ta=v.tb=.2,v.b=[-1,1,0],v.lean=0),n>v.a&&(v.a=n),n<v.a-4e-4&&(v.ta+=r),i>v.lean?(v.lean=i,v.b=[e,c,h],v.tb=.2):v.tb+=r,i<.05&&v.tb>90&&(v.lean=0),l.uFilmA.value.set(v.a,v.ta),l.uFilmB.value.set(...v.b,v.tb)}},t_=s=>{let t=Math.min(15.999,Math.max(0,(s-.004)/.005)),e=Math.floor(t);return is[e]+(is[e+1]-is[e])*(t-e)},D0="attribute float aKind; attribute vec3 aGo; varying float vKind, vR; varying vec3 vSeen, vMid, vGo, vAxis_; varying float vLong; void main() { vec3 c = instanceMatrix[3].xyz, n = mat3(instanceMatrix) * position; vKind = aKind; vR = length(instanceMatrix[0].xyz); vLong = length(instanceMatrix[1].xyz) / vR; vAxis_ = normalize(instanceMatrix[1].xyz); vMid = c; vGo = aGo; float px = 0.0007 * length(cameraPosition - c); /* a little wider, so that no edge is cut off */ vSeen = c + n * (1.06 + px / vR) + aGo * (dot(n, aGo) > 0.0 ? 0.5 : -0.5); gl_Position = projectionMatrix * viewMatrix * vec4(vSeen, 1.0); }",U0=`varying float vKind, vR, vLong; varying vec3 vSeen, vMid, vGo, vAxis_;
vec3 round_(vec3 v) { return v + vAxis_ * dot(v, vAxis_) * (1.0 / vLong - 1.0); } // as if the drop were a perfect ball
vec2 swift() { vec3 d = normalize(round_(vSeen - cameraPosition)), e = round_(vMid - 0.5 * vGo - cameraPosition), v = round_(vGo); e -= d * dot(e, d); v -= d * dot(v, d); float A = dot(v, v), B = dot(e, v), l = length(e), px = max(fwidth(l), 1e-7); if (A < 1e-12) return vec2(0.0, clamp((vR - l) / px + 0.5, 0.0, 1.0)); float C = dot(e, e) - vR * vR, D = B * B - A * C; if (D <= 0.0) return vec2(0.0); D = sqrt(D); vec2 t = clamp(vec2(-B - D, -B + D) / A, 0.0, 1.0); return t; }
void swiftAt(float t, out vec3 p, out vec3 n) { vec3 d = normalize(round_(vSeen - cameraPosition)), e = round_(vMid + (t - 0.5) * vGo - cameraPosition); float b = dot(e, d), h = sqrt(max(vR * vR - dot(e, e) + b * b, 1e-4 * vR * vR)); vec3 q = d * (b - h) - e; n = normalize(q); q += vAxis_ * dot(q, vAxis_) * (vLong - 1.0); p = vMid + (t - 0.5) * vGo + q; }
`,ac=class{constructor(t,e){this.mesh=new Ln(new rr(1,14,10),new ae({name:"drops",transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:di,blendSrc:ei,blendDst:Nn,uniforms:{...t,uTintA:{value:new N(.95,.915,.85)},uTintB:{value:new N(.2,.08,.025)},uMilky:{value:1},uAbs:{value:new _t},uSca:{value:new _t},uIor:{value:1.333},uThick:{value:0}},vertexShader:D0,fragmentShader:U0+"vec3 vWP, vWN, vLP;"+B0.replace("centroid varying vec3 vWP, vWN, vLP;","").replace("centroid varying float vKind, vR;","").replace("void main()","void look()")+"void main() { vec2 t = swift(); if (t.y - t.x < 0.004) discard; vec4 c = vec4(0.0); for (int i = 0; i < 3; i++) { swiftAt(mix(t.x, t.y, (float(i) + 0.5) / 3.0), vWP, vWN); vLP = vWN; look(); c.rgb += min(gl_FragColor.rgb, vec3(20.0)) / 3.0; } gl_FragColor = vec4(c.rgb, 1.0) * (t.y - t.x); }"}),e),this.kind=new Zi(new Float32Array(e),1),this.go=new Zi(new Float32Array(e*3),3),this.mesh.geometry.setAttribute("aKind",this.kind),this.mesh.geometry.setAttribute("aGo",this.go),this.depth=new Ln(this.mesh.geometry,new ae({name:"drops-depth",vertexShader:D0,fragmentShader:U0+"void main() { vec2 t = swift(); if (t.y - t.x < 0.5) discard; gl_FragColor = vec4(1.0); }",colorWrite:!1}),e),this.depth.instanceMatrix=this.mesh.instanceMatrix,this.depth.frustumCulled=!1,this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new Bt,this.q=new Ui,this.v=new N,this.up=new N(0,1,0),this.p=new N,this.s=new N}update(t,e=0){let i=t.n;for(let n=0;n<t.n;n++){let r=n*8,o=t.d,a=o[r+3],l=1+.09*Math.cos(Math.sqrt(43e-5/(a*a*a))*Math.abs(o[r+5])/9.81);this.v.set(o[r+4],o[r+5],o[r+6]).normalize(),this.q.setFromUnitVectors(this.up,this.v),this.m.compose(this.p.set(o[r],o[r+1],o[r+2]),this.q,this.s.set(a/Math.sqrt(l),a*l,a/Math.sqrt(l))),this.mesh.setMatrixAt(n,this.m),this.kind.array[n]=o[r+7];for(let c=0;c<3;c++)this.go.array[n*3+c]=o[r+4+c]*e}this.mesh.count=this.depth.count=i,this.depth.visible=i>0,i&&(this.mesh.instanceMatrix.needsUpdate=this.kind.needsUpdate=this.go.needsUpdate=!0)}},lc=class{constructor(t,e,i){let n=new ae({name:"bubbles",uniforms:{...t,uSurf:e.uSurf,uFilmC:{value:new N(.55,.36,.2)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:di,blendSrc:ei,blendDst:Nn,vertexShader:`attribute vec4 aAt; uniform sampler2D uSurf; varying vec3 vWP, vWN; varying float vSmall, vFoam; void main() { vFoam = aAt.w; vSmall = 1.0 - smoothstep(0.00022, 0.00065, aAt.z); float h = textureLod(uSurf, aAt.xy / ${(2.06*Q.R).toFixed(5)} + 0.5, 0.0).x * 0.001; float tall = clamp(0.30 + 330.0 * aAt.z, 0.30, 0.86); vWN = normalize(position / vec3(1.0, tall, 1.0)); vWP = vec3(aAt.x, ${Ut.toFixed(4)} + h - aAt.z * 0.12 * tall, aAt.y) + position * aAt.z * vec3(1.0, tall, 1.0); /* the smaller, the flatter: a small one stays nearly whole under the surface */ gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN; varying float vSmall, vFoam; uniform vec3 uFilmC; ${vi} ${Bi} ${Hi} ${Ps} ${Cr} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float c = max(0.05, dot(N, V)), F = fresnel(c, 1.33), sv = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0), foot = (1.0 - smoothstep(0.0, 0.17, N.y)); float px = length(fwidth(N)); F = mix(2.0 * F / (1.0 + F), 0.10, clamp(px * 0.9 - 0.15, 0.0, 1.0)); /* both faces of the film; where a pixel holds much of a dome, what the whole dome mirrors */ vec3 R = reflect(-V, N), L = min(room(R, 1.0 + log2(max(1.0, px * float(textureSize(uRoom, 0).x) * 0.30))), vec3(6.0)) * F + min(glint(N, V, 0.05 + 0.35 * px, sv, 1.34), vec3(14.0)); float ring = mix(foot * 0.34 + 0.01, mix(0.04, 0.42, vFoam), vSmall); /* the wet foot of a film and the liquid between fine bubbles that lie close together scatter light: that is what makes foam brown. One alone is a clear dome with a glint. */ L += uFilmC * 0.31830989 * (SUN_E * sv * 0.55 + skyIrradiance(vec3(0.0, 1.0, 0.0))) * ring; gl_FragColor = vec4(L, clamp(F + ring, 0.0, 1.0)); }`});this.film=n.uniforms.uFilmC.value,this.parts=[[24,10],[9,3]].map(([r,o])=>{let a=new rr(1,r,o,0,2*Math.PI,0,Math.PI/2),l=new ms;l.index=a.index,l.setAttribute("position",a.attributes.position);let c=new Zi(new Float32Array(i*4),4);l.setAttribute("aAt",c),l.instanceCount=0;let h=new Zt(l,n);return h.frustumCulled=!1,{b:l,at:c,mesh:h}}),this.under=e.uBub.value,this.many=e.uBubN,this.deep=[]}update(t,e){let i=t.d,n=[0,0],r=this.deep;r.length=0;for(let a=0;a<t.n;a++){let l=a*4;if(i[l+3]>0){r.push(l);continue}let c=i[l+2]>7e-4?0:1,h=this.parts[c].at.array,u=n[c]++*4;h[u]=i[l],h[u+1]=i[l+1],h[u+2]=i[l+2],h[u+3]=t.crowd[a]}this.parts.forEach((a,l)=>{a.b.instanceCount=n[l],a.mesh.visible=n[l]>0,n[l]&&(a.at.needsUpdate=!0)}),r.length>this.under.length&&r.sort((a,l)=>i[l+2]*Math.exp(-120*i[l+3])-i[a+2]*Math.exp(-120*i[a+3]));let o=this.many.value=Math.min(r.length,this.under.length);for(let a=0;a<o;a++){let l=r[a];this.under[a].set(i[l],e-Q.FLOOR_Y-i[l+3]-i[l+2],i[l+1],i[l+2])}}};function H0(s,t=420){let e=new Float32Array(t*4);for(let r=0;r<e.length;r++)e[r]=Math.random();let i=new Se;i.setAttribute("position",new ve(new Float32Array(t*3),3)),i.setAttribute("aR",new ve(e,4));let n=new Xn(i,new ae({name:"dust",uniforms:{...s,uPx:{value:1e3}},transparent:!0,depthWrite:!1,blending:di,blendSrc:ei,blendDst:ei,vertexShader:`attribute vec4 aR; uniform float uTime, uPx; varying float vB; ${vi} void main() { vec3 p = vec3(-0.32, 0.01, -0.30) + aR.xyz * vec3(0.66, 0.34, 0.62); float t = uTime * 0.05; p += vec3(sin(t * (1.0 + aR.w) + aR.y * 40.0), 0.6 * sin(t * 1.3 + aR.x * 50.0), cos(t * (0.8 + aR.z) + aR.x * 30.0)) * 0.035; p.x = mod(p.x + 0.33 + t * 0.10 * aR.w, 0.66) - 0.33; vec4 q = viewMatrix * vec4(p, 1.0); float tw = 0.35 + 0.65 * pow(max(0.0, 0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * aR.w) + aR.z * 90.0)), 3.0); float r = 0.00006 + 0.00009 * aR.w; float px = r / -q.z * uPx; gl_PointSize = max(1.6, px * 2.0); vB = uSun * windowLight(p) * tw * min(1.0, px * px * 1.2) * smoothstep(0.08, 0.2, -q.z); gl_Position = projectionMatrix * q; }`,fragmentShader:"varying float vB; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.60) * vB * w * 0.85, 0.0); }"}));return n.frustumCulled=!1,n.name="dust",n}function V0(s,t,e){let i=new Zt(new ps(.012,.024),new ae({name:"flame",uniforms:{uTime:s.uTime,uCandle:s.uCandle,uAt:{value:new N(t,.0365,e)}},transparent:!0,depthWrite:!1,blending:di,blendSrc:ei,blendDst:Nn,vertexShader:"uniform vec3 uAt; varying vec2 vU; void main() { vU = uv; vec3 f = normalize(cameraPosition - uAt), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uAt + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:`uniform float uTime; uniform vec4 uCandle; varying vec2 vU; float chord(float r, float x) { return sqrt(max(0.0, r * r - x * x)); } void main() {
  float tall = 17.0 + 0.8 * sin(uTime * 3.1) + 0.5 * sin(uTime * 7.7 + 1.0), y = vU.y * 24.0 - 1.5, s = y / tall, x = (vU.x * 2.0 - 1.0) * 6.0 + s * s * (0.50 * sin(uTime * 2.1) + 0.30 * sin(uTime * 5.3 + 1.0) + 0.12 * sin(uTime * 11.7)); float thread = (1.0 - smoothstep(0.42, 0.62, abs((vU.x * 2.0 - 1.0) * 6.0 - 0.05 * max(0.0, y) * max(0.0, y)))) * (1.0 - smoothstep(3.6, 4.1, y)); if (s >= 1.0 || (s <= 0.0 && thread <= 0.0)) discard; s = max(s, 0.0); // mm; thread: the wick
  float R = 8.0 * sqrt(s) * pow(1.0 - s, 0.95), dark = 0.80 * R * sqrt(max(0.0, 1.0 - s / 0.40)), all_ = chord(R, x), soot = (all_ - chord(dark, x)) / 3.1 * smoothstep(0.08, 0.42, s) * (1.0 - 0.45 * smoothstep(0.70, 1.0, s)), gas = (all_ - chord(0.86 * R, x)) / 3.1 * (1.0 - smoothstep(0.10, 0.36, s));
  gl_FragColor = vec4((mix(vec3(9.0, 3.6, 0.7), vec3(11.0, 6.3, 2.0), smoothstep(0.1, 0.7, soot)) * soot + vec3(0.12, 0.30, 1.30) * gas) * step(0.0001, uCandle.w) * (1.0 - 0.5 * thread) + thread * mix(vec3(0.012), vec3(1.6, 0.35, 0.04), smoothstep(2.9, 3.9, y)), max(0.10 * soot, thread)); }`}));return i.frustumCulled=!1,i.name="flame",i}function e_(s=12){let t=new $n(2,2,2,s,s,s),e=t.attributes.position,i=1-ri,n=new N,r=new N;for(let o=0;o<e.count;o++){n.fromBufferAttribute(e,o);for(let a of["x","y","z"])n[a]=Math.sign(n[a])*(Math.abs(n[a])>.67?i+(Math.abs(n[a])-.66667)*3*ri:Math.abs(n[a])/.66667*i);r.copy(n).clampScalar(-i,i),n.sub(r),n.lengthSq()>1e-12&&n.setLength(ri),n.add(r),e.setXYZ(o,n.x,n.y,n.z)}return t.deleteAttribute("uv"),t.deleteAttribute("normal"),t}var G0="float dents(vec3 p, float s) { return 0.034 * sin(2.3 * p.x + s + 0.8 * p.z) * sin(2.0 * p.y + 1.7 * s) + 0.026 * sin(3.1 * p.z + 2.3 * s) * sin(2.6 * p.x - 1.4 * p.y + s) + 0.011 * sin(7.3 * p.x + p.y * 2.0 + s) * sin(6.1 * p.z - p.y + s); }";function W0(s,t){let e=new ae({name:"ice",uniforms:t,vertexShader:`attribute float aWhich; centroid varying vec3 vWP, vAt; varying float vWhich; ${_r} ${G0} void main() { int i = int(aWhich + 0.5); { vec3 o = max(abs(position) - 1.0 + ICE_ROUND, 0.0); vAt = position - normalize(sign(position) * o + 1e-6) * dents(position, 2.1 * aWhich + 0.7); } vWhich = aWhich; vWP = uIceAt[i].xyz + vec3(0.0, ${Ut.toFixed(5)}, 0.0) + iceOut(i, vAt * uIceAt[i].w); gl_Position = i < uIceN ? projectionMatrix * viewMatrix * vec4(vWP, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`centroid varying vec3 vWP, vAt; varying float vWhich; uniform vec3 uFloorColor; ${Gi} ${vi} ${Bi} ${Hi} ${mn} ${bo} ${Ps} ${Cr}
const float LEVEL = ${Ut.toFixed(5)}, N_ICE = 1.31;
/** The block's skin, a little dented by melting. */
${G0}
float skin(vec3 p, float s) { return iceBody(p) + dents(p, s); }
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
  int i = int(vWhich + 0.5); float a = uIceAt[i].w, seed = 2.1 * vWhich + 0.7; if (vWP.y < LEVEL + surf(vWP.xz).x * 0.001 - 0.0015) discard; vec3 V = normalize(cameraPosition - vWP), v = iceIn(i, V), n = facing(vAt, seed); if (dot(n, v) < 0.02) n = normalize(n + v * (0.02 - dot(n, v))); vec3 N = iceOut(i, n);
  vec3 k = max(abs(vAt) - 1.0 + ICE_ROUND, 0.0) / ICE_ROUND; float bend = min(1.0, 3.0 * (k.x + k.y + k.z - max(k.x, max(k.y, k.z)))) /* on a melted edge, not on a face */, c = dot(n, v), F = fresnel(rim(max(0.03, c), a * ICE_ROUND / max(0.01, bend), vWP), N_ICE), sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.003, SUN_DIR, 0.0); vec3 R = reflect(-V, N); float ang = max(length(dFdx(R)), length(dFdy(R))), soft = log2(max(1.0, ang * float(textureSize(uRoom, 0).x) * 0.16)); vec3 mirror = around(vWP, R, soft);
  vec3 t = refract(-v, n, 1.0 / N_ICE), q = vAt, col = vec3(0.0); float left = 1.0, milky = 0.0;
  for (int b = 0; b < 3; b++) {
    float s = 0.03; for (int k = 0; k < 11; k++) s += clamp(-skin(q + t * s, seed), 0.0, 1.0); vec3 e = q + t * s, m = facing(e, seed), w = uIceAt[i].xyz + vec3(0.0, LEVEL, 0.0) + iceOut(i, e * a);
    { vec3 h = q + t * s * 0.3, g = q + t * s * 0.7; milky += left * s * (0.06 + 0.5 * cloud(h, seed) + 0.5 * cloud(g, seed)); } /* air that froze in last sits in the middle */
    float down = LEVEL + surf(w.xz).x * 0.001 - w.y, wet = smoothstep(-0.0004, 0.0004, down); vec3 o = refract(t, -m, N_ICE); float open_ = dot(o, o) > 0.5 ? 1.0 : 0.0; vec3 out_ = open_ > 0.5 ? iceOut(i, o) : vec3(0.0, 1.0, 0.0); float Fo = mix(1.0, fresnel(max(0.05, dot(o, m)), N_ICE), open_);
    col += left * mix((1.0 - Fo) * around(w, out_, soft + 1.0), drinkAt(w, max(0.0, down)) * exp(-0.012 * down * 1000.0), wet); left *= mix(Fo, 0.0, wet); t = reflect(t, m); q = e - m * 0.02; }
  col += left * 0.25 * daylight(); vec3 white = 0.31830989 * 0.85 * (0.8 * daylight() + 0.2 * skyIrradiance(-N) + SUN_E * sv * 0.45); col = mix(col, white, 1.0 - exp(-milky));
  gl_FragColor = vec4(col * (1.0 - F) + mirror * F + min(glint(N, V, sqrt(0.0016 + min(0.25 * (dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N))), 0.05)), sv, N_ICE), vec3(16.0)), 1.0);
}`}),i=new ms,n=e_();i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("aWhich",new Zi(Float32Array.from({length:Ue},(o,a)=>a),1)),i.instanceCount=Ue;let r=new Zt(i,e);return r.name="ice",r.frustumCulled=!1,r.visible=!1,r}var To=`
uniform sampler2D uDepth; uniform mat4 uInvProj, uCam; uniform vec2 uNF;
float rawZ(vec2 uv) { return textureLod(uDepth, uv, 0.0).x; }
float viewZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }  // distance in front of the camera
vec3 viewPos(vec2 uv, float d) { vec4 p = uInvProj * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`,cc="float ign2(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function i_(s=32){let t=new Uint8Array(s*s*s*4),e=(n,r,o)=>{let a=Math.min(1,Math.max(0,(o-n)/(r-n)));return a*a*(3-2*a)};for(let n=0;n<s;n++)for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=[o,r,n].map(v=>v/(s-1)),l=.2126*a[0]+.7152*a[1]+.0722*a[2],c=e(.45,1,l),h=1-e(0,.42,l);a=a.map((v,g)=>v+c*[.012,.003,-.012][g]+h*[-.004,-.002,.003][g]),a=a.map(v=>{let g=v*v*(3-2*v);return v+.22*(g-v)});let u=.2126*a[0]+.7152*a[1]+.0722*a[2],f=1.07-.1*c;a=a.map(v=>u+(v-u)*f);let d=((n*s+r)*s+o)*4;for(let v=0;v<3;v++)t[d+v]=Math.round(255*Math.min(1,Math.max(0,a[v])));t[d+3]=255}let i=new tr(t,s,s,s);return i.minFilter=i.magFilter=oe,i.wrapS=i.wrapT=i.wrapR=Ye,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ao=4,Ro=1/400,Au=()=>Array.from({length:Ao},()=>new _t),q0=s=>[2,3].map(t=>{let e=1,i=0;for(let n=s%16+1;n>0;n=Math.floor(n/t))e/=t,i+=e*(n%t);return i-.5}),hc=class{constructor(t,e){this.renderer=t,this.shared=e,this.on={ao:!0,keep:!0,fog:!0,dof:!0,bloom:!0,tone:!0,grade:!0,grain:!0},this.focus=.5,this.aperture=5.6,this.exposure=1,this.lut=i_();let i={uDepth:null,uInvProj:new Bt,uCam:new Bt,uNF:new At};this.pAO=new Fe("gtao",To+cc+`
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
      }`,{...i,uTexel:new At,uRadius:.035,uProjY:1,uSlices:3,uTick:0}),this.pBlur=new Fe("depth-blur",`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`,{uSrc:null,uStep:new At,uKeep:260}),this.pAir=new Fe("air",To+vi+Bi+Hd+mn+g0+v0+`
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
      float steamAt`),{...i,uTime:0,uPast:null,uFresh:1,uSteam:new _t,uDamp:_s(),uDampN:new _t(1,1,1,1),uHaze:.013,uSteps:26,uAirOn:1,uEye:new N,uShadowMap:null,uShadowSpan:null,uShadowSet:null,uSun:1,uSH:null,uTick:0}),this.pAO.u.uTick=this.pAO.material.uniforms.uTick=e.uTick;for(let r of["uShadowMap","uShadowSpan","uShadowSet","uSun","uSH","uTick"])this.pAir.u[r]=this.pAir.material.uniforms[r]=e[r];this.pApply=new Fe("apply",To+`uniform sampler2D uSrc, uAO; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        o0 = vec4(c * m, z); }`,{...i,uSrc:null,uAO:null,uAOk:.75,uHalf:new At}),this.pKeep=new Fe("keep",To+`uniform sampler2D uSrc, uWas; uniform mat4 uNow, uBefore; uniform vec2 uPx; uniform float uMix; uniform vec4 uStir; /* uStir: how much of each new picture counts where the drink moves, which the look-back knows nothing of; its level; how far out it reaches */
      vec3 pack(vec3 c) { c /= 1.0 + max(c.r, max(c.g, c.b)); return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); } vec3 unpack(vec3 y) { vec3 c = max(vec3(y.x + y.y - y.z, y.x + y.z, y.x - y.y - y.z), 0.0); return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.002); }
      vec4 sharp(vec2 uv) { vec2 p = uv / uPx, c = floor(p - 0.5) + 0.5, f = p - c, w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w = w1 + w2, a = (c - 1.0) * uPx, b = (c + w2 / w) * uPx, d = (c + 2.0) * uPx; vec4 s = textureLod(uWas, b, 0.0) * w.x * w.y; float k = w.x * w.y;
        s += textureLod(uWas, vec2(b.x, a.y), 0.0) * w.x * w0.y; s += textureLod(uWas, vec2(a.x, b.y), 0.0) * w0.x * w.y; s += textureLod(uWas, vec2(d.x, b.y), 0.0) * w3.x * w.y; s += textureLod(uWas, vec2(b.x, d.y), 0.0) * w.x * w3.y; k += w.x * w0.y + w0.x * w.y + w3.x * w.y + w.x * w3.y; return max(s / k, 0.0); }
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); if (uMix >= 1.0) { o0 = c; return; } vec3 m = vec3(0.0), v = vec3(0.0), y0 = pack(c.rgb); float near = 1e9, last = 0.0; vec2 at = vUv; for (int i = 0; i < 9; i++) { vec2 u = vUv + vec2(i % 3 - 1, i / 3 - 1) * uPx; vec4 q = textureLod(uSrc, u, 0.0); vec3 y = pack(q.rgb); m += y; v += y * y; last = max(last, q.a); if (q.a < near) { near = q.a; at = u; } } m /= 9.0; v = sqrt(max(v / 9.0 - m * m, 0.0));
        vec4 P = vec4(viewPos(at, rawZ(at)), 1.0), a = uNow * P, b = uBefore * P; float part = uMix; if (uStir.x > part) { vec3 w = (uCam * P).xyz; if (length(w.xz) < uStir.z && w.y > uStir.y - 0.008 && w.y < uStir.y + 0.045) part = uStir.x; } vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w), was = vUv - go; float moved = length(go / uPx); if (any(greaterThan(abs(was - 0.5), vec2(0.5)))) { o0 = c; return; }
        vec4 h = sharp(was); vec3 y = pack(h.rgb), room = v * mix(1.4, 1.0, min(1.0, moved)) + 0.002, d = y - m, e = abs(d) / room; float over = max(e.x, max(e.y, e.z)); if (over > 1.0) y = m + d / over; /* towards the mean of what is there now */ o0 = vec4(unpack(mix(y, y0, part)), 1.0 / mix(1.0 / max(clamp(h.a, near, last), 1e-3), 1.0 / max(c.a, 1e-3), part)); /* 1 / depth averages to the share that each side of an edge has in the pixel */
      }`,{...i,uSrc:null,uWas:null,uNow:new Bt,uBefore:new Bt,uPx:new At,uMix:1,uStir:new _t}),this.pSweep=new Fe("sweep",To+cc+`uniform sampler2D uSrc; uniform mat4 uNow, uBefore; uniform float uAspect, uShare; uniform vec2 uPx; uniform int uCount; uniform vec4 uEnds[${Ao}], uGo[${Ao}], uSize[${Ao}];
      void main() {
        vec4 c = textureLod(uSrc, vUv, 0.0); float phi = ign2(gl_FragCoord.xy); vec4 P = vec4(viewPos(vUv, rawZ(vUv)), 1.0), a = uNow * P, b = uBefore * P; vec2 go = 0.5 * (a.xy / a.w - b.xy / b.w) * uShare; float far = length(go / uPx); if (far > 0.8) { vec4 s = vec4(0.0); for (int i = 0; i < 8; i++) s += textureLod(uSrc, clamp(vUv + go * ((float(i) + phi) / 8.0 - 0.5), uPx, 1.0 - uPx), 0.0); c = vec4(s.rgb / 8.0, c.a); }
        vec2 p = vec2(vUv.x * uAspect, vUv.y); for (int i = 0; i < uCount; i++) {
          vec2 A = uEnds[i].xy, l = uEnds[i].zw - A; float h = clamp(dot(p - A, l) / max(dot(l, l), 1e-9), 0.0, 1.0); vec2 v = mix(uGo[i].xy, uGo[i].zw, h), q = p - A - h * l; float s = clamp(dot(q, v) / max(dot(v, v), 1e-12), -0.5, 0.5); if (length(q - s * v) > uSize[i].x * 1.2) continue;
          vec3 on = vec3(0.0), off = vec3(0.0); float n = 0.0, z = mix(uSize[i].y, uSize[i].z, h); for (int j = 0; j < 12; j++) { vec2 u = p - v * ((float(j) + phi) / 12.0 - 0.5); vec4 t = textureLod(uSrc, vec2(u.x / uAspect, u.y), 0.0); if (abs(t.a - z) < uSize[i].w) { on += t.rgb; n += 1.0; } else off += t.rgb; }
          if (n < 0.5) continue; bool mine = abs(c.a - z) < uSize[i].w; vec3 back = !mine ? c.rgb : n < 11.5 ? off / (12.0 - n) : on / n; c = vec4(mix(back, on / n, n / 12.0), n > 6.0 ? z : c.a);
        }
        o0 = c;
      }`,{...i,uSrc:null,uNow:this.pKeep.u.uNow.value,uBefore:this.pKeep.u.uBefore.value,uAspect:1,uShare:.5,uPx:new At,uCount:0,uEnds:Au(),uGo:Au(),uSize:Au()});let n="uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }";this.pCoc=new Fe("coc",n+`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec4 q[4]; float c[4], near = 0.0, far = -1.0; for (int i = 0; i < 4; i++) { q[i] = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); c[i] = coc(q[i].w); near = min(near, c[i]); far = max(far, c[i]); } float to = near < -0.0008 ? near : far, w = 0.0; bool away = near >= -0.0008 && far > 0.0008; if (away) for (int i = 0; i < 4; i++) if (c[i] > 0.0008) to = min(to, c[i]); vec3 s = vec3(0.0); // where an edge runs through, only what is blurred goes in: the sharp side is taken from the full picture. Of two things out of focus both count, or a thin far rim is there in one pixel and gone in the next
        for (int i = 0; i < 4; i++) { float k = (away ? step(0.0008, c[i]) + 1e-4 : exp(-abs(c[i] - to) * 2500.0)) / (1.0 + max(q[i].r, max(q[i].g, q[i].b)) * 0.25); s += q[i].rgb * k; w += k; } o0 = vec4(s / w, to); }`,{uSrc:null,uTexel:new At,uLens:new _t}),this.pBokeh=new Fe("bokeh",cc+`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; /* the same pattern for every pixel: turned at random, a thin bright line came out as a comb */ float mine = abs(c.a); float reach = uMax, tall = float(textureSize(uSrc, 0).y), gap = 6.2832 * reach * tall * tall / uTaps / 1.7;
        for (float i = 1.0; i <= uTaps; i++) { float t = (i - 0.5) / uTaps, area = 2.0 * t, r = t * reach /* closer together near the middle, or a barely blurred bright rim grows hairs */, a = i * 2.39996323; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, max(0.0, 0.5 * log2(r * gap))); /* each look is as wide as the gap to the next, or a thin bright line shows once per look, as a row of hairs */ float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = area * min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += area * step(r, size); }
        o0 = vec4(s / w, clamp(fg / uTaps * 5.0, 0.0, 1.0)); /* a: how much of something nearer spreads over this spot */ }`,{uSrc:null,uAspect:1,uMax:.02,uTaps:56}),this.pTent=new Fe("bokeh-smooth","uniform sampler2D uSrc, uCoc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); float a = 0.0, w = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 u = vUv + vec2(x, y) * uTexel; vec4 q = textureLod(uSrc, u, 0.0); float t = float((2 - abs(x)) * (2 - abs(y))), k = t * (0.01 + smoothstep(0.0004, 0.0020, abs(textureLod(uCoc, u, 0.0).a)) + q.a); s += q.rgb * k; w += k; a += q.a * t; } o0 = vec4(s / w, a / 16.0); }",{uSrc:null,uCoc:null,uTexel:new At}),this.pDown=new Fe("bloom-down",`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`,{uSrc:null,uTexel:new At,uFirst:0}),this.pUp=new Fe("bloom-up","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }",{uSrc:null,uTexel:new At},{blending:di}),this.pFinal=new Fe("final",cc+n+`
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
      }`,{uSrc:null,uBokeh:null,uBloom:null,uAir:null,uLens:this.pCoc.u.uLens.value,uLut:this.lut,uOn:new _t(1,1,1,1),uOn2:new _t(1,1,0,0),uExposure:1,uSeed:0,uAspect:1,uTexel:new At})}resize(t,e){for(let r of this.targets||[])r.dispose();let i=Math.max(1,t>>1),n=Math.max(1,e>>1);this.w=t,this.h=e,this.hw=i,this.hh=n,this.ao=De(i,n),this.ao2=De(i,n),this.air=De(i,n),this.air2=De(i,n),this.airs=[De(i,n),De(i,n)],this.main=De(t,e),this.kept=this.on.keep===!1?null:[De(t,e),De(t,e)],this.count=0,this.swept=this.on.keep===!1?null:De(t,e),this.coc=De(i,n,{mip:!0}),this.bokeh=De(i,n),this.bokeh2=De(i,n),this.mips=[];for(let r=0,o=i,a=n;r<6&&Math.min(o,a)>6;r++,o>>=1,a>>=1)this.mips.push(De(o,a));this.targets=[...this.kept||[],...this.swept?[this.swept]:[],this.ao,this.ao2,this.air,this.air2,...this.airs,this.main,this.coc,this.bokeh,this.bokeh2,...this.mips]}run(t,e,i,{time:n,steam:r=null,out:o=null,lens:a=null,movers:l=[],stir:c=null,taps:h=56,airSteps:u=26,slices:f=3}){let d=this.renderer,v=this.on,g=this.w/this.h,p=[i.near,i.far];for(let S of[this.pAO,this.pAir,this.pApply])S.u.uDepth.value=e,S.u.uInvProj.value.copy(i.projectionMatrixInverse),S.u.uCam.value.copy(i.matrixWorld),S.u.uNF.value.set(...p);v.ao&&(this.pAO.u.uTexel.value.set(1/this.w,1/this.h),this.pAO.set({uProjY:.5/Math.tan(i.fov*Math.PI/360),uSlices:f}).render(d,this.ao),this.pBlur.set({uKeep:260}),this.pBlur.u.uStep.value.set(1/this.hw,0),this.pBlur.set({uSrc:this.ao.texture}).render(d,this.ao2),this.pBlur.u.uStep.value.set(0,1/this.hh),this.pBlur.set({uSrc:this.ao2.texture}).render(d,this.ao)),this.pAir.u.uEye.value.setFromMatrixPosition(i.matrixWorld);{let S=this.pAir.u;S.uSteam.value.w=0,r&&v.steam!==!1&&(S.uSteam.value.set(r.level,r.warm,r.room,1),S.uDampN.value.fromArray(r.size))}this.pAir.set({uTime:n,uAirOn:v.fog?1:0,uSteps:u,uPast:this.airs[0].texture,uFresh:v.keep&&a&&this.count?this.shift>.5?.75:.4:1}).render(d,this.airs[1]),this.airs.reverse(),this.pBlur.set({uKeep:0,uSrc:this.airs[0].texture}),this.pBlur.u.uStep.value.set(.75/this.hw,0),this.pBlur.render(d,this.air2),this.pBlur.u.uStep.value.set(0,.75/this.hh),this.pBlur.set({uSrc:this.air2.texture}).render(d,this.air),this.pApply.u.uHalf.value.set(1/this.hw,1/this.hh),this.pApply.set({uSrc:t,uAO:this.ao.texture,uAOk:v.ao?.75:0}).render(d,this.main);let m=this.main;if(v.keep&&this.kept&&a){let S=this.now||=new Bt,x=this.was||=new Bt,b=this.pKeep.u,M=this.spot||=new N;S.multiplyMatrices(a,i.matrixWorldInverse),this.count||x.copy(S),b.uNow.value.copy(a),b.uBefore.value.multiplyMatrices(x,i.matrixWorld);for(let C of[this.pKeep,this.pSweep])C.u.uDepth.value=e,C.u.uInvProj.value.copy(i.projectionMatrixInverse),C.u.uNF.value.set(...p),C.u.uPx.value.set(1/this.w,1/this.h);b.uCam.value.copy(i.matrixWorld),b.uStir.value.set(...c||[0,0,0],0),this.pKeep.set({uSrc:m.texture,uWas:this.kept[0].texture,uMix:Math.max(1/(this.count+1),.07)}).render(d,this.kept[1]),this.kept.reverse(),m=this.kept[0],this.count++,M.set(0,Ut,0).applyMatrix4(S);let A=M.x,_=M.y;M.set(0,Ut,0).applyMatrix4(x);let T=.25*Math.hypot((A-M.x)*this.w,(_-M.y)*this.h);if(x.copy(S),this.shift=T,l.length||T>.5){let C=this.pSweep.u,E=Math.min(Ao,l.length),L=g;for(let F=0;F<E;F++){let I=l[F],z=(Wt,zt)=>(M.set(Wt[0]+zt[0]*Ro,Wt[1]+zt[1]*Ro,Wt[2]+zt[2]*Ro).applyMatrix4(S),[(M.x*.5+.5)*L,M.y*.5+.5]),G=[0,0,0],B=Wt=>-M.set(...Wt).applyMatrix4(i.matrixWorldInverse).z,K=z(I.a,G),q=z(I.b,G),$=z(I.a,I.va),it=z(I.b,I.vb),bt=B(I.a),vt=B(I.b);C.uEnds.value[F].set(...K,...q),C.uGo.value[F].set($[0]-K[0],$[1]-K[1],it[0]-q[0],it[1]-q[1]),C.uSize.value[F].set(I.r*a.elements[5]/2/Math.max(.03,Math.min(bt,vt)),bt,vt,I.r*1.6+.002)}this.pSweep.set({uSrc:m.texture,uAspect:g,uCount:E}).render(d,this.swept),m=this.swept}}if(v.dof){let S=.012/Math.tan(i.fov*Math.PI/360),x=S*S/(this.aperture*Math.max(.02,this.focus-S))/.024*.5,b=.021;this.pCoc.u.uLens.value.set(x,this.focus,b,0),this.pCoc.u.uTexel.value.set(1/this.w,1/this.h),this.pCoc.set({uSrc:m.texture}).render(d,this.coc),this.pBokeh.set({uSrc:this.coc.texture,uAspect:g,uMax:b,uTaps:h}).render(d,this.bokeh2),this.pTent.u.uTexel.value.set(1/this.hw,1/this.hh),this.pTent.set({uSrc:this.bokeh2.texture,uCoc:this.coc.texture}).render(d,this.bokeh)}if(v.bloom){let S=m;this.mips.forEach((x,b)=>{this.pDown.u.uTexel.value.set(1/S.width,1/S.height),this.pDown.set({uSrc:S.texture,uFirst:b?0:1}).render(d,x),S=x});for(let x=this.mips.length-1;x>0;x--)this.pUp.u.uTexel.value.set(1/this.mips[x].width,1/this.mips[x].height),this.pUp.set({uSrc:this.mips[x].texture}).render(d,this.mips[x-1])}let y=this.pFinal.u;y.uOn.value.set(v.dof?1:0,v.bloom?1:0,v.tone?1:0,v.grade?1:0),y.uOn2.value.set(v.grain?1:0,v.grain?1:0,0,0),this.pFinal.u.uTexel.value.set(1/this.w,1/this.h),this.pFinal.set({uSrc:m.texture,uBokeh:this.bokeh.texture,uBloom:this.mips[0].texture,uAir:this.air.texture,uExposure:this.exposure,uSeed:v.grain?n*60%64|0:0,uAspect:g}).render(d,o),d.setRenderTarget(null)}};var fc={low:{label:"Low",scale:1.3,least:.6,maxPx:75e4,msaa:0,liquid:"low",shadow:1024,taps:8,steps:12,air:12,slices:2,bokeh:24,mirror:0,tableMirror:0,back:.5,above:256,post:{keep:!0,ao:!1,dof:!1,fog:!0,bloom:!0}},medium:{label:"Medium",scale:1,maxPx:14e5,msaa:4,liquid:"medium",shadow:1536,taps:9,steps:14,air:12,slices:1,bokeh:36,mirror:.4,tableMirror:0,back:.5,above:512,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}},high:{label:"High",scale:1,maxPx:24e5,msaa:4,liquid:"high",shadow:2048,taps:16,steps:18,air:20,slices:2,bokeh:56,mirror:.5,tableMirror:.5,back:1,above:1024,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}},ultra:{label:"Ultra",scale:2,maxPx:83e5,msaa:4,liquid:"ultra",shadow:4096,taps:32,steps:30,air:40,slices:4,bokeh:90,mirror:.75,tableMirror:.6,back:1,above:1024,post:{keep:!0,ao:!0,dof:!0,fog:!0,bloom:!0}}},Ru=["low","medium","high","ultra"];function X0(s,t){let e=s.getExtension("WEBGL_debug_renderer_info"),i=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):"");return/swiftshader|llvmpipe|software|basic render/i.test(i)?"low":t||Math.min(screen.width,screen.height)<700?/apple/i.test(i)&&Math.min(screen.width,screen.height)>=700?"medium":"low":/intel|uhd|iris|mali|adreno|powervr/i.test(i)?"medium":"high"}var uc=class{constructor(){this.reset()}reset(){this.t=[],this.sum=0,this.cool=1}tick(t){if(this.off)return 0;if(t>1.5)return this.reset(),0;if((this.cool-=t)>0||(this.t.push(t),this.sum+=t,this.t.length<90&&(this.sum<1.5||this.t.length<9)))return 0;let e=[...this.t].sort((n,r)=>n-r),i=e[e.length>>1];return this.t.length=this.sum=0,this.mid=i,i>1/44?(this.cool=1,i>1/22?-2:-1):0}};var $0=(s,t,e,i=.012)=>Math.log(1/i)/(.34*Math.sqrt(e/(t*s*s*s)));function Y0(s,t,e,i,n,r){let o=t[1],a=(o+Math.sqrt(Math.max(0,o*o+2*si*(s[1]-n))))/si,l=Math.hypot(t[0],t[1],t[2]);for(let c=0;c<i;c++){let h=a*c/(i-1),u=Math.hypot(t[0],o-si*h,t[2]);r[c*4]=s[0]+t[0]*h,r[c*4+1]=s[1]+o*h-.5*si*h*h,r[c*4+2]=s[2]+t[2]*h,r[c*4+3]=e*Math.sqrt(l/u)}return{time:a,across:Math.hypot(t[0],t[2])*a,speed:Math.hypot(t[0],o-si*a,t[2]),vy:o-si*a}}var dc=class{constructor(t=160){this.max=t,this.n=0,this.d=new Float32Array(t*8)}add(t,e,i,n,r,o,a,l){this.n>=this.max||this.d.set([t,e,i,n,r,o,a,l],this.n++*8)}step(t,e,i){let n=this.d,r=0;for(let o=0;o<this.n;o++){let a=o*8,l=n[a+3],c=Math.hypot(n[a+4],n[a+5],n[a+6]),h=.5*1.2*.6*c/(990*4/3*l);n[a+4]-=n[a+4]*h*t,n[a+5]-=(si+n[a+5]*h)*t,n[a+6]-=n[a+6]*h*t,n[a]+=n[a+4]*t,n[a+1]+=n[a+5]*t,n[a+2]+=n[a+6]*t;let u=Math.hypot(n[a],n[a+2]),f=Q.RIM_R-l,d=u<Q.RIM_R+Q.WALL/2;d&&u>f&&n[a+1]<Be&&(n[a]*=f/u,n[a+2]*=f/u,n[a+4]=n[a+6]=0);let v=d?i(n[a],n[a+2]):-1;if(d&&n[a+1]-l<v&&n[a+5]<0){e(n[a],n[a+2],l,n[a+5],n[a+7],"cup",Math.min(t,(v-n[a+1]+l)/-n[a+5]),[n[a+4],n[a+6]]);continue}if(n[a+1]<l){e(n[a],n[a+2],l,n[a+5],n[a+7],"table");continue}r!==o&&n.copyWithin(r*8,a,a+8),r++}this.n=r}};function j0(s,t,e){let i=4*si*s*s/e,n=2*s,r=Math.min(.25,si*s*s*2/(9*t));for(let o=0;o<24;o++){let a=Math.max(1e-6,r*n/t),l=Math.max(24/a*(1+.15*a**.687),8/3*i/(i+4));r=.5*r+.5*Math.sqrt(4*si*n/(3*l))}return r}var n_=(s,t,e)=>t*Math.min(2.6,Math.max(.4,Math.sqrt(.001/s)))*1.088*Math.pow(-Math.log(1-.99999*e()),.75),Pu=(s,t=.0012,e=1e-4)=>(e**-.5-s()*(e**-.5-t**-.5))**-2,K0=(s,t)=>{let e=Math.floor(s);return t()<s-e&&e++,e},Cu=5e-4,s_=.00101,bi=108,r_=3e-4,pc=class{constructor(t=260,e=Math.random){this.max=t,this.rnd=e,this.n=0,this.d=new Float32Array(t*4),this.life=new Float32Array(t),this.up=new Float32Array(t),this.beside=new Uint8Array(t),this.crowd=new Float32Array(t),this.head=new Int16Array(bi*bi),this.next=new Int16Array(t),this.push=new Float32Array(t*2),this.pull=new Float32Array(t*2),this.set()}set({nu:t=42e-8,st:e=53e-6,tau:i=10}={}){this.nu=t,this.st=e,this.tau=i;for(let n=0;n<this.n;n++)this.up[n]=j0(this.d[n*4+2],t,e)}add(t,e,i,n,r=0){let o=this.n;if(o>=this.max){o=0;for(let a=1;a<this.n;a++)this.d[a*4+2]<this.d[o*4+2]&&(o=a);if(this.d[o*4+2]>=i)return}else this.n++;this.d.set([t,e,i,r],o*4),this.life[o]=n??n_(i,this.tau,this.rnd),this.crowd[o]=0,this.up[o]=j0(i,this.nu,this.st)}from(t){this.n=Math.min(t.n,this.max),this.d.set(t.d.subarray(0,this.n*4));for(let e of["life","up","crowd"])this[e].set(t[e].subarray(0,this.n));return this.nu=t.nu,this.st=t.st,this.tau=t.tau,this}_merge(t){let e=this.d,i=[];for(let n=0;n<this.n;n++)e[n*4+2]>=r_&&e[n*4+3]<=0&&i.push(n);i.sort((n,r)=>e[n*4]-e[r*4]),this.big=i;for(let n=0;n<i.length;n++)for(let r=n+1;r<i.length;r++){let o=i[n],a=i[r],l=o*4,c=a*4;if(this.life[o]<=0)break;if(this.life[a]<=0)continue;let h=e[l+2],u=e[c+2];if(e[c]-e[l]>.0037)break;if(Math.abs(e[l]-e[c])>h+u||Math.hypot(e[l]-e[c],e[l+1]-e[c+1])>(h+u)*1.02||this.rnd()>t*.4)continue;let f=h**3+u**3;if(f>58e-10)continue;let d=u**3/f;e[l]+=(e[c]-e[l])*d,e[l+1]+=(e[c+1]-e[l+1])*d,e[l+2]=Math.cbrt(f),this.life[o]=Math.max(this.life[o],this.life[a]),this.life[a]=0,this.gone=!0}}_touch(t,e){let{d:i,push:n,pull:r}=this,o=t*4,a=e*4,l=i[a]-i[o],c=i[a+1]-i[o+1],h=i[o+2],u=i[a+2],f=h+u,d=l*l+c*c;if(d>=1.44*f*f||(this.beside[t]++,this.beside[e]++,d>=f*f))return;let v=Math.sqrt(d)||1e-6,g=l/v,p=c/v,m=Math.max(-.08,(v-f)*24),y=m*Math.min(1,1.4*u/h),S=m*Math.min(1,1.4*h/u);n[t*2]+=g*y,n[t*2+1]+=p*y,n[e*2]-=g*S,n[e*2+1]-=p*S;let x=r[t*2]*g+r[t*2+1]*p,b=r[e*2]*g+r[e*2+1]*p;x>0&&(r[t*2]-=x*g,r[t*2+1]-=x*p),b<0&&(r[e*2]-=b*g,r[e*2+1]-=b*p)}step(t,e,i,n){this.gone=!1,this._merge(t);let{d:r,big:o,head:a,next:l,push:c,pull:h,n:u}=this,f=[0,0,0,0],d=p=>Math.min(bi-1,Math.max(0,Math.floor(p/s_+bi/2)));c.fill(0,0,u*2),h.fill(0,0,u*2),this.beside.fill(0,0,u);for(let p=0;p<u;p++){let m=p*4;if(e(r[m],r[m+1],f),r[m+3]>0){r[m+3]-=this.up[p]*t;let y=.35*this.up[p]*(r[m+3]>0?1:0);r[m]+=(.9*f[0]+y*(this.rnd()*2-1))*t,r[m+1]+=(.9*f[1]+y*(this.rnd()*2-1))*t,r[m+3]<=0&&(r[m+3]=-1)}else r[m]+=f[0]*t,r[m+1]+=f[1]*t}a.fill(-1);let v=o.filter(p=>r[p*4+2]>Cu&&r[p*4+3]===0).sort((p,m)=>r[p*4]-r[m*4]);for(let p=0;p<u;p++)if(r[p*4+3]===0&&r[p*4+2]<=Cu){let m=d(r[p*4+1])*bi+d(r[p*4]);l[p]=a[m],a[m]=p}for(let p=0;p<v.length;p++)for(let m=p+1;m<v.length;m++){let y=v[p],S=v[m],x=y*4,b=S*4,M=r[b]-r[x],A=r[b+1]-r[x+1];if(M>.01)break;if(A>.01||A<-.01)continue;let _=Math.sqrt(M*M+A*A)||1e-6,T=_-r[x+2]-r[b+2];if(T<=0)continue;let C=r[x+2]*1e3,E=r[b+2]*1e3,L=.0065*C*C*E*E*Math.exp(-T/.0023)/_,F=Math.min(.02/_,L*E),I=Math.min(.02/_,L*C);h[y*2]+=M*F,h[y*2+1]+=A*F,h[S*2]-=M*I,h[S*2+1]-=A*I}for(let p=0;p<v.length;p++){let m=v[p],y=r[m*4],S=r[m*4+1],x=r[m*4+2],b=x+Cu;for(let M=p+1;M<v.length&&r[v[M]*4]-y<x+.0019;M++)this._touch(m,v[M]);for(let M=d(S-b);M<=d(S+b);M++)for(let A=d(y-b);A<=d(y+b);A++)for(let _=a[M*bi+A];_>=0;_=l[_])this._touch(m,_)}for(let p=0;p<bi*bi;p++)for(let m=a[p];m>=0;m=l[m]){for(let S=l[m];S>=0;S=l[S])this._touch(m,S);let y=p%bi;if(y<bi-1)for(let S=a[p+1];S>=0;S=l[S])this._touch(m,S);if(!(p>=bi*bi-bi))for(let S=y?-1:0;S<=(y<bi-1?1:0);S++)for(let x=a[p+bi+S];x>=0;x=l[x])this._touch(m,x)}for(let p=0;p<u;p++){let m=p*4,y=r[m+2];if(r[m+3]<0)r[m+3]=0;else if(r[m+3]===0){{let A=Math.hypot(h[p*2],h[p*2+1]),_=A>.03?.03/A:1;c[p*2]+=h[p*2]*_,c[p*2+1]+=h[p*2+1]*_}let b=Math.hypot(r[m],r[m+1]),M=Q.R-y-b;if(M<.012){let A=.008*Math.min(2,y*1e3)*Math.exp(-Math.max(0,M)/.0023);c[p*2]+=r[m]/b*A,c[p*2+1]+=r[m+1]/b*A}r[m]+=c[p*2]*t,r[m+1]+=c[p*2+1]*t,this.life[p]-=t,this.crowd[p]+=(Math.min(1,this.beside[p]/3)-this.crowd[p])*Math.min(1,t*12)}let S=Math.hypot(r[m],r[m+1]),x=Q.R-y;S>x&&(n&&r[m+3]===0&&n(r[m],r[m+1])&&(this.life[p]=0),r[m]*=x/S,r[m+1]*=x/S)}let g=0;for(let p=0;p<u;p++){if(this.life[p]<=0){i&&this.life[p]<0&&i(r[p*4],r[p*4+1],r[p*4+2]);continue}g!==p&&(r.copyWithin(g*4,p*4,p*4+4),this.life[g]=this.life[p],this.up[g]=this.up[p],this.crowd[g]=this.crowd[p]),g++}this.n=g}};var Iu=.016666666666666666,mc=class{constructor(){this.acc=0,this.reset()}reset(){this.room=void 0,this.n=this.sum=this.before=this.free=0}steps(t,e,i){this.room=this._room(t,e,i),this.acc=Math.min(this.acc+t,(Math.floor(this.room)+.01)*Iu);let n=this.acc/Iu,r=Math.abs(n-1)<.75?1:Math.max(0,Math.round(n));return this.acc-=r*Iu,r}_room(t,e,i){let n=this.room??i;if(this.free>0)return this.free--,i;if(n>=i-.5&&(this.before=this.before?this.before+(e-this.before)*.2:e),n>3.6)this.n=this.sum=0;else if(this.sum+=e,++this.n===12){let r=this.sum/12;if(this.n=this.sum=0,r>.14&&r>.75*this.before)return this.free=600,i}return t>.149?Math.max(3,n-2):Math.min(i,n+.1)}};var J0=[.17,.31,.53,.91,1.6],o_=[8.7,9.9,11.3],Z0=J0.map(s=>s**-.8),a_=Math.sqrt(Z0.reduce((s,t)=>s+t*t/2,0)),Q0=(s,t)=>{let e=Math.sin(s*12.9898+t*78.233)*43758.5453;return 6.283185*(e-Math.floor(e))},Is=(s,t)=>J0.reduce((e,i,n)=>e+Z0[n]*Math.sin(6.283185*i*s+Q0(t,n)),0)/a_,l_=(s,t)=>o_.reduce((e,i,n)=>e+Math.sin(6.283185*i*s+Q0(t,n+9)),0)/Math.sqrt(1.5),xn=(s,t,e,i)=>e*Is(s,t)+i*l_(s,t);var Dn=9.81,Ge=Math.PI,yn=220,c_=11e-5,qi=s=>Math.cbrt(.75*s/Ge),tp=(s,t,e)=>{let i=qi(s+t),n=Math.sqrt(t/(Ge*e));return e<Math.max(2e-4,.22*n,Math.sqrt(Math.max(0,i*i-n*n)))},Co=class{constructor(){this.n=0;for(let t of["x","y","z","u","v","w","V","age","beat","wide"])this[t]=new Float64Array(yn+4);this.held=!1,this.deep=!1,this.loose=!1,this.top=0,this.tip=0}insert(t){for(let e of["x","y","z","u","v","w","V","age","beat","wide"])this[e].copyWithin(t+1,t,this.n);this.n++}remove(t){for(let e of["x","y","z","u","v","w","V","age","beat","wide"])this[e].copyWithin(t,t+1,this.n);this.n--}length(t){return Math.max(1e-7,Math.hypot(this.x[t+1]-this.x[t],this.y[t+1]-this.y[t],this.z[t+1]-this.z[t]))}get volume(){let t=this.top+this.tip;for(let e=0;e<this.n-1;e++)t+=this.V[e];return t}},ep=(s,t)=>{let e=3*s/Ge,i=Math.sqrt(e*e+t**6);return Math.cbrt(e+i)-Math.cbrt(i-e)},h_=(s,t,e=Dn)=>{let i=2*Ge*s*t/e,n=.6*i;for(let r=0;r<12;r++){let o=s/Math.cbrt(n);n=i*Math.max(.5,.9045-.7249*o+.4293*o*o)}return n},u_=(s,t,e)=>{let i=1e-4,n=.02;for(let r=0;r<40;r++){let o=(i+n)/2;.75*e*s*s*t/o**4>Dn+t*t/o?i=o:n=o}return i},Po=class{constructor(t,e=Math.random,i=25e-5){this.rnd=e,this.fine=i,this.set(t),this.clear()}set(t){this.st=t.sigma/t.rho,this.nu=t.nu,this.thin=t.nu>.001?3e-5:c_}clear(){this.pieces=[],this.feed=null,this.drops=[],this.landed=[],this.wave=0,this.wave2=0,this.clock=0,this.moved=null,this.weight=Dn,this.turn=0,this.coil=0,this.stirs=0,this.odd=60*this.rnd()}pour(t,e,i,n=[0,0,0]){if(this.feed=t?{p:[...t],move:n,v:[e[0]+n[0],e[1]+n[1],e[2]+n[2]],s:Math.hypot(...e),r:i}:null,!t)for(let r of this.pieces)r.held&&(r.held=!1,r.n>1&&(r.top=0,r.V[0]<1e-13&&r.remove(0)))}step(t,e){let i=this.feed?this.feed.move:null,n=i&&this.moved?Dn+(i[1]-this.moved[1])/t:Dn;this.weight=Math.max(.5*Dn,Math.min(3*Dn,i&&this.moved?Math.hypot(n,(i[0]-this.moved[0])/t,(i[2]-this.moved[2])/t):Dn)),this.moved=i&&[...i];let r=Math.ceil(t/(this.nu>2e-5?.001:this.fine)),o=t/r;for(let a=0;a<r;a++){this.clock+=o,this.feed&&this._emit(o);for(let l of this.pieces)this._move(l,o);this._cut(),(a%8===7||a===r-1)&&this._swing(o*(a%8+1))}this._land(e),this.pieces=this.pieces.filter(a=>a.n>1),this.nu>.001&&this._wind(t)}_wind(t){let e=this.pieces.find(l=>l.deep),i=e?e.n-1:0;if(!i){this.coil=0;return}let n=Math.sqrt(e.V[i-1]/(Ge*e.length(i-1))),r=Math.max(.005,-e.v[i]),o=u_(n,r,this.nu),a=e.y[0]-e.y[i];this.coil+=((o>1.25*n&&a>5*o?o:0)-this.coil)*(1-Math.exp(-t*12)),this.foot=e.y[i],this.turn+=t*Math.min(75,r/Math.max(o,1e-4))}hang(t,e,i,n=i,r=0){let o=new Co,a=o.n=Math.max(3,Math.ceil((t[1]-e)/.001)+1),l=(t[1]-e)/(a-1);for(let c=0;c<a;c++)o.x[c]=t[0],o.y[c]=t[1]-c*l,o.z[c]=t[2],o.v[c]=r*(1-c/(a-1)),o.V[c]=c<a-1?Ge*(i+(n-i)*(1-(c+.5)/(a-1))**2)**2*l:0,o.age[c]=this.clock;return o.held=o.deep=!0,this.pieces.unshift(o),o.volume}get sheet(){let t=this.feed,e=t?Math.min(1,Math.max(0,(Ge*t.r*t.r*t.s-1e-6)/5e-6)):0,i=.43+.13*Is(2.9*(this.clock+this.odd),22);return this.nu>2e-5?0:Math.min(.75,Math.max(.12,i))*e*e*(3-2*e)}get phase(){return .7*Is(3.3*(this.clock+this.odd),21)}get eddy(){let t=this.feed,e=t?2*t.r*t.s:0,i=e/this.nu;return .003*e*Math.min(1,Math.max(0,(i-1500)/1500))}flat(t,e,i){return-t.wide[e]*Math.exp(-Math.max(0,t.beat[e])*5*(this.nu+this.stirs)/Math.sqrt(5*this.st*Math.max(i,4e-4)))*Math.cos(t.beat[e])}_swing(t){if(this.nu>2e-5)return;let e=5*this.st;for(let i of this.pieces){let n=i.n-1,r=0;for(let o=i.held?1:0;o<=n;o++){if(o<n){let a=i.V[o]/(Ge*i.length(o));r=Math.max(4e-4,Math.sqrt(a))}i.beat[o]+=Math.min(t,this.clock-i.age[o])*Math.sqrt(e/(r*r*r))}}}get flying(){return this.pieces.length>0}_filled(t){let e=this.feed;if(!t.held||!e||t.loose)return 0;let i=t.length(0);return i<3e-4||t.V[0]>.2*Ge*e.r*e.r*i?1:0}get _trickle(){return!!this.feed&&this.feed.s<.1&&this.nu<=2e-5}_emit(t){let e=this.feed,i=this.sheet,n=this.phase;this.stirs=this.eddy;for(let c=0;c<3;c++)e.p[c]+=e.move[c]*t;let r=this.pieces.find(c=>c.held);if(!r){r=new Co,r.held=!0,r.n=2;for(let c=0;c<2;c++)r.x[c]=e.p[0],r.y[c]=e.p[1]-c*1e-5,r.z[c]=e.p[2],r.u[c]=e.v[0],r.v[c]=e.v[1],r.w[c]=e.v[2];this.pieces.unshift(r)}let o=2*Ge*e.s/(9*e.r),a=1-Math.exp(-t*o);this.wave+=(this.rnd()*2-1-this.wave)*a,this.wave2+=(this.wave-this.wave2)*a;let l=1+(this.nu<1e-4?.26:.1)*this.wave2;e.u=[e.v[0]*l,e.v[1]*l,e.v[2]*l],[r.x[0],r.y[0],r.z[0]]=e.p,[r.u[0],r.v[0],r.w[0]]=e.u,r.V[0]+=Ge*e.r*e.r*e.s*l*t,r.age[0]=this.clock,r.beat[0]=n,r.wide[0]=i,r.length(0)>Math.max(4e-4,.0015*e.s)&&r.n<yn&&!this._trickle&&this._filled(r)&&(r.insert(0),[r.x[0],r.y[0],r.z[0]]=e.p,[r.u[0],r.v[0],r.w[0]]=e.u,r.V[0]=0,r.age[0]=this.clock,r.beat[0]=n,r.wide[0]=i)}_move(t,e){let{n:i,x:n,y:r,z:o,u:a,v:l,w:c,V:h}=t,u=i-1,f=this.st,d=this.S||={a:new Float64Array(yn+4),l:new Float64Array(yn+4),tx:new Float64Array(yn+4),ty:new Float64Array(yn+4),tz:new Float64Array(yn+4),T:new Float64Array(yn+4),c:new Float64Array(yn+4)},{a:v,l:g,tx:p,ty:m,tz:y,T:S,c:x}=d,b=this._filled(t);for(let E=0;E<u;E++){let L=g[E]=t.length(E);p[E]=(n[E+1]-n[E])/L,m[E]=(r[E+1]-r[E])/L,y[E]=(o[E+1]-o[E])/L,v[E]=E<b?this.feed.r:Math.sqrt(h[E]/(Ge*L))}let M=t.top?qi(t.top):0,A=t.tip?qi(t.tip):0;for(let E=0;E<u;E++){let L=g[E],F=v[E],I=E?v[E-1]:t.held?F:M||F*.6,z=E<u-1?v[E+1]:t.deep?F:A||F*.6,G=.5*(L+(E?g[E-1]:L)),B=.5*(L+(E<u-1?g[E+1]:L)),K=Math.max(-3,Math.min(3,(z-I)/(G+B))),q=2*((z-F)/B-(F-I)/G)/(G+B)*Math.min(1,.3*L**4/(f*F*e*e))*(E===0&&t.held||E===u-1&&t.deep?0:1),$=Math.sqrt(1+K*K);S[E]=Ge*f*(F/$+F*F*Math.max(-3/F,Math.min(3/F,q))/($*$*$)),x[E]=3*this.nu*Ge*F*F/L}let _=E=>.5*((E?h[E-1]:0)+(E<u?h[E]:0))+(E?0:t.top)+(E===u?t.tip:0),T=t.held?1:0,C=this.nu>2e-5;if(b&&this._trickle&&(S[0]*=Math.min(1,.15*g[0]*Math.max(_(1),2e-12)/(Math.abs(S[0])*e*e+1e-30))),!C)for(let E=0;E<u;E++)x[E]=Math.min(x[E],.2*Math.max(2e-12,Math.min(_(E),_(E+1)))/e);for(let E=T;E<i;E++){let L=Math.max(_(E),2e-12),F=0,I=0,z=0;if(E<u?(F+=S[E]*p[E],I+=S[E]*m[E],z+=S[E]*y[E]):t.deep&&(F+=S[u-1]*p[u-1],I+=S[u-1]*m[u-1],z+=S[u-1]*y[u-1]),E&&(F-=S[E-1]*p[E-1],I-=S[E-1]*m[E-1],z-=S[E-1]*y[E-1]),!C){for(let[B,K]of[[E-1,E-1],[E,E+1]])if(B>=0&&B<u){let q=x[B]*((a[K]-a[E])*p[B]+(l[K]-l[E])*m[B]+(c[K]-c[E])*y[B]);F+=q*p[B],I+=q*m[B],z+=q*y[B]}}let G=e/L;a[E]+=F*G,l[E]+=I*G-Dn*e,c[E]+=z*G}C&&this._stiff(t,e,_,T);for(let E=T;E<i;E++){let L=Math.hypot(a[E],l[E],c[E]);L>4&&(a[E]*=4/L,l[E]*=4/L,c[E]*=4/L),n[E]+=a[E]*e,r[E]+=l[E]*e,o[E]+=c[E]*e}if(t.n>2&&t.held&&!t.deep&&!t.loose&&this._trickle&&Math.hypot(n[t.n-1]-n[0],r[t.n-1]-r[0],o[t.n-1]-o[0])<2*qi(t.volume)&&(h[0]=t.volume,t.top=t.tip=0,t.n=2),t.n===2&&t.held&&!t.deep&&!t.loose&&this._trickle){let E=this.feed.r,L=t.volume,F=ep(L,E);L>h_(E,f,this.weight)?(t.loose=!0,t.tip=.72*L,h[0]=.28*L,F=Math.max(8e-4,F-qi(t.tip))):(h[0]=L,t.tip=0),n[1]=n[0],r[1]=r[0]-F,o[1]=o[0],[a[1],l[1],c[1]]=this.feed.move;return}for(let E=this._trickle?0:b;E<t.n-1;E++){let L=t.length(E),F=Math.sqrt(h[E]/(Ge*L));if(L>Math.max(.0022,1.2*F)&&t.n<yn){let I=E+1;t.insert(I);for(let z of[n,r,o,a,l,c,t.age,t.beat,t.wide])z[I]=.5*(z[I-1]+z[I+1]);h[E]*=.5,h[I]=h[E],E++}else if(E>b&&E<t.n-2&&L<Math.max(12e-5,.22*F)){let I=E,z=.5*(h[I-1]+h[I]),G=.5*(h[I]+h[I+1]),B=z/(z+G);for(let K of[n,r,o,a,l,c])K[I]=K[I]*B+K[I+1]*(1-B);h[I-1]+=.5*h[I],h[I+1]+=.5*h[I];for(let K of[n,r,o,a,l,c,t.age,t.beat,t.wide])K.copyWithin(I+1,I+2,t.n);h.copyWithin(I,I+1,t.n),t.n--}}if(!t.deep)for(;t.n>2+b;){let E=t.n-1,L=t.length(E-1),F=h[E-1];if(!tp(t.tip,F,L))break;let I=t.tip+.5*F,z=.5*(F+h[E-2]),G=I/(I+z);for(let B of[n,r,o,a,l,c])B[E-1]=B[E-1]*(1-G)+B[E]*G;t.tip+=F,t.n--}if(!t.held)for(;t.n>2;){let E=t.length(0),L=h[0];if(!tp(t.top,L,E))break;let F=t.top+.5*L,I=.5*(L+h[1]),z=F/(F+I);for(let G of[n,r,o,a,l,c])G[1]=G[1]*(1-z)+G[0]*z;t.top+=L,t.remove(0)}}_stiff(t,e,i,n){let{n:r,u:o,v:a,w:l}=t,{tx:c,ty:h,tz:u,c:f}=this.S,d=[],v=[],g=[],p=A=>{let _=f[A]*e,T=c[A],C=h[A],E=u[A];return[_*T*T,_*T*C,_*T*E,_*C*T,_*C*C,_*C*E,_*E*T,_*E*C,_*E*E]};for(let A=0;A<r;A++){if(A<n){d.push([1,0,0,0,1,0,0,0,1]),v.push(new Array(9).fill(0)),g.push([o[A],a[A],l[A]]);continue}let _=Math.max(i(A),2e-12),T=[_,0,0,0,_,0,0,0,_];A&&p(A-1).forEach((E,L)=>{T[L]+=E});let C=A<r-1?p(A):null;C&&C.forEach((E,L)=>{T[L]+=E}),d.push(T),v.push(C?C.map(E=>-E):new Array(9).fill(0)),g.push([_*o[A],_*a[A],_*l[A]])}let m=A=>{let[_,T,C,E,L,F,I,z,G]=A,B=L*G-F*z,K=F*I-E*G,q=E*z-L*I,$=1/(_*B+T*K+C*q);return[B*$,(C*z-T*G)*$,(T*F-C*L)*$,K*$,(_*G-C*I)*$,(C*E-_*F)*$,q*$,(T*I-_*z)*$,(_*L-T*E)*$]},y=(A,_)=>{let T=new Array(9);for(let C=0;C<3;C++)for(let E=0;E<3;E++)T[C*3+E]=A[C*3]*_[E]+A[C*3+1]*_[3+E]+A[C*3+2]*_[6+E];return T},S=(A,_)=>[A[0]*_[0]+A[1]*_[1]+A[2]*_[2],A[3]*_[0]+A[4]*_[1]+A[5]*_[2],A[6]*_[0]+A[7]*_[1]+A[8]*_[2]],x=[],b=[];for(let A=0;A<r;A++){let _=d[A],T=g[A];if(A){let E=A<n?null:A===n&&n?p(0).map(L=>-L):v[A-1];if(E){let L=y(E,x[A-1]),F=S(E,b[A-1]);_=_.map((I,z)=>I-L[z]),T=T.map((I,z)=>I-F[z])}}let C=m(_);x.push(y(C,A<n?new Array(9).fill(0):v[A])),b.push(S(C,T))}let M=b[r-1];[o[r-1],a[r-1],l[r-1]]=M;for(let A=r-2;A>=n;A--){let _=S(x[A],M);M=[b[A][0]-_[0],b[A][1]-_[1],b[A][2]-_[2]],[o[A],a[A],l[A]]=M}}_cut(){let t=[];for(let e of this.pieces){let i=2*this._filled(e),n=-1;for(let r=i;r<e.n-1;r++){let o=e.length(r);if(e.V[r]<Ge*this.thin*this.thin*o){n=r;break}}if(n>=0&&e.n>2){let r=new Co;r.n=e.n-n-1;for(let o of["x","y","z","u","v","w","V","age","beat","wide"])r[o].set(e[o].subarray(n+1,e.n));r.tip=e.tip,r.deep=e.deep,r.top=.5*e.V[n],e.tip=.5*e.V[n],e.deep=!1,e.n=n+1,e.held&&this._trickle&&this._recoil(e),e.n>1?t.push(e):e.top+e.tip>0&&this._drop(e),r.n>1?t.push(r):this._drop(r)}else t.push(e)}this.pieces=t.filter(e=>{if(e.held||e.deep)return!0;let i=e.volume,n=qi(i),r=0;for(let o=0;o<e.n-1;o++)r+=e.length(o);return r<2.6*n||e.n<3?(this._drop(e,i),!1):!0})}_recoil(t){let e=t.volume,i=this.feed.r,n=this.feed;if(e>4.19*i**3)return;let r=Math.max(1e-5,e/(Ge*i*i));t.n=2,t.loose=!1,t.V[0]=e,t.top=t.tip=0;for(let o=0;o<2;o++)t.x[o]=n.p[0],t.y[o]=n.p[1]-o*r,t.z[o]=n.p[2],t.u[o]=n.v[0],t.v[o]=n.v[1],t.w[o]=n.v[2],t.age[o]=this.clock,t.beat[o]=0}_drop(t,e=t.volume){let i=qi(e);if(i<25e-5)return;let n=0,r=[0,0,0,0,0,0];for(let f=0;f<t.n;f++){let d=.5*((f?t.V[f-1]:0)+(f<t.n-1?t.V[f]:0))+(f?0:t.top)+(f===t.n-1?t.tip:0)+1e-15;n+=d,[t.x,t.y,t.z,t.u,t.v,t.w].forEach((v,g)=>{r[g]+=d*v[f]})}let[o,a,l,c,h,u]=r.map(f=>f/n);this.drops.push({x:o,y:a,z:l,r:i,u:c,v:h,w:u})}_entry(t,e,i){let n=-t.v[e],r=Math.max(0,i-t.y[e]),o=n>.05?Math.sqrt(Math.max(.25*n*n,n*n-2*this.weight*r)):0,a=o?2*r/(n+o):0;return{x:t.x[e]-t.u[e]*a,z:t.z[e]-t.w[e]*a,v:o||n,u:t.u[e],w:t.w[e]}}_land(t){for(let e of this.pieces){let i=e.n-1,n=t(e.x[i],e.z[i]);if(!e.deep&&e.y[i]-(e.tip?qi(e.tip):0)<n&&(e.deep=!0,e.tip&&(this.landed.push({...this._entry(e,i,n),V:e.tip,r:qi(e.tip),lump:!0}),e.tip=0)),e.deep)for(;e.n>1&&e.y[e.n-2]<n-4e-4;){i=e.n-1;let r=e.length(i-1);this.landed.push({...this._entry(e,i-1,n),V:e.V[i-1],r:Math.sqrt(e.V[i-1]/(Ge*r))}),e.n--}e.deep&&!e.held&&e.n===2&&e.y[0]<n+.001&&(this.landed.push({...this._entry(e,0,n),V:e.V[0]+e.top,r:Math.max(5e-4,qi(e.V[0]+e.top))}),e.n=0)}}outline(t,e,i,n=0,r=!1,o=1,a=1){let l=(c,h,u,f,d,v=0)=>{n>=i||(t[n*4]=c,t[n*4+1]=h,t[n*4+2]=u,t[n*4+3]=f,e[n*4]=d,e[n*4+1]=o,e[n*4+2]=v,n++)};for(let c of this.pieces){let h=c.n-1;if(h<1||n>i-18)continue;if(h===1&&c.held&&!c.deep&&!c.loose&&this._trickle){let x=this.feed.r,b=Math.max(1e-5,ep(c.volume,x)),M=(x*x+b*b)/(2*b);l(c.x[0],c.y[0]+3e-4,c.z[0],0,0);for(let A=0;A<=9;A++){let _=Math.sin(A/9*Ge/2),T=b*_;l(c.x[0],c.y[0]-T,c.z[0],A===9?0:Math.sqrt(Math.max(0,M*M-(T-b+M)**2)),this.clock-c.age[0])}l(c.x[0],c.y[0]-b,c.z[0],0,0);continue}let u=x=>x===0&&this._filled(c)?this.feed.r:Math.sqrt(c.V[x]/(Ge*c.length(x))),f=x=>x<=0?u(0):x>=h?u(h-1):.5*(u(x-1)+u(x)),d=c.held?0:qi(Math.max(c.top,4.19*u(0)**3*.6)),v=c.deep?0:qi(Math.max(c.tip,4.19*u(h-1)**3*.6)),g=this.clock,p=x=>a?this.flat(c,x,f(x)):0,m=(x,b,M,A)=>{let _=c.length(b),T=A?-1:1,C=[(c.x[b+1]-c.x[b])/_*T,(c.y[b+1]-c.y[b])/_*T,(c.z[b+1]-c.z[b])/_*T],E=[-.8,-.45,0,.45,.75,.93,1];for(let L of A?[...E].reverse():E)l(c.x[x]+C[0]*M*L,c.y[x]+C[1]*M*L,c.z[x]+C[2]*M*L,Math.max(L<-.4?Math.min(M,u(b)):0,M*Math.sqrt(1-L*L)),g-c.age[x])},y=c.deep&&this.coil>4e-4?this.coil:0,S=y?this.foot+2.6*f(h):-1;r&&c.held||l(c.x[0],c.y[0],c.z[0],0,0),d&&m(0,0,d,!0);for(let x=0;x<c.n;x++){if(d&&Math.hypot(c.x[x]-c.x[0],c.y[x]-c.y[0],c.z[x]-c.z[0])<.8*d||v&&Math.hypot(c.x[x]-c.x[h],c.y[x]-c.y[h],c.z[x]-c.z[h])<.8*v)continue;let b=c.y[x]-S;if(b<0)break;let M=y?Math.max(0,1-b/(3.5*y))**2:0,A=this.turn-.5*M;l(c.x[x]+y*M*Math.cos(A),c.y[x],c.z[x]+y*M*Math.sin(A),f(x),g-c.age[x],p(x))}if(y){let x=f(h);for(let b=0;b<=30;b++){let M=b*.46,A=M/2/Ge,_=this.turn-.5-M,T=y*(1+.14*A);l(c.x[h]+T*Math.cos(_),S-1.6*x*A,c.z[h]+T*Math.sin(_),x*(1+.12*A),g-c.age[h])}}if(v&&m(h,h-1,v,!1),c.deep&&!y){let x=c.length(h-1),b=.007/x;l(c.x[h]+(c.x[h]-c.x[h-1])*b,c.y[h]+(c.y[h]-c.y[h-1])*b,c.z[h]+(c.z[h]-c.z[h-1])*b,1.3*f(h),g-c.age[h],p(h))}l(t[n*4-4],t[n*4-3],t[n*4-2],0,0)}return n}};var vc=class{constructor(){this.room=18,this.set("hot")}set(t,e="coffee"){this.state=t,this.T=t!=="hot"?zl:mo[e]}step(t,e=1){this.T+=(this.room-this.T)*(1-Math.exp(-t*e/1500))}add(t,e,i){this.T+=(i-this.T)*t/(e+t)}get steam(){let t=e=>6.112*Math.exp(17.62*e/(243.12+e));return Math.max(0,(t(this.T)-t(this.room))/(t(78)-t(18)))}get skin(){return Math.max(0,(this.T-this.room)/60)}};var Gt=1/60,ns=Q.R,ss=Ve.jug.park,Xi=(s,t,e)=>Math.min(e,Math.max(t,s)),ip=s=>s*s*(3-2*s),Lu=48,Uu=6,np=56,Nu=(...s)=>s.every(Number.isFinite),f_=.0034,d_=[.036,.087],gc=new N(...d_,0),hp=[[-.048,.047,0],[-.04,.033,0]];for(let[s,t]of[[.0255,0],[.0318,.008],[.0322,.018],[.0312,.032],[.0272,.047],[.0232,.058]])for(let e=0;e<16;e++)hp.push([s*Math.cos(e*Math.PI/8),t,s*Math.sin(e*Math.PI/8)]);var p_={coffee:[.0174,4e-4],water:[.019,.001],honey:[-.27,0],cream:[-.0095,0]},sp=(s,t)=>Math.log(Vi(s,t+2).rho/Vi(s,t-2).rho)/4,m_={coffee:["cream",6],cream:["espresso",88],honey:["honey",26]},rp=106e-7,op=5e-6,ap={coffee:[15,2.2],water:[.9,.45],honey:[90,.2],cream:[35,2.4]},zu={lite:260,low:420,medium:800,high:1500,ultra:2200},yc={coffee:["stir","pour","tap"],water:["stir","tap"],cream:["stir","pour"],honey:["stir","pour"]},xc=.0085,lp=2*Math.PI*le*.045,cp=.0022,Fu=Array.from({length:28},(s,t)=>I0(Uu+2*t)),Du={coffee:.75,water:.25,honey:1,cream:.95},Pr=class{static prepare(t,e,i){let n=new wo(t.getContext(),{tier:e.liquid,liquid:bs.coffee,film:Du.coffee,lazy:!0});return n.from(i.drink),t.resetState(),n}constructor(t,e,i){this.renderer=t,this.heap={x:0,z:0,V:0,h:0},this.liquid="coffee",this.heat=new vc,this.ice=new Xl,this.rnd=Math.random,this.clock=0,this.pace=new mc,this.frame=0,this.events=[],this.sung=[],this.drink=i||new wo(t.getContext(),{tier:e.liquid,liquid:bs.coffee,film:Du.coffee,lazy:!0}),this.drink.g.onEnd=()=>t.resetState(),t.resetState(),this.sub=Math.max(1,Math.round(Gt/this.drink.flow.dt)),this.drops=new dc(320),this.bubbles=new pc(zu[e.liquid]),this.spots=Array.from({length:12},()=>({x:0,z:0,r:0,a:0,kind:1})),this.spot=0,this.rod={x:.024,z:.03,vx:0,vz:0,in:0,tx:.024,tz:.03,held:!1,tilt:0},this.jug={t:0,tilt:0,x:.012,z:-.006,tx:.012,tz:-.006,on:!1,flowing:0,flow:0,rate:0,used:0,out:.026,shut:!1,pos:new N(...ss),swing:0},this.path=new Float32Array(256);let n=e.liquid==="lite"?5e-4:25e-5;this.threads=new Po(Vi("cream",6),()=>this.rnd(),n),this.strand=new Po(bs.honey,()=>this.rnd(),n),this.top=0,this.creamMl=0,this.setLiquid("coffee")}get activity(){return this.drink.activity}get level(){return Ut+this.drink.flow.rise}can(t){return yc[this.liquid].includes(t)}setLiquid(t){this.liquid=t,[this.pourKind,this.pourT]=m_[t]||["",6],this.pourKind&&this.threads.set(Vi(this.pourKind,this.pourT)),this.reset()}adopt(t){for(let e of["liquid","pourKind","pourT","props","warm","heat","ice","served","clock","frame","events","drops","spots","spot","rod","jug","path","jet","pace","prong","at","under","threads","strand","coat","lip","mean","creamMl","top","tilt","yaw","breakup","each","hit","want","full"])this[e]=t[e];this.bubbles.from(t.bubbles),this._thermal(!0),this.drink.adopt(t.drink),this.sunk=(t.sunk||0)*(t.drink.flow.h/this.drink.flow.h)**3}setHeat(t){this.want=t;let e=this.liquid==="coffee"?t:"hot";e===this.heat.state&&this.clock||(this.heat.set(e,this.liquid),this._thermal(!0),this.reset())}_thermal(t){let e=this.heat.state==="hot",i=this.drink,n=this.liquid,r=this.heat.T;if(t||Math.abs(r-this.warm)>3){let o=this.warm=t?r:this.warm+6*Math.sign(r-this.warm),a=this.props=Vi(gr(n),o);i.setLiquid(a,Du[n],{weight:p_[n],heat:.5*(sp(gr(n),o)+sp(n==="cream"?"espresso":n,n==="cream"?.5*(o+this.pourT):o)),blend:Kd(gr(n),this.pourKind,o,this.pourT)}),this._films(),this.bubbles.set({nu:a.nu,st:a.sigma/a.rho,tau:ap[n][0]*(a.nu/bs[n].nu)**.4})}i.pourHeat=this.pourT-this.heat.T,i.cooling=e&&n!=="honey"?.55*this.heat.skin:0,i.mist=e&&n==="coffee"?.85*Math.min(1,this.heat.steam*1.2):0}_films(){let t={coffee:["tap","jug","drip","last"],water:["tap","drip"],cream:["jug","drip","last"],honey:[]},e=this.heat.state!=="hot",i=this.liquid;Ti.want([...t[i].map(n=>[this.props,n]),...i!=="coffee"?[[bs.coffee,"tap"]]:[],...i!=="water"?[[bs.water,"tap"]]:[],...i==="coffee"?[[Vi("coffee",e?mo.coffee:zl),"tap"]]:[]])}reset(){this.served=this.clock,this.drink.reset(),this.bubbles.n=this.drops.n=0,this.creamMl=this.top=0,Object.assign(this.jug,{on:!1,flowing:0,flow:0,used:0,shut:!0}),this.prong=this.lip=null,this.threads.clear(),this.strand.clear(),this.coat=this.mean=this.wears=0,this.heap={x:0,z:0,V:0,h:0},this.under=null,this.hit=null,this.sunk=0,this.heat.set(this.liquid==="coffee"&&this.want||"hot",this.liquid),this._thermal(!0),this.heat.state==="hot"?this.ice.clear():this.ice.serve(this.rnd),this.liquid==="coffee"&&this.heat.state==="hot"&&this._crema()}_crema(){let{rnd:t,bubbles:e}=this,i=Math.min(420,e.max*.4);for(let n=0;n<7;n++){let r=t()*6.2832,o=.1+.35*t();for(let a=0;a<i/7;a++){let l=r+o*(t()+t()-1),c=ns-4e-4-.0032*t()**2.2;e.add(Math.cos(l)*c,Math.sin(l)*c,Pu(t,.0015,16e-5),20+90*t())}}for(let n=0;n<16;n++){let r=t()*6.2832,o=ns*(.88+.09*t());e.add(Math.cos(r)*o,Math.sin(r)*o,5e-4+9e-4*t()**2,25+90*t())}}_air(t,e,i,n,r,o){for(let a=K0(t*ap[this.liquid][1],this.rnd);a>0;a--){let l=this.rnd()*6.2832,c=n*Math.sqrt(this.rnd()),h=Pu(this.rnd,o);h>4e-4&&this.sung.length<12&&this.sung.push(h),this.bubbles.add(e+c*Math.cos(l),i+c*Math.sin(l),h,void 0,8e-4+r*this.rnd()**1.5)}}get poured(){let t=this.drink.flow;return t.volume*t.h**3*1e6}stirTo(t,e){if(!Nu(t,e))return;let i=Math.hypot(t,e),n=ns*.95;i>n&&(t*=n/i,e*=n/i),(this.liquid!=="honey"||this.rod.in<.5)&&(this.rod.tx=t,this.rod.tz=e),this.rod.held=!0}stirEnd(){this.rod.held=!1}pourAt(t,e,i){if(!Nu(t,e)||i&&!this.can("pour"))return;let n=Math.hypot(t,e),r=ns*.88;n>r&&(t*=r/n,e*=r/n),this.jug.tx=t,this.jug.tz=e,this.jug.on=i}tap(t,e){if(!Nu(t,e)||!this.can("tap")||this.poured>=np)return;let i=Math.hypot(t,e),n=ns*.86;i>n&&(t*=n/i,e*=n/i),this.drops.add(t,Be+.09,e,.0021,0,0,0,0)}advance(t){let e=this.pace.steps(t,this.took??t,this.sub>2?6:9);return e&&this.step(e),e}step(t=1){for(let e=0;e<t;e++)this.each?.(),this._tick(),this.drink.move(this.sub,i=>this._drive((i+1)/this.sub)),this._broke(),(e%4===3||this.drink.brimming)&&e+1<t&&this.drink.carry();this.drink.carry(),this.solves=(this.solves||0)+1,this._breathe(t*Gt)}_breathe(t){if(this.still)return;let e=this.level,i=this.rod,n=this.jug,r=this.aired||{},o=this.aired={rod:this.at?.tip.slice(),jug:[n.pos.x,n.pos.y+.04,n.pos.z]},a=(c,h)=>c?h.map((u,f)=>Xi((u-c[f])/t,-1.5,1.5)):[0,0,0],l={T:this.heat.T,room:this.heat.room,rod:i.in>0&&o.rod?{a:[o.rod[0],o.rod[1]-e,o.rod[2]],dir:this.at.dir,v:a(r.rod,o.rod)}:null,jug:n.t>0?{at:[o.jug[0],o.jug[1]-e,o.jug[2]],v:a(r.jug,o.jug),r:.04}:null,fall:this.hit&&n.flowing?[this.hit.x,this.hit.z,.7]:null};if(this.drink.steam.idle&&l.T>l.room+12)for(let c=0;c<100;c++)this.drink.breathe(.05,l);this.drink.breathe(t,l)}get steam(){let t=this.drink.steam,e=this.heat.T;return this.still||t.idle||gu(.5,e-3,this.heat.room)+gu(.8,e-3,this.heat.room)<.02?null:{level:this.level,warm:e-3,room:this.heat.room,map:t.damp.r,size:t.size}}_broke(){let t=this.drink;for(let e of t.flow.broke.splice(0)){if(e.what==="bubble"){this.bubbles.add(e.x,e.z,e.r,void 0,.0065);continue}let i=Ut;for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]])i+=.25*t.heightAt(e.x+.012*n,e.z+.012*r);this.drops.add(e.x,i+e.y+(e.v-4.905*e.ago)*e.ago,e.z,e.r,(this.rnd()-.5)*.02,e.v-9.81*e.ago,(this.rnd()-.5)*.02,e.kind),t.flow.volume-=4.18879*e.r**3/t.flow.h**3}}_drive(t){let e=this.drink.flow,i=this.prong,n=this.hit;if(i){let r=a=>[a[0]+(a[3]-a[0])*t,a[1]+(a[4]-a[1])*t,a[2]+(a[5]-a[2])*t],o=a=>[(a[3]-a[0])/Gt,(a[4]-a[1])/Gt,(a[5]-a[2])/Gt];e.solid(0,{a:r(i.a),b:r(i.b),r:le,ball:oi,va:o(i.a),vb:o(i.b)})}else e.solid(0,null);n?e.stream(n):e.solid(1,null)}_tick(){this.clock+=Gt;{let e=this.heat.T;this.heat.step(Gt,6),this.ice.n&&this.heat.T>e&&(this.heat.T=e+this.ice.melt((this.heat.T-e)*4190*.32)/(4190*.32))}++this.frame%30===0&&this._thermal(),this.hit=null;let t=this.at&&this._under();this._rod(t),this._drip(),this._jug(),this._heap(),this.bubbles.step(Gt,(e,i,n)=>this.drink.sample(e,i,n),(e,i,n)=>{n>4e-4&&this.drink.kick(e,i,n,.35*n)}),this.drops.step(Gt,(...e)=>this._land(...e),(e,i)=>Ut+this.drink.heightAt(e,i));for(let e of this.spots)e.a>0&&(e.a=Math.max(0,e.a-Gt/240));if(this._ice(),this.frame%4===0){let e=0;for(let i=0;i<16;i++)e=Math.max(e,this.drink.heightAt(ns*.96*Math.cos(i*.3927),ns*.96*Math.sin(i*.3927)));this.top=e}}_ice(){let t=this.ice,e=this.drink.flow,i=this._s4||=[0,0,0,0];if(!t.n){e.block(null);return}let n=this.prong,r=this.at?.dir;t.step(Gt,(l,c)=>this.drink.sample(l,c,i),n?{a:this.at.tip,dir:r,v:[0,1,2].map(l=>(n.a[l+3]-n.a[l])/Gt),r:le,ball:oi}:null),e.block(t.b);let o=0,a="";for(let l of t.knocks.splice(0))l.v>o&&(o=l.v,a=l.on);o>.04&&this.events.push(["ice",o,a])}_rod(t){let e=this.rod,i=e.in;e.in=Xi(e.in+(e.held?Gt/(e.in<.5?.8:.52):-Gt/(this.liquid==="honey"?1.7:e.in>.5?1.1:3)),!e.held&&this.liquid==="honey"&&Su(So(this.coat),this.props.nu)>7e-8?.56:0,1);let n=this.prong;if(this.prong=null,i>.015&&e.in<=.015&&!e.held&&this.events.push(["down",1]),e.in<=0){i>0&&(this.laid=this.clock,this.events.push(["laid",1])),e.vx=e.vz=0,e.x=e.tx,e.z=e.tz,this._pose(),this._sink(0);return}let r=42,o=(e.tx-e.x)*r*r-2*r*e.vx,a=(e.tz-e.z)*r*r-2*r*e.vz;e.vx+=o*Gt,e.vz+=a*Gt;let l=Math.hypot(e.vx,e.vz),c=.62*Xi((Be-Ut-this.top-.0012)/.004,.2,1);l>c&&(e.vx*=c/l,e.vz*=c/l),e.x+=e.vx*Gt,e.z+=e.vz*Gt;let h=Math.hypot(e.x,e.z),u=ns*.94;if(h>u){e.x*=u/h,e.z*=u/h;let x=(e.vx*e.x+e.vz*e.z)/u;x>0&&(e.vx-=x*e.x/u,e.vz-=x*e.z/u,x>.06&&!e.touch&&this.events.push(["touch",x])),e.touch=!0}else h<u-.0015&&(e.touch=!1);let f=this.at?.tip[1]??1,d=this._pose(),v=this.level-d.tip[1],g=(f-d.tip[1])/Gt;if(v<-.004){if(n&&!e.held){let x=this.strand,b=this.drink.flow,M=this.props,A=M.sigma/M.rho,_=this.liquid==="honey";x.set(M),x.clear(),this.wears=this.drink.shareAt(t[0],t[2]);let T=Xi(-g,.05,1),C=T*T*le/A,E=_?A0(T,M.nu):0;_&&Object.assign(this.heap,{x:t[0],z:t[2],V:12e-7}),this.coat=_?Math.PI*(E*E-le*le)*.045:lp*Math.min(25e-5,.94*Math.sqrt(A/9.81)*(M.nu*T/A)**(2/3)+.45*C/(1+C)*Math.sqrt(M.nu*.045/T));let L=this.under=[t[0],Math.max(t[1],this.level+.0022),t[2]];b.volume-=(this.coat+x.hang(L,this.level-5e-4,_?.7*E:cp,_?E:.0032,-g))/b.h**3}this._sink(0);return}if(this.coat||this.strand.flying){let x=this.coat;for(let b of this.strand.pieces)x+=b.volume;this.drink.flow.volume+=x/this.drink.flow.h**3,this.coat=0,this.under=null,this.strand.clear()}let p=Math.max(.03,(v+.018)/d.dir[1]),m=d.tip.map((x,b)=>x+d.dir[b]*oi),y=d.tip.map((x,b)=>x+d.dir[b]*p),S=n||{a:[0,0,0,...m],b:[0,0,0,...y]};if(this.prong={a:[S.a[3],S.a[4],S.a[5],...m],b:[S.b[3],S.b[4],S.b[5],...y]},this._sink(Math.max(0,v)/d.dir[1]),v>0&&f>=this.level&&g>.1){let x=Math.min(1,g/.5),[b,,M]=m;this.drink.kick(b,M,.0028,.0012*x),this._air(6*x,b,M,.004,.006,9e-4),this.events.push(["plip",2*x])}if(v>0){let x=this.prong,b=C=>{let E=(this.level-x.a[1+C])/(x.b[1+C]-x.a[1+C]);return[x.a[C]+E*(x.b[C]-x.a[C]),x.a[2+C]+E*(x.b[2+C]-x.a[2+C])]},M=b(n?0:3),A=b(3),_=this.drink.press("rod",...M,...A,le,-1),T=_-.42;T>0&&this._air(Gt*2600*T**1.5,A[0]-e.vx/l*.005,A[1]-e.vz/l*.005,.004,.012,.0014)}}_drip(){let t=this.strand;if(this.coat&&this.liquid==="honey"&&this.rod.in<=.5&&!this.rod.held&&(this.coat=Math.max(0,this.coat-Gt*(1e-8+.4*this.coat))),!this.at||!t.feed&&!t.flying&&(!this.coat||this.rod.in<=.5&&!this.rod.held))return;let e=this.drink.flow,i=this.liquid==="honey",n=this._under(),r=this.under||n,o=So(this.coat),a=i?Su(o,this.props.nu):0,l=i?Math.max(.0012,.85*o*Math.min(1,a/2e-7)**.25):cp;if(this.under=n,this.coat>1e-10&&(this.rod.in>.5||this.rod.held)){let h=Math.min(this.coat/Gt,i?a:2*Math.PI*le*9.81*(this.coat/lp)**3/(3*this.props.nu));this.coat-=h*Gt;let u=n.map((d,v)=>Xi((d-r[v])/Gt,-1.5,1.5)),f=i?Math.max(0,u[1]):0;f&&(e.volume-=f*Math.PI*l*l*Gt/e.h**3),t.pour(r,[0,-h/(Math.PI*l*l)-f,0],l,u)}else this.coat&&t.feed&&(i||(this.coat=0),this.under=null,t.pour(null));t.step(Gt,this._level);let c=this._fall(t,i?0:.4*(this.wears||0));i?this.hit=c:c&&(e.volume+=c.flow*Gt/e.h**3,this.drink.kick(c.x,c.z,.0024,8e-4),this.wears>.01&&this.drink.add({x:c.x,z:c.z,d:8e-4,tall:6e-4,r:.0026,amount:this.wears}))}_under(){let{tip:t,dir:e}=this.at;return[t[0]+e[0]*oi,t[1]+(e[1]-1)*oi,t[2]+e[2]*oi]}_level=(t,e)=>Math.hypot(t,e)<Q.R?Ut+this.drink.heightAt(t,e)+this.heap.h*Math.exp(-((t-this.heap.x)**2+(e-this.heap.z)**2)/xc**2):0;_heap(){let t=this.heap,e=this.liquid==="honey"?this.hit:null;if(t.V*=Math.exp(-Gt/.28),e){let i=e.flow*Gt,n=i/(t.V+i);t.x+=(e.x-t.x)*n,t.z+=(e.z-t.z)*n,t.V+=i}t.h=Math.min(.008,t.V/(Math.PI*xc*xc)),this.drink.heap=[t.x,t.z,t.h,xc]}_fall(t,e){for(let d of t.drops.splice(0))this.drops.add(d.x,d.y,d.z,d.r,d.u,d.v,d.w,e);let i=0,n=[0,0,0,0,0,0];for(let d of t.landed.splice(0))i+=d.V,[d.x,d.z,d.r,d.v,d.u,d.w].forEach((v,g)=>{n[g]+=v*d.V});if(i<1e-13)return null;let[r,o,a,l,c,h]=n.map(d=>d/i);if(Math.hypot(r,o)>Q.RIM_R)return null;let u=6*this.drink.flow.h/Math.max(.05,l);return{x:r,z:o,y:this._level(r,o),r:a,v:l,flow:i/Gt,vx:c,vz:h,lx:-c*u,lz:-h*u}}_sink(t){let e=this.drink.flow,i=(Math.PI*le*le*t+4.18879*oi**3*Math.min(1,t/(2*oi)))/e.h**3;e.volume+=i-(this.sunk||0),this.sunk=i}_pose(){let t=this.rod,e=this.clock,i=this.posed||={};return Object.assign(i,t),t.in>0&&(i.x+=xn(e,1,5e-4,5e-5),i.z+=xn(e,2,5e-4,5e-5),i.lx=xn(e,3,.018,.0012),i.lz=xn(e,4,.018,.0012)),this.at=R0(i,this.drink.flow.rise)}_jug(){let t=this.jug,e=1-Math.exp(-Gt*9);t.x+=(t.tx-t.x)*e,t.z+=(t.tz-t.z)*e;let i=t.on?1:0,n=t.t;t.t=Xi(t.t+(i?Gt/.8:t.flowing?0:-Gt/1.05),0,1),n>0&&!t.t&&this.events.push(["stood",Math.max(0,1-t.used/Lu)]);let r=ip(t.t),o=this.clock,a=.05*Math.sin(Math.PI*Math.min(1,r/.1));t.shut&&t.tilt<.7&&(t.shut=!1);let l=t.used>=Lu||this.poured>np,c=t.on&&!t.shut&&!l&&t.t>.72?1:0;this.full=l&&t.on,t.tilt+=(c-t.tilt)*(1-Math.exp(-Gt*(c?4.2:6.5)));let h=Uu+Math.max(0,Lu-t.used),u=Math.min(26.999,(h-Uu)/2),f=Fu[Math.floor(u)]+(Fu[Math.floor(u)+1]-Fu[Math.floor(u)])*(u%1),d=.6*ip(Xi((t.t-.3)/.7,0,1));this.tilt=f*(d+(1-d)*Math.min(1,t.tilt/.8))+.6*Math.max(0,t.tilt-.8)+a+r*xn(o,5,.008,6e-4);let v=this.yaw=.52*r+(1-r)*Math.atan2(ss[2],-ss[0])+r*xn(o,6,.012,8e-4),g=Math.cos(this.tilt),p=Math.sin(this.tilt),m=gc.x*g+gc.y*p,y=-gc.x*p+gc.y*g,S=t.out,x=Ut+.066,b=t.x-S*Math.cos(v),M=t.z+S*Math.sin(v),A=t.pos,_=Math.sin(r*Math.PI)*.045;if(A.set(ss[0]+(b+xn(o,7,.0015,7e-5)-m*Math.cos(v)-ss[0])*r,ss[1]+(x+xn(o,8,.0012,7e-5)-y)*r+_,ss[2]+(M+xn(o,9,.0015,7e-5)+m*Math.sin(v)-ss[2])*r),t.e=r,r>0){let kt=Math.cos(v),Ce=Math.sin(v),jt=0;for(let[ne,pe,Jt]of hp){let we=ne*g+pe*p,We=A.x+we*kt+Jt*Ce,ai=A.z-we*Ce+Jt*kt;jt=Math.max(jt,Be+.006-3*Math.max(0,Math.hypot(We,ai)-Q.RIM_R-.01)-(A.y-ne*p+pe*g))}A.y+=jt}t.crest=Tu(this.tilt),t.level=A.y+Math.min(Rr(h,this.tilt),t.crest[0]+f_*(t.flow/(this.pourKind==="honey"?op:rp))**(2/3)),t.ml=h;let T=[A.x+m*Math.cos(v),A.y+y,A.z-m*Math.sin(v)],C=t.shut?0:Xi((t.tilt-.8)/.16,0,1);t.rate=C;let E=this.pourKind==="honey",L=E?op:rp,F=L*C**1.5*(1+(E?.06:.1)*Is(o,10)+(E?0:.09)*Is(3.3*o,12));t.flow=E?t.flow+(F-t.flow)*Gt/(F>t.flow?.35:.8):Math.max(F,t.flow*(1-Gt/.11)),t.flow<12e-9&&(t.flow=0);let I=t.flow/L,z=(E?.06:.35)*I**(E?.4:.2),G=Math.max(.0011,Math.sqrt(t.flow/(Math.PI*z+1e-9))),B=t.flow/(Math.PI*G*G),K=B*.94*Math.min(1,B/.24),q=-Math.sqrt(B*B-K*K),$=this.threads,it=this.lip||T;if(this.lip=T,C>0){let kt=Y0(T,[Math.cos(v)*K,q,-Math.sin(v)*K],G,64,Ut+this.drink.heightAt(t.x,t.z)-5e-4,this.path);t.time=kt.time,t.out+=(kt.across-t.out)*(1-Math.exp(-Gt*6)),this.breakup=Xi(kt.time/$0(G,1,$.st),0,1.4)}t.flow>0?($.pour(it,[Math.cos(v)*K,q,-Math.sin(v)*K],G,T.map((kt,Ce)=>Xi((kt-it[Ce])/Gt,-1.5,1.5))),t.used+=t.flow*Gt*1e6):$.feed&&$.pour(null),($.flying||$.feed)&&$.step(Gt,this._level),t.flowing=t.flow>0||$.flying?1:0;let bt=this._fall($,1);if(!bt){this.foot=null,this.mean*=.8;return}this.hit&&(this.drink.flow.volume+=this.hit.flow*Gt/this.drink.flow.h**3),this.hit=bt;let{x:vt,z:Wt,r:zt,v:Yt,flow:Y}=bt,tt=Y*Gt*1e6,dt=this.drink;t.hit=[vt,Wt,zt,Yt],this.mean+=(Y-this.mean)*.25,this.heat.add(tt,po+this.poured,this.pourT);{let kt=this.foot||[vt,Wt];this.pourKind!=="honey"&&dt.press("stream",...kt,vt,Wt,zt,0,Yt*Yt*Xi(.5*(Y/this.mean-1),-.3,.3)),this.foot=[vt,Wt]}let Lt=this.pourKind==="honey";Lt||(this.creamMl+=tt,dt.cream+=tt);let xt=Math.max(zt,.9*dt.flow.h)+.35*dt.flow.h;dt.add({x:vt,z:Wt,d:.001,tall:.004,r:xt,amount:Lt?0:1,thins:!0}),this.pourKind==="espresso"&&dt.add({x:vt,z:Wt,d:5e-4,tall:5e-4,r:zt+.0035,amount:.45,soft:!0}),this._air(Gt*(Lt?5:34*Math.min(2,Yt/1.2)**3+700*Math.min(1,Math.abs(Y/this.mean-1))),vt,Wt,zt+.0045,Lt?.008:.018,Lt?7e-4:.0018)}_land(t,e,i,n,r,o,a=0,l=[0,0]){if(o==="cup"){let u=this.drink,f=-n,d=4.18879*i**3;if(i>6e-4){let v=u.heightAt(t,e),g=-v;for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]])g+=.25*u.heightAt(t+.012*p,e+.012*m);u.flow.drops.push({x:t,z:e,r:i,v:f,vx:l[0],vz:l[1],y:v,open:g,kind:r,wait:Gt-a}),r>.9&&this.pourKind!=="honey"&&(this.creamMl+=d*1e6,u.cream+=d*1e6,this.heat.add(d*1e6,po+this.poured,this.pourT),u.add({x:t,z:e,d:.0022,tall:.0015,r:i*1.6,amount:Math.min(1,154*i),soft:!0}))}r>.004&&r<.5&&u.add({x:t,z:e,d:.0012,tall:8e-4,r:1.6*i,amount:r/.4}),i>.0011&&f>.6?u.press("drop"+this.frame,t,e,t,e,1.4*i,0,.12*f*f):u.kick(t,e,1.5*i,.35*i),this.events.push([i>.0019&&f>.9?"tap":"plip",f*i*1e3,this.jug.t>0?"jug":"one"]);return}if(Math.hypot(t,e)<.083)return;let h=this.spots[this.spot++%12];h.x=t,h.z=e,h.r=Xi(i*2.6,.0012,.006),h.a=1,h.kind=r}dispose(){this.drink.dispose()}};var Ht={solid:0,shadow:1,mirror:2,table:3,drink:4,far:5,near:6,glow:7,above:8},v_=s=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+s)),i.decoding="async",i.src=s}),Ls=[["hdri","Room light (HDRI)","light"],["shadows","Soft sun shadows","light"],["ao","Ambient occlusion","light"],["gi","Baked bounce light","light"],["sss","Subsurface scattering","surface"],["rim","Fresnel edges","surface"],["normals","Normal maps","surface"],["noise","Procedural detail","surface"],["decals","Decals","surface"],["caustics","Caustics","light"],["mirror","Planar reflections","light"],["ripples","Fine ripples","motion"],["wind","Breeze","motion"],["particles","Particles","motion"],["steam","Steam","motion"],["fog","Light shaft","camera"],["dof","Depth of field","camera"],["bloom","Bloom","camera"],["tone","Filmic tone curve","camera"],["grade","Color grade","camera"],["damping","Camera damping","camera"]],_c=class s{static async load(t,e,i,n=()=>{},r=!0){let o=0,a=["scene",i==="low"?"room-small":"room","walnut-color","walnut-detail","linen-color","linen-detail","lm-table","lm-table-jug","lm-objects","photons","mark"],l=f=>f.then(d=>(n(.25*++o/a.length),d));Ti.shown=!1;let c=Ti.films.length||!e.jets?null:fetch(e.jets).then(f=>{if(!f.ok)throw new Error("jets");return vr(f)}).then(f=>Ti.add(Xd(f))).catch(()=>{}),h=await Promise.all(a.map(f=>l(f==="scene"?fetch(e.scene).then(d=>{if(!d.ok)throw new Error("Could not load the scene");return vr(d).then(Gd)}):v_(e[f]))));performance.mark("files");let u=new s(t,h,e.range,i);return performance.mark("built"),await u.warm(f=>n(.25+.75*f,!0),r),await c,Ti.shown=u.whole,performance.mark("warm"),u.all=u._rest().then(()=>{performance.mark("whole"),!Ti.worker&&!Ti.off&&fetch(e.drops).then(f=>{if(!f.ok)throw new Error("drops");return vr(f)}).then(f=>Ti.start(f)).catch(()=>Ti.stop())}),u}constructor(t,[e,i,n,r,o,a,l,c,h,u,f],d,v){let g=this.renderer=new Rl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});g.setPixelRatio(1),g.autoClear=!1,g.info.autoReset=!1,g.toneMapping=Li,g.outputColorSpace=fs,g.debug.onShaderError=(y,S,x,b)=>{this.shaderError=(y.getProgramInfoLog(S)+`
`+y.getShaderInfoLog(x)+`
`+y.getShaderInfoLog(b)).slice(0,1500),console.error("Shader Error "+this.shaderError)},this.images={room:i},this.room=nu(g,i),this.on=Object.fromEntries(Ls.map(([y])=>[y,!0])),this.time=0,this.cupKind="ceramic";let p=(y,{srgb:S=!1,wrap:x=!1,aniso:b=1}={})=>{let M=new ti(y);return M.colorSpace=S?yi:Oe,M.wrapS=M.wrapT=x?rn:Ye,M.anisotropy=Math.min(b,g.capabilities.getMaxAnisotropy()),M.needsUpdate=!0,M},m={lmTable:p(l),lmJug:p(c),lmObjects:p(h),range:d,walnutColor:p(n,{srgb:!0,wrap:!0,aniso:8}),walnutDetail:p(r,{wrap:!0,aniso:8}),linenColor:p(o,{srgb:!0,wrap:!0,aniso:8}),linenDetail:p(a,{wrap:!0,aniso:8}),photons:p(u),mark:p(f,{aniso:8})};this.shadow=new Nl(g,fc[v].shadow,uu),this.shared=Jd(this.room,this.shadow,m),this.post=new hc(g,this.shared),this.M=n0(this.shared,m),this.scene=new Ci,this.scene.environment=this.room.env,this.scene.matrixWorldAutoUpdate=!0,this.sunLight=new Kr(new Nt(...Ve.sun.color),Ve.sun.irradiance),this.sunLight.position.copy(_e),this.scene.add(this.sunLight,this.sunLight.target);for(let y of[this.sunLight])y.layers.enableAll();this.camera=new ii(Ve.fov,1,.02,12),this.virtual=new ii(Ve.fov,1,.02,12),this._build(Vd(e)),this.sky=new Fe("room",Hi+"uniform mat4 uInv; uniform vec3 uEye; uniform float uDim; void main() { vec4 p = uInv * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); o0 = vec4(room(normalize(p.xyz / p.w - uEye), 0.6) * uDim, 1.0); }",{uRoom:this.room.texture,uInv:new Bt,uEye:new N,uDim:1}),this.copy=new Fe("copy","uniform sampler2D uSrc; void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; o0 = vec4(min(c, vec3(60.0)), 1.0); }",{uSrc:null}),this.setTier(v)}_mesh(t,e,i,n){let r=new Zt(t,e);r.name=n,r.layers.disableAll();for(let o of i)r.layers.enable(o);return this.scene.add(r),r}_build({geo:t,beans:e,leaves:i,candle:n}){let r=this.M,o=this.shared,a=[Ht.solid,Ht.shadow,Ht.mirror,Ht.table],l=new Bt,c=(p,m,y,S,x,b,M)=>l.makeTranslation(p,m,y).multiply(new Bt().makeRotationY(S)).multiply(new Bt().makeRotationX(x)).multiply(new Bt().makeRotationZ(b)).multiply(new Bt().makeScale(M,M,M)),h=(p,m)=>{let y=p.attributes.position,S=p.attributes.uv,x=new Float32Array(y.count);for(let b=0;b<y.count;b++)x[b]=m(y,S,b);p.setAttribute("aBend",new ve(x,1))};h(t.leaf,()=>1),h(t.stems,()=>.85),h(t.napkin,(p,m,y)=>{let S=Math.min(m.getX(y),.6383-m.getX(y),m.getY(y),1.5089-m.getY(y)),x=p.getY(y);return 2.0001+.35*Math.max(0,1-S/.1)*Math.min(1,Math.max(0,(x-.004)/.012))}),this.table=this._mesh(t.table,r.table,[Ht.solid],"table"),this.saucer=this._mesh(t.saucer,r.saucer,[Ht.solid,Ht.shadow,Ht.table],"saucer"),this.cup=this._mesh(t.cup,r.cup,a,"cup"),this._mesh(t.napkin,r.napkin,[Ht.solid,Ht.shadow,Ht.table],"napkin"),this._mesh(t.pot,r.pot,a,"pot"),this._mesh(t.soil,r.soil,[Ht.solid],"soil"),this._mesh(t.stems,r.stems,a,"stems"),this._mesh(t.wax,r.wax,[Ht.solid,Ht.shadow,Ht.table],"wax"),this.rod=this._mesh(t.rod,r.rod,a,"rod"),this.jug=new Tn,this.jug.rotation.order="YXZ",this.scene.add(this.jug),this.creamShade=this._mesh(t.cream,new Pn,[Ht.shadow],"cream-shade"),this.jug.add(this.creamShade),this.inJug=new oc(o,t.creamfull);for(let p of[this.inJug.top,this.inJug.side,this.inJug.film]){p.layers.disableAll();for(let m of[Ht.solid,Ht.mirror,Ht.table])p.layers.enable(m);this.jug.add(p)}let u=new Nt,f=new Ln(t.bean,r.bean,e.length);e.forEach((p,m)=>{f.setMatrixAt(m,c(...p.slice(0,7))),f.setColorAt(m,u.setRGB(.75+.6*p[7],.75+.55*p[7],.75+.5*p[7]))});let d=new Ln(t.leaf,r.leaf,i.length);i.forEach((p,m)=>{d.setMatrixAt(m,c(...p.slice(0,7)));let y=p[7],S=p[8];d.setColorAt(m,u.setRGB(.8+.5*S+.2*y,.85+.35*S,.8+.2*y))});for(let[p,m,y]of[[f,"beans",[Ht.solid,Ht.shadow,Ht.table]],[d,"leaves",a]])p.name=m,p.frustumCulled=!1,p.layers.disableAll(),y.forEach(S=>p.layers.enable(S)),this.scene.add(p);let v=(p,m,y=this.scene)=>{let S=k0(o,p,m);return S.back.layers.set(Ht.far),S.front.layers.set(Ht.near),S.depth.layers.set(Ht.glow),S.back.name=S.front.name="glass",y.add(S.back,S.front,S.depth),S};this.gJug=v(t.jug,{solid:"max(1.0 - smoothstep(-0.0345, -0.0325, vLP.x), smoothstep(0.0816, 0.0823, vLP.y - 0.0026 * exp(-pow(atan(vLP.z, vLP.x) / 0.42, 2.0))))"},this.jug),this.gCup=v(t.glasscup,{card:!0,foot:!0,solid:"step(0.8, dot(normalize(vLP.xz + 1e-6), vec2(0.883, 0.469))) * smoothstep(0.0050, 0.0066, length(vLP.xz) - cupInnerRadius(vLP.y - 0.0185)) * step(0.030, vLP.y)"}),this.gLight=v(t.tealight,{tint:[1,.94,.84],glow:1,frost:1.2}),this.glasses=[this.gJug,this.gCup,this.gLight];for(let p of[this.table,this.saucer,this.rod,f,...this.scene.children.filter(m=>m.name==="napkin")])p.layers.enable(Ht.above);this.gLight.u.uAxis.value.set(n[0],n[1]);let g=M0(o);this.liquid=g.mesh,this.LU=g.u,this.splash=g.drops,this.early=[g.early,...g.earlyDrops];for(let p of[g.mesh,...g.drops])p.layers.set(Ht.drink),this.scene.add(p);this.LU.uWall.value=S0(),this.M.wet.uWetMap.value=this.LU.uWetMap.value,this.floor=new ec(this.renderer),this.LU.uSpark.value=this.floor.tex,this.under=new tc(this.renderer),this.M.photons.uUnder.value=this.under.tex,this.litRT=De(64,64),this.lit=new Fe("drink-lit",E0,{uWall:this.LU.uWall.value,uSurf:this.LU.uSurf.value,uCaustics:1,uMilk:0,uPorcelain:1});for(let p in o)this.lit.u[p]=o[p];this.LU.uLit.value=this.litRT.texture,this.cupRT=new Il(96,48,{wrap:rn});for(let p of[this.cupRT.r,this.cupRT.w])p.texture.wrapT=Ye;this.cupLight=new Fe("cup-light",T0,{uLit:this.litRT.texture,uWas:null,uThin:null,uLoad:null,uGlow:null,uGlowN:null,uSunIn:new N,uIor:1.33,uWhite:.8}),this.thinTex=_s(),this.loadTex=_s();for(let p of["uBaseA","uBaseS","uPourA","uPourS","uGlowN"])this.cupLight.u[p]=this.cupLight.material.uniforms[p]=this.LU[p];this.body=O0(o,this.LU),this.body.layers.set(Ht.drink),this.scene.add(this.body),this.stream=new rc(o),this.drops=new ac(o,320),this.bub=new lc(o,this.LU,zu.ultra),this.motes=H0(o),this.fire=V0(o,n[0],n[1]);for(let[p,m]of[[this.stream.mesh,[Ht.solid,Ht.mirror]],[this.drops.mesh,[Ht.near,Ht.mirror]],[this.drops.depth,[Ht.glow]],...this.bub.parts.map(y=>[y.mesh,[Ht.near]]),[this.motes,[Ht.near]],[this.fire,[Ht.near]]])p.layers.disableAll(),m.forEach(y=>p.layers.enable(y)),this.scene.add(p);this.ice=W0(o,this.LU),this.ice.layers.disableAll(),this.ice.layers.enable(Ht.solid),this.ice.layers.enable(Ht.mirror),this.scene.add(this.ice),this.bub.parts.forEach(p=>{p.mesh.renderOrder=2}),this.motes.renderOrder=5,this.drops.mesh.renderOrder=3,this.fire.renderOrder=1,o.uCandle.value.set(n[0],.034,n[1],.0011),this.M.photons.uJugAt.value.set(Ve.jug.park[0],Ve.jug.park[2]),this.setCup("ceramic")}setCup(t){this.post&&(this.post.count=0),this.cupKind=t;let e=t==="glass";this.cup.visible=!e,this.gCup.back.visible=this.gCup.front.visible=this.gCup.depth.visible=this.body.visible=e,this.LU.uGlassCup.value=e?1:0,this.shared.uDish.value.set(...e?[.08,.118,.122,.25]:[.8,.775,.73,0]),this.sim&&Object.assign(this.sim.drink.optics,{uWallLoss:e?.18:.055,uSide:e?1:0}),this._photons()}_photons(){let t=this.cupKind==="glass",e=this.simLiquid==="water"||this.simLiquid==="honey";this.M.photons.uPhotonOn.value.set(1,t&&e?1:0,t&&!e?1:0,0)}setLiquid(t){this.simLiquid=t;let e=Ql[t],i=this.LU,n=this.sim.drink.optics,r=Math.sin(Math.acos(_e.y))/e.ior,o=Math.hypot(_e.x,_e.z);Object.assign(n,{uBaseA:e.a,uBaseS:e.s,uPourA:e.pour.a,uPourS:e.pour.s,uSunIn:[_e.x/o*r,Math.sqrt(1-r*r),_e.z/o*r],uWallLoss:this.cupKind==="glass"?.18:.055,uSide:this.cupKind==="glass"?1:0});for(let a of["uBaseA","uBaseS","uPourA","uPourS"])i[a].value.set(...n[a]);i.uIor.value=e.ior,i.uGrain.value=t==="honey"?0:1,this.bub.film.set(...t==="coffee"?[.34,.2,.095]:t==="cream"?[.66,.47,.29]:t==="honey"?[.8,.5,.15]:[.35,.38,.38]),this.pourTint={cream:[.1,.038,.013],honey:[.8,.42,.07]}[t]||[.86,.825,.76],this.drops.mesh.material.uniforms.uTintA.value.set(...this.pourTint);{let a=e.pour,l=t==="cream"||t==="honey";this.inJug.look({tint:l?Cs(a.a,a.s):[.86,.825,.76],a:a.a,glassy:l?1:0,nu:4e-6,white:4.1})}this.M.photons&&this._photons()}setTier(t){let e=this.T=fc[t];this.tier=t,this.sim?this._swap(e):(this.sim=new Pr(this.renderer,e),this._sim()),this.LU.uSteps.value=e.steps;let i=this.shadow.rt;i.width!==e.shadow&&(i.setSize(e.shadow,e.shadow),this.shared.uShadowSpan.value.w=2*this.shadow.half/e.shadow),this.shared.uShadowSet.value.x=e.taps,this.post.on.keep=this.keeps,this.cw&&this.resize(this.cw,this.ch,this.dpr),this.sync()}setLite(t){this.lite=t,this._swap(this.T),this.post.on.keep!==this.keeps&&(this.post.on.keep=this.keeps,this.cw&&this.resize(this.cw,this.ch,this.dpr))}get keeps(){return this.T.post.keep&&!(this.lite&&this.tier==="low")}_sim(){let t=this.sim.drink;this.LU.uDyeN.value.set(...t.uDyeN),this.LU.uGlowN.value.set(...t.uGlowN),this.setLiquid(this.sim.liquid)}async _swap(t){this.coming?.dispose(),this.coming=null;let e=this.lite&&this.tier==="low"?"lite":t.liquid,i={liquid:e};if(this.sim.drink.tier===e)return;let n=this.coming=Pr.prepare(this.renderer,i,this.sim);if(await n.ready(),this.coming!==n)return;this.coming=null;let r=this.sim,o=new Pr(this.renderer,i,n);o.adopt(r),this.sim=o,r.dispose(),this.renderer.resetState(),this._sim()}resize(t,e,i=1){this.cw=t,this.ch=e,this.dpr=i;let n=this.T,r=this.renderer,o=Math.min(i,n.scale>=1?Math.max(1,n.scale):1)*(n.scale<1?n.scale:1)*(this.squeeze||1);o=Math.min(o,Math.sqrt(n.maxPx/(t*e)));let a=Math.max(16,Math.round(t*o)),l=Math.max(16,Math.round(e*o));this.w=a,this.h=l,r.setSize(a,l,!1),this.hdr?.depthTexture?.dispose(),this.hdr?.dispose(),this.hdr=new Re(a,l,{type:Ne,colorSpace:Oe,samples:n.msaa,depthBuffer:!0,minFilter:oe,magFilter:oe}),this.hdr.depthTexture=new cn(a,l,Ni);let c=h=>new Re(Math.max(8,Math.round(a*h)),Math.max(8,Math.round(l*h)),{type:Ne,colorSpace:Oe,samples:n.msaa,resolveDepthBuffer:!1,generateMipmaps:!0,minFilter:wi,magFilter:oe});this.back?.dispose(),this.back=De(Math.ceil(a*n.back),Math.ceil(l*n.back),{mip:!0}),this.mirrorRT?.dispose(),this.tableRT?.dispose(),this.mirrorRT=n.mirror?c(n.mirror):null,this.tableRT=n.tableMirror?c(n.tableMirror):null;for(let h of this.glasses)h.u.uBack.value=this.back.texture;this.LU.uBack.value=this.back.texture,this.LU.uMirror.value=this.mirrorRT?.texture||null,this.M.tableMirror.uTableMirror.value=this.tableRT?.texture||null,this.shared.uTexel.value.set(1/a,1/l),this.shared.uSpread.value=2*Math.tan(this.camera.fov*Math.PI/360)/l,this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post.resize(a,l),this.motes.material.uniforms.uPx.value=l/(2*Math.tan(this.camera.fov*Math.PI/360))}async warm(t,e=!0){let i={drink:30,"drink-early":10,"drink-drop-early":6,"drink-drop":20,"drink-body":10,ice:4,cup:4,"glass-near":4},n=this.renderer.extensions.has("KHR_parallel_shader_compile")&&t,r=n&&setInterval(()=>{let o=0,a=0;for(let l of this.renderer.info.programs){let c=i[l.name]||1;o+=c,l.isReady()&&(a+=c)}o&&t(a/o)},100);try{await this._warm(e)}finally{clearInterval(r)}}_trade(){this.early=[this.liquid,...this.splash].map((t,e)=>{let i=t.material;return t.material=this.early[e],i})}async _warm(t){this.whole=t;let e=this.sim.drink.ready().then(()=>performance.mark("liquid"));if(this.renderer.resetState(),!this.renderer.extensions.has("KHR_parallel_shader_compile"))return this.whole=!0,e;let i=this.camera.clone();i.layers.enableAll(),this.late=t?[]:[this.ice,this.body,this.gCup.back,this.gCup.front];let n=t?[]:[...this.late,...this.splash],r=n.map(a=>a.parent);t||this._trade(),n.forEach(a=>a.removeFromParent());let o=[this.renderer.compileAsync(kd(),i),this.renderer.compileAsync(this.scene,i),this.renderer.compileAsync(this.stream.shade,i)];n.forEach((a,l)=>r[l].add(a)),await Promise.all([e,...o])}async _rest(){if(this.whole)return;let t=this.camera.clone();t.layers.enableAll(),await this.renderer.compileAsync(new Zt(this.liquid.geometry,this.splash[0].material),t,this.scene),Ti.shown=!0;let e=this.early.slice(0,2).map(i=>new Zt(this.liquid.geometry,i));await Promise.all([...e,...this.late].map(i=>this.renderer.compileAsync(i,t,this.scene))),this._trade();for(let i of this.early)i.dispose();this.early=null,this.whole=!0}sync(){let t=this.on,e=this.shared,i=this.T,n=this.post.on;if(e.uShadowSet.value.z=t.shadows?1:0,e.uGI.value=t.gi?1:0,e.uSSS.value=t.sss?1:0,e.uRim.value=t.rim?1:0,e.uNormals.value=t.normals?1:0,e.uProc.value=t.noise?1:0,e.uDecals.value=t.decals?1:0,e.uCaustics.value=t.caustics?1:0,e.uWind.value=t.wind?1:0,this.sim&&(this.sim.drink.flat=!t.ripples,this.sim.still=!t.steam),this.LU.uMirrorOn.value=t.mirror&&i.mirror?1:0,this.M.tableMirror.uTableMirrorOn.value=t.mirror&&i.tableMirror?1:0,this.motes.visible=t.particles,n.keep=this.keeps,n.ao=t.ao&&i.post.ao,n.fog=t.fog&&i.post.fog,n.dof=t.dof&&i.post.dof,n.bloom=t.bloom&&i.post.bloom,n.tone=t.tone,n.grade=t.grade,n.steam=t.steam,n.grain=t.grade,this.scene.environmentIntensity=1,this._hdri!==t.hdri){this._hdri=t.hdri;let r=this.room.sh,o=t.hdri;if(!o&&!this.plain){let u=document.createElement("canvas");u.width=64,u.height=32;let f=u.getContext("2d");f.fillStyle="#8c8c8c",f.fillRect(0,0,64,32),this.plain=nu(this.renderer,u,null,0)}let a=o?this.room:this.plain,l=u=>[0,1,2].map(f=>u[0].getComponent(f)+u[1].getComponent(f)-u[6].getComponent(f)-u[8].getComponent(f)),c=l(a.sh),h=l(this.room.sh);e.uSH.value=a.sh,e.uCupSky.value.set(c[0]/h[0],c[1]/h[1],c[2]/h[2]),e.uRoom.value=a.texture,this.sky&&(this.sky.u.uRoom.value=a.texture),this.scene.environment=a.env}}_mirror(t,e,i){let n=this.camera,r=this.virtual,o=this.renderer,a=n.matrixWorld.elements,l=new N(-a[8],-a[9],-a[10]),c=new N(a[4],a[5],a[6]),h=new N(a[12],a[13],a[14]);if(h.y<=e+.002)return;h.y=2*e-h.y,l.y=-l.y,c.y=-c.y,r.position.copy(h),r.up.copy(c),r.lookAt(h.clone().add(l)),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix);let u=new _i(new N(0,1,0),-(e+1e-4)).applyMatrix4(r.matrixWorldInverse),f=new _t(u.normal.x,u.normal.y,u.normal.z,u.constant),d=r.projectionMatrix.elements,v=new _t((Math.sign(f.x)+d[8])/d[0],(Math.sign(f.y)+d[9])/d[5],-1,(1+d[10])/d[14]);f.multiplyScalar(2/f.dot(v)),d[2]=f.x,d[6]=f.y,d[10]=f.z+1,d[14]=f.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(i),o.setRenderTarget(t),o.setClearColor(0,0),o.clear(!0,!0,!1),o.render(this.scene,r)}_above(){let t=this.rod,e=this.shared,i=this.M.photons,n=this.T.above,r=this.sim.rod.in>.5,o=[n,r?0:[...t.position.toArray(),...t.quaternion.toArray()].map(d=>d.toFixed(3)),e.uJugDown.value.toFixed(2),i.uPhotonOn.value.toArray(),i.uPhotonTint.value.toArray().map(d=>d.toFixed(2)),e.uBounce.value.toArray().map(d=>d.toFixed(1)),e.uGI.value,e.uShadowSet.value.z,this._hdri,this.sim.spots.map(d=>d.a.toFixed(1))].join();if(o===this.aboveKey)return;this.aboveKey=o,this.above?.width!==n&&(this.above?.dispose(),this.above=new Re(n,n,{type:Ne,colorSpace:Oe,depthBuffer:!0,generateMipmaps:!0,minFilter:wi,magFilter:oe}));let a=.72,l=this.overhead||=new zi(-a/2,a/2,a/2,-a/2,.001,.2),c=this.renderer,h=this.M.tableMirror.uTableMirrorOn,u=h.value,f=t.visible;l.position.set(0,.06,0),l.up.set(0,0,-1),l.lookAt(0,0,0),l.updateMatrixWorld(),l.layers.set(Ht.above),e.uAbove.value=null,e.uAboveAt.value.set(0,0,1/a,n),h.value=0,t.visible=!1,c.setRenderTarget(this.above),c.setClearColor(0,1),c.clear(!0,!0,!1),c.render(this.scene,l),h.value=u,t.visible=f,e.uAbove.value=this.above.texture}_pose(t){let e=this.sim,i=this.rod,n=e.rod.in,r=new N(-.03,.0296,.065),o=new N(.9432,-.2016,.2641).normalize(),a=e.at||e._pose(),l=new N(...a.dir),c=new N(...a.tip),h=Math.min(1,n/.5),u=Math.max(0,(h-.03)/.97),f=u*(.25+u*(2.2-1.45*u)),d=Math.min(1,h*1.15),v=d*d*(3-2*d)+.35*d*(1-d)**2;if(n>.5)i.position.copy(c);else{let x=new N(c.x,.19,c.z+.06),b=1-f;i.position.set(0,0,0).addScaledVector(r,b*b).addScaledVector(x,2*b*f).addScaledVector(c,f*f)}if(n<=0&&e.laid){let x=e.clock-e.laid;x<.4&&(o.y+=.011*Math.abs(Math.sin(56*x))*Math.exp(-x/.06))}let g=o.lerp(l,v).normalize();i.quaternion.setFromUnitVectors(new N(0,1,0),g),this.shared.uLain.value.set(i.position.x,i.position.y,i.position.z,n>.5?0:1),this.shared.uLainUp.value.copy(g),this.LU.uRodA.value.set(i.position.x,i.position.y-Q.FLOOR_Y,i.position.z,n>.5&&i.position.y<e.level+.012?1:0),this.LU.uRodD.value.copy(g),this.M.rodState.uDip.value=Math.max(this.M.rodState.uDip.value*(1-t*.02),n>.9?.047/a.dir[1]:0);let p=this.jug,m=e.jug,y=m.e||0;p.position.copy(m.pos),p.rotation.set(0,e.yaw??Math.atan2(Ve.jug.park[2],-Ve.jug.park[0]),-(e.tilt||0)),this.gJug.u.uAxis.value.set(p.position.x,p.position.z),this.shared.uJugDown.value=1-Math.min(1,y*4),this.M.photons.uPhotonOn.value.x=1-Math.min(1,y*6);{let x=m.ml??54;m.level!==void 0&&this.inJug.set(m.level,m.level-p.position.y,e.tilt||0,Rr(x,0),t,x>(this.jugWas??0)+.5,m.crest),this.jugWas=x}this.creamShade.scale.y=Math.max(.05,Rr(m.ml??54,0)/.0239),this.LU.uLensR.value=this.on.dof?.012/Math.tan(this.camera.fov*Math.PI/360)/this.post.aperture/2:0;{let x=this.stream;x.set(e.threads,e.strand,e.yaw,m.time,e.liquid==="honey",e.liquid==="honey"&&e.coat?{at:i.position.toArray(),dir:g.toArray(),V:e.coat}:null,e.tilt||0,m.crest?.[2]),x.u.uTintA.value.set(...this.pourTint)}{let x=this.LU,b=this.floes||={uIceN:0,uIceAt:new Float32Array(12),uIceQ:new Float32Array(12)};x.uIceN.value=b.uIceN=e.ice.n,this.ice.visible=e.ice.n>0,e.ice.b.forEach((M,A)=>{b.uIceAt.set([M.p[0],M.p[1]-Ut,M.p[2],M.a],A*4),b.uIceQ.set(M.q,A*4),x.uIceAt.value[A].fromArray(b.uIceAt,A*4),x.uIceQ.value[A].fromArray(b.uIceQ,A*4)})}this.drops.update(this.on.particles?e.drops:{n:0},Ro);{let x=this.M.rodState,b=n>.9;this.rodDry=b?0:(this.rodDry||0)+t,x.uBeads.value.set(x.uDip.value>.004?Math.exp(-this.rodDry/9):0,.007*(1-Math.exp(-this.rodDry/.7))),x.uRodUp.value.copy(g)}if(e.liquid==="coffee"){let x=Math.min(1,e.creamMl/30);this.bub.film.set(.34+.34*x,.2+.33*x,.095+.27*x)}this.bub.update(this.on.particles?e.bubbles:{n:0},e.level);{let x=this.film;if(x){let b=.05*x.s[1]*.75;if(this.M.wet.uWetColor.value.set(...Rs(x.a,.03)),this.M.wet.uWetMilk.value.set(...Cs(x.a,x.s),b/(1+b)),n>.9){let M=this.M.rodState,A=e.liquid==="honey";M.uFilmTint.value.set(...Rs(x.a,A?2.6:.08)),M.uBeadTint.value.set(...Rs(x.a,1)),M.uFilmMilk.value.copy(this.M.wet.uWetMilk.value)}}}let S=this.M.drops;e.spots.forEach((x,b)=>{S.uDrops.value[b].set(x.x,x.z,x.r,Math.min(1,x.a*6)),S.uDropTint.value[b].set(...x.kind>.5?{espresso:[.06,.024,.01,1.4],honey:[.62,.3,.05,1.6]}[e.pourKind]||[.93,.89,.82,2.6]:[.1,.04,.014,.8])})}frame(t,e=!0){let i=this.renderer,n=this.shared,r=this.sim,o=this.T;i.info.reset(),this.time+=t,n.uTime.value=this.time,e&&r.advance(t),this._pose(t);let a=this.LU,l=this.on,c=r.drink,h=r.rod;if(l.particles)for(let T=0,C=r.bubbles.d;T<r.bubbles.n*4;T+=4)C[T+2]>5e-4&&C[T+3]<=0&&c.float(C[T],C[T+1],.94*C[T+2],Math.min(32e-5,1e-4*(C[T+2]*1e3)**2.6));{let T=r.at,C=T&&h.in>.5?Math.max(0,Math.min(1,(r.level+.002-T.tip[1])/.004)):0;c.show(r.liquid==="honey"?.0022:.0019,C>0?{x:T.x,z:T.z,r:le*Math.sqrt(.5+.5/T.dir[1]**2),on:C}:null,this.floes)}for(let[T,C]of[["uDye",c.dye.r],["uGlow",c.glow],["uWander",c.phi.r],["uSkin",c.skin.r],["uSurf",c.map],["uDropT",c.flow.dropTex],["uWetMap",c.wall.map.r]])a[T].value.sourceTexture=C?.id||null;(this.flowView||a.uFlowView.value>.01)&&(a.uFlowTex.value.sourceTexture=c.view().id,a.uFlowN.value=c.flow.N),a.uFlowView.value+=((this.flowView?1:0)-a.uFlowView.value)*Math.min(1,t*6+(t===0?1:0)),a.uActivity.value+=(Math.min(1,r.activity*6)-a.uActivity.value)*.05;{let T=c.flow.uHits;this.splash.forEach((C,E)=>{a.uHit.value[E].fromArray(T.uHit,E*4),a.uHit2.value[E].fromArray(T.uHit2,E*4),a.uHit3.value[E].fromArray(T.uHit3,E*4),C.visible=a.uHit2.value[E].y>.001&&a.uHit.value[E].w>0})}let u=Math.min(1,r.creamMl/(po+r.poured)),f=(T,C)=>T.map((E,L)=>E*(1-u)+C[L]*u),d=Ql[r.liquid],v=f(d.a,d.pour.a),g=f(d.s,d.pour.s);for(let T of[this.drops.mesh.material.uniforms,this.stream.u])T.uAbs.value.set(...v),T.uSca.value.set(...g),T.uIor.value=d.ior,T.uTintB.value.set(...Cs(v,g));{let T=n.uBounce.value,C=Cs(v,g);if(T.set(...C,0).multiplyScalar(3.4),r.liquid==="water"||r.liquid==="honey"){let E=Rs(v,40);T.set(T.x+.9*E[0],T.y+.85*E[1],T.z+.8*E[2],0)}this.gCup.u.uDrinkIor.value=d.ior;{let E=r.ice.n?Math.min(1,.55+(r.clock-r.served)/150):0,L=this.gCup.u.uCold;(t>0||!E)&&(L.value=E),this.gCup.u.uFillTo.value=r.level}this.M.photons.uPhotonTint.value.set(...Rs(v.map((E,L)=>E+g[L]),60))}n.uCandle.value.w=.0011*(.92+.08*Math.sin(this.time*11)*Math.sin(this.time*7.3)),l.shadows&&(this.shadow.material.uniforms.uTime.value=this.time,this.shadow.material.uniforms.uWind.value=n.uWind.value,this.shadow.render(this.scene,Ht.shadow,this.stream.mesh.visible?this.stream.shade:null)),this.lit.set({uMilk:Cs(v,g).reduce((T,C,E)=>T+C*[.2126,.7152,.0722][E],0),uPorcelain:this.cupKind==="glass"?0:1}),this.lit.render(i,this.litRT),(t>0||c.fresh)&&c.shine({id:i.properties.get(this.litRT.texture).__webglTexture,n:"lit"});{this.film={a:v,s:g};let T=v.map((L,F)=>L+g[F]),C=Math.exp(-14*T[1]),E=this.cupKind==="glass"?0:Math.max(0,Math.min(1,(C-.02)/.1));a.uClear.value=E,a.uOpen.value=Math.max(0,Math.min(1,(Math.exp(-14*(d.a[1]+d.s[1]))-.02)/.1)),c.wantLoad=E>0,E&&(this.thinTex.sourceTexture=c.thin.id,this.loadTex.sourceTexture=c.load.id,this.cupLight.u.uSunIn.value.set(...c.optics.uSunIn),this.cupLight.set({uGlow:a.uGlow.value,uThin:this.thinTex,uLoad:this.loadTex,uIor:a.uIor.value,uWas:this.cupRT.tex}).render(i,this.cupRT.w),this.cupRT.swap(),a.uCupLight.value=this.cupRT.tex)}l.caustics&&this.floor.render(a.uSurf.value,a.uIor.value);{let T=this.M.photons;T.uUnderOn.value=l.caustics&&T.uPhotonOn.value.y>0?1:0,T.uUnderOn.value&&this.under.render(a.uSurf.value,a.uIor.value)}let p=this._aside();if(this.camera.updateMatrixWorld(),n.uVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.mirrorRT&&l.mirror&&this._mirror(this.mirrorRT,Ut,Ht.mirror),this.tableRT&&l.mirror){let T=a.uMirrorOn.value;this._mirror(this.tableRT,0,Ht.table),a.uMirrorOn.value=T}this._above();let m=this.camera,y=this.sky.u;y.uInv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),y.uEye.value.setFromMatrixPosition(m.matrixWorld);let S=this.hdr,x=S.samples,b=(T,C)=>{i.setRenderTarget(S),T||(S.samples=0),S.resolveDepthBuffer=T>1,C(),S.samples=x,S.resolveDepthBuffer=!0},M=(T,C=0)=>{m.layers.set(T),b(C,()=>i.render(this.scene,m))},A=()=>this.copy.set({uSrc:this.hdr.texture}).render(i,this.back);i.setRenderTarget(this.hdr),i.setClearColor(0,1),i.clear(!0,!0,!1),b(0,()=>this.sky.render(i));let _=this.cupKind==="glass";M(Ht.solid,_?1:0),_&&A(),M(Ht.drink),M(Ht.far,1),A(),M(Ht.near),M(Ht.glow,2),this.post.pAir.u.uDamp.value.sourceTexture=r.drink.steam.damp.r.id,this.post.run(this.hdr.texture,this.hdr.depthTexture,m,{time:this.time,steam:l.steam?r.steam:null,taps:o.bokeh,airSteps:o.air,slices:o.slices,lens:p,movers:p?this._movers(t):[],stir:[.45*Math.min(1,Math.max(r.activity*5-.05,r.hit?.8:0,r.drink.flow.hits.length?1:0)),r.level,_?.058:.0531]}),p&&(m.projectionMatrix.copy(p),m.projectionMatrixInverse.copy(p).invert())}_aside(){let t=this.post.on.keep&&this.post.kept,e=this.camera.projectionMatrix;if(this.shared.uTick.value=t?this.tick=(this.tick||0)%64+1:0,!t)return null;let i=(this.lens||=new Bt).copy(e),[n,r]=q0(this.tick);return e.elements[8]+=2*n/this.w,e.elements[9]+=2*r/this.h,this.camera.projectionMatrixInverse.copy(e).invert(),i}_movers(t){let e=this.sim,i=[],n=this.moved||={},r=l=>l.toArray(),o=(l,c)=>c&&t>.004?l.map((h,u)=>(h-c[u])/t):[0,0,0],a=l=>Math.hypot(...l)>.04;if(t<=0)return i;{let l=this.rod,c=new N(0,1,0).applyQuaternion(l.quaternion),h=r(l.position.clone().addScaledVector(c,Math.max(0,Ut+.004-l.position.y)/Math.max(.3,c.y))),u=r(c.multiplyScalar(.145).add(l.position)),f=o(h,n.a),d=o(u,n.b);n.a=h,n.b=u,(a(f)||a(d))&&i.push({a:h,b:u,va:f,vb:d,r:.0036})}{let l=r(this.jug.position),c=o(l,n.jug);n.jug=l,a(c)&&i.push({a:[l[0],l[1]+.028,l[2]],b:[l[0],l[1]+.062,l[2]],va:c,vb:c,r:.04})}if(e.hit&&e.jug.flow>0&&e.liquid!=="honey"){let l=e.path,c=e.jug.time/63,h=f=>[l[f*4],l[f*4+1],l[f*4+2]],u=f=>h(f+1).map((d,v)=>(d-l[f*4+v])/c);for(let[f,d]of[[14,34],[34,54]])i.push({a:h(f),b:h(d),va:u(f),vb:u(d),r:1.5*l[f*4+3]})}return i}dispose(){this.sim.dispose(),this.renderer.dispose()}};var wc=(s,t,e)=>Math.min(e,Math.max(t,s)),up=s=>{let t=[0,1,2].map(i=>s.eye[i]-s.at[i]),e=Math.hypot(...t);return{r:e,yaw:Math.atan2(t[0],t[2]),pitch:Math.asin(t[1]/e),at:[...s.at],fstop:s.fstop}},bc=class{constructor(t){this.camera=t,this.goal=up(Ve.views.hero),this.now=structuredClone(this.goal),this.damped=!0,this.view="hero",this.portrait=1,this.drift=0,this.apply()}to(t,e=!1){this.view=t,this.goal=up(Ve.views[t]);let i=this.goal.yaw-this.now.yaw;this.goal.yaw-=Math.round(i/(2*Math.PI))*2*Math.PI,e&&(this.now=structuredClone(this.goal),this.apply())}turn(t,e){this.view="",this.goal.yaw-=t,this.goal.pitch=wc(this.goal.pitch+e,.045,1.5)}zoom(t){this.view="",this.goal.r=wc(this.goal.r*t,.15,.95)}fit(t){this.portrait=t<1.2?wc(1.2/t,1,1.9)**.85:1}update(t,e=0){let i=this.damped?1-Math.exp(-t*5.2):1,n=this.now,r=this.goal;for(let o of["r","yaw","pitch","fstop"])n[o]+=(r[o]-n[o])*i;for(let o=0;o<3;o++)n.at[o]+=(r.at[o]-n.at[o])*i;this.sway=this.drift?[.006*Math.sin(e*.31),.004*Math.sin(e*.23+1)]:[0,0],this.apply()}apply(){let t=this.now,e=t.r*this.portrait,[i,n]=this.sway||[0,0],r=t.yaw+i,o=wc(t.pitch+n,.04,1.51),a=this.camera;a.position.set(t.at[0]+e*Math.sin(r)*Math.cos(o),Math.max(.012,t.at[1]+e*Math.sin(o)),t.at[2]+e*Math.cos(r)*Math.cos(o)),a.up.set(0,1,0),a.lookAt(t.at[0],t.at[1],t.at[2]),a.updateMatrixWorld()}};var Sc=class{constructor(t,e,{onTier:i,onState:n}={}){this.canvas=t,this.assets=e,this.onTier=i||(()=>{}),this.onState=n||(()=>{}),this.tool="stir",this.running=!1,this.paused=!1,this.last=0,this.auto=!0,this.gov=new uc,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.ray=new Jr,this.plane=new _i(new N(0,1,0),-Ut),this.v=new N,this.fps=0,this.pointers=new Map,this.quiet=0}async load(t,e,i){let n=document.createElement("canvas").getContext("webgl2");if(!n)throw Object.assign(new Error("no webgl2"),{code:"webgl2"});if(!n.getExtension("EXT_color_buffer_float"))throw Object.assign(new Error("no float targets"),{code:"float"});this.auto=!t||t==="auto";let r=this.auto?X0(n,matchMedia("(pointer: coarse)").matches):t;return n.getExtension("WEBGL_lose_context")?.loseContext(),this.stage=await _c.load(this.canvas,this.assets,r,e,i),this.orbit=new bc(this.stage.camera),this.orbit.drift=this.still?0:1,this.still&&(this.stage.on.wind=!1,this.stage.sync()),this._bind(),this.resize(),this.onTier(r,this.auto),this.canvas.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.stop(),this.onState("lost")}),this}get sim(){return this.stage.sim}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.orbit.fit(t/e),this.stage.resize(t,e,Math.min(devicePixelRatio||1,2)),this.dirty=!0,this.running&&this.stage.frame(0,!1)}setTier(t){this.auto=t==="auto";let e=this.auto?this.stage.tier:t;this.stage.squeeze=1,e!==this.stage.tier?this.stage.setTier(e):this.resize(),this.gov.reset(),this.gov.off=!1,this.first=null,this.onTier(e,this.auto)}setEffect(t,e){this.stage.on[t]=e,t==="damping"&&(this.orbit.damped=e),this.stage.sync(),this.dirty=!0}start(){if(this.running)return;this.running=!0,this.last=0;let t=0,e=0,i=n=>{if(!this.running)return;this.raf=requestAnimationFrame(i);let r=this.last?(n-this.last)/1e3:1/60;if(this.last=n,e+=r,t+=r,t<1/60-.003)return;t=Math.min(1/60,Math.max(-.002,t-1/60));let o=e;e=0,this.tick(o)};this.raf=requestAnimationFrame(i)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){let e=Math.min(t,.15),i=this.stage;this.fps+=(1/Math.max(t,.001)-this.fps)*.05,this.held&&!this.paused&&this._apply(),this.sim.each=this.keyStir,this.orbit.update(e,i.time);let n=i.post,r=this.focusAt?this.focusAt.distanceTo(i.camera.position):this.restFocus(),o=this.v.set(0,0,-1).applyQuaternion(i.camera.quaternion).normalize(),a=this.focusAt?o.dot(this.focusAt.clone().sub(i.camera.position)):r;if(n.focus+=(a-n.focus)*(1-Math.exp(-e*4)),n.aperture=this.orbit.now.fstop,this.sim.took=t,i.frame(e,!this.paused),this.auto&&!document.hidden){let l=this.gov.tick(t);l<0&&this._cheaper(l<-1)}this.after?.(e)}_cheaper(t){let e=this.stage,i=Ru.indexOf(e.tier),n=this.first||={mid:this.gov.mid,tier:e.tier,squeeze:e.squeeze||1};i===0&&!e.lite?e.setLite(!0):i===0&&(e.squeeze||1)<=(e.T.least||.75)?(this.gov.off=!0,this.gov.mid>n.mid*.9&&(e.squeeze=n.squeeze,e.setLite(!1),n.tier!==e.tier&&e.setTier(n.tier),this.resize())):(e.squeeze||1)>(e.T.least||.75)&&!(t&&i>0)?(e.squeeze=(e.squeeze||1)*.84,this.resize()):i>0&&(e.squeeze=1,e.setTier(Ru[i-1]),this.resize()),this.onTier(e.tier,!0)}_hit(t){let e=this.canvas.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,n=1-(t.clientY-e.top)/e.height*2;return this.ray.setFromCamera({x:i,y:n},this.stage.camera),this.plane.constant=-this.sim.level,this.ray.ray.intersectPlane(this.plane,new N)}_onCup(t){return t&&Math.hypot(t.x,t.z)<Q.R*1.12&&this._seen(t)}_seen(t){let e=this.stage.camera.position,i=t.clone().sub(e),n=(Be-e.y)/i.y;if(e.y<Be)return!1;let r=e.x+i.x*n,o=e.z+i.z*n;return Math.hypot(r,o)<Q.RIM_R*1.04}_bind(){let t=this.canvas;t.style.touchAction="none",t.addEventListener("pointerdown",i=>{if(i.button>0&&i.pointerType==="mouse"){this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.mode="turn";return}if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.onState("touch"),this.pointers.size===2){this._end(),this.mode="pinch",this.pinch=0;return}let n=this._hit(i);this._onCup(n)&&!this.paused?(this.mode="tool",this.at=n,this.held=!0,this.first=!0,this.focusAt=new N(n.x,n.y,n.z),this._apply()):this.mode="turn"}),t.addEventListener("pointermove",i=>{let n=this.pointers.get(i.pointerId);if(!n){if(i.pointerType==="mouse"){let a=this._hit(i);t.style.cursor=this._onCup(a)?"crosshair":"grab"}return}let r=i.clientX-n[0],o=i.clientY-n[1];if(n[0]=i.clientX,n[1]=i.clientY,this.mode==="tool"){let a=this._hit(i);a&&(this.at=a,this.focusAt?.set(a.x,a.y,a.z).clampLength(0,.09))}else if(this.mode==="turn")this.orbit.turn(r*.0052,o*.0045);else if(this.pointers.size===2){let[a,l]=[...this.pointers.values()],c=Math.hypot(a[0]-l[0],a[1]-l[1]);this.pinch&&this.orbit.zoom(this.pinch/c),this.pinch=c,this.orbit.turn(r*.0026,o*.0022)}});let e=i=>{this.pointers.delete(i.pointerId),this.pointers.size?this.mode==="pinch"&&(this.mode="turn"):(this._end(),this.mode="")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("wheel",i=>{i.preventDefault(),this.orbit.zoom(Math.exp(g_(i.deltaY*(i.deltaMode===1?18:1))*.0011))},{passive:!1}),t.addEventListener("dblclick",i=>{let n=this._hit(i);this._onCup(n)||this.orbit.to("hero")}),new ResizeObserver(()=>{this.stage&&this.resize()}).observe(t)}_apply(){let t=this.sim,e=this.at;e&&(this.tool==="stir"?t.stirTo(e.x,e.z):this.tool==="pour"?(t.pourAt(e.x,e.z,!0),t.full&&this.onState("full")):this.tool==="tap"&&this.first&&t.tap(e.x,e.z),this.first=!1,this.onState("use"))}restFocus(){let t=this.stage.camera.position,e=this.v.set(0,.06,0).distanceTo(t),i=Math.hypot(t.x,t.z),n=this.stage.cupKind==="glass"?Math.min(1,Math.max(0,(.95-Math.atan2(t.y-.06,i))/.4)):0;return e*.955*(1-n)+n*this.v.set(t.x/i*.036,.05,t.z/i*.036).distanceTo(t)}_end(){this.held&&(this.held=!1,this.sim.stirEnd(),this.sim.pourAt(this.sim.jug.tx,this.sim.jug.tz,!1),setTimeout(()=>{this.held||(this.focusAt=null)},1200))}auto_(t,e){let i=this.sim,n=i.clock;t==="pour"&&i.pourAt(.012,-.004,!0),this.keyStir=()=>{let r=this.sim,o=r.clock-n;if(t==="stir"){let a=o*8.5,l=.028*Math.min(1,o*2);r.stirTo(l*Math.cos(a),l*Math.sin(a))}o>e&&(this.keyStir=null,r.stirEnd(),t==="pour"&&r.pourAt(.012,-.004,!1))},t==="tap"&&(i.tap(0,.004),this.keyStir=null)}},g_=s=>Math.min(240,Math.max(-240,s));var x_=32e3,Mc=class{constructor(t){this.on=!0,this.ctx=null,this.url=t,this.clips=[]}start(){if(this.ctx||!this.on){this.ctx?.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx,i=Math.round(e.sampleRate*7.3),n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0);for(let u=0;u<i;u++)r[u]=Math.random()*2-1;this.noise=n,this.out=e.createGain(),this.out.gain.setValueAtTime(0,e.currentTime),this.out.gain.setTargetAtTime(.55,e.currentTime,.12);let o=e.createDynamicsCompressor();o.threshold.value=-14,this.out.connect(o).connect(e.destination);let a=e.createBuffer(2,e.sampleRate*.6,e.sampleRate);for(let u=0;u<2;u++){let f=a.getChannelData(u),d=0;for(let v=0;v<f.length;v++){let g=v/e.sampleRate;d+=(Math.random()*2-1-d)*(.7-.5*Math.min(1,g*4)),f[v]=d*Math.exp(-g*11)*.5}}let l=e.createConvolver();l.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.14,this.wet.connect(l).connect(this.out);let c=(u,f,d)=>{let v=e.createBiquadFilter();return v.type="peaking",v.frequency.value=u,v.Q.value=f,v.gain.value=d,v};this.air=c(1900,2,6),this.across=c(1.841*343/(2*Math.PI*Q.R),5,6),this.cup=this.air,this.air.connect(this.across),this.across.connect(this.out),this.across.connect(this.wet);let h=(u,f,d,v=this.cup)=>{let g=e.createBiquadFilter(),p=e.createGain();g.type=u,g.frequency.value=f,g.Q.value=d,p.gain.value=0;for(let m of[1,.837]){let y=e.createBufferSource();y.buffer=n,y.loop=!0,y.playbackRate.value=m,y.connect(g),y.start(0,7*Math.random())}return g.connect(p).connect(v),{fl:g,g:p}};this.swirl=h("bandpass",240,.5),this.stream=h("bandpass",620,.45),this.hiss=h("bandpass",2100,.5);{let u=e.createBuffer(2,i,e.sampleRate);for(let v=0;v<2;v++){let g=u.getChannelData(v),p=0,m=0;for(let y=0;y<i;y++){let S=Math.random()*2-1;p+=(S-p)*.1,m+=(S-m)*.012,g[y]=(.5*m+.11*p)*Math.min(1,y/2400,(i-y)/2400)}}let f=e.createBufferSource(),d=e.createGain();f.buffer=u,f.loop=!0,d.gain.value=.06,f.connect(d).connect(this.out),f.start(0,7*Math.random())}this.url&&!this.asked&&(this.asked=!0,fetch(this.url).then(vr).then(u=>this._cut(new Int16Array(u))).catch(()=>{}))}_cut(t){let e=1+2*t[0];for(let i=0;i<t[0];i++){let n=t[1+2*i],r=t[2+2*i],o=this.ctx.createBuffer(1,n,x_),a=o.getChannelData(0);for(let l=0;l<n;l++)a[l]=t[e+l]/32768;e+=n,this.clips.push({b:o,kind:Math.floor(r/2e3),loud:r%2e3/1e3})}}set(t){this.on=t,t?(this.start(),this.out&&this.out.gain.setTargetAtTime(.55,this.ctx.currentTime,.05)):this.out&&this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}clip(t,e,i,n=1,r=0){let o=this.ctx,a=this.clips.filter(u=>u.kind===t&&u!==this.last).sort((u,f)=>Math.abs(u.loud-e)-Math.abs(f.loud-e));if(!o||!this.on||!a.length)return!1;let l=this.last=a[Math.floor(Math.random()*Math.min(3,a.length))],c=o.createBufferSource(),h=o.createGain();return c.buffer=l.b,c.playbackRate.value=n*(.97+.06*Math.random()),h.gain.value=i,c.connect(h),h.connect(this.out),h.connect(this.wet),c.start(o.currentTime+r),!0}bubble(t,e=.1,i=.02*Math.random()){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i,o=Math.min(9e3,3.26/t),a=n.createOscillator(),l=n.createGain(),c=Math.min(.12,16/o);a.frequency.setValueAtTime(o,r),a.frequency.exponentialRampToValueAtTime(o*(1.08+.2*Math.random()),r+c),l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(e,r+Math.min(.003,1.5/o)),l.gain.exponentialRampToValueAtTime(1e-4,r+c),a.connect(l).connect(this.cup),a.start(r),a.stop(r+c+.02)}knock(t,e,i=0){let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i,o=(h,u,f)=>{let d=n.createOscillator(),v=n.createGain();d.frequency.value=h*(.98+.04*Math.random()),v.gain.setValueAtTime(0,r),v.gain.linearRampToValueAtTime(u*t,r+.0015),v.gain.exponentialRampToValueAtTime(1e-4,r+f),d.connect(v),v.connect(this.out),v.connect(this.wet),d.start(r),d.stop(r+f+.02)};o(e,.16,.1),o(2.13*e,.09,.055),o(3.7*e,.05,.035);let a=n.createBufferSource(),l=n.createBiquadFilter(),c=n.createGain();a.buffer=this.noise,l.type="lowpass",l.frequency.value=6*e,c.gain.setValueAtTime(.1*t,r),c.gain.exponentialRampToValueAtTime(1e-4,r+.012),a.connect(l).connect(c).connect(this.out),a.start(r,Math.random()),a.stop(r+.02)}clink(t,e,i=0){if(this.clip(0,t,.3*t,e?1.3:1.02,i))return;let n=this.ctx;if(!n||!this.on)return;let r=n.currentTime+i;(e?[2650,4310,6920]:[1780,3120,5240]).forEach((o,a)=>{let l=n.createOscillator(),c=n.createGain();l.frequency.value=o*(1+(Math.random()-.5)*.01),c.gain.setValueAtTime(t*[.05,.03,.015][a],r),c.gain.exponentialRampToValueAtTime(1e-5,r+[.3,.18,.09][a]*(e?1.8:1)),l.connect(c),c.connect(this.out),c.connect(this.wet),l.start(r),l.stop(r+.7)})}update(t,e,i){let n=this.ctx,r=t.events.splice(0),o=t.sung.splice(0);if(!n||!this.on)return;let a=n.currentTime,l=t.rod,c=l.in>.6?Math.hypot(l.vx,l.vz):0,h=(m,y,S)=>{m.g.gain.setTargetAtTime(y,a,.06),S&&m.fl.frequency.setTargetAtTime(S,a,.06)};this.air.frequency.setTargetAtTime(343/(4*(Math.max(.001,Be-t.level)+.61*Q.R)),a,.2);let u=t.liquid==="honey",f=!!t.hit&&!u,d=this.sway=(this.sway??.5)+((Math.random()<.5?0:1)-(this.sway??.5))*Math.min(1,e*3),v=Math.min(1,Math.max(0,(Math.hypot(l.x,l.z)/Q.R-.35)/.5)),g=Math.min(1,t.breakup||0),p=f?Math.min(1,(t.jug.flow||0)/8e-6):0;if(this.lap=(this.lap??.5)+(Math.random()-(this.lap??.5))*Math.min(1,e*12),h(this.swirl,u?0:Math.min(.046,c*c*.24)*(.3+.8*d+.9*v*(.4+1.2*this.lap))*(i?.8:1),(170+c*300)*(i?1.45:1)),this.across.gain.setTargetAtTime(i?9:5,a,.2),h(this.stream,p*(.03+.02*g)*(.7+.6*d),520+260*g),h(this.hiss,p*.004*(.6+.8*d)),!u){for(let m of o)if(m>8e-4||Math.random()<.15){let y=f?1+2.2*Math.random():1;this.bubble(m*y,Math.min(.05,.024*(m*1e3)**1.3),Math.random()*Math.min(.05,e))}}for(let[m,y,S]of r)if(m==="plip")u||this.bubble(.0011+5e-4*Math.min(4,y),S==="jug"?.018:.028);else if(m==="tap")this.clip(1,.6,S==="jug"?.05:.2,1.05)||this.bubble(.0024,.12);else if(m==="touch"&&a-(this.tc||0)>.09)this.clink(Math.min(1,.12+y*1.7),i),this.tc=a;else if(m==="ice"&&a-(this.ti||0)>.07){let x=Math.min(1,y*1.6);this.clip(0,.4*x,.2*x,(i&&S==="cup"?1.75:S==="ice"?2.1:1.5)*(.94+.12*Math.random()))||this.clink(.2*x,!0),this.ti=a}else if(m==="down")this.clink(.16,!1);else if(m==="laid")this.knock(.24,640),this.knock(.08,670,.056);else if(m==="stood"){let x=Math.random(),b=.8+.4*Math.min(1,y),M=.05+.04*x;this.knock((.75+.3*x)*b,190-25*b),this.clink(.05+.05*x,!0,.004),this.knock(.55*(1.3-x),205,M)}else m==="served"&&(this.clink(.42,i),this.clink(.2,i,.055),this.knock(.5,210))}};var Pt=s=>document.getElementById(s),mp="hsg-million-dollar-cup",ku=new URLSearchParams(location.search),y_=(()=>{try{return JSON.parse(localStorage.getItem(mp))||{}}catch{return{}}})(),he={q:"auto",sound:!0,liquid:"coffee",heat:"hot",cup:"ceramic",off:[],...y_},Un=()=>{try{localStorage.setItem(mp,JSON.stringify({v:1,...he}))}catch{}},tn=new Mc(qt.taps);tn.on=he.sound!==!1;var rs=!1,Io=!1,Cc=s=>{Pt("say").textContent="",requestAnimationFrame(()=>{Pt("say").textContent=s})},Lo=s=>{let t=Pt("hint");t.textContent=s||"",t.style.opacity=s?1:0},__={stir:"Drag across the drink to stir.",dip:"Press on the honey to dip the rod in. Let go to lift it out.",pour:"Press and hold over the drink to pour.",tap:"Tap the drink to let a drop fall."},fp=s=>__[s==="stir"&&he.liquid==="honey"?"dip":s],gt=window.app=new Sc(Pt("view"),qt,{onTier:(s,t)=>{for(let e of Pt("s-q").children)e.setAttribute("aria-pressed",e.dataset.v===(t?"auto":s));Pt("s-q").title=t?`Auto is using ${s}`:""},onState:s=>{if(s==="lost")return Ec("The graphics card stopped this page.",!0);if(s==="touch"&&tn.start(),s==="full")return Lo("The cup is full. Press Fresh cup to start again.");s==="use"&&!he.used?.includes(gt.tool)&&(he.used=[...he.used||[],gt.tool],setTimeout(()=>Lo(""),1600),Un())}}),No=(s,t)=>{for(let e of Pt(s).children)e.setAttribute("aria-pressed",e.dataset.v===t)};function Lr(s,t){gt.tool=s,document.querySelectorAll("[data-tool]").forEach(e=>{let i=e.dataset.tool===s;e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}),Lo(fp(s)),t||Cc(fp(s))}var vp=()=>[...document.querySelectorAll("[data-tool]")].filter(s=>!s.hidden);function Ir(s){let t=Pt("was"),e=Pt("view"),i=rs&&gt.running&&!gt.still&&!document.hidden;if(i){gt.stage.frame(0,!1);let n=Math.min(1,1600/e.width);t.width=Math.round(e.width*n),t.height=Math.round(e.height*n),t.getContext("2d").drawImage(e,0,0,t.width,t.height),t.style.transition="none",t.style.opacity=1,t.hidden=!1,clearTimeout(Ir.end)}s(),rs&&(gt.sim.events.push(["served",1]),i&&(requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition="",t.style.opacity=0})),Ir.end=setTimeout(()=>{t.hidden=!0,t.width=t.height=1},750)))}function Tc(s){he.liquid=s,Ir(()=>{gt.stage.setLiquid(s),gt.sim.setLiquid(s)}),No("s-liquid",s),Pt("t-pour").textContent={cream:"Espresso",honey:"Honey"}[s]||"Cream",Pt("t-stir").textContent=s==="honey"?"Dip":"Stir",Pt("f-heat").hidden=s!=="coffee",document.querySelectorAll("[data-tool]").forEach(t=>{t.hidden=!yc[s].includes(t.dataset.tool)}),Lr(yc[s].includes(gt.tool)?gt.tool:"stir",!0),Un()}function gp(s,t){if(!s||gt.stage.whole)return t();Lo("Getting it ready\u2026"),gt.stage.all.then(()=>{Lo(""),t()})}function Ac(s){let t=rs&&s!==he.heat;he.heat=s,t?gp(s!=="hot",()=>{he.heat===s&&Ir(()=>gt.sim.setHeat(s))}):gt.sim.setHeat(s),No("s-heat",s),t&&Cc(s==="hot"?"A fresh hot cup.":"A fresh chilled cup."),Un()}function Rc(s){he.cup=s,gp(s==="glass",()=>{he.cup===s&&Ir(()=>gt.stage.setCup(s))}),No("s-cup",s),Un()}function Fo(s,t){gt.setEffect(s,t);let e=Pt("fx-"+s);e&&(e.checked=t),he.off=Ls.map(i=>i[0]).filter(i=>!gt.stage.on[i]&&!(i==="wind"&&gt.still)),Un()}function xp(){Ir(()=>gt.sim.reset()),Cc("Fresh cup.")}function Pc(s,t=!!s&&Pt(s).hidden){for(let[e,i]of[["set","b-set"],["fx","b-fx"]]){let n=e===s&&t;Pt(e).hidden=!n,Pt(i).setAttribute("aria-expanded",n)}}function Ic(s){document.body.classList.toggle("photo",s),Pt("photo").hidden=!s,s?Pt("p-save").focus():Pt("b-photo").focus()}function yp(){return gt.stage.frame(0,!1),new Promise(s=>Pt("view").toBlob(s,"image/png"))}function Ec(s,t){let e=Pt("load");e.hidden=!1,e.classList.remove("gone"),Pt("msg").textContent=s,Pt("bar").hidden=!0;let i=Pt("go");i.hidden=!t,i.textContent="Reload",i.onclick=()=>location.reload()}Pt("b-fx").onclick=()=>Pc("fx");Pt("b-set").onclick=()=>Pc("set");Pt("b-photo").onclick=()=>{Pc(""),Ic(!0)};Pt("p-hide").onclick=()=>Ic(!1);Pt("p-save").onclick=async()=>{let s=await yp(),t=document.createElement("a");t.href=URL.createObjectURL(s),t.download="million-dollar-cup.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),Cc("Picture saved.")};Pt("b-fresh").onclick=xp;document.querySelector(".tools").onclick=s=>{let t=s.target.closest("[data-tool]");t&&Lr(t.dataset.tool)};document.querySelector(".tools").onkeydown=s=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key];if(!t)return;s.preventDefault(),s.stopPropagation();let e=vp(),i=e[(e.findIndex(n=>n.dataset.tool===gt.tool)+t+e.length)%e.length];Lr(i.dataset.tool),i.focus()};for(let[s,t]of[["s-liquid",Tc],["s-heat",Ac],["s-cup",Rc],["s-view",e=>gt.orbit.to(e,gt.still)],["s-q",e=>{he.q=e,gt.setTier(e),Un()}]])Pt(s).onclick=e=>{let i=e.target.closest("button");i&&t(i.dataset.v)};Pt("c-sound").onchange=s=>{he.sound=s.target.checked,tn.set(he.sound),Un()};Pt("c-flow").onchange=s=>{gt.stage.flowView=s.target.checked};var w_={light:"Light and shadow",surface:"Surfaces",motion:"Movement",camera:"Camera and film"};Pt("fxlist").innerHTML=Object.entries(w_).map(([s,t])=>`<h3>${t}</h3>`+Ls.filter(e=>e[2]===s).map(([e,i])=>`<label class="sw"><input type="checkbox" id="fx-${e}" checked><span>${i}</span></label>`).join("")).join("");Pt("fxlist").onchange=s=>Fo(s.target.id.slice(3),s.target.checked);Pt("fx-all").onclick=()=>Ls.forEach(([s])=>Fo(s,!0));Pt("fx-none").onclick=()=>Ls.forEach(([s])=>Fo(s,!1));addEventListener("keydown",s=>{if(!rs||s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){if(document.body.classList.contains("photo"))Ic(!1);else{let i=Pt("fx").hidden?Pt("set").hidden?"":"b-set":"b-fx";Pc(""),i&&Pt(i).focus()}return}let t=s.target;if(t!==document.body&&t!==Pt("view"))return;let e={ArrowLeft:[.09,0],ArrowRight:[-.09,0],ArrowUp:[0,.07],ArrowDown:[0,-.07]}[s.key];if(e)gt.orbit.turn(...e);else if(s.key==="+"||s.key==="=")gt.orbit.zoom(.9);else if(s.key==="-")gt.orbit.zoom(1.11);else if(/^[1-3]$/.test(s.key)){let i=vp()[s.key-1];i&&Lr(i.dataset.tool)}else if(s.key===" ")s.repeat||(tn.start(),gt.auto_(gt.tool,gt.tool==="pour"?2.2:2.6));else return;s.preventDefault()});document.addEventListener("visibilitychange",()=>{rs&&(document.hidden?(gt.stop(),tn.ctx?.suspend()):(gt.start(),tn.on&&tn.ctx?.resume()))});var dp=0;gt.after=s=>{tn.update(gt.sim,s,he.cup==="glass"),(dp+=s)>.5&&!Pt("set").hidden&&(dp=0,Pt("fps").textContent=`${Math.round(gt.fps)} fps`,Pt("temp").textContent=`${Math.round(gt.sim.heat.T)} \xB0C`)};function Ou(){rs||!Io||(rs=!0,tn.start(),Pt("load").classList.add("gone"),setTimeout(()=>{Pt("load").hidden=!0},gt.still?0:950),Pt("view").focus({preventScroll:!0}),gt.start(),Un())}Pt("go").onclick=Ou;var pp=0;gt.load(ku.get("q")||he.q,(s,t)=>{Pt("bar").value=Math.max(Pt("bar").value,s),t&&(pp||=performance.now(),performance.now()-pp>2500&&!Io&&(Pt("msg").textContent="Setting up your graphics card. Only the first visit takes this long."))},ku.has("whole")||he.cup==="glass"||he.heat!=="hot").then(()=>{Tc(he.liquid),Ac(he.heat),Rc(he.cup);for(let e of he.off||[])Fo(e,!1);if(gt.still){let e=Pt("fx-wind");e&&(e.checked=!1)}Pt("c-sound").checked=tn.on,Lr("stir",!0),No("s-view","hero");let s=gt.orbit.to.bind(gt.orbit);gt.orbit.to=(e,i)=>{s(e,i),No("s-view",e)},gt.stage.frame(1/60),Io=!0,Pt("bar").hidden=!0,Pt("msg").textContent="A cup of coffee you can stir, simulated live.";let t=Pt("go");t.hidden=!1,t.focus(),ku.has("autostart")&&Ou()}).catch(s=>{s.code==="float"?Ec("This device's graphics chip is missing a feature that the liquid needs (rendering to 32-bit textures)."):s.code==="webgl2"?Ec("This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."):(console.error(s),Ec("The scene did not load. Check your connection.",!0))});window.__game={isIdle:()=>Io&&gt.stage.whole,newGame:()=>(Ou(),!0),getState:()=>({ready:Io,started:rs,tool:gt.tool,tier:gt.stage?.tier,liquid:he.liquid,heat:he.heat,cup:he.cup,creamMl:gt.sim?.creamMl,time:gt.sim?.clock,tempC:gt.sim?.heat.T,activity:gt.sim?.activity,effects:{...gt.stage?.on},shaderError:gt.stage?.shaderError||null,settings:{...he}}),setState:s=>{s.settings&&("sound"in s.settings&&(he.sound=s.settings.sound,tn.set(he.sound),Pt("c-sound").checked=he.sound),s.settings.quality&&gt.setTier(s.settings.quality),Un()),s.liquid&&Tc(s.liquid),s.heat&&Ac(s.heat),s.cup&&Rc(s.cup)},act:(s,...t)=>({tool:Lr,liquid:Tc,heat:Ac,cup:Rc,effect:Fo,fresh:xp,photo:Ic,view:e=>gt.orbit.to(e,!0),use:(e,i)=>gt.auto_(e,i??2),stir:(e,i)=>gt.sim.stirTo(e,i),rest:()=>gt.sim.stirEnd(),pour:(e,i,n)=>gt.sim.pourAt(e,i,n),lose:()=>gt.stage.renderer.getContext().getExtension("WEBGL_lose_context").loseContext()})[s](...t),pause:()=>{gt.paused=!0},resume:()=>{gt.paused=!1},step:(s=60)=>{for(let t=0;t<s;t++)gt.sim.each=gt.keyStir,gt.sim.step(),gt.stage.time+=1/60;gt.stage.frame(0,!1)},shot:yp};
