/*! Million-Dollar Cup, MIT. Includes three.js, MIT, (c) 2010-2026 three.js authors. */
var Se={"linen-color":"assets/linen-color.494fe0ab.webp","linen-detail":"assets/linen-detail.26371fcd.webp","lm-objects":"assets/lm-objects.dfe6dd37.webp","lm-table-jug":"assets/lm-table-jug.bbaf5a59.webp","lm-table":"assets/lm-table.d08c652f.webp",mark:"assets/mark.9632692b.webp",photons:"assets/photons.50b7b847.webp","room-small":"assets/room-small.96dbc350.webp",room:"assets/room.08caf2dc.webp",scene:"assets/scene.2dad58ef.bin","walnut-color":"assets/walnut-color.5c902a8a.webp","walnut-detail":"assets/walnut-detail.689bec27.webp",range:{lm_table:1.0679,lm_table_jug:1.018,lm_objects:2.5398}};var Nh=0,Hl=1,Uh=2;var ar=1,Fh=2,Ps=3,Yi=0,Je=1,Ie=2,Pi=0,Is=1,Vl=2,Gl=3,Wl=4,_i=5;var Bi=100,Oh=101,Bh=102,zh=103,kh=104,Hh=200,ci=201,Vh=202,Gh=203,ql=204,Xn=205,Wh=206,qh=207,Xh=208,Yh=209,$h=210,Jh=211,Zh=212,Kh=213,jh=214,ta=0,ea=1,ia=2,vs=3,na=4,sa=5,ra=6,aa=7,Xl=0,Qh=1,tu=2,yi=0,Yl=1,$l=2,Jl=3,Zl=4,Kl=5,jl=6,Ql=7;var tc=300,Rn=301,Yn=302,$n=303,Ia=304,or=306,ln=1e3,ze=1001,oa=1002,ie=1003,eu=1004;var lr=1005;var he=1006,La=1007;var hi=1008;var ui=1009,ec=1010,ic=1011,Ls=1012,Da=1013,Si=1014,ge=1015,re=1016,Na=1017,Ua=1018,Ds=1020,nc=35902,sc=35899,rc=1021,ac=1022,we=1023,Vi=1026,Cn=1027,di=1028,Fa=1029,Pn=1030,Oa=1031;var Ba=1033,cr=33776,hr=33777,ur=33778,dr=33779,za=35840,ka=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,qa=37496,Xa=37488,Ya=37489,fr=37490,$a=37491,Ja=37808,Za=37809,Ka=37810,ja=37811,Qa=37812,to=37813,eo=37814,io=37815,no=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,pr=36285,mo=36286;var $s=2300,la=2301,jr=2302,Ll=2303,Dl=2400,Nl=2401,Ul=2402;var iu=3200;var go=0,nu=1,ke="",si="srgb",kn="srgb-linear",Js="linear",ce="srgb";var Qr=7680;var su=519,ru=512,au=513,ou=514,vo=515,lu=516,cu=517,xo=518,hu=519,uu=35044;var mr="300 es",Oi=2e3,xs=2001;function Ld(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function du(){let n=Zs("canvas");return n.style.display="block",n}var oh={},_s=null;function oc(...n){let t="THREE."+n.shift();_s?_s("log",t,...n):console.log(t,...n)}function fu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=fu(n);let t="THREE."+n.shift();if(_s)_s("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=fu(n);let t="THREE."+n.shift();if(_s)_s("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zn(...n){let t=n.join(" ");t in oh||(oh[t]=!0,Ut(...n))}function pu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mu={[ta]:ea,[ia]:ra,[na]:aa,[vs]:sa,[ea]:ta,[ra]:ia,[aa]:na,[sa]:vs},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,ca=180/Math.PI;function gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Nd(n,t){return(n%t+t)%t}function hl(n,t,e){return(1-e)*n+e*t}function Hs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Tt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*x;f<0&&(u=-u,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){let b=Math.acos(f),E=Math.sin(b);m=Math.sin(m*b)/E,o=Math.sin(o*b)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new C,lh=new Ri,zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],x=s[0],f=s[3],m=s[6],b=s[1],E=s[4],S=s[7],M=s[2],w=s[5],R=s[8];return r[0]=a*x+o*b+l*M,r[3]=a*f+o*E+l*w,r[6]=a*m+o*S+l*R,r[1]=c*x+h*b+d*M,r[4]=c*f+h*E+d*w,r[7]=c*m+h*S+d*R,r[2]=u*x+p*b+g*M,r[5]=u*f+p*E+g*w,r[8]=u*m+p*S+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new zt,ch=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let n={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ke?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kn]:{primaries:t,whitePoint:i,transfer:Js,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var Qt=Ud();function on(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var is,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{is===void 0&&(is=Zs("canvas")),is.width=t.width,is.height=t.height;let s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(on(e[i]/255)*255):e[i]=on(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Od=0,pl=new C,Xe=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ze,s=ze,r=he,a=hi,o=we,l=ui,c=n.DEFAULT_ANISOTROPY,h=ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=gr(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ln:t.x=t.x-Math.floor(t.x);break;case ze:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ln:t.y=t.y-Math.floor(t.y);break;case ze:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=tc;Xe.DEFAULT_ANISOTROPY=1;var _t=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(p+1)/2,M=(m+1)/2,w=(h+u)/4,R=(d+x)/4,_=(g+f)/4;return E>S&&E>M?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=R/i):S>M?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=_/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=R/r,s=_/r),this.set(i,s,r,e),this}let b=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:he,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _t(0,0,t,e),this.scissorTest=!1,this.viewport=new _t(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Xe(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:he,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends ua{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ks=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ie,this.minFilter=ie,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ss=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ie,this.minFilter=ie,this.wrapR=ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,p,g,x,f)}set(t,e,i,s,r,a,o,l,c,h,d,u,p,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,i){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),xn.crossVectors(i,pi),xn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),xn.crossVectors(i,pi)),xn.normalize(),Pr.crossVectors(pi,xn),s[0]=xn.x,s[4]=Pr.x,s[8]=pi.x,s[1]=xn.y,s[5]=Pr.y,s[9]=pi.y,s[2]=xn.z,s[6]=Pr.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],x=i[6],f=i[10],m=i[14],b=i[3],E=i[7],S=i[11],M=i[15],w=s[0],R=s[4],_=s[8],T=s[12],P=s[1],U=s[5],F=s[9],H=s[13],L=s[2],k=s[6],$=s[10],W=s[14],tt=s[3],q=s[7],K=s[11],et=s[15];return r[0]=a*w+o*P+l*L+c*tt,r[4]=a*R+o*U+l*k+c*q,r[8]=a*_+o*F+l*$+c*K,r[12]=a*T+o*H+l*W+c*et,r[1]=h*w+d*P+u*L+p*tt,r[5]=h*R+d*U+u*k+p*q,r[9]=h*_+d*F+u*$+p*K,r[13]=h*T+d*H+u*W+p*et,r[2]=g*w+x*P+f*L+m*tt,r[6]=g*R+x*U+f*k+m*q,r[10]=g*_+x*F+f*$+m*K,r[14]=g*T+x*H+f*W+m*et,r[3]=b*w+E*P+S*L+M*tt,r[7]=b*R+E*U+S*k+M*q,r[11]=b*_+E*F+S*$+M*K,r[15]=b*T+E*H+S*W+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15],b=l*p-c*u,E=o*p-c*d,S=o*u-l*d,M=a*p-c*h,w=a*u-l*h,R=a*d-o*h;return e*(x*b-f*E+m*S)-i*(g*b-f*M+m*w)+s*(g*E-x*M+m*R)-r*(g*S-x*w+f*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],b=e*o-i*a,E=e*l-s*a,S=e*c-r*a,M=i*l-s*o,w=i*c-r*o,R=s*c-r*l,_=h*x-d*g,T=h*f-u*g,P=h*m-p*g,U=d*f-u*x,F=d*m-p*x,H=u*m-p*f,L=b*H-E*F+S*U+M*P-w*T+R*_;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(o*H-l*F+c*U)*k,t[1]=(s*F-i*H-r*U)*k,t[2]=(x*R-f*w+m*M)*k,t[3]=(u*w-d*R-p*M)*k,t[4]=(l*P-a*H-c*T)*k,t[5]=(e*H-s*P+r*T)*k,t[6]=(f*S-g*R-m*E)*k,t[7]=(h*R-u*S+p*E)*k,t[8]=(a*F-o*P+c*_)*k,t[9]=(i*P-e*F-r*_)*k,t[10]=(g*w-x*S+m*b)*k,t[11]=(d*S-h*w-p*b)*k,t[12]=(o*T-a*U-l*_)*k,t[13]=(e*U-i*T+s*_)*k,t[14]=(x*E-g*M-f*b)*k,t[15]=(h*M-d*E+u*b)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,x=a*h,f=a*d,m=o*d,b=l*c,E=l*h,S=l*d,M=i.x,w=i.y,R=i.z;return s[0]=(1-(x+m))*M,s[1]=(p+S)*M,s[2]=(g-E)*M,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(u+m))*w,s[6]=(f+b)*w,s[7]=0,s[8]=(g+E)*R,s[9]=(f-b)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,d=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Oi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Oi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ns=new C,Ni=new kt,Bd=new C(0,0,0),zd=new C(1,1,1),xn=new C,Pr=new C,pi=new C,uh=new kt,dh=new Ri,cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,fh=new C,ss=new Ri,Qi=new kt,Ir=new C,Vs=new C,Hd=new C,Vd=new Ri,ph=new C(1,0,0),mh=new C(0,1,0),gh=new C(0,0,1),vh={type:"added"},Gd={type:"removed"},rs={type:"childadded",child:null},ml={type:"childremoved",child:null},ti=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new C,e=new cn,i=new Ri,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new zt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ir.copy(t):Ir.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Vs,Ir,this.up):Qi.lookAt(Ir,Vs,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Qi),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gd),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ti.DEFAULT_UP=new C(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=Nd(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Qt.workingToColorSpace(Qe.copy(this),t),Math.round(Zt(Qe.r*255,0,255))*65536+Math.round(Zt(Qe.g*255,0,255))*256+Math.round(Zt(Qe.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=si){Qt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Lr);let i=hl(_n.h,Lr.h,e),s=hl(_n.s,Lr.s,e),r=hl(_n.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new It;It.NAMES=gu;var Ci=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new C,tn=new C,vl=new C,en=new C,as=new C,os=new C,xh=new C,xl=new C,_l=new C,yl=new C,Sl=new _t,Ml=new _t,bl=new _t,bn=class n{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),tn.subVectors(i,e),vl.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(tn),l=Ui.dot(vl),c=tn.dot(tn),h=tn.dot(vl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,en.x),l.addScaledVector(a,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Sl.setScalar(0),Ml.setScalar(0),bl.setScalar(0),Sl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),tn.subVectors(t,e),Ui.cross(tn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Ui.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,i),os.subVectors(r,i),xl.subVectors(t,i);let l=as.dot(xl),c=os.dot(xl);if(l<=0&&c<=0)return e.copy(i);_l.subVectors(t,s);let h=as.dot(_l),d=os.dot(_l);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(as,a);yl.subVectors(t,r);let p=as.dot(yl),g=os.dot(yl);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(os,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return xh.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(xh,o);let m=1/(f+x+u);return a=x*m,o=u*m,e.copy(i).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Nr.subVectors(this.max,Gs),ls.subVectors(t.a,Gs),cs.subVectors(t.b,Gs),hs.subVectors(t.c,Gs),yn.subVectors(cs,ls),Sn.subVectors(hs,cs),Un.subVectors(ls,hs);let e=[0,-yn.z,yn.y,0,-Sn.z,Sn.y,0,-Un.z,Un.y,yn.z,0,-yn.x,Sn.z,0,-Sn.x,Un.z,0,-Un.x,-yn.y,yn.x,0,-Sn.y,Sn.x,0,-Un.y,Un.x,0];return!wl(e,ls,cs,hs,Nr)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,ls,cs,hs,Nr))?!1:(Ur.crossVectors(yn,Sn),e=[Ur.x,Ur.y,Ur.z],wl(e,ls,cs,hs,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nn=[new C,new C,new C,new C,new C,new C,new C,new C],Fi=new C,Dr=new Wi,ls=new C,cs=new C,hs=new C,yn=new C,Sn=new C,Un=new C,Gs=new C,Nr=new C,Ur=new C,Fn=new C;function wl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fn.fromArray(n,r);let o=s.x*Math.abs(Fn.x)+s.y*Math.abs(Fn.y)+s.z*Math.abs(Fn.z),l=t.dot(Fn),c=e.dot(Fn),h=i.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=qd();function qd(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Xd(n){Math.abs(n)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),n=Zt(n,-65504,65504),rn.floatView[0]=n;let t=rn.uint32View[0],e=t>>23&511;return rn.baseTable[e]+((t&8388607)>>rn.shiftTable[e])}function Yd(n){let t=n>>10;return rn.uint32View[0]=rn.mantissaTable[rn.offsetTable[t]+(n&1023)]+rn.exponentTable[t],rn.floatView[0]}var Hn=class{static toHalfFloat(t){return Xd(t)}static fromHalfFloat(t){return Yd(t)}},Oe=new C,Fr=new Tt,$d=0,me=class extends Gi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uu,this.updateRanges=[],this.gpuType=ge,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=li(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=li(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array),s=li(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=li(e,this.array),i=li(i,this.array),s=li(s,this.array),r=li(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var js=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qs=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jd=new Wi,Ws=new C,El=new C,gi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ws,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(El)),this.expandByPoint(Ws.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zd=0,Ai=new kt,Tl=new ti,us=new C,mi=new Wi,qs=new Wi,qe=new C,Ae=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(mi.min,qs.min),mi.expandByPoint(qe),qe.addVectors(mi.max,qs.max),mi.expandByPoint(qe)):(mi.expandByPoint(qs.min),mi.expandByPoint(qs.max))}mi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),qe.add(us)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new C,l[_]=new C;let c=new C,h=new C,d=new C,u=new Tt,p=new Tt,g=new Tt,x=new C,f=new C;function m(_,T,P){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,P),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,P),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(U),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(U),o[_].add(x),o[T].add(x),o[P].add(x),l[_].add(f),l[T].add(f),l[P].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let _=0,T=b.length;_<T;++_){let P=b[_],U=P.start,F=P.count;for(let H=U,L=U+F;H<L;H+=3)m(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let E=new C,S=new C,M=new C,w=new C;function R(_){M.fromBufferAttribute(s,_),w.copy(M);let T=o[_];E.copy(T),E.sub(M.multiplyScalar(M.dot(T))).normalize(),S.crossVectors(w,T);let U=S.dot(l[_])<0?-1:1;a.setXYZW(_,E.x,E.y,E.z,U)}for(let _=0,T=b.length;_<T;++_){let P=b[_],U=P.start,F=P.count;for(let H=U,L=U+F;H<L;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new me(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new C,Kd=new C,jd=new zt,ri=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Al.subVectors(i,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jd.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qd=0,hn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Is,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Xn,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var sn=new C,Rl=new C,Or=new C,Br=new C,ws=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rl.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),l=-Br.dot(Or),c=Br.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rl).addScaledVector(Or,u),p}intersectSphere(t,e){if(t.radius<0)return null;sn.subVectors(t.center,this.origin);let i=sn.dot(this.direction),s=sn.dot(sn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,x=e.y-a.y,f=e.z-a.z,m=i.x-a.x,b=i.y-a.y,E=i.z-a.z,S=Math.abs(l),M=Math.abs(c),w=Math.abs(h),R,_,T,P,U,F,H,L,k,$,W,tt;if(S>=M&&S>=w?(T=l,F=d,k=g,tt=m,l>=0?(R=c,_=h,P=u,U=p,H=x,L=f,$=b,W=E):(R=h,_=c,P=p,U=u,H=f,L=x,$=E,W=b)):M>=w?(T=c,F=u,k=x,tt=b,c>=0?(R=h,_=l,P=p,U=d,H=f,L=g,$=E,W=m):(R=l,_=h,P=d,U=p,H=g,L=f,$=m,W=E)):(T=h,F=p,k=f,tt=E,h>=0?(R=l,_=c,P=d,U=u,H=g,L=x,$=m,W=b):(R=c,_=l,P=u,U=d,H=x,L=g,$=b,W=m)),T===0)return null;let q=R/T,K=_/T,et=1/T,Ct=P-q*F,wt=U-K*F,ue=H-q*k,qt=L-K*k,Kt=$-q*tt,X=W-K*tt,Q=Kt*qt-X*ue,gt=Ct*X-wt*Kt,Bt=ue*wt-qt*Ct;if(s){if(Q<0||gt<0||Bt<0)return null}else if((Q<0||gt<0||Bt<0)&&(Q>0||gt>0||Bt>0))return null;let vt=Q+gt+Bt;if(vt===0)return null;let Xt=et*(Q*F+gt*k+Bt*tt);return(vt>0?Xt<0:Xt>0)?null:this.at(Xt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_h=new kt,On=new ws,zr=new gi,yh=new C,kr=new C,Hr=new C,Vr=new C,Cl=new C,Gr=new C,Sh=new C,Wr=new C,ae=class extends ti{constructor(t=new Ae,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Cl.fromBufferAttribute(d,t),a?Gr.addScaledVector(Cl,h):Gr.addScaledVector(Cl.sub(e),h))}e.add(Gr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(r),On.copy(t.ray).recast(t.near),!(zr.containsPoint(On.origin)===!1&&(On.intersectSphere(zr,yh)===null||On.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),On.copy(t.ray).applyMatrix4(_h),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=a[f.materialIndex],b=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=b,M=E;S<M;S+=3){let w=o.getX(S),R=o.getX(S+1),_=o.getX(S+2);s=qr(this,m,t,i,c,h,d,w,R,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let b=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);s=qr(this,a,t,i,c,h,d,b,E,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],m=a[f.materialIndex],b=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=b,M=E;S<M;S+=3){let w=S,R=S+1,_=S+2;s=qr(this,m,t,i,c,h,d,w,R,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){let b=f,E=f+1,S=f+2;s=qr(this,a,t,i,c,h,d,b,E,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function tf(n,t,e,i,s,r,a,o){let l;if(t.side===Je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:n}}function qr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,kr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Vr);let h=tf(n,t,e,i,kr,Hr,Vr,Sh);if(h){let d=new C;bn.getBarycoord(Sh,kr,Hr,Vr,d),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,d,new Tt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new Tt)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};bn.getNormal(kr,Hr,Vr,u.normal),h.face=u,h.barycoord=d}return h}var vi=class extends Xe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ie,h=ie,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new kt,Mh=new kt,Xr=[],bh=new Wi,ef=new kt,Xs=new ae,Ys=new gi,wn=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ef)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),bh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),Ys.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(i),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Mh.multiplyMatrices(i,ds),Xs.matrixWorld=Mh,Xs.raycast(t,Xr);for(let a=0,o=Xr.length;a<o;a++){let l=Xr[a];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,di,ge));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bn=new gi,nf=new Tt(.5,.5),Yr=new C,Es=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],x=r[9],f=r[10],m=r[11],b=r[12],E=r[13],S=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,m-g,M-b).normalize(),s[1].setComponents(c+a,p+h,m+g,M+b).normalize(),s[2].setComponents(c+o,p+d,m+x,M+E).normalize(),s[3].setComponents(c-o,p-d,m-x,M-E).normalize(),i)s[4].setComponents(l,u,f,S).normalize(),s[5].setComponents(c-l,p-u,m-f,M-S).normalize();else if(s[4].setComponents(c-l,p-u,m-f,M-S).normalize(),e===Oi)s[5].setComponents(c+l,p+u,m+f,M+S).normalize();else if(e===xs)s[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){Bn.center.set(0,0,0);let e=nf.distanceTo(t.center);return Bn.radius=.7071067811865476+e,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wh=new kt,Fl=new ws,$r=new gi,Jr=new C,Gn=class extends ti{constructor(t=new Ae,e=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;wh.copy(s).invert(),Fl.copy(t.ray).applyMatrix4(wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let f=c.getX(g);Jr.fromBufferAttribute(d,f),Eh(Jr,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,x=p;g<x;g++)Jr.fromBufferAttribute(d,g),Eh(Jr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eh(n,t,e,i,s,r,a){let o=Fl.distanceSqToPoint(n);if(o<e){let l=new C;Fl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends Xe{constructor(t=[],e=Rn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var qi=class extends Xe{constructor(t,e,i=Si,s,r,a,o=ie,l=ie,c,h=Vi,d=1){if(h!==Vi&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends qi{constructor(t,e=Si,i=Rn,s,r,a=ie,o=ie,l,c=Vi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ts=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2));function g(x,f,m,b,E,S,M,w,R,_,T){let P=S/R,U=M/_,F=S/2,H=M/2,L=w/2,k=R+1,$=_+1,W=0,tt=0,q=new C;for(let K=0;K<$;K++){let et=K*U-H;for(let Ct=0;Ct<k;Ct++){let wt=Ct*P-F;q[x]=wt*b,q[f]=et*E,q[m]=L,c.push(q.x,q.y,q.z),q[x]=0,q[f]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ct/R),d.push(1-K/_),W+=1}}for(let K=0;K<_;K++)for(let et=0;et<R;et++){let Ct=u+et+k*K,wt=u+et+k*(K+1),ue=u+(et+1)+k*(K+1),qt=u+(et+1)+k*K;l.push(Ct,wt,qt),l.push(wt,ue,qt),tt+=6}o.addGroup(p,tt,T),p+=tt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wn=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let b=m*u-a;for(let E=0;E<c;E++){let S=E*d-r;g.push(S,-b,0),x.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let E=b+c*m,S=b+c*(m+1),M=b+1+c*(m+1),w=b+1+c*m;p.push(E,S,w),p.push(S,M,w)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var As=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,p=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let b=[],E=m/i,S=a+E*o,M=t*Math.cos(S),w=Math.sqrt(t*t-M*M),R=0;m===0&&a===0?R=.5/e:m===i&&l===Math.PI&&(R=-.5/e);for(let _=0;_<=e;_++){let T=_/e,P=s+T*r;d.x=-w*Math.cos(P),d.y=M,d.z=w*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(T+R,1-E),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let E=h[m][b+1],S=h[m][b],M=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&p.push(E,S,w),(m!==i-1||l<Math.PI)&&p.push(S,M,w)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Jn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Th(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Jn(n[e]);for(let s in i)t[s]=i[s]}return t}function Th(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var vu={clone:Jn,merge:ei},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rs=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pa=class extends hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ir=class extends pa{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ma=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var En=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},va=class extends En{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,o=2*e-i;break;case Ul:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:a=t,l=2*i-e;break;case Ul:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,f=x*g,m=-u*f+2*u*x-u*g,b=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-p)*f+(1.5+p)*x+.5*g,S=p*f-p*x;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+b*a[c+M]+E*a[l+M]+S*a[d+M];return r}},xa=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_a=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends En{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let x=a[c+g],f=a[l+g],m=p*u+g*2,b=d[m],E=d[m+1],S=t*u+g*2,M=h[S],w=h[S+1],R=lf(i,e,b,M,s);r[g]=xu(R,x,E,w,f)}return r}};function xu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function of(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function lf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=of(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pl(t.settings)&&(i.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case jr:e=this.InterpolantFactoryMethodSmooth;break;case Ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return jr;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pl(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=la;var Tn=class extends xi{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=$s;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Sa.prototype.ValueTypeName="color";var Ma=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Ma.prototype.ValueTypeName="number";var ba=class extends En{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends xi{constructor(t,e,i){super(t,e,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=$s;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};wa.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Ea,Ta=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends ti{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Il=new kt,Rh=new C,Ch=new C,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zr=new C,Kr=new Ri,Hi=new C,qn=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Kr,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zr,Kr,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mn=new C,Ph=new Tt,Ih=new Tt,$e=class extends qn{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Ih),e.subVectors(Ih,Ph)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xi=class extends qn{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends Ra{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ps=-90,ms=1,Ca=class extends ti{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new $e(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new $e(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new $e(ps,ms,t,e);o.layers=this.layers,this.add(o);let l=new $e(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new $e(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Pa=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var cc="\\[\\]\\.:\\/",cf=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",hf="[^"+cc.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",hc),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Bl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);var Lh=new kt,rr=class{constructor(t,e,i=0,s=1/0){this.ray=new ws(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(t,e=!0,i=[]){return zl(t,this,i,e),i.sort(Dh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zl(t[s],this,i,e);return i.sort(Dh),i}};function Dh(n,t){return n.distance-t.distance}function zl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zl(r[a],t,e,!0)}}var kl=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function uc(n,t,e,i){let s=vf(i);switch(e){case rc:return n*t;case di:return n*t/s.components*s.byteLength;case Fa:return n*t/s.components*s.byteLength;case Pn:return n*t*2/s.components*s.byteLength;case Oa:return n*t*2/s.components*s.byteLength;case ac:return n*t*3/s.components*s.byteLength;case we:return n*t*4/s.components*s.byteLength;case Ba:return n*t*4/s.components*s.byteLength;case cr:case hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(n,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(n,8)*Math.max(t,8)/2;case Ga:case Wa:case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case fr:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pr:case mo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vf(n){switch(n){case ui:case ec:return{byteLength:1,components:1};case Ls:case ic:case re:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case Si:case Da:case ge:return{byteLength:4,components:1};case nc:case sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Hu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _f(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,_p=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:yf,alphahash_pars_fragment:Sf,alphamap_fragment:Mf,alphamap_pars_fragment:bf,alphatest_fragment:wf,alphatest_pars_fragment:Ef,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:Pf,beginnormal_vertex:If,bsdfs:Lf,iridescence_fragment:Df,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Xf,displacementmap_vertex:Yf,emissivemap_fragment:$f,emissivemap_pars_fragment:Jf,colorspace_fragment:Zf,colorspace_pars_fragment:Kf,envmap_fragment:jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:np,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:vp,lights_physical_pars_fragment:xp,lights_fragment_begin:_p,lights_fragment_maps:yp,lights_fragment_end:Sp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Np,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Hp,normal_vertex:Vp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:Yp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:Zp,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:n0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:v0,uv_vertex:x0,worldpos_vertex:_0,background_vert:y0,background_frag:S0,backgroundCube_vert:M0,backgroundCube_frag:b0,cube_vert:w0,cube_frag:E0,depth_vert:T0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:P0,equirect_frag:I0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:N0,meshbasic_frag:U0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:B0,meshmatcap_frag:z0,meshnormal_vert:k0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:$0,points_frag:J0,shadow_vert:Z0,shadow_frag:K0,sprite_vert:j0,sprite_frag:Q0},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ji={basic:{uniforms:ei([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ei([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ei([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ei([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ei([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ei([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ei([ut.points,ut.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ei([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ei([ut.common,ut.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ei([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ei([ut.sprite,ut.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ei([ut.common,ut.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ei([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Ji.physical={uniforms:ei([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var _o={r:0,b:0,g:0},tm=new kt,Vu=new zt;Vu.set(-1,0,0,0,1,0,0,0,1);function em(n,t,e,i,s,r){let a=new It(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let S=b.backgroundBlurriness>0;E=t.get(E,S)}return E}function g(b){let E=!1,S=p(b);S===null?f(a,o):S&&S.isColor&&(f(S,1),E=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,E){let S=p(E);S&&(S.isCubeTexture||S.mapping===or)?(c===void 0&&(c=new ae(new Ts(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Jn(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=Qt.getTransfer(S.colorSpace)!==ce,(h!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ae(new Wn(2,2),new fe({name:"BackgroundMaterial",uniforms:Jn(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(S.colorSpace)!==ce,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,E){b.getRGB(_o,lc(n)),e.buffers.color.setClear(_o.r,_o.g,_o.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:g,addToRenderList:x,dispose:m}}function im(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,F,H,L,k){let $=!1,W=d(U,L,H,F);r!==W&&(r=W,c(r.object)),$=p(U,L,H,k),$&&g(U,L,H,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(U,F,H,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,F,H,L){let k=L.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let W=U.isInstancedMesh===!0?U.id:0,tt=$[W];tt===void 0&&(tt={},$[W]=tt);let q=tt[H.id];q===void 0&&(q={},tt[H.id]=q);let K=q[k];return K===void 0&&(K=u(l()),q[k]=K),K}function u(U){let F=[],H=[],L=[];for(let k=0;k<e;k++)F[k]=0,H[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:L,object:U,attributes:{},index:null}}function p(U,F,H,L){let k=r.attributes,$=F.attributes,W=0,tt=H.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=k[q],Ct=$[q];if(Ct===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),et===void 0||et.attribute!==Ct||Ct&&et.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function g(U,F,H,L){let k={},$=F.attributes,W=0,tt=H.getAttributes();for(let q in tt)if(tt[q].location>=0){let et=$[q];et===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(et=U.instanceColor));let Ct={};Ct.attribute=et,et&&et.data&&(Ct.data=et.data),k[q]=Ct,W++}r.attributes=k,r.attributesNum=W,r.index=L}function x(){let U=r.newAttributes;for(let F=0,H=U.length;F<H;F++)U[F]=0}function f(U){m(U,0)}function m(U,F){let H=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;H[U]=1,L[U]===0&&(n.enableVertexAttribArray(U),L[U]=1),k[U]!==F&&(n.vertexAttribDivisor(U,F),k[U]=F)}function b(){let U=r.newAttributes,F=r.enabledAttributes;for(let H=0,L=F.length;H<L;H++)F[H]!==U[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function E(U,F,H,L,k,$,W){W===!0?n.vertexAttribIPointer(U,F,H,k,$):n.vertexAttribPointer(U,F,H,L,k,$)}function S(U,F,H,L){x();let k=L.attributes,$=H.getAttributes(),W=F.defaultAttributeValues;for(let tt in $){let q=$[tt];if(q.location>=0){let K=k[tt];if(K===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let et=K.normalized,Ct=K.itemSize,wt=t.get(K);if(wt===void 0)continue;let ue=wt.buffer,qt=wt.type,Kt=wt.bytesPerElement,X=qt===n.INT||qt===n.UNSIGNED_INT||K.gpuType===Da;if(K.isInterleavedBufferAttribute){let Q=K.data,gt=Q.stride,Bt=K.offset;if(Q.isInstancedInterleavedBuffer){for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt,Q.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<q.locationSize;vt++)f(q.location+vt);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let vt=0;vt<q.locationSize;vt++)E(q.location+vt,Ct/q.locationSize,qt,et,gt*Kt,(Bt+Ct/q.locationSize*vt)*Kt,X)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q,K.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<q.locationSize;Q++)f(q.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Q=0;Q<q.locationSize;Q++)E(q.location+Q,Ct/q.locationSize,qt,et,Ct*Kt,Ct/q.locationSize*Q*Kt,X)}}else if(W!==void 0){let et=W[tt];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(q.location,et);break;case 3:n.vertexAttrib3fv(q.location,et);break;case 4:n.vertexAttrib4fv(q.location,et);break;default:n.vertexAttrib1fv(q.location,et)}}}}b()}function M(){T();for(let U in i){let F=i[U];for(let H in F){let L=F[H];for(let k in L){let $=L[k];for(let W in $)h($[W].object),delete $[W];delete L[k]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let F=i[U.id];for(let H in F){let L=F[H];for(let k in L){let $=L[k];for(let W in $)h($[W].object),delete $[W];delete L[k]}}delete i[U.id]}function R(U){for(let F in i){let H=i[F];for(let L in H){let k=H[L];if(k[U.id]===void 0)continue;let $=k[U.id];for(let W in $)h($[W].object),delete $[W];delete k[U.id]}}}function _(U){for(let F in i){let H=i[F],L=U.isInstancedMesh===!0?U.id:0,k=H[L];if(k!==void 0){for(let $ in k){let W=k[$];for(let tt in W)h(W[tt].object),delete W[tt];delete k[$]}delete H[L],Object.keys(H).length===0&&delete i[F]}}}function T(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function nm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==we&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let _=R===re&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ui&&R!==ge&&!_&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:M,samples:w}}function rm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ri,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let b=r?0:i,E=b*4,S=m.clippingState||null;l.value=S,S=h(g,u,E,p);for(let M=0;M!==E;++M)S[M]=e[M];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=p+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,S=p;E!==x;++E,S+=4)a.copy(d[E]).applyMatrix4(b,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Us=4,am=6,om=20,lm=256,vr=new Xi,yu=new It,dc=null,fc=0,pc=0,mc=!1,cm=new C,Zn=new C,Os=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=cm}=r;dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,Ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rn||t.mapping===Yn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:he,minFilter:he,generateMipmaps:!1,type:re,format:we,colorSpace:kn,depthBuffer:!1},s=Su(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hm(r)),this._blurMaterial=dm(r,t,e),this._ggxMaterial=um(r,t,e)}return s}_compileMaterial(t){let e=new ae(new Ae,t);this._renderer.compile(e,vr)}_sceneToCubeUV(t,e,i,s,r){let l=new $e(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(yu),d.toneMapping=yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ae(new Ts,new Vn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,f=x.material,m=!1,b=t.background;b?b.isColor&&(f.color.copy(b),t.background=null,m=!0):(f.color.copy(yu),m=!0);for(let E=0;E<6;E++){let S=E%3;S===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):S===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let M=this._cubeSize;Ns(s,S*M,E>2?M:0,M,M),d.setRenderTarget(s),m&&d.render(x,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rn||t.mapping===Yn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ns(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,vr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,p=d*u,{_lodMax:g}=this,x=this._sizeLods[i],f=3*x*(i>g-Us?i-g+Us:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,Ns(r,f,m,3*x,2*x),s.setRenderTarget(r),s.render(o,vr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Ns(t,f,m,3*x,2*x),s.setRenderTarget(t),s.render(o,vr)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Us?s-this._lodMax+Us:0),u=4*(this._cubeSize-h);Ns(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,vr)}};function hm(n){let t=[],e=[],i=n,s=n-Us+1+am;for(let r=0;r<s;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,g=new Float32Array(p*u*d),x=new Float32Array(p*u*d);for(let m=0;m<d;m++){let b=m%3*2/3-1,E=m>2?0:-1,S=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];g.set(S,p*u*m);for(let M=0;M<u;M++){let w=h[M*2]*2-1,R=h[M*2+1]*2-1;m===0?Zn.set(1,R,w):m===1?Zn.set(-w,1,-R):m===2?Zn.set(-w,R,1):m===3?Zn.set(-1,R,-w):m===4?Zn.set(-w,-1,R):Zn.set(w,R,-1),Zn.toArray(x,(m*u+M)*p)}}let f=new Ae;f.setAttribute("position",new me(g,p)),f.setAttribute("outputDirection",new me(x,p)),e.push(new ae(f,null)),i>Us&&i--}return{lodMeshes:e,sizeLods:t}}function Su(n,t,e){let i=new Pe(n,t,e);return i.texture.mapping=or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ns(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function um(n,t,e){return new fe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function dm(n,t,e){return new fe({name:"SphericalGaussianBlur",defines:{SAMPLES:om,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Mu(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function bu(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function bo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var So=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Pi});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=he),new Ca(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}};function fm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===$n||p===Ia)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new So(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,g=p===$n||p===Ia,x=p===Rn||p===Yn;if(g||x){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Os(n)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let b=u.image;return g&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new Os(n)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===$n?u.mapping=Rn:p===Ia&&(u.mapping=Yn),u}function l(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function pm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zn("WebGLRenderer: "+i+" extension not supported."),s}}}function mm(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(p!==null){let b=p.array;x=p.version;for(let E=0,S=b.length;E<S;E+=3){let M=b[E+0],w=b[E+1],R=b[E+2];u.push(M,w,w,R,R,M)}}else{let b=g.array;x=g.version;for(let E=0,S=b.length/3-1;E<S;E+=3){let M=E+0,w=E+1,R=E+2;u.push(M,w,w,R,R,M)}}let f=new(g.count>=65535?Qs:js)(u,1);f.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,f)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function gm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xm(n,t,e){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let T=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,M=1;S>t.maxTextureSize&&(M=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*M*4*d),R=new Ks(w,S,M,d);R.type=ge,R.needsUpdate=!0;let _=E*4;for(let P=0;P<d;P++){let U=f[P],F=m[P],H=b[P],L=S*M*4*P;for(let k=0;k<U.count;k++){let $=k*_;p===!0&&(s.fromBufferAttribute(U,k),w[L+$+0]=s.x,w[L+$+1]=s.y,w[L+$+2]=s.z,w[L+$+3]=0),g===!0&&(s.fromBufferAttribute(F,k),w[L+$+4]=s.x,w[L+$+5]=s.y,w[L+$+6]=s.z,w[L+$+7]=0),x===!0&&(s.fromBufferAttribute(H,k),w[L+$+8]=s.x,w[L+$+9]=s.y,w[L+$+10]=s.z,w[L+$+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Tt(S,M)},i.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _m(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ym={[Yl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function Sm(n,t,e,i,s,r){let a=new Pe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ae;c.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new De([0,2,0,0,2,0],2));let h=new Rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(c,h),u=new Xi(-1,1,1,-1,0,1),p=null,g=null,x=!1,f,m=null,b=[],E=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(S,M)}},this.setEffects=function(S){b=S,E=b.length>0&&b[0].isRenderPass===!0;let M=a.width,w=a.height;b.length>0&&o===null&&(o=new Pe(M,w,{type:re,depthBuffer:!1,stencilBuffer:!1}),l=new Pe(M,w,{type:re,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<b.length;R++){let _=b[R];_.setSize&&_.setSize(M,w)}},this.begin=function(S,M){if(x||S.toneMapping===yi&&b.length===0)return!1;if(m=M,M!==null){let w=M.width,R=M.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return E===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return E},this.end=function(S,M){S.toneMapping=f,x=!0;let w=a,R=o;for(let _=0;_<b.length;_++){let T=b[_];T.enabled!==!1&&(T.render(S,R,w,M),T.needsSwap!==!1&&(w=R,R=R===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,h.defines={},Qt.getTransfer(p)===ce&&(h.defines.SRGB_TRANSFER="");let _=ym[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(m),S.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Gu=new Xe,xc=new qi(1,1),Wu=new Ks,qu=new Ss,Xu=new tr,wu=[],Eu=[],Tu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function Bs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Mm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function Em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function Tm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),Ve(e,i)}}function Am(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Au.set(i),n.uniformMatrix3fv(this.addr,!1,Au),Ve(e,i)}}function Rm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Tu.set(i),n.uniformMatrix4fv(this.addr,!1,Tu),Ve(e,i)}}function Cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function Lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function Fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Om(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xc.compareFunction=e.isReversedDepthBuffer()?xo:vo,r=xc):r=Gu,e.setTexture2D(t||r,s)}function Bm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qu,s)}function zm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xu,s)}function km(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wu,s)}function Hm(n){switch(n){case 5126:return Mm;case 35664:return bm;case 35665:return wm;case 35666:return Em;case 35674:return Tm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Nm;case 36295:return Um;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return km}}function Vm(n,t){n.uniform1fv(this.addr,t)}function Gm(n,t){let e=Bs(t,this.size,2);n.uniform2fv(this.addr,e)}function Wm(n,t){let e=Bs(t,this.size,3);n.uniform3fv(this.addr,e)}function qm(n,t){let e=Bs(t,this.size,4);n.uniform4fv(this.addr,e)}function Xm(n,t){let e=Bs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ym(n,t){let e=Bs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $m(n,t){let e=Bs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Jm(n,t){n.uniform1iv(this.addr,t)}function Zm(n,t){n.uniform2iv(this.addr,t)}function Km(n,t){n.uniform3iv(this.addr,t)}function jm(n,t){n.uniform4iv(this.addr,t)}function Qm(n,t){n.uniform1uiv(this.addr,t)}function tg(n,t){n.uniform2uiv(this.addr,t)}function eg(n,t){n.uniform3uiv(this.addr,t)}function ig(n,t){n.uniform4uiv(this.addr,t)}function ng(n,t,e){let i=this.cache,s=t.length,r=wo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xc:a=Gu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sg(n,t,e){let i=this.cache,s=t.length,r=wo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qu,r[a])}function rg(n,t,e){let i=this.cache,s=t.length,r=wo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Xu,r[a])}function ag(n,t,e){let i=this.cache,s=t.length,r=wo(e,s);He(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function og(n){switch(n){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return qm;case 35674:return Xm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Qm;case 36294:return tg;case 36295:return eg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}var _c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hm(e.type)}},yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Cu(n,t){n.seq.push(t),n.map[t.id]=t}function lg(n,t,e){let i=n.name,s=i.length;for(gc.lastIndex=0;;){let r=gc.exec(i),a=gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new _c(o,n,t):new yc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Sc(o),Cu(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cg=37297,hg=0;function ug(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Iu=new zt;function dg(n){Qt._getMatrix(Iu,Qt.workingColorSpace,n);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case Js:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ug(n.getShaderSource(t),o)}else return r}function fg(n,t){let e=dg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var pg={[Yl]:"Linear",[$l]:"Reinhard",[Jl]:"Cineon",[Zl]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function mg(n,t){let e=pg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new C;function gg(){Qt.getLuminanceCoefficients(yo);let n=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function xg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _g(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function _r(n){return n!==""}function Du(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(yg,Mg)}var Sg=new Map;function Mg(n,t){let e=Gt[t];if(e===void 0){let i=Sg.get(t);if(i!==void 0)e=Gt[i],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Mc(e)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(bg,wg)}function wg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Eg={[ar]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Tg(n){return Eg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ag={[Rn]:"ENVMAP_TYPE_CUBE",[Yn]:"ENVMAP_TYPE_CUBE",[or]:"ENVMAP_TYPE_CUBE_UV"};function Rg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ag[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Cg={[Yn]:"ENVMAP_MODE_REFRACTION"};function Pg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Lg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[n.combine]||"ENVMAP_BLENDING_NONE"}function Dg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ng(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tg(e),c=Rg(e),h=Pg(e),d=Lg(e),u=Dg(e),p=vg(e),g=xg(r),x=s.createProgram(),f,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(f=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==yi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=Mc(a),a=Du(a,e),a=Nu(a,e),o=Mc(o),o=Du(o,e),o=Nu(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===mr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=b+f+a,S=b+m+o,M=Pu(s,s.VERTEX_SHADER,E),w=Pu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(U){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",k=F.trim(),$=H.trim(),W=L.trim(),tt=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let K=Lu(s,M,"vertex"),et=Lu(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+K+`
`+et)}else k!==""?Ut("WebGLProgram: Program Info Log:",k):($===""||W==="")&&(q=!1);q&&(U.diagnostics={runnable:tt,programLog:k,vertexShader:{log:$,prefix:f},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(w),_=new Fs(s,x),T=_g(s,x)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,cg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Ug=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=Ug++,this.code=t,this.usedTimes=0}};function Fg(n){return n===Pn||n===fr||n===pr}function Og(n,t,e,i,s,r){let a=new Ms,o=new bc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,P,U,F,H){let L=U.fog,k=F.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,tt=t.get(_.envMap||$,W),q=tt&&tt.mapping===or?tt.image.height:null,K=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ct=et!==void 0?et.length:0,wt=0;k.morphAttributes.position!==void 0&&(wt=1),k.morphAttributes.normal!==void 0&&(wt=2),k.morphAttributes.color!==void 0&&(wt=3);let ue,qt,Kt,X;if(K){let _e=Ji[K];ue=_e.vertexShader,qt=_e.fragmentShader}else{ue=_.vertexShader,qt=_.fragmentShader;let _e=o.getVertexShaderStage(_),oe=o.getFragmentShaderStage(_);o.update(_,_e,oe),Kt=_e.id,X=oe.id}let Q=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Xt=!!_.map,Be=!!_.matcap,$t=!!tt,se=!!_.aoMap,xe=!!_.lightMap,jt=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,We=!!_.displacementMap,oi=!!_.emissiveMap,Ce=!!_.metalnessMap,Ue=!!_.roughnessMap,N=_.anisotropy>0,Ze=_.clearcoat>0,de=_.dispersion>0,A=_.retroreflectivity>0,v=_.iridescence>0,O=_.sheen>0,V=_.transmission>0,Y=N&&!!_.anisotropyMap,nt=Ze&&!!_.clearcoatMap,st=Ze&&!!_.clearcoatNormalMap,J=Ze&&!!_.clearcoatRoughnessMap,j=v&&!!_.iridescenceMap,rt=v&&!!_.iridescenceThicknessMap,At=O&&!!_.sheenColorMap,ht=O&&!!_.sheenRoughnessMap,at=!!_.specularMap,Rt=!!_.specularColorMap,Dt=!!_.specularIntensityMap,Vt=V&&!!_.transmissionMap,D=V&&!!_.thicknessMap,ot=!!_.gradientMap,Z=!!_.alphaMap,lt=_.alphaTest>0,pt=!!_.alphaHash,it=!!_.extensions,Pt=yi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let bt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:qt,defines:_.defines,customVertexShaderID:Kt,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Be,envMap:$t,envMapMode:$t&&tt.mapping,envMapCubeUVHeight:q,aoMap:se,lightMap:xe,bumpMap:jt,normalMap:Te,displacementMap:We,emissiveMap:oi,normalMapObjectSpace:Te&&_.normalMapType===nu,normalMapTangentSpace:Te&&_.normalMapType===go,packedNormalMap:Te&&_.normalMapType===go&&Fg(_.normalMap.format),metalnessMap:Ce,roughnessMap:Ue,anisotropy:N,anisotropyMap:Y,clearcoat:Ze,clearcoatMap:nt,clearcoatNormalMap:st,clearcoatRoughnessMap:J,dispersion:de,retroreflection:A,iridescence:v,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:O,sheenColorMap:At,sheenRoughnessMap:ht,specularMap:at,specularColorMap:Rt,specularIntensityMap:Dt,transmission:V,transmissionMap:Vt,thicknessMap:D,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:lt,alphaHash:pt,combine:_.combine,mapUv:Xt&&g(_.map.channel),aoMapUv:se&&g(_.aoMap.channel),lightMapUv:xe&&g(_.lightMap.channel),bumpMapUv:jt&&g(_.bumpMap.channel),normalMapUv:Te&&g(_.normalMap.channel),displacementMapUv:We&&g(_.displacementMap.channel),emissiveMapUv:oi&&g(_.emissiveMap.channel),metalnessMapUv:Ce&&g(_.metalnessMap.channel),roughnessMapUv:Ue&&g(_.roughnessMap.channel),anisotropyMapUv:Y&&g(_.anisotropyMap.channel),clearcoatMapUv:nt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(_.sheenRoughnessMap.channel),specularMapUv:at&&g(_.specularMap.channel),specularColorMapUv:Rt&&g(_.specularColorMap.channel),specularIntensityMapUv:Dt&&g(_.specularIntensityMap.channel),transmissionMapUv:Vt&&g(_.transmissionMap.channel),thicknessMapUv:D&&g(_.thicknessMap.channel),alphaMapUv:Z&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Te||N),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Xt||Z),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:wt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:oi&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function f(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)T.push(P),T.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(T,_),b(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function b(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let T=p[_.type],P;if(T){let U=Ji[T];P=vu.clone(U.uniforms)}else P=_.uniforms;return P}function S(_,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new Ng(n,T,_,s),c.push(P),h.set(T,P)),P}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:E,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:R}}function Bg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,x,f,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=g,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=f,b.group=m),t++,b}function l(u,p,g,x,f,m,b){b.reversedDepth===!0&&(f=-f);let E=o(u,p,g,x,f,m);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,p,g,x,f,m){let b=o(u,p,g,x,f,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||zg),i.length>1&&i.sort(p||Ou),s.length>1&&s.sort(p||Ou)}function d(){for(let u=t,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function kg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bu,n.set(i,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new It};break;case"SpotLight":e={position:new C,direction:new C,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function Vg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gg=0;function Wg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qg(n){let t=new Hg,e=Vg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new kt,a=new kt;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,b=0,E=0,S=0,M=0,w=0,R=0,_=0,T=0,P=0;c.sort(Wg);for(let F=0,H=c.length;F<H;F++){let L=c[F],k=L.color,$=L.intensity,W=L.distance,tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Pn?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*$,d+=k.g*$,u+=k.b*$;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],$);P++}else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=tt;let Ct=K.getViewportCount();for(let wt=0;wt<Ct;wt++)i.sunShadowMatrix[x+wt]=K.getMatrix(wt),i.sunShadowCascade[x+wt]=K._cascadeData[wt];x+=Ct,g++}i.sun[p]=q,p++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.directionalShadow[f]=et,i.directionalShadowMap[f]=tt,i.directionalShadowMatrix[f]=L.shadow.matrix,M++}i.directional[f]=q,f++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar($),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[b]=q;let K=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,K.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[b]=K.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,i.spotShadow[b]=et,i.spotShadowMap[b]=tt,R++}b++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(k).multiplyScalar($),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=q,E++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let K=L.shadow,et=e.get(L);et.shadowIntensity=K.intensity,et.shadowBias=K.bias,et.shadowNormalBias=K.normalBias,et.shadowRadius=K.radius,et.shadowMapSize=K.mapSize,et.shadowCameraNear=K.camera.near,et.shadowCameraFar=K.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=tt,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar($),q.groundColor.copy(L.groundColor).multiplyScalar($),i.hemi[S]=q,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==p||U.directionalLength!==f||U.pointLength!==m||U.spotLength!==b||U.rectAreaLength!==E||U.hemiLength!==S||U.numSunShadows!==g||U.numDirectionalShadows!==M||U.numPointShadows!==w||U.numSpotShadows!==R||U.numSpotMaps!==_||U.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=f,i.spot.length=b,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,U.sunLength=p,U.directionalLength=f,U.pointLength=m,U.spotLength=b,U.rectAreaLength=E,U.hemiLength=S,U.numSunShadows=g,U.numDirectionalShadows=M,U.numPointShadows=w,U.numSpotShadows=R,U.numSpotMaps=_,U.numLightProbes=P,i.version=Gg++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,f=0,m=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let S=c[b];if(S.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let M=i.hemi[f];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function zu(n){let t=new qg(n),e=[],i=[],s=[];function r(u){d.camera=u,e.length=0,i.length=0,s.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Xg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zu(n),t.set(s,[o])):r>=a.length?(o=new zu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Jg=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Zg=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ku=new kt,xr=new C,vc=new C;function Kg(n,t,e){let i=new Es,s=new Tt,r=new Tt,a=new _t,o=new ma,l=new ga,c={},h=e.maxTextureSize,d={[Yi]:Je,[Je]:Yi,[Ie]:Ie},u=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Yg,fragmentShader:$g}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let m=this.type;this.render=function(w,R,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Fh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let T=n.getRenderTarget(),P=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=m!==this.type;H&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=w.length;L<k;L++){let $=w[L],W=$.shadow;if(W===void 0){Ut("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||H===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ps){if($.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Pe(s.x,s.y,{format:Pn,type:re,minFilter:he,magFilter:he,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new qi(s.x,s.y,ge),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Vi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ie,W.map.depthTexture.magFilter=ie}else $.isPointLight?(W.map=new So(s.x),W.map.depthTexture=new fa(s.x,Si)):(W.map=new Pe(s.x,s.y),W.map.depthTexture=new qi(s.x,s.y,Si)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Vi,this.type===ar?(W.map.depthTexture.compareFunction=q?xo:vo,W.map.depthTexture.minFilter=he,W.map.depthTexture.magFilter=he):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ie,W.map.depthTexture.magFilter=ie);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();$.isPointLight!==!0&&W.updateMatrices($,_);for(let et=0;et<K;et++){let Ct=W.getCamera(et);if($.isPointLight){let wt=W.camera,ue=W.matrix,qt=$.distance||wt.far;qt!==wt.far&&(wt.far=qt,wt.updateProjectionMatrix()),xr.setFromMatrixPosition($.matrixWorld),wt.position.copy(xr),vc.copy(wt.position),vc.add(Jg[et]),wt.up.copy(Zg[et]),wt.lookAt(vc),wt.updateMatrixWorld(),ue.makeTranslation(-xr.x,-xr.y,-xr.z),ku.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ku,wt.coordinateSystem,wt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,et),n.clear();else{et===0&&(n.setRenderTarget(W.map),n.clear());let wt=W.getViewport(et);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),F.viewport(a)}i=W.getFrustum(et),S(R,_,Ct,$,this.type)}W.isPointLightShadow!==!0&&this.type===Ps&&b(W,_),W.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(T,P,U)};function b(w,R){let _=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pe(s.x,s.y,{format:Pn,type:re}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,_,u,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,_,p,x,null)}function E(w,R,_,T){let P=null,U=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)P=U;else if(P=_.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=P.uuid,H=R.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let k=L[H];k===void 0&&(k=P.clone(),L[H]=k,R.addEventListener("dispose",M)),P=k}if(P.visible=R.visible,P.wireframe=R.wireframe,T===Ps?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:d[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=n.properties.get(P);F.light=_}return P}function S(w,R,_,T,P){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Ps)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let H=t.update(w),L=w.material;if(Array.isArray(L)){let k=H.groups;for(let $=0,W=k.length;$<W;$++){let tt=k[$],q=L[tt.materialIndex];if(q&&q.visible){let K=E(w,q,T,P);w.onBeforeShadow(n,w,R,_,H,K,tt),n.renderBufferDirect(_,null,H,K,w,tt),w.onAfterShadow(n,w,R,_,H,K,tt)}}}else if(L.visible){let k=E(w,L,T,P);w.onBeforeShadow(n,w,R,_,H,k,null),n.renderBufferDirect(_,null,H,k,w,null),w.onAfterShadow(n,w,R,_,H,k,null)}}let F=w.children;for(let H=0,L=F.length;H<L;H++)S(F[H],R,_,T,P)}function M(w){w.target.removeEventListener("dispose",M);for(let _ in c){let T=c[_],P=w.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function jg(n,t){function e(){let D=!1,ot=new _t,Z=null,lt=new _t(0,0,0,0);return{setMask:function(pt){Z!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),Z=pt)},setLocked:function(pt){D=pt},setClear:function(pt,it,Pt,bt,_e){_e===!0&&(pt*=bt,it*=bt,Pt*=bt),ot.set(pt,it,Pt,bt),lt.equals(ot)===!1&&(n.clearColor(pt,it,Pt,bt),lt.copy(ot))},reset:function(){D=!1,Z=null,lt.set(-1,0,0,0)}}}function i(){let D=!1,ot=!1,Z=null,lt=null,pt=null;return{setReversed:function(it){if(ot!==it){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ot=it;let bt=pt;pt=null,this.setClear(bt)}},getReversed:function(){return ot},setTest:function(it){it?Q(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(it){Z!==it&&!D&&(n.depthMask(it),Z=it)},setFunc:function(it){if(ot&&(it=mu[it]),lt!==it){switch(it){case ta:n.depthFunc(n.NEVER);break;case ea:n.depthFunc(n.ALWAYS);break;case ia:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case na:n.depthFunc(n.EQUAL);break;case sa:n.depthFunc(n.GEQUAL);break;case ra:n.depthFunc(n.GREATER);break;case aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=it}},setLocked:function(it){D=it},setClear:function(it){pt!==it&&(pt=it,ot&&(it=1-it),n.clearDepth(it))},reset:function(){D=!1,Z=null,lt=null,pt=null,ot=!1}}}function s(){let D=!1,ot=null,Z=null,lt=null,pt=null,it=null,Pt=null,bt=null,_e=null;return{setTest:function(oe){D||(oe?Q(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(oe){ot!==oe&&!D&&(n.stencilMask(oe),ot=oe)},setFunc:function(oe,Di,zi){(Z!==oe||lt!==Di||pt!==zi)&&(n.stencilFunc(oe,Di,zi),Z=oe,lt=Di,pt=zi)},setOp:function(oe,Di,zi){(it!==oe||Pt!==Di||bt!==zi)&&(n.stencilOp(oe,Di,zi),it=oe,Pt=Di,bt=zi)},setLocked:function(oe){D=oe},setClear:function(oe){_e!==oe&&(n.clearStencil(oe),_e=oe)},reset:function(){D=!1,ot=null,Z=null,lt=null,pt=null,it=null,Pt=null,bt=null,_e=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],x=null,f=!1,m=null,b=null,E=null,S=null,M=null,w=null,R=null,_=new It(0,0,0),T=0,P=!1,U=null,F=null,H=null,L=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=tt>=2);let K=null,et={},Ct=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),ue=new _t().fromArray(Ct),qt=new _t().fromArray(wt);function Kt(D,ot,Z,lt){let pt=new Uint8Array(4),it=n.createTexture();n.bindTexture(D,it),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<Z;Pt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ot+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return it}let X={};X[n.TEXTURE_2D]=Kt(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(vs),jt(!1),Te(Hl),Q(n.CULL_FACE),se(Pi);function Q(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function gt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Bt(D,ot){return u[D]!==ot?(n.bindFramebuffer(D,ot),u[D]=ot,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function vt(D,ot){let Z=g,lt=!1;if(D){Z=p.get(ot),Z===void 0&&(Z=[],p.set(ot,Z));let pt=D.textures;if(Z.length!==pt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let it=0,Pt=pt.length;it<Pt;it++)Z[it]=n.COLOR_ATTACHMENT0+it;Z.length=pt.length,lt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,lt=!0);lt&&n.drawBuffers(Z)}function Xt(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Be={[Bi]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};Be[zh]=n.MIN,Be[kh]=n.MAX;let $t={[Hh]:n.ZERO,[ci]:n.ONE,[Vh]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[$h]:n.SRC_ALPHA_SATURATE,[Xh]:n.DST_COLOR,[Wh]:n.DST_ALPHA,[Gh]:n.ONE_MINUS_SRC_COLOR,[Xn]:n.ONE_MINUS_SRC_ALPHA,[Yh]:n.ONE_MINUS_DST_COLOR,[qh]:n.ONE_MINUS_DST_ALPHA,[Jh]:n.CONSTANT_COLOR,[Zh]:n.ONE_MINUS_CONSTANT_COLOR,[Kh]:n.CONSTANT_ALPHA,[jh]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,ot,Z,lt,pt,it,Pt,bt,_e,oe){if(D===Pi){f===!0&&(gt(n.BLEND),f=!1);return}if(f===!1&&(Q(n.BLEND),f=!0),D!==_i){if(D!==m||oe!==P){if((b!==Bi||M!==Bi)&&(n.blendEquation(n.FUNC_ADD),b=Bi,M=Bi),oe)switch(D){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vl:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}E=null,S=null,w=null,R=null,_.set(0,0,0),T=0,m=D,P=oe}return}pt=pt||ot,it=it||Z,Pt=Pt||lt,(ot!==b||pt!==M)&&(n.blendEquationSeparate(Be[ot],Be[pt]),b=ot,M=pt),(Z!==E||lt!==S||it!==w||Pt!==R)&&(n.blendFuncSeparate($t[Z],$t[lt],$t[it],$t[Pt]),E=Z,S=lt,w=it,R=Pt),(bt.equals(_)===!1||_e!==T)&&(n.blendColor(bt.r,bt.g,bt.b,_e),_.copy(bt),T=_e),m=D,P=!1}function xe(D,ot){D.side===Ie?gt(n.CULL_FACE):Q(n.CULL_FACE);let Z=D.side===Je;ot&&(Z=!Z),jt(Z),D.blending===Is&&D.transparent===!1?se(Pi):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let lt=D.stencilWrite;o.setTest(lt),lt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(D){U!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),U=D)}function Te(D){D!==Nh?(Q(n.CULL_FACE),D!==F&&(D===Hl?n.cullFace(n.BACK):D===Uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),F=D}function We(D){D!==H&&(W&&n.lineWidth(D),H=D)}function oi(D,ot,Z){D?(Q(n.POLYGON_OFFSET_FILL),(L!==ot||k!==Z)&&(L=ot,k=Z,a.getReversed()&&(ot=-ot),n.polygonOffset(ot,Z))):gt(n.POLYGON_OFFSET_FILL)}function Ce(D){D?Q(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function Ue(D){D===void 0&&(D=n.TEXTURE0+$-1),K!==D&&(n.activeTexture(D),K=D)}function N(D,ot,Z){Z===void 0&&(K===null?Z=n.TEXTURE0+$-1:Z=K);let lt=et[Z];lt===void 0&&(lt={type:void 0,texture:void 0},et[Z]=lt),(lt.type!==D||lt.texture!==ot)&&(K!==Z&&(n.activeTexture(Z),K=Z),n.bindTexture(D,ot||X[D]),lt.type=D,lt.texture=ot)}function Ze(){let D=et[K];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function A(){try{n.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function v(){try{n.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function O(){try{n.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function nt(){try{n.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function st(){try{n.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function J(){try{n.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function j(){try{n.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function rt(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function At(D,ot){d[D]!==ot&&(n.pixelStorei(D,ot),d[D]=ot)}function ht(D){ue.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ue.copy(D))}function at(D){qt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),qt.copy(D))}function Rt(D,ot){let Z=c.get(ot);Z===void 0&&(Z=new WeakMap,c.set(ot,Z));let lt=Z.get(D);lt===void 0&&(lt=n.getUniformBlockIndex(ot,D.name),Z.set(D,lt))}function Dt(D,ot){let lt=c.get(ot).get(D);l.get(ot)!==lt&&(n.uniformBlockBinding(ot,lt,D.__bindingPointIndex),l.set(ot,lt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,et={},u={},p=new WeakMap,g=[],x=null,f=!1,m=null,b=null,E=null,S=null,M=null,w=null,R=null,_=new It(0,0,0),T=0,P=!1,U=null,F=null,H=null,L=null,k=null,ue.set(0,0,n.canvas.width,n.canvas.height),qt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:gt,bindFramebuffer:Bt,drawBuffers:vt,useProgram:Xt,setBlending:se,setMaterial:xe,setFlipSided:jt,setCullFace:Te,setLineWidth:We,setPolygonOffset:oi,setScissorTest:Ce,activeTexture:Ue,bindTexture:N,unbindTexture:Ze,compressedTexImage2D:de,compressedTexImage3D:A,texImage2D:J,texImage3D:j,pixelStorei:At,getParameter:rt,updateUBOMapping:Rt,uniformBlockBinding:Dt,texStorage2D:nt,texStorage3D:st,texSubImage2D:v,texSubImage3D:O,compressedTexSubImage2D:V,compressedTexSubImage3D:Y,scissor:ht,viewport:at,reset:Vt}}function Qg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,v){return g?new OffscreenCanvas(A,v):Zs("canvas")}function f(A,v,O){let V=1,Y=de(A);if((Y.width>O||Y.height>O)&&(V=O/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let nt=Math.floor(V*Y.width),st=Math.floor(V*Y.height);u===void 0&&(u=x(nt,st));let J=v?x(nt,st):u;return J.width=nt,J.height=st,J.getContext("2d").drawImage(A,0,0,nt,st),Ut("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+nt+"x"+st+")."),J}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function m(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,v,O,V,Y,nt=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let st;V&&(st=t.get("EXT_texture_norm16"),st||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8),O===n.UNSIGNED_SHORT&&st&&(J=st.R16_EXT),O===n.SHORT&&st&&(J=st.R16_SNORM_EXT)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),v===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8),O===n.UNSIGNED_SHORT&&st&&(J=st.RG16_EXT),O===n.SHORT&&st&&(J=st.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_SHORT&&st&&(J=st.RGB16_EXT),O===n.SHORT&&st&&(J=st.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),v===n.RGBA){let j=nt?Js:Qt.getTransfer(Y);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=j===ce?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&st&&(J=st.RGBA16_EXT),O===n.SHORT&&st&&(J=st.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(A,v){let O;return A?v===null||v===Si||v===Ds?O=n.DEPTH24_STENCIL8:v===ge?O=n.DEPTH32F_STENCIL8:v===Ls&&(O=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Si||v===Ds?O=n.DEPTH_COMPONENT24:v===ge?O=n.DEPTH_COMPONENT32F:v===Ls&&(O=n.DEPTH_COMPONENT16),O}function w(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ie&&A.minFilter!==he?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function R(A){let v=A.target;v.removeEventListener("dispose",R),T(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function _(A){let v=A.target;v.removeEventListener("dispose",_),U(v)}function T(A){let v=i.get(A);if(v.__webglInit===void 0)return;let O=A.source,V=p.get(O);if(V){let Y=V[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&P(A),Object.keys(V).length===0&&p.delete(O)}i.remove(A)}function P(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let O=A.source,V=p.get(O);delete V[v.__cacheKey],a.memory.textures--}function U(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let Y=0;Y<v.__webglFramebuffer[V].length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[V][Y]);else n.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)n.deleteFramebuffer(v.__webglFramebuffer[V]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let V=0,Y=O.length;V<Y;V++){let nt=i.get(O[V]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(O[V])}i.remove(A)}let F=0;function H(){F=0}function L(){return F}function k(A){F=A}function $(){let A=F;return A>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,A}function W(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function tt(A,v){let O=i.get(A);if(A.isVideoTexture&&N(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let V=A.image;if(V===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function q(A,v){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){gt(O,A,v);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function K(A,v){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){gt(O,A,v);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function et(A,v){let O=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){Bt(O,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let Ct={[ln]:n.REPEAT,[ze]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},wt={[ie]:n.NEAREST,[eu]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[he]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},ue={[ru]:n.NEVER,[hu]:n.ALWAYS,[au]:n.LESS,[vo]:n.LEQUAL,[ou]:n.EQUAL,[xo]:n.GEQUAL,[lu]:n.GREATER,[cu]:n.NOTEQUAL};function qt(A,v){if(v.type===ge&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===he||v.magFilter===La||v.magFilter===lr||v.magFilter===hi||v.minFilter===he||v.minFilter===La||v.minFilter===lr||v.minFilter===hi)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ct[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ct[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ct[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,wt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,wt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ue[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ie||v.minFilter!==lr&&v.minFilter!==hi||v.type===ge&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R));let V=v.source,Y=p.get(V);Y===void 0&&(Y={},p.set(V,Y));let nt=W(v);if(nt!==A.__cacheKey){Y[nt]===void 0&&(Y[nt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Y[nt].usedTimes++;let st=Y[A.__cacheKey];st!==void 0&&(Y[A.__cacheKey].usedTimes--,st.usedTimes===0&&P(v)),A.__cacheKey=nt,A.__webglTexture=Y[nt].texture}return O}function X(A,v,O){return Math.floor(Math.floor(A/O)/v)}function Q(A,v,O,V){let nt=A.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,V,v.data);else{nt.sort((At,ht)=>At.start-ht.start);let st=0;for(let At=1;At<nt.length;At++){let ht=nt[st],at=nt[At],Rt=ht.start+ht.count,Dt=X(at.start,v.width,4),Vt=X(ht.start,v.width,4);at.start<=Rt+1&&Dt===Vt&&X(at.start+at.count-1,v.width,4)===Dt?ht.count=Math.max(ht.count,at.start+at.count-ht.start):(++st,nt[st]=at)}nt.length=st+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let At=0,ht=nt.length;At<ht;At++){let at=nt[At],Rt=Math.floor(at.start/4),Dt=Math.ceil(at.count/4),Vt=Rt%v.width,D=Math.floor(Rt/v.width),ot=Dt,Z=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Vt,D,ot,Z,O,V,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function gt(A,v,O){let V=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=n.TEXTURE_3D);let Y=Kt(A,v),nt=v.source;e.bindTexture(V,A.__webglTexture,n.TEXTURE0+O);let st=i.get(nt);if(nt.version!==st.__version||Y===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Z=Qt.getPrimaries(Qt.workingColorSpace),lt=v.colorSpace===ke?null:Qt.getPrimaries(v.colorSpace),pt=v.colorSpace===ke||Z===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=f(v.image,!1,s.maxTextureSize);j=Ze(v,j);let rt=r.convert(v.format,v.colorSpace),At=r.convert(v.type),ht=S(v.internalFormat,rt,At,v.normalized,v.colorSpace,v.isVideoTexture);qt(V,v);let at,Rt=v.mipmaps,Dt=v.isVideoTexture!==!0,Vt=st.__version===void 0||Y===!0,D=nt.dataReady,ot=w(v,j);if(v.isDepthTexture)ht=M(v.format===Cn,v.type),Vt&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,ht,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,ht,j.width,j.height,0,rt,At,null));else if(v.isDataTexture)if(Rt.length>0){Dt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ot,ht,Rt[0].width,Rt[0].height);for(let Z=0,lt=Rt.length;Z<lt;Z++)at=Rt[Z],Dt?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,at.width,at.height,rt,At,at.data):e.texImage2D(n.TEXTURE_2D,Z,ht,at.width,at.height,0,rt,At,at.data);v.generateMipmaps=!1}else Dt?(Vt&&e.texStorage2D(n.TEXTURE_2D,ot,ht,j.width,j.height),D&&Q(v,j,rt,At)):e.texImage2D(n.TEXTURE_2D,0,ht,j.width,j.height,0,rt,At,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Dt&&Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,ht,Rt[0].width,Rt[0].height,j.depth);for(let Z=0,lt=Rt.length;Z<lt;Z++)if(at=Rt[Z],v.format!==we)if(rt!==null)if(Dt){if(D)if(v.layerUpdates.size>0){let pt=uc(at.width,at.height,v.format,v.type);for(let it of v.layerUpdates){let Pt=at.data.subarray(it*pt/at.data.BYTES_PER_ELEMENT,(it+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,it,at.width,at.height,1,rt,Pt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,at.width,at.height,j.depth,rt,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ht,at.width,at.height,j.depth,0,at.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,at.width,at.height,j.depth,rt,At,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,ht,at.width,at.height,j.depth,0,rt,At,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Dt&&Vt&&e.texStorage2D(n.TEXTURE_2D,ot,ht,Rt[0].width,Rt[0].height);for(let Z=0,lt=Rt.length;Z<lt;Z++)at=Rt[Z],v.format!==we?rt!==null?Dt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,ht,at.width,at.height,0,at.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,at.width,at.height,rt,At,at.data):e.texImage2D(n.TEXTURE_2D,Z,ht,at.width,at.height,0,rt,At,at.data)}else if(v.isDataArrayTexture)if(Dt){if(Vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,ht,j.width,j.height,j.depth),D)if(v.layerUpdates.size>0){let Z=uc(j.width,j.height,v.format,v.type);for(let lt of v.layerUpdates){let pt=j.data.subarray(lt*Z/j.data.BYTES_PER_ELEMENT,(lt+1)*Z/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,j.width,j.height,1,rt,At,pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,rt,At,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ht,j.width,j.height,j.depth,0,rt,At,j.data);else if(v.isData3DTexture)Dt?(Vt&&e.texStorage3D(n.TEXTURE_3D,ot,ht,j.width,j.height,j.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,rt,At,j.data)):e.texImage3D(n.TEXTURE_3D,0,ht,j.width,j.height,j.depth,0,rt,At,j.data);else if(v.isFramebufferTexture){if(Vt)if(Dt)e.texStorage2D(n.TEXTURE_2D,ot,ht,j.width,j.height);else{let Z=j.width,lt=j.height;for(let pt=0;pt<ot;pt++)e.texImage2D(n.TEXTURE_2D,pt,ht,Z,lt,0,rt,At,null),Z>>=1,lt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let Z=n.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),j.parentNode!==Z){Z.appendChild(j),d.add(v),Z.onpaint=lt=>{let pt=lt.changedElements;for(let it of d)pt.includes(it.image)&&(it.needsUpdate=!0)},Z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let pt=n.RGBA,it=n.RGBA,Pt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pt,it,Pt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Dt&&Vt){let Z=de(Rt[0]);e.texStorage2D(n.TEXTURE_2D,ot,ht,Z.width,Z.height)}for(let Z=0,lt=Rt.length;Z<lt;Z++)at=Rt[Z],Dt?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,rt,At,at):e.texImage2D(n.TEXTURE_2D,Z,ht,rt,At,at);v.generateMipmaps=!1}else if(Dt){if(Vt){let Z=de(j);e.texStorage2D(n.TEXTURE_2D,ot,ht,Z.width,Z.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,At,j)}else e.texImage2D(n.TEXTURE_2D,0,ht,rt,At,j);m(v)&&b(V),st.__version=nt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Bt(A,v,O){if(v.image.length!==6)return;let V=Kt(A,v),Y=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let nt=i.get(Y);if(Y.version!==nt.__version||V===!0){e.activeTexture(n.TEXTURE0+O);let st=Qt.getPrimaries(Qt.workingColorSpace),J=v.colorSpace===ke?null:Qt.getPrimaries(v.colorSpace),j=v.colorSpace===ke||st===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let rt=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,ht=[];for(let it=0;it<6;it++)!rt&&!At?ht[it]=f(v.image[it],!0,s.maxCubemapSize):ht[it]=At?v.image[it].image:v.image[it],ht[it]=Ze(v,ht[it]);let at=ht[0],Rt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),Vt=S(v.internalFormat,Rt,Dt,v.normalized,v.colorSpace),D=v.isVideoTexture!==!0,ot=nt.__version===void 0||V===!0,Z=Y.dataReady,lt=w(v,at);qt(n.TEXTURE_CUBE_MAP,v);let pt;if(rt){D&&ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Vt,at.width,at.height);for(let it=0;it<6;it++){pt=ht[it].mipmaps;for(let Pt=0;Pt<pt.length;Pt++){let bt=pt[Pt];v.format!==we?Rt!==null?D?Z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,bt.width,bt.height,Rt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Vt,bt.width,bt.height,0,bt.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,bt.width,bt.height,Rt,Dt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Vt,bt.width,bt.height,0,Rt,Dt,bt.data)}}}else{if(pt=v.mipmaps,D&&ot){pt.length>0&&lt++;let it=de(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Vt,it.width,it.height)}for(let it=0;it<6;it++)if(At){D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ht[it].width,ht[it].height,Rt,Dt,ht[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,ht[it].width,ht[it].height,0,Rt,Dt,ht[it].data);for(let Pt=0;Pt<pt.length;Pt++){let _e=pt[Pt].image[it].image;D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,_e.width,_e.height,Rt,Dt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Vt,_e.width,_e.height,0,Rt,Dt,_e.data)}}else{D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt,Dt,ht[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,Rt,Dt,ht[it]);for(let Pt=0;Pt<pt.length;Pt++){let bt=pt[Pt];D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,Rt,Dt,bt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Vt,Rt,Dt,bt.image[it])}}}m(v)&&b(n.TEXTURE_CUBE_MAP),nt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function vt(A,v,O,V,Y,nt){let st=r.convert(O.format,O.colorSpace),J=r.convert(O.type),j=S(O.internalFormat,st,J,O.normalized,O.colorSpace),rt=i.get(v),At=i.get(O);if(At.__renderTarget=v,!rt.__hasExternalTextures){let ht=Math.max(1,v.width>>nt),at=Math.max(1,v.height>>nt);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?e.texImage3D(Y,nt,j,ht,at,v.depth,0,st,J,null):e.texImage2D(Y,nt,j,ht,at,0,st,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),Ue(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,Y,At.__webglTexture,0,Ce(v)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,Y,At.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(A,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let V=v.depthTexture,Y=V&&V.isDepthTexture?V.type:null,nt=M(v.stencilBuffer,Y),st=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ue(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(v),nt,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(v),nt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,nt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,A)}else{let V=v.textures;for(let Y=0;Y<V.length;Y++){let nt=V[Y],st=r.convert(nt.format,nt.colorSpace),J=r.convert(nt.type),j=S(nt.internalFormat,st,J,nt.normalized,nt.colorSpace);Ue(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(v),j,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(A,v,O){let V=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(v.depthTexture);if(Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,v.depthTexture.addEventListener("dispose",R)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),qt(n.TEXTURE_CUBE_MAP,v.depthTexture);let rt=r.convert(v.depthTexture.format),At=r.convert(v.depthTexture.type),ht;v.depthTexture.format===Vi?ht=n.DEPTH_COMPONENT24:v.depthTexture.format===Cn&&(ht=n.DEPTH24_STENCIL8);for(let at=0;at<6;at++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,v.width,v.height,0,rt,At,null)}}else tt(v.depthTexture,0);let nt=Y.__webglTexture,st=Ce(v),J=V?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,j=v.depthTexture.format===Cn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Vi)Ue(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,J,nt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,j,J,nt,0);else if(v.depthTexture.format===Cn)Ue(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,J,nt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,j,J,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(A){let v=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let V=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=V}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let V=0;V<6;V++)Be(v.__webglFramebuffer[V],A,V);else{let V=A.texture.mipmaps;V&&V.length>0?Be(v.__webglFramebuffer[0],A,0):Be(v.__webglFramebuffer,A,0)}else if(O){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=n.createRenderbuffer(),Xt(v.__webglDepthbuffer[V],A,!1);else{let Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,nt)}}else{let V=A.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Xt(v.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(A,v,O){let V=i.get(A);v!==void 0&&vt(V.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&$t(A)}function xe(A){let v=A.texture,O=i.get(A),V=i.get(v);A.addEventListener("dispose",_);let Y=A.textures,nt=A.isWebGLCubeRenderTarget===!0,st=Y.length>1;if(st||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=v.version,a.memory.textures++),nt){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let j=0;j<v.mipmaps.length;j++)O.__webglFramebuffer[J][j]=n.createFramebuffer()}else O.__webglFramebuffer[J]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[J]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(st)for(let J=0,j=Y.length;J<j;J++){let rt=i.get(Y[J]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Ue(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<Y.length;J++){let j=Y[J];O.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let rt=r.convert(j.format,j.colorSpace),At=r.convert(j.type),ht=S(j.internalFormat,rt,At,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),at=Ce(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ht,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,O.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),qt(n.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)vt(O.__webglFramebuffer[J][j],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else vt(O.__webglFramebuffer[J],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(v)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let J=0,j=Y.length;J<j;J++){let rt=Y[J],At=i.get(rt),ht=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,At.__webglTexture),qt(ht,rt),vt(O.__webglFramebuffer,A,rt,n.COLOR_ATTACHMENT0+J,ht,0),m(rt)&&b(ht)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,V.__webglTexture),qt(J,v),v.mipmaps&&v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)vt(O.__webglFramebuffer[j],A,v,n.COLOR_ATTACHMENT0,J,j);else vt(O.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,J,0);m(v)&&b(J),e.unbindTexture()}A.depthBuffer&&$t(A)}function jt(A){let v=A.textures;for(let O=0,V=v.length;O<V;O++){let Y=v[O];if(m(Y)){let nt=E(A),st=i.get(Y).__webglTexture;e.bindTexture(nt,st),b(nt),e.unbindTexture()}}}let Te=[],We=[];function oi(A){if(A.samples>0){if(Ue(A)===!1){let v=A.textures,O=A.width,V=A.height,Y=n.COLOR_BUFFER_BIT,nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(A),J=v.length>1;if(J)for(let rt=0;rt<v.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let j=A.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<v.length;rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let At=i.get(v[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,O,V,0,0,O,V,Y,n.NEAREST),l===!0&&(Te.length=0,We.length=0,Te.push(n.COLOR_ATTACHMENT0+rt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(Te.push(nt),We.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,We)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let rt=0;rt<v.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let At=i.get(v[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ce(A){return Math.min(s.maxSamples,A.samples)}function Ue(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function N(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Ze(A,v){let O=A.colorSpace,V=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==kn&&O!==ke&&(Qt.getTransfer(O)===ce?(V!==we||Y!==ui)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),v}function de(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.getTextureUnits=L,this.setTextureUnits=k,this.setTexture2D=tt,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=et,this.rebindTextures=se,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=oi,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ue,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function tv(n,t){function e(i,s=ke){let r,a=Qt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Na)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ec)return n.BYTE;if(i===ic)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===Da)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===ge)return n.FLOAT;if(i===re)return n.HALF_FLOAT;if(i===rc)return n.ALPHA;if(i===ac)return n.RGB;if(i===we)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Cn)return n.DEPTH_STENCIL;if(i===di)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===Pn)return n.RG;if(i===Oa)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===cr||i===hr||i===ur||i===dr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===ka||i===Ha||i===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Wa||i===qa||i===Xa||i===Ya||i===fr||i===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Wa)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xa)return r.COMPRESSED_R11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fr)return r.COMPRESSED_RG11_EAC;if(i===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ja||i===Za||i===Ka||i===ja||i===Qa||i===to||i===eo||i===io||i===no||i===so||i===ro||i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===to)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===so)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===co||i===ho||i===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===co)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fo||i===po||i===pr||i===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fe({vertexShader:ev,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",f=new Ec,m={},b=e.getContextAttributes(),E=null,S=null,M=[],w=[],R=new Tt,_=null,T=null,P=new $e;P.viewport=new _t;let U=new $e;U.viewport=new _t;let F=[P,U],H=new Pa,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=M[X];return Q===void 0&&(Q=new bs,M[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=M[X];return Q===void 0&&(Q=new bs,M[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=M[X];return Q===void 0&&(Q=new bs,M[X]=Q),Q.getHandSpace()};function $(X){let Q=w.indexOf(X.inputSource);if(Q===-1)return;let gt=M[Q];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let X=0;X<M.length;X++){let Q=w[X];Q!==null&&(w[X]=null,M[X].disconnect(Q))}L=null,k=null,f.reset();for(let X in m)delete m[X];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,S=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(R.width,R.height,!1),T!==null){let X=T.camera;X.fov=T.fov,X.zoom=T.zoom,X.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Bt=null,vt=null;b.depth&&(vt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=b.stencil?Cn:Vi,Bt=b.stencil?Ds:Si);let Xt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Pe(u.textureWidth,u.textureHeight,{format:we,type:ui,depthTexture:new qi(u.textureWidth,u.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pe(p.framebufferWidth,p.framebufferHeight,{format:we,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(X){for(let Q=0;Q<X.removed.length;Q++){let gt=X.removed[Q],Bt=w.indexOf(gt);Bt>=0&&(w[Bt]=null,M[Bt].disconnect(gt))}for(let Q=0;Q<X.added.length;Q++){let gt=X.added[Q],Bt=w.indexOf(gt);if(Bt===-1){for(let Xt=0;Xt<M.length;Xt++)if(Xt>=w.length){w.push(gt),Bt=Xt;break}else if(w[Xt]===null){w[Xt]=gt,Bt=Xt;break}if(Bt===-1)break}let vt=M[Bt];vt&&vt.connect(gt)}}let q=new C,K=new C;function et(X,Q,gt){q.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(gt.matrixWorld);let Bt=q.distanceTo(K),vt=Q.projectionMatrix.elements,Xt=gt.projectionMatrix.elements,Be=vt[14]/(vt[10]-1),$t=vt[14]/(vt[10]+1),se=(vt[9]+1)/vt[5],xe=(vt[9]-1)/vt[5],jt=(vt[8]-1)/vt[0],Te=(Xt[8]+1)/Xt[0],We=Be*jt,oi=Be*Te,Ce=Bt/(-jt+Te),Ue=Ce*-jt;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(Ce),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),vt[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let N=Be+Ce,Ze=$t+Ce,de=We-Ue,A=oi+(Bt-Ue),v=se*$t/Ze*N,O=xe*$t/Ze*N;X.projectionMatrix.makePerspective(de,A,v,O,N,Ze),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ct(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,gt=X.far;f.texture!==null&&(f.depthNear>0&&(Q=f.depthNear),f.depthFar>0&&(gt=f.depthFar)),H.near=U.near=P.near=Q,H.far=U.far=P.far=gt,(L!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,k=H.far),H.layers.mask=X.layers.mask|6,P.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let Bt=X.parent,vt=H.cameras;Ct(H,Bt);for(let Xt=0;Xt<vt.length;Xt++)Ct(vt[Xt],Bt);vt.length===2?et(H,P,U):H.projectionMatrix.copy(P.projectionMatrix),T===null&&X.isPerspectiveCamera&&(T={camera:X,fov:X.fov,zoom:X.zoom}),wt(X,H,Bt)};function wt(X,Q,gt){gt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ca*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(X){return m[X]};let ue=null;function qt(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Bt=!1;gt.length!==H.cameras.length&&(H.cameras.length=0,Bt=!0);for(let $t=0;$t<gt.length;$t++){let se=gt[$t],xe=null;if(p!==null)xe=p.getViewport(se);else{let Te=d.getViewSubImage(u,se);xe=Te.viewport,$t===0&&(t.setRenderTargetTextures(S,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(S))}let jt=F[$t];jt===void 0&&(jt=new $e,jt.layers.enable($t),jt.viewport=new _t,F[$t]=jt),jt.matrix.fromArray(se.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(se.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(xe.x,xe.y,xe.width,xe.height),$t===0&&(H.matrix.copy(jt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Bt===!0&&H.cameras.push(jt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let $t=d.getDepthInformation(gt[0]);$t&&$t.isValid&&$t.texture&&f.init($t,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let $t=0;$t<gt.length;$t++){let se=gt[$t].camera;if(se){let xe=m[se];xe||(xe=new er,m[se]=xe);let jt=d.getCameraImage(se);xe.sourceTexture=jt}}}}for(let gt=0;gt<M.length;gt++){let Bt=w[gt],vt=M[gt];Bt!==null&&vt!==void 0&&vt.update(Bt,Q,c||a)}ue&&ue(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Kt=new Hu;Kt.setAnimationLoop(qt),this.setAnimationLoop=function(X){ue=X},this.dispose=function(){}}},nv=new kt,Yu=new zt;Yu.set(-1,0,0,0,1,0,0,0,1);function sv(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,lc(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,b,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,b,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Je&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Je&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let b=t.get(m),E=b.envMap,S=b.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,b,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*b,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,b){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let b=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rv(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let w=M.program;i.uniformBlockBinding(S,w)}function c(S,M){let w=s[S.id];w===void 0&&(f(S),w=h(S),s[S.id]=w,S.addEventListener("dispose",b));let R=M.program;i.updateUBOMapping(S,R);let _=t.render.frame;r[S.id]!==_&&(u(S),r[S.id]=_)}function h(S){let M=d();S.__bindingPointIndex=M;let w=n.createBuffer(),R=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,w),w}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let M=s[S.id],w=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,T=w.length;_<T;_++){let P=w[_];if(Array.isArray(P))for(let U=0,F=P.length;U<F;U++)p(P[U],_,U,R);else p(P,_,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,M,w,R){if(x(S,M,w,R)===!0){let _=S.__offset,T=S.value;if(Array.isArray(T)){let P=0;for(let U=0;U<T.length;U++){let F=T[U],H=m(F);g(F,S.__data,P),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function g(S,M,w){typeof S=="number"||typeof S=="boolean"?M[0]=S:S.isMatrix3?(M[0]=S.elements[0],M[1]=S.elements[1],M[2]=S.elements[2],M[3]=0,M[4]=S.elements[3],M[5]=S.elements[4],M[6]=S.elements[5],M[7]=0,M[8]=S.elements[6],M[9]=S.elements[7],M[10]=S.elements[8],M[11]=0):ArrayBuffer.isView(S)?M.set(new S.constructor(S.buffer,S.byteOffset,M.length)):S.toArray(M,w)}function x(S,M,w,R){let _=S.value,T=M+"_"+w;if(R[T]===void 0)return typeof _=="number"||typeof _=="boolean"?R[T]=_:ArrayBuffer.isView(_)?R[T]=_.slice():R[T]=_.clone(),!0;{let P=R[T];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return R[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function f(S){let M=S.uniforms,w=0,R=16;for(let T=0,P=M.length;T<P;T++){let U=Array.isArray(M[T])?M[T]:[M[T]];for(let F=0,H=U.length;F<H;F++){let L=U[F],k=Array.isArray(L.value)?L.value:[L.value];for(let $=0,W=k.length;$<W;$++){let tt=k[$],q=m(tt),K=w%R,et=K%q.boundary,Ct=K+et;w+=et,Ct!==0&&R-Ct<q.storage&&(w+=R-Ct),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=q.storage}}}let _=w%R;return _>0&&(w+=R-_),S.__size=w,S.__cache={},this}function m(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",S),M}function b(S){let M=S.target;M.removeEventListener("dispose",b);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function E(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:E}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function ov(){return $i===null&&($i=new vi(av,16,16,Pn,re),$i.name="DFG_LUT",$i.minFilter=he,$i.magFilter=he,$i.wrapS=ze,$i.wrapT=ze,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Mo=class{constructor(t={}){let{canvas:e=du(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ui}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=p,f=new Set([Ba,Oa,Fa]),m=new Set([ui,Si,Ls,Ds,Na,Ua]),b=new Uint32Array(4),E=new Int32Array(4),S=new C,M=null,w=null,R=[],_=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,F=null,H=null,L=null,k=null;this._outputColorSpace=si;let $=0,W=0,tt=null,q=-1,K=null,et=new _t,Ct=new _t,wt=null,ue=new It(0),qt=0,Kt=e.width,X=e.height,Q=1,gt=null,Bt=null,vt=new _t(0,0,Kt,X),Xt=new _t(0,0,Kt,X),Be=!1,$t=new Es,se=!1,xe=!1,jt=new kt,Te=new C,We=new _t,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ue(){return tt===null?Q:1}let N=i;function Ze(y,I){return e.getContext(y,I)}let de,A,v,O,V,Y,nt,st,J,j,rt,At,ht,at,Rt,Dt,Vt,D,ot,Z,lt,pt,it;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Di,!1),N===null){let I="webgl2";if(N=Ze(I,y),N===null)throw Ze(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Di,!1),Ft("WebGLRenderer: "+y.message),y}function Pt(){de=new pm(N),de.init(),lt=new tv(N,de),A=new sm(N,de,t,lt),v=new jg(N,de),A.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),H=N.createFramebuffer(),L=N.createFramebuffer(),k=N.createFramebuffer(),O=new vm(N),V=new Bg,Y=new Qg(N,de,v,V,A,lt,O),nt=new fm(P),st=new _f(N),pt=new im(N,st),J=new mm(N,st,O,pt),j=new _m(N,J,st,pt,O),D=new xm(N,A,Y),Rt=new rm(V),rt=new Og(P,nt,de,A,pt,Rt),At=new sv(P,V),ht=new kg,at=new Xg(de),Vt=new em(P,nt,v,j,g,l),Dt=new Kg(P,j,A),it=new rv(N,O,A,v),ot=new nm(N,de,O),Z=new gm(N,de,O),O.programs=rt.programs,P.capabilities=A,P.extensions=de,P.properties=V,P.renderLists=ht,P.shadowMap=Dt,P.state=v,P.info=O}x!==ui&&(T=new Sm(x,e.width,e.height,o,s,r));let bt=new Tc(P,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=de.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=de.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y!==void 0&&(Q=y,this.setSize(Kt,X,!1))},this.getSize=function(y){return y.set(Kt,X)},this.setSize=function(y,I,G=!0){if(bt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=y,X=I,e.width=Math.floor(y*Q),e.height=Math.floor(I*Q),G===!0&&(e.style.width=y+"px",e.style.height=I+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(Kt*Q,X*Q).floor()},this.setDrawingBufferSize=function(y,I,G){Kt=y,X=I,Q=G,e.width=Math.floor(y*G),e.height=Math.floor(I*G),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(x===ui){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(vt)},this.setViewport=function(y,I,G,B){y.isVector4?vt.set(y.x,y.y,y.z,y.w):vt.set(y,I,G,B),v.viewport(et.copy(vt).multiplyScalar(Q).round())},this.getScissor=function(y){return y.copy(Xt)},this.setScissor=function(y,I,G,B){y.isVector4?Xt.set(y.x,y.y,y.z,y.w):Xt.set(y,I,G,B),v.scissor(Ct.copy(Xt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(y){v.setScissorTest(Be=y)},this.setOpaqueSort=function(y){gt=y},this.setTransparentSort=function(y){Bt=y},this.getClearColor=function(y){return y.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,G=!0){let B=0;if(y){let z=!1;if(tt!==null){let ft=tt.texture.format;z=f.has(ft)}if(z){let ft=tt.texture.type,xt=m.has(ft),dt=Vt.getClearColor(),yt=Vt.getClearAlpha(),Et=dt.r,Wt=dt.g,Jt=dt.b;xt?(b[0]=Et,b[1]=Wt,b[2]=Jt,b[3]=yt,N.clearBufferuiv(N.COLOR,0,b)):(E[0]=Et,E[1]=Wt,E[2]=Jt,E[3]=yt,N.clearBufferiv(N.COLOR,0,E))}else B|=N.COLOR_BUFFER_BIT}I&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Di,!1),Vt.dispose(),ht.dispose(),at.dispose(),V.dispose(),nt.dispose(),j.dispose(),pt.dispose(),it.dispose(),rt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",jc),bt.removeEventListener("sessionend",Qc),Nn.stop()};function _e(y){y.preventDefault(),oc("WebGLRenderer: Context Lost."),U=!0}function oe(){oc("WebGLRenderer: Context Restored."),U=!1;let y=O.autoReset,I=Dt.enabled,G=Dt.autoUpdate,B=Dt.needsUpdate,z=Dt.type;Pt(),O.autoReset=y,Dt.enabled=I,Dt.autoUpdate=G,Dt.needsUpdate=B,Dt.type=z}function Di(y){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zi(y){let I=y.target;I.removeEventListener("dispose",zi),wd(I)}function wd(y){Ed(y),V.remove(y)}function Ed(y){let I=V.get(y).programs;I!==void 0&&(I.forEach(function(G){rt.releaseProgram(G)}),y.isShaderMaterial&&rt.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,G,B,z,ft){I===null&&(I=oi);let xt=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=Rd(y,I,G,B,z);v.setMaterial(B,xt);let yt=G.index,Et=1;if(B.wireframe===!0){if(yt=J.getWireframeAttribute(G),yt===void 0)return;Et=2}let Wt=G.drawRange,Jt=G.attributes.position,St=Wt.start*Et,le=(Wt.start+Wt.count)*Et;ft!==null&&(St=Math.max(St,ft.start*Et),le=Math.min(le,(ft.start+ft.count)*Et)),yt!==null?(St=Math.max(St,0),le=Math.min(le,yt.count)):Jt!=null&&(St=Math.max(St,0),le=Math.min(le,Jt.count));let Fe=le-St;if(Fe<0||Fe===1/0)return;pt.setup(z,B,dt,G,yt);let Me,ve=ot;if(yt!==null&&(Me=st.get(yt),ve=Z,ve.setIndex(Me)),z.isMesh)B.wireframe===!0?(v.setLineWidth(B.wireframeLinewidth*Ue()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if(z.isLine){let Ke=B.linewidth;Ke===void 0&&(Ke=1),v.setLineWidth(Ke*Ue()),z.isLineSegments?ve.setMode(N.LINES):z.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else z.isPoints?ve.setMode(N.POINTS):z.isSprite&&ve.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ve.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ke=z._multiDrawStarts,mt=z._multiDrawCounts,ni=z._multiDrawCount,ee=yt?st.get(yt).bytesPerElement:1,Ti=V.get(B).currentProgram.getUniforms();for(let ki=0;ki<ni;ki++)Ti.setValue(N,"_gl_DrawID",ki),ve.render(Ke[ki]/ee,mt[ki])}else if(z.isInstancedMesh)ve.renderInstances(St,Fe,z.count);else if(G.isInstancedBufferGeometry){let Ke=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,mt=Math.min(G.instanceCount,Ke);ve.renderInstances(St,Fe,mt)}else ve.render(St,Fe)};function Kc(y,I,G,B){F!==null&&y.isNodeMaterial&&F.setObject(B,y),se===!0&&Rt.setState(y,G,!1),y.transparent===!0&&y.side===Ie&&y.forceSinglePass===!1?(y.side=Je,y.needsUpdate=!0,Cr(y,I,B),y.side=Yi,y.needsUpdate=!0,Cr(y,I,B),y.side=Ie):Cr(y,I,B)}this.compile=function(y,I,G=null){G===null&&(G=y),F!==null&&F.renderStart(y,I,G),w=at.get(G),w.init(I),_.push(w),G.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),y!==G&&y.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,se=Rt.init(this.clippingPlanes,xe),se===!0&&Rt.setGlobalState(this.clippingPlanes,I),F!==null&&Dt.render(w.state.shadowsArray,G,I);let B=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ft=z.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){let dt=ft[xt];Kc(dt,G,I,z),B.add(dt)}else Kc(ft,G,I,z),B.add(ft)}),w=_.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(y,I,G=null){let B=this.compile(y,I,G);return new Promise(z=>{function ft(){if(B.forEach(function(xt){let yt=V.get(xt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(xt)}),B.size===0){z(y);return}setTimeout(ft,10)}de.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ol=null;function Td(y){ol&&ol(y)}function jc(){Nn.stop()}function Qc(){Nn.start()}let Nn=new Hu;Nn.setAnimationLoop(Td),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(y){ol=y,bt.setAnimationLoop(y),y===null?Nn.stop():Nn.start()},bt.addEventListener("sessionstart",jc),bt.addEventListener("sessionend",Qc),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(y,I);let G=bt.enabled===!0&&bt.isPresenting===!0,B=T!==null&&(tt===null||G)&&T.begin(P,tt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(I),I=bt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,I,tt),w=at.get(y,_.length),w.init(I),w.state.textureUnits=Y.getTextureUnits(),_.push(w),jt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),$t.setFromProjectionMatrix(jt,Oi,I.reversedDepth),xe=this.localClippingEnabled,se=Rt.init(this.clippingPlanes,xe),M=ht.get(y,R.length),M.init(),R.push(M),bt.enabled===!0&&bt.isPresenting===!0){let xt=P.xr.getDepthSensingMesh();xt!==null&&ll(xt,I,-1/0,P.sortObjects)}ll(y,I,0,P.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),P.sortObjects===!0&&M.sort(gt,Bt),Ce=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Ce&&Vt.addToRenderList(M,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Rt.beginShadows();let z=w.state.shadowsArray;if(Dt.render(z,y,I),se===!0&&Rt.endShadows(),(B&&T.hasRenderPass())===!1){let xt=M.opaque,dt=M.transmissive;if(w.setupLights(),I.isArrayCamera){let yt=I.cameras;if(dt.length>0)for(let Et=0,Wt=yt.length;Et<Wt;Et++){let Jt=yt[Et];eh(xt,dt,y,Jt)}Ce&&Vt.render(y);for(let Et=0,Wt=yt.length;Et<Wt;Et++){let Jt=yt[Et];th(M,y,Jt,Jt.viewport)}}else dt.length>0&&eh(xt,dt,y,I),Ce&&Vt.render(y),th(M,y,I)}tt!==null&&W===0&&(Y.updateMultisampleRenderTarget(tt),Y.updateRenderTargetMipmap(tt)),B&&T.end(P),y.isScene===!0&&y.onAfterRender(P,y,I),pt.resetDefaultState(),q=-1,K=null,_.pop(),_.length>0?(w=_[_.length-1],Y.setTextureUnits(w.state.textureUnits),se===!0&&Rt.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?M=R[R.length-1]:M=null,F!==null&&F.renderEnd()};function ll(y,I,G,B){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLightProbeGrid)w.pushLightProbeGrid(y);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum($t)){B&&We.setFromMatrixPosition(y.matrixWorld).applyMatrix4(jt);let xt=j.update(y),dt=y.material;dt.visible&&M.push(y,xt,dt,G,We.z,null,I)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum($t))){let xt=j.update(y),dt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),We.copy(xt.boundingSphere.center)),We.applyMatrix4(y.matrixWorld).applyMatrix4(jt)),Array.isArray(dt)){let yt=xt.groups;for(let Et=0,Wt=yt.length;Et<Wt;Et++){let Jt=yt[Et],St=dt[Jt.materialIndex];St&&St.visible&&M.push(y,xt,St,G,We.z,Jt,I)}}else dt.visible&&M.push(y,xt,dt,G,We.z,null,I)}}let ft=y.children;for(let xt=0,dt=ft.length;xt<dt;xt++)ll(ft[xt],I,G,B)}function th(y,I,G,B){let{opaque:z,transmissive:ft,transparent:xt}=y;w.setupLightsView(G),se===!0&&Rt.setGlobalState(P.clippingPlanes,G),B&&v.viewport(et.copy(B)),z.length>0&&Rr(z,I,G),ft.length>0&&Rr(ft,I,G),xt.length>0&&Rr(xt,I,G),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function eh(y,I,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let St=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Pe(1,1,{generateMipmaps:!0,type:St?re:ui,minFilter:hi,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ft=w.state.transmissionRenderTarget[B.id],xt=B.viewport||et;ft.setSize(xt.z*P.transmissionResolutionScale,xt.w*P.transmissionResolutionScale);let dt=P.getRenderTarget(),yt=P.getActiveCubeFace(),Et=P.getActiveMipmapLevel();P.setRenderTarget(ft),P.getClearColor(ue),qt=P.getClearAlpha(),qt<1&&P.setClearColor(16777215,.5),P.clear(),Ce&&Vt.render(G);let Wt=P.toneMapping;P.toneMapping=yi;let Jt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),se===!0&&Rt.setGlobalState(P.clippingPlanes,B),Rr(y,G,B),Y.updateMultisampleRenderTarget(ft),Y.updateRenderTargetMipmap(ft),de.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let le=0,Fe=I.length;le<Fe;le++){let Me=I[le],{object:ve,geometry:Ke,material:mt,group:ni}=Me;if(mt.side===Ie&&ve.layers.test(B.layers)){let ee=mt.side;mt.side=Je,mt.needsUpdate=!0,ih(ve,G,B,Ke,mt,ni),mt.side=ee,mt.needsUpdate=!0,St=!0}}St===!0&&(Y.updateMultisampleRenderTarget(ft),Y.updateRenderTargetMipmap(ft))}P.setRenderTarget(dt,yt,Et),P.setClearColor(ue,qt),Jt!==void 0&&(B.viewport=Jt),P.toneMapping=Wt}function Rr(y,I,G){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ft=y.length;z<ft;z++){let xt=y[z],{object:dt,geometry:yt,group:Et}=xt,Wt=xt.material;Wt.allowOverride===!0&&B!==null&&(Wt=B),dt.layers.test(G.layers)&&ih(dt,I,G,yt,Wt,Et)}}function ih(y,I,G,B,z,ft){F!==null&&z.isNodeMaterial&&F.setObject(y,z),y.onBeforeRender(P,I,G,B,z,ft),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(P,I,G,B,y,ft),z.transparent===!0&&z.side===Ie&&z.forceSinglePass===!1?(z.side=Je,z.needsUpdate=!0,P.renderBufferDirect(G,I,B,z,y,ft),z.side=Yi,z.needsUpdate=!0,P.renderBufferDirect(G,I,B,z,y,ft),z.side=Ie):P.renderBufferDirect(G,I,B,z,y,ft),y.onAfterRender(P,I,G,B,z,ft)}function Cr(y,I,G){I.isScene!==!0&&(I=oi);let B=V.get(y),z=w.state.lights,ft=w.state.shadowsArray,xt=z.state.version,dt=rt.getParameters(y,z.state,ft,I,G,w.state.lightProbeGridArray),yt=rt.getProgramCacheKey(dt),Et=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Wt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=nt.get(y.envMap||B.environment,Wt),B.envMapRotation=B.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Et===void 0&&(y.addEventListener("dispose",zi),Et=new Map,B.programs=Et);let Jt=Et.get(yt);if(Jt!==void 0){if(B.currentProgram===Jt&&B.lightsStateVersion===xt)return sh(y,dt),Jt}else dt.uniforms=rt.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,G,dt),y.onBeforeCompile(dt,P),Jt=rt.acquireProgram(dt,yt),Et.set(yt,Jt),B.uniforms=dt.uniforms;let St=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(St.clippingPlanes=Rt.uniform),sh(y,dt),B.needsLights=Pd(y),B.lightsStateVersion=xt,B.needsLights&&(St.ambientLightColor.value=z.state.ambient,St.lightProbe.value=z.state.probe,St.sunLights.value=z.state.sun,St.sunLightShadows.value=z.state.sunShadow,St.directionalLights.value=z.state.directional,St.directionalLightShadows.value=z.state.directionalShadow,St.spotLights.value=z.state.spot,St.spotLightShadows.value=z.state.spotShadow,St.rectAreaLights.value=z.state.rectArea,St.ltc_1.value=z.state.rectAreaLTC1,St.ltc_2.value=z.state.rectAreaLTC2,St.pointLights.value=z.state.point,St.pointLightShadows.value=z.state.pointShadow,St.hemisphereLights.value=z.state.hemi,St.sunShadowMatrix.value=z.state.sunShadowMatrix,St.sunShadowCascade.value=z.state.sunShadowCascade,St.directionalShadowMatrix.value=z.state.directionalShadowMatrix,St.spotLightMatrix.value=z.state.spotLightMatrix,St.spotLightMap.value=z.state.spotLightMap,St.pointShadowMatrix.value=z.state.pointShadowMatrix),B.lightProbeGrid=w.state.lightProbeGridArray.length>0,B.currentProgram=Jt,B.uniformsList=null,Jt}function nh(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Fs.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function sh(y,I){let G=V.get(y);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function Ad(y,I){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(I.matrixWorld);for(let G=0,B=y.length;G<B;G++){let z=y[G];if(z.texture!==null&&z.boundingBox.containsPoint(S))return z}return null}function Rd(y,I,G,B,z){I.isScene!==!0&&(I=oi),Y.resetTextureUnits();let ft=I.fog,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,dt=tt===null?P.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Qt.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=nt.get(B.envMap||xt,yt),Wt=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Jt=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!G.morphAttributes.position,le=!!G.morphAttributes.normal,Fe=!!G.morphAttributes.color,Me=yi;B.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Me=P.toneMapping);let ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ke=ve!==void 0?ve.length:0,mt=V.get(B),ni=w.state.lights;if(se===!0&&(xe===!0||y!==K)){let ye=y===K&&B.id===q;Rt.setState(B,y,ye)}let ee=!1;B.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==ni.state.version||mt.outputColorSpace!==dt||z.isBatchedMesh&&mt.batching===!1||!z.isBatchedMesh&&mt.batching===!0||z.isBatchedMesh&&mt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&mt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&mt.instancing===!1||!z.isInstancedMesh&&mt.instancing===!0||z.isSkinnedMesh&&mt.skinning===!1||!z.isSkinnedMesh&&mt.skinning===!0||z.isInstancedMesh&&mt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&mt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&mt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&mt.instancingMorph===!1&&z.morphTexture!==null||mt.envMap!==Et||B.fog===!0&&mt.fog!==ft||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Rt.numPlanes||mt.numIntersection!==Rt.numIntersection)||mt.vertexAlphas!==Wt||mt.vertexTangents!==Jt||mt.morphTargets!==St||mt.morphNormals!==le||mt.morphColors!==Fe||mt.toneMapping!==Me||mt.morphTargetsCount!==Ke||!!mt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,mt.__version=B.version);let Ti=mt.currentProgram;ee===!0&&(Ti=Cr(B,I,z),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Ti,mt));let ki=!1,mn=!1,ts=!1,pe=Ti.getUniforms(),Le=mt.uniforms;if(v.useProgram(Ti.program)&&(ki=!0,mn=!0,ts=!0),B.id!==q&&(q=B.id,mn=!0),mt.needsLights){let ye=Ad(w.state.lightProbeGridArray,z);mt.lightProbeGrid!==ye&&(mt.lightProbeGrid=ye,mn=!0)}if(ki||K!==y){v.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),pe.setValue(N,"projectionMatrix",y.projectionMatrix),pe.setValue(N,"viewMatrix",y.matrixWorldInverse);let vn=pe.map.cameraPosition;vn!==void 0&&vn.setValue(N,Te.setFromMatrixPosition(y.matrixWorld)),A.logarithmicDepthBuffer&&pe.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,mn=!0,ts=!0)}if(mt.needsLights&&(ni.state.sunShadowMap.length>0&&pe.setValue(N,"sunShadowMap",ni.state.sunShadowMap,Y),ni.state.directionalShadowMap.length>0&&pe.setValue(N,"directionalShadowMap",ni.state.directionalShadowMap,Y),ni.state.spotShadowMap.length>0&&pe.setValue(N,"spotShadowMap",ni.state.spotShadowMap,Y),ni.state.pointShadowMap.length>0&&pe.setValue(N,"pointShadowMap",ni.state.pointShadowMap,Y)),z.isSkinnedMesh){pe.setOptional(N,z,"bindMatrix"),pe.setOptional(N,z,"bindMatrixInverse");let ye=z.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),pe.setValue(N,"boneTexture",ye.boneTexture,Y))}z.isBatchedMesh&&(pe.setOptional(N,z,"batchingTexture"),pe.setValue(N,"batchingTexture",z._matricesTexture,Y),pe.setOptional(N,z,"batchingIdTexture"),pe.setValue(N,"batchingIdTexture",z._indirectTexture,Y),pe.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&pe.setValue(N,"batchingColorTexture",z._colorsTexture,Y));let gn=G.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&D.update(z,G,Ti),(mn||mt.receiveShadow!==z.receiveShadow)&&(mt.receiveShadow=z.receiveShadow,pe.setValue(N,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Le.envMapIntensity.value=I.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=ov()),mn){if(pe.setValue(N,"toneMappingExposure",P.toneMappingExposure),mt.needsLights&&Cd(Le,ts),ft&&B.fog===!0&&At.refreshFogUniforms(Le,ft),At.refreshMaterialUniforms(Le,B,Q,X,w.state.transmissionRenderTarget[y.id]),mt.needsLights&&mt.lightProbeGrid){let ye=mt.lightProbeGrid;Le.probesSH.value=ye.texture,Le.probesMin.value.copy(ye.boundingBox.min),Le.probesMax.value.copy(ye.boundingBox.max),Le.probesResolution.value.copy(ye.resolution)}Fs.upload(N,nh(mt),Le,Y)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fs.upload(N,nh(mt),Le,Y),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(N,"center",z.center),pe.setValue(N,"modelViewMatrix",z.modelViewMatrix),pe.setValue(N,"normalMatrix",z.normalMatrix),pe.setValue(N,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ye=B.uniformsGroups;for(let vn=0,es=ye.length;vn<es;vn++){let ah=ye[vn];it.update(ah,Ti),it.bind(ah,Ti)}}return Ti}function Cd(y,I){y.ambientLightColor.needsUpdate=I,y.lightProbe.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Pd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(y,I,G){let B=V.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),V.get(y.texture).__webglTexture=I,V.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let G=V.get(y);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,G=0){tt=y,$=I,W=G;let B=null,z=!1,ft=!1;if(y){let dt=V.get(y);if(dt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(y.viewport),Ct.copy(y.scissor),wt=y.scissorTest,v.viewport(et),v.scissor(Ct),v.setScissorTest(wt),q=-1;return}else if(dt.__webglFramebuffer===void 0)Y.setupRenderTarget(y);else if(dt.__hasExternalTextures)Y.rebindTextures(y,V.get(y.texture).__webglTexture,V.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Wt=y.depthTexture;if(dt.__boundDepthTexture!==Wt){if(Wt!==null&&V.has(Wt)&&(y.width!==Wt.image.width||y.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let Et=V.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?B=Et[I][G]:B=Et[I],z=!0):y.samples>0&&Y.useMultisampledRTT(y)===!1?B=V.get(y).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[G]:B=Et,et.copy(y.viewport),Ct.copy(y.scissor),wt=y.scissorTest}else et.copy(vt).multiplyScalar(Q).floor(),Ct.copy(Xt).multiplyScalar(Q).floor(),wt=Be;if(G!==0&&(B=H),v.bindFramebuffer(N.FRAMEBUFFER,B)&&v.drawBuffers(y,B),v.viewport(et),v.scissor(Ct),v.setScissorTest(wt),z){let dt=V.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,G)}else if(ft){let dt=I;for(let yt=0;yt<y.textures.length;yt++){let Et=V.get(y.textures[yt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+yt,Et.__webglTexture,G,dt)}}else if(y!==null&&G!==0){let dt=V.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,G)}q=-1};function rh(y){let I=V.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=A.textureFormatReadable(y.format),I.__typeReadable=A.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,G,B,z,ft,xt,dt=0){if(!(y&&y.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=V.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(yt=yt[xt]),yt){v.bindFramebuffer(N.FRAMEBUFFER,yt);try{let Et=y.textures[dt],Wt=Et.format,Jt=Et.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let St=rh(Et);if(St.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-B&&G>=0&&G<=y.height-z&&N.readPixels(I,G,B,z,lt.convert(Wt),lt.convert(Jt),ft)}finally{let Et=tt!==null?V.get(tt).__webglFramebuffer:null;v.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,I,G,B,z,ft,xt,dt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=V.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(yt=yt[xt]),yt)if(I>=0&&I<=y.width-B&&G>=0&&G<=y.height-z){v.bindFramebuffer(N.FRAMEBUFFER,yt);let Et=y.textures[dt],Wt=Et.format,Jt=Et.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let St=rh(Et);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(I,G,B,z,lt.convert(Wt),lt.convert(Jt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Fe=tt!==null?V.get(tt).__webglFramebuffer:null;v.bindFramebuffer(N.FRAMEBUFFER,Fe);let Me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pu(N,Me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(le),N.deleteSync(Me),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,G=0){let B=Math.pow(2,-G),z=Math.floor(y.image.width*B),ft=Math.floor(y.image.height*B),xt=I!==null?I.x:0,dt=I!==null?I.y:0;Y.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,xt,dt,z,ft),v.unbindTexture()},this.copyTextureToTexture=function(y,I,G=null,B=null,z=0,ft=0){let xt,dt,yt,Et,Wt,Jt,St,le,Fe,Me=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(G!==null)xt=G.max.x-G.min.x,dt=G.max.y-G.min.y,yt=G.isBox3?G.max.z-G.min.z:1,Et=G.min.x,Wt=G.min.y,Jt=G.isBox3?G.min.z:0;else{let Le=Math.pow(2,-z);xt=Math.floor(Me.width*Le),dt=Math.floor(Me.height*Le),y.isDataArrayTexture?yt=Me.depth:y.isData3DTexture?yt=Math.floor(Me.depth*Le):yt=1,Et=0,Wt=0,Jt=0}B!==null?(St=B.x,le=B.y,Fe=B.z):(St=0,le=0,Fe=0);let ve=lt.convert(I.format),Ke=lt.convert(I.type),mt;I.isData3DTexture?(Y.setTexture3D(I,0),mt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Y.setTexture2DArray(I,0),mt=N.TEXTURE_2D_ARRAY):(Y.setTexture2D(I,0),mt=N.TEXTURE_2D),v.activeTexture(N.TEXTURE0),v.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),v.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),v.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let ni=v.getParameter(N.UNPACK_ROW_LENGTH),ee=v.getParameter(N.UNPACK_IMAGE_HEIGHT),Ti=v.getParameter(N.UNPACK_SKIP_PIXELS),ki=v.getParameter(N.UNPACK_SKIP_ROWS),mn=v.getParameter(N.UNPACK_SKIP_IMAGES);v.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),v.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),v.pixelStorei(N.UNPACK_SKIP_PIXELS,Et),v.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),v.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt);let ts=y.isDataArrayTexture||y.isData3DTexture,pe=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Le=V.get(y),gn=V.get(I),ye=V.get(Le.__renderTarget),vn=V.get(gn.__renderTarget);v.bindFramebuffer(N.READ_FRAMEBUFFER,ye.__webglFramebuffer),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let es=0;es<yt;es++)ts&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(y).__webglTexture,z,Jt+es),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(I).__webglTexture,ft,Fe+es)),N.blitFramebuffer(Et,Wt,xt,dt,St,le,xt,dt,N.DEPTH_BUFFER_BIT,N.NEAREST);v.bindFramebuffer(N.READ_FRAMEBUFFER,null),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||V.has(y)){let Le=V.get(y),gn=V.get(I);v.bindFramebuffer(N.READ_FRAMEBUFFER,L),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let ye=0;ye<yt;ye++)ts?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.__webglTexture,z,Jt+ye):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Le.__webglTexture,z),pe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,ft,Fe+ye):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,ft),z!==0?N.blitFramebuffer(Et,Wt,xt,dt,St,le,xt,dt,N.COLOR_BUFFER_BIT,N.NEAREST):pe?N.copyTexSubImage3D(mt,ft,St,le,Fe+ye,Et,Wt,xt,dt):N.copyTexSubImage2D(mt,ft,St,le,Et,Wt,xt,dt);v.bindFramebuffer(N.READ_FRAMEBUFFER,null),v.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pe?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(mt,ft,St,le,Fe,xt,dt,yt,ve,Ke,Me.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(mt,ft,St,le,Fe,xt,dt,yt,ve,Me.data):N.texSubImage3D(mt,ft,St,le,Fe,xt,dt,yt,ve,Ke,Me):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,St,le,xt,dt,ve,Ke,Me.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,St,le,Me.width,Me.height,ve,Me.data):N.texSubImage2D(N.TEXTURE_2D,ft,St,le,xt,dt,ve,Ke,Me);v.pixelStorei(N.UNPACK_ROW_LENGTH,ni),v.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),v.pixelStorei(N.UNPACK_SKIP_PIXELS,Ti),v.pixelStorei(N.UNPACK_SKIP_ROWS,ki),v.pixelStorei(N.UNPACK_SKIP_IMAGES,mn),ft===0&&I.generateMipmaps&&N.generateMipmap(mt),v.unbindTexture()},this.initRenderTarget=function(y){V.get(y).__webglFramebuffer===void 0&&Y.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Y.setTextureCube(y,0):y.isData3DTexture?Y.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Y.setTexture2DArray(y,0):Y.setTexture2D(y,0),v.unbindTexture()},this.resetState=function(){$=0,W=0,tt=null,v.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var lv=new Xi(-1,1,1,-1,0,1),Rc=new Ae;Rc.setAttribute("position",new me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var cv=`
in vec3 position; out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,hv=`precision highp float; precision highp int; precision highp sampler2D; uniform float uDither;
// GPUs round down when they store half floats, which would quietly drain mass and energy a little at every step.
// store() rounds to a representable value up or down at random, so the average stays right.
vec4 store(vec4 v) {
  // The gap between neighbouring half floats comes straight from the exponent bits. exp2 and log2 are allowed to
  // be off by a hair, and then every stored value lands just below a half float and loses a whole step: about 3% a second.
  uvec4 e = (floatBitsToUint(max(abs(v), vec4(6.2e-5))) & 0x7f800000u) - 0x05000000u; vec4 ulp = uintBitsToFloat(e), inv = uintBitsToFloat(0x7f000000u - e); vec3 p = fract(vec3(gl_FragCoord.xyx) * vec3(0.1031, 0.1030, 0.0973) + uDither); p += dot(p, p.yzx + 33.33);
  return floor(v * inv + fract((p.xxyx + p.yzzz) * p.zyxy)) * ulp;
}
`,Eo={value:0},Ac=new Set,$u=()=>{let n=new Ci;for(let t of Ac)n.add(new ae(Rc,t.material));return n},Nt=class{constructor(t,e,i={},{blending:s=null,outputs:r=1,defines:a={}}={}){let o=r===1?`layout(location = 0) out vec4 o0;
`:Array.from({length:r},(l,c)=>`layout(location = ${c}) out vec4 o${c};
`).join("");this.u={};for(let l in i)this.u[l]={value:i[l]};this.u.uDither=Eo,this.material=new Rs({name:t,glslVersion:mr,vertexShader:`precision highp float;
`+cv,fragmentShader:hv+o+`in vec2 vUv;
`+e,uniforms:this.u,defines:a,depthTest:!1,depthWrite:!1,blending:s||Pi,transparent:!!s}),s===_i&&(this.material.blendSrc=ci,this.material.blendDst=ci,this.material.blendEquation=Bi),this.mesh=new ae(Rc,this.material),this.mesh.frustumCulled=!1,this.scene=new Ci,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1,Ac.add(this)}set(t){for(let e in t){let i=this.u[e];if(!i)throw new Error(`${this.material.name}: no uniform ${e}`);let s=t[e];i.value=s}return this}render(t,e){let i=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,lv),t.autoClear=i}dispose(){this.material.dispose(),Ac.delete(this)}};function ne(n,t,{type:e=re,format:i=we,filter:s=he,count:r=1,wrap:a=ze,mip:o=!1}={}){return new Pe(n,t,{type:e,format:i,magFilter:s,minFilter:o?hi:s,wrapS:a,wrapT:a,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:o,count:r,colorSpace:ke})}var Ii=class{constructor(t,e,i){this.r=ne(t,e,i),this.w=ne(t,e,i)}swap(){let t=this.r;this.r=this.w,this.w=t}get tex(){return this.r.texture}clear(t){for(let e of[this.r,this.w])t.setRenderTarget(e),t.setClearColor(0,0),t.clear(!0,!1,!1)}dispose(){this.r.dispose(),this.w.dispose()}};var Ne={fov:30,sun:{azimuth:-118,elevation:34,color:[1,.8,.585],irradiance:11,angle:1},window:{bars:[-.145,.215],rails:[-.17,.205],half:.013,s:[-.52,.58],t:[-.4,.46]},roomTurn:-.361,jug:{park:[-.15,0,-.092]},lightmap:{x:[-.55,.55],z:[-.55,.45]},views:{hero:{eye:[.115,.325,.44],at:[.004,.04,.002],fstop:5.6},top:{eye:[.01,.505,.105],at:[0,.06,0],fstop:8},close:{eye:[-.055,.175,.205],at:[.004,.064,-.004],fstop:5.6},side:{eye:[.06,.092,.47],at:[0,.052,0],fstop:5.6},room:{eye:[.33,.3,.69],at:[-.015,.052,-.05],fstop:4}}};var Pc=Math.PI/180,yr=Ne.sun,Ye=Ne.window,Ao=yr.azimuth*Pc,Cc=yr.elevation*Pc,ii=new C(Math.cos(Cc)*Math.cos(Ao),Math.sin(Cc),Math.cos(Cc)*Math.sin(Ao)),Kn=new C(-Math.sin(Ao),0,Math.cos(Ao)),In=new C().crossVectors(Kn,ii);In.y<0&&In.negate();var Ju=new C(...yr.color).multiplyScalar(yr.irradiance),Ge=n=>{let t=String(+(+n).toFixed(6));return/[.e]/.test(t)?t:t+".0"},To=n=>`vec3(${Ge(n.x)}, ${Ge(n.y)}, ${Ge(n.z)})`,Mi=`
const vec3 SUN_DIR = ${To(ii)}; const vec3 SUN_X = ${To(Kn)}; const vec3 SUN_Y = ${To(In)}; const vec3 SUN_E = ${To(Ju)};
uniform highp sampler2D uShadowMap; uniform vec4 uShadowSpan; uniform vec4 uShadowSet; uniform float uSun;
// the window frame is 1.7 m away, so its shadow has a soft edge about 1.5 cm wide
float windowLight(vec3 p) {
  vec2 q = vec2(dot(p, SUN_X), dot(p, SUN_Y)); const float b = 0.015;
  float a = smoothstep(${Ge(Ye.s[0])} - b, ${Ge(Ye.s[0])} + b, q.x) * (1.0 - smoothstep(${Ge(Ye.s[1])} - b, ${Ge(Ye.s[1])} + b, q.x)) * smoothstep(${Ge(Ye.t[0])} - b, ${Ge(Ye.t[0])} + b, q.y) * (1.0 - smoothstep(${Ge(Ye.t[1])} - b, ${Ge(Ye.t[1])} + b, q.y));
  ${Ye.bars.map(n=>`a *= 1.0 - (smoothstep(${Ge(n-Ye.half)} - b, ${Ge(n-Ye.half)} + b, q.x) - smoothstep(${Ge(n+Ye.half)} - b, ${Ge(n+Ye.half)} + b, q.x));`).join(`
  `)}
  ${Ye.rails.map(n=>`a *= 1.0 - (smoothstep(${Ge(n-Ye.half)} - b, ${Ge(n-Ye.half)} + b, q.y) - smoothstep(${Ge(n+Ye.half)} - b, ${Ge(n+Ye.half)} + b, q.y));`).join(`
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
  float w = max(uShadowSet.y * sum / cnt, uShadowSpan.w * 1.1), lit = 0.0;
  for (float i = 0.0; i < taps; i++) { vec2 o = spiral(i, taps, phi) * w; lit += 1.0 - smoothstep(0.0, uShadowSpan.w * 1.5 + w * 0.25, textureLod(uShadowMap, q.xy + o * k, 0.0).x - q.z - bias - length(o) * 0.9); }
  return lit / taps;
}
`,Ro=class{constructor(t,e,i){this.renderer=t,this.half=.3,this.center=new Tt(.01,.055),this.rt=new Pe(e,e,{type:t.extensions.get("EXT_color_buffer_float")?ge:re,format:di,minFilter:ie,magFilter:ie}),this.uniforms={uShadowMap:{value:this.rt.texture},uShadowSpan:{value:new _t(this.center.x,this.center.y,this.half,2*this.half/e)},uShadowSet:{value:new _t(18,Math.tan(.5*yr.angle*Pc),1,0)},uSun:{value:1}};let s=this.camera=new Xi(-this.half,this.half,this.half,-this.half,.1,3),r=Kn.clone().multiplyScalar(this.center.x).addScaledVector(In,this.center.y),a=new kt().makeBasis(Kn,In,new C().crossVectors(Kn,In));this.flip=new C().crossVectors(Kn,In).dot(ii)<0,this.flip&&(a.makeBasis(Kn.clone().negate(),In,ii),s.left=this.half,s.right=-this.half),s.quaternion.setFromRotationMatrix(a),s.position.copy(r).addScaledVector(ii,1.5),s.updateProjectionMatrix(),s.updateMatrixWorld(),this.material=new fe({side:Ie,uniforms:{uSunDir:{value:ii},uTime:{value:0},uWind:{value:1}},fragmentShader:"varying float vH; void main() { gl_FragColor = vec4(vH, 0.0, 0.0, 1.0); }",vertexShader:`varying float vH; attribute float aBend; uniform vec3 uSunDir; uniform float uTime, uWind; ${i}
      void main() { vec4 p = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
      #endif
      p = modelMatrix * p; p.xyz += sway(p.xyz, aBend, uTime) * uWind; vH = dot(p.xyz, uSunDir); gl_Position = projectionMatrix * viewMatrix * p; }`}),this.material.defaultAttributeValues.aBend=[0]}render(t,e,i){let s=this.renderer,r=t.overrideMaterial,a=t.background,o=t.environment;this.camera.layers.set(e),t.overrideMaterial=this.material,t.background=null,t.environment=null,s.setRenderTarget(this.rt);let l=s.getContext(),c=s.autoClear;s.state.buffers.depth.setMask(!0),s.state.buffers.color.setMask(!0),l.clearBufferfv(l.COLOR,0,[-9,0,0,1]),l.clearBufferfv(l.DEPTH,0,[1]),s.autoClear=!1,s.render(t,this.camera),t.overrideMaterial=r,i&&(this.camera.layers.enableAll(),s.render(i,this.camera)),s.autoClear=c,t.background=a,t.environment=o,s.setRenderTarget(null)}};var dv="vec3 c = textureLod(uSrc, vUv, 0.0).rgb; c *= c; o0 = vec4(c / max(1.0 - max(c.r, max(c.g, c.b)), 0.012), 1.0);";function Zu(n,t){let s=document.createElement("canvas");s.width=128,s.height=64;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,128,64);let a=r.getImageData(0,0,128,64).data,o=Array.from({length:9},()=>[0,0,0]);for(let h=0;h<64;h++)for(let d=0;d<128;d++){let u=Math.PI*(h+.5)/64,p=((d+.5)/128-.5)*2*Math.PI,g=Math.sin(u)*Math.cos(p),x=Math.cos(u),f=Math.sin(u)*Math.sin(p),m=Math.sin(u)*(Math.PI/64)*(2*Math.PI/128),b=t&&x<0,E=(h*128+d)*4,S=b?t:[a[E],a[E+1],a[E+2]].map(R=>(R/255)**2),M=b?1:1/Math.max(1-Math.max(...S),.012),w=[.282095,.488603*x,.488603*f,.488603*g,1.092548*g*x,1.092548*x*f,.315392*(3*f*f-1),1.092548*g*f,.546274*(g*g-x*x)];for(let R=0;R<9;R++)for(let _=0;_<3;_++)o[R][_]+=S[_]*M*w[R]*m}let l=[Math.PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398],c=[.282095,.488603,.488603,.488603,1.092548,1.092548,.315392,1.092548,.546274];return o.map((h,d)=>new C(...h).multiplyScalar(l[d]*c[d]))}var Zi=`
uniform vec3 uSH[9];
vec3 skyIrradiance(vec3 n) { return max(vec3(0.0), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * n.x * n.y + uSH[5] * n.y * n.z + uSH[6] * (3.0 * n.z * n.z - 1.0) + uSH[7] * n.x * n.z + uSH[8] * (n.x * n.x - n.y * n.y)); }`,dn=`
uniform sampler2D uRoom;
vec3 room(vec3 d, float lod) { return textureLod(uRoom, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }`,fv=[.14,.075,.04],pv=[3.38,2.7,1.98];function Ic(n,t,e){let i=new Xe(t);i.generateMipmaps=!1,i.minFilter=i.magFilter=he,i.colorSpace=ke,i.needsUpdate=!0;let s=ne(t.width,t.height,{mip:!0,wrap:ln});s.texture.wrapT=ze,s.texture.mapping=$n;let r=new Nt("room-decode","uniform sampler2D uSrc; void main() {"+dv+"}",{uSrc:i});r.render(n,s),n.setRenderTarget(null),r.dispose(),i.dispose();let a=Zu(e||t),o=[0,1,2].map(g=>{let x=f=>f.getComponent(g);return x(a[0])+x(a[1])-x(a[6])-x(a[8])}),l=o.map((g,x)=>fv[x]*(g+pv[x])/Math.PI),c=ne(1024,512,{wrap:ln});c.texture.wrapT=ze,c.texture.mapping=$n;let h=new Nt("room-over-table","uniform sampler2D uSrc; uniform vec3 uWood; void main() { o0 = vec4(mix(uWood, textureLod(uSrc, vUv, 1.0).rgb, smoothstep(0.494, 0.502, vUv.y)), 1.0); }",{uSrc:s.texture,uWood:new C(...l)});h.render(n,c),n.setRenderTarget(null),h.dispose();let d=new Os(n),u=n.debug.checkShaderErrors;n.debug.checkShaderErrors=!1;let p=d.fromEquirectangular(c.texture);return n.debug.checkShaderErrors=u,d.dispose(),{texture:s.texture,env:p.texture,sh:Zu(e||t,l),dispose(){s.dispose(),p.dispose()}}}function Ku(n){let t=new DataView(n);if(t.getUint32(0,!1)!==1129664561)throw new Error("scene.bin: wrong header");let e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r={};for(let a of i.meshes){let o=a.stride/2,l=new Uint16Array(n,s+a.at,a.v*o),c=new Int16Array(n,s+a.at,a.v*o),h=new Float32Array(a.v*3),d=new Int16Array(a.v*4),u=a.uv.map(()=>new Float32Array(a.v*2));for(let g=0;g<a.v;g++){let x=g*o;for(let f=0;f<3;f++)h[g*3+f]=a.lo[f]+l[x+f]/65535*(a.hi[f]-a.lo[f]),d[g*4+f]=c[x+3+f];a.uv.forEach(([f,m],b)=>{for(let E=0;E<2;E++)u[b][g*2+E]=f[E]+l[x+6+b*2+E]/65535*(m[E]-f[E])})}let p=new Ae;p.setAttribute("position",new me(h,3)),p.setAttribute("normal",new me(d,4,!0)),p.setAttribute("uv",new me(u[0],2)),u[1]&&p.setAttribute("uv1",new me(u[1],2)),p.setIndex(new me(a.wide?new Uint32Array(n,s+a.iat,a.i):new Uint16Array(n,s+a.iat,a.i),1)),p.computeBoundingSphere(),r[a.name]=p}return{geo:r,beans:i.beans,leaves:i.leaves,pot:i.pot,candle:i.candle}}var ct=Object.freeze({R:.053,RIM_R:.0532,DEPTH:.05,INNER_H:.062,FLOOR_Y:.0185,WALL:.0042,N:3,M:2.4}),te=ct.FLOOR_Y+ct.DEPTH,fi=ct.FLOOR_Y+ct.INNER_H;function Ln(n){let t=Math.min(1,Math.max(0,n/ct.INNER_H));return ct.RIM_R*Math.pow(Math.max(0,1-Math.pow(1-t,ct.N)),1/ct.M)}var Ki=ct.RIM_R,Co=`
float cupInnerRadius(float y) {
  float t = clamp(y / ${ct.INNER_H.toFixed(5)}, 0.0, 1.0);
  return ${ct.RIM_R.toFixed(5)} * pow(max(0.0, 1.0 - pow(1.0 - t, ${ct.N.toFixed(2)})), ${(1/ct.M).toFixed(6)});
}`,Lc=Object.freeze({coffee:{rho:978,nu:42e-8,sigma:.052},water:{rho:978,nu:41e-8,sigma:.064},honey:{rho:1400,nu:.002,sigma:.055},cream:{rho:990,nu:4e-6,sigma:.046}}),bi=9.81;var jn=`
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
vec3 wavy(vec3 n, vec3 p, float f, float h) { p *= f; float c = vnoise(p); vec3 g = (vec3(vnoise(p + vec3(0.12, 0, 0)), vnoise(p + vec3(0, 0.12, 0)), vnoise(p + vec3(0, 0, 0.12))) - c) * (h * f / 0.12); return normalize(n - g + n * dot(g, n)); }
// distance to the nearest of a set of scattered points: speckles, bubbles, pores
vec2 cells(vec3 p) { vec3 i = floor(p), f = fract(p); float d = 9.0, id = 0.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 o = vec3(x, y, z), c = i + o; vec3 r = o + vec3(h31(c), h31(c + 17.0), h31(c + 43.0)) - f; float q = dot(r, r); if (q < d) { d = q; id = h31(c + 91.0); } } return vec2(sqrt(d), id); }
`,Dc=Ne.lightmap.x,Nc=Ne.lightmap.z,Sr=n=>{let t=String(n);return/[.e]/.test(t)?t:t+".0"},Uc=Zi+`
#ifndef SELF_JUG
#define SELF_JUG 0
#endif
uniform sampler2D uLmTable, uLmJug; uniform vec4 uLmRange; uniform float uGI, uJugDown; uniform vec4 uBounce;
vec3 tableLight(vec3 p) { // light arriving on the table at p, baked; the parked jug's shade fades as it is lifted
  vec2 q = vec2((p.x - (${Sr(Dc[0])})) / ${Sr(Dc[1]-Dc[0])}, (p.z - (${Sr(Nc[0])})) / ${Sr(Nc[1]-Nc[0])}); q = clamp(q, 0.004, 0.996);
  vec3 a = texture2D(uLmTable, q).rgb, b = texture2D(uLmJug, q).rgb; return 3.14159265 * mix(a * a * uLmRange.x, b * b * uLmRange.y, SELF_JUG > 0 ? 0.0 : uJugDown);
}
vec3 bounceFromCup(vec3 p, vec3 n) { // color thrown back by the lit surface of the drink
  vec3 d = vec3(0.0, ${te.toFixed(4)}, 0.0) - p; float l = length(d); float k = max(0.0, dot(n, d / l)) * max(0.0, p.y - ${(te-.002).toFixed(4)}) / l; return uBounce.rgb * k * ${(ct.R*ct.R).toFixed(6)} / (l * l + ${(ct.R*ct.R).toFixed(6)}) * 3.14159265;
}`,Fc=`
vec3 sway(vec3 w, float k, float t) {
  if (k <= 0.0) return vec3(0.0);
  if (k > 1.5) return vec3(0.0, (k - 2.0) * 0.0011 * (0.5 + 0.5 * sin(t * 0.9 + w.x * 34.0 + w.z * 21.0)), 0.0);
  float h = max(0.0, w.y - 0.078), g = 0.55 + 0.45 * sin(t * 0.37) * sin(t * 0.23 + 1.0); vec2 a = vec2(sin(t * 1.3 + w.x * 9.0), cos(t * 1.07 + w.z * 11.0)) * 0.21 * h * h + vec2(0.12 * h * h, 0.05 * h * h);
  return g * k * vec3(a.x, 0.0, a.y) + k * g * smoothstep(0.0, 0.03, h) * 0.0009 * vec3(sin(t * 5.1 + w.z * 90.0), sin(t * 6.3 + w.x * 80.0), cos(t * 4.7 + w.y * 95.0));
}`;function ju(n,t,e){return{...t.uniforms,uSH:{value:n.sh},uRoom:{value:n.texture},uLmTable:{value:e.lmTable},uLmJug:{value:e.lmJug},uLmObj:{value:e.lmObjects},uLmRange:{value:new _t(e.range.lm_table,e.range.lm_table_jug,e.range.lm_objects,0)},uGI:{value:1},uJugDown:{value:1},uBounce:{value:new _t(0,0,0,0)},uTime:{value:0},uWind:{value:1},uRim:{value:1},uSSS:{value:1},uNormals:{value:1},uDecals:{value:1},uCaustics:{value:1},uProc:{value:1},uTexel:{value:new Tt(1,1)},uVP:{value:new kt},uCandle:{value:new _t(0,0,0,0)}}}var Qu=Gt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunV * sunTint;");if(!Qu.includes("sunV"))throw new Error("three.js light chunk changed");function wi(n,t,{lm:e="none",vertex:i="",vertexPars:s="",pars:r="",detail:a="",after:o="",specular:l="",light:c="",world:h="",uniforms:d={},spec:u=1,self:p=0,lift:g="",key:x}={}){return n.envMapIntensity=1,n.customProgramCacheKey=()=>x||n.name,n.onBeforeCompile=f=>{Object.assign(f.uniforms,t,d),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uWind;
${Fc}
attribute float aBend;
${e==="objects"?"attribute vec2 uv1;":""}
${s}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vLP = position; vUv0 = uv; ${e==="objects"?"vLm = uv1;":"vLm = vec2(0.0);"}
${i}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.0); vec3 n = objectNormal;
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
        #endif
        vWP = (modelMatrix * w).xyz; vWN = normalize(mat3(modelMatrix) * n); vec3 dW = sway(vWP, aBend, uTime) * uWind; ${h} vWP += dW; mvPosition.xyz += mat3(viewMatrix) * dW; gl_Position = projectionMatrix * mvPosition; }`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vLP; varying vec2 vLm; varying vec2 vUv0; uniform float uTime, uRim, uSSS, uNormals, uDecals, uCaustics, uProc; uniform sampler2D uLmObj; uniform vec2 uTexel; uniform vec4 uCandle;
#define SELF_JUG ${p}
${Mi}
${Uc}
${jn}

        vec3 bump(vec3 n, float h, float k) { vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, n), b = cross(n, dx); float d = dot(dx, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * uNormals * g); }
${r}`).replace("#include <lights_physical_fragment>",`vec3 wN = inverseTransformDirection(normal, viewMatrix), wV = normalize(cameraPosition - vWP); float occl = 1.0;
${a}
normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);
        #ifdef USE_CLEARCOAT
          clearcoatNormal = normalize((viewMatrix * vec4(mix(normalize(vWN) * faceDirection, wN, 0.25), 0.0)).xyz);
        #endif
        #include <lights_physical_fragment>
        float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP${g}, normalize(vWN) * faceDirection, ign(gl_FragCoord.xy) * 6.2832); vec3 sunTint = vec3(1.0);
${c}`).replace("#include <lights_fragment_begin>",Qu).replace("#include <lights_fragment_maps>",`
        vec3 open = skyIrradiance(wN); vec3 tl = tableLight(vWP); vec3 up = skyIrradiance(vec3(0.0, 1.0, 0.0));
        ${p?"vec3 baked = open * 0.42 + up * 0.50;":e==="objects"?"vec3 lmT = texture2D(uLmObj, vLm).rgb; vec3 baked = 3.14159265 * lmT * lmT * uLmRange.z;"+(x==="napkin"?" if (!gl_FrontFacing) baked = open * 0.30 + up * vec3(0.16, 0.14, 0.12) + SUN_E * SUN_DIR.y * uSun * windowLight(vWP) * vec3(0.045, 0.036, 0.027);":""):e==="table"?"vec3 baked = tl;":`
        float hi = clamp(vWP.y / 0.09, 0.0, 1.0); vec3 baked = open * mix(clamp(dot(tl, vec3(0.333)) / dot(up, vec3(0.333)), 0.0, 1.2), 1.0, hi * hi) + max(0.0, 0.5 - 0.5 * wN.y) * vec3(0.062, 0.026, 0.012) * (tl + SUN_E * SUN_DIR.y * uSun * windowLight(vWP)) * exp(-vWP.y * 7.0);`}
        vec3 gi = mix(open * 0.14, baked, uGI) + bounceFromCup(vWP, wN) * uGI; irradiance += gi * occl;
        float so = ${Sr(u)} * occl * mix(1.0, clamp(pow(max(0.0, dot(baked, vec3(0.333)) / max(dot(open, vec3(0.333)), 0.05) * 1.1), 1.4), 0.08, 1.0), 0.90 * uGI);
        radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * so;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness) * so;
        #endif
        ${l}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ vec3 cd = uCandle.xyz - vWP; float c2 = dot(cd, cd) + 0.0004; reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.52, 0.16) * uCandle.w * max(0.0, 0.3 + 0.7 * dot(wN, cd * inversesqrt(c2))) / c2 * 0.31830989; }
${o}`)},n}var mv=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) { vec3 a = dFdx(p), b = dFdy(p); vec2 c = dFdx(uv), d = dFdy(uv); vec3 x = cross(b, n), y = cross(n, a), T = x * c.x + y * d.x, B = x * c.y + y * d.y; float s = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return mat3(T * s, B * s, n); }`,Po=`
uniform sampler2D uPhotons; uniform vec4 uPhotonOn; uniform vec2 uJugAt; uniform vec3 uPhotonTint;
vec3 glassTint(vec3 p) { // light that crossed the drink in the glass cup takes on its colour
  if (uPhotonOn.y <= 0.0) return vec3(1.0); vec3 c = vec3(0.0, 0.045, 0.0) - p; float s = dot(c, SUN_DIR); return mix(vec3(1.0), uPhotonTint, step(0.0, s) * smoothstep(0.057, 0.045, length(c - SUN_DIR * s)) * uCaustics);
}
float glassLight(vec3 p) {
  float k = 1.0; vec2 a = (p.xz - uJugAt) / 0.32 + 0.5, b = p.xz / 0.32 + 0.5; vec2 e = min(a, 1.0 - a), f = min(b, 1.0 - b);
  if (uPhotonOn.x > 0.0 && min(e.x, e.y) > 0.0) { float v = texture2D(uPhotons, a).r; k *= mix(1.0, v * v * 6.0, uPhotonOn.x * smoothstep(0.0, 0.03, min(e.x, e.y))); }
  if (uPhotonOn.y + uPhotonOn.z > 0.0 && min(f.x, f.y) > 0.0) { vec2 v = texture2D(uPhotons, b).gb; v *= v * 6.0; k *= mix(1.0, dot(v, uPhotonOn.yz), clamp(uPhotonOn.y + uPhotonOn.z, 0.0, 1.0) * smoothstep(0.0, 0.03, min(f.x, f.y))); }
  return mix(1.0, k, uCaustics);
}`,Io="sunV *= glassLight(vWP); sunTint = glassTint(vWP);";function td(n,t){let e={},i=c=>new ir(c),s={uPhotons:{value:t.photons},uPhotonOn:{value:new _t(1,0,0,0)},uJugAt:{value:new Tt},uPhotonTint:{value:new C(1,1,1)}};e.photons=s;let r=e.wet={uWet:{value:0},uWetColor:{value:new C(.3,.14,.05)}},a={uMark:{value:t.mark}},o=`
    { vec3 q = vLP; vec2 c = cells(q * 760.0), c2 = cells(q * 330.0 + 5.0); float speck = smoothstep(0.30, 0.16, c.x) * step(0.80, c.y) * 0.75 + smoothstep(0.26, 0.12, c2.x) * step(0.90, c2.y);
      float pool = fbm(q * 95.0); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.965, 0.955, 0.93), pool * uProc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.135, 0.075), clamp(speck, 0.0, 1.0) * 0.62 * uProc);
      roughnessFactor = mix(roughnessFactor, 0.10 + 0.09 * pool, uProc); wN = wavy(wN, q, 150.0, 0.000085 * uProc * uNormals); wN = wavy(wN, q, 420.0, 0.000014 * uProc * uNormals); }`;e.cup=wi(i({name:"cup",color:new It(.8,.775,.73),roughness:.13}),n,{lm:"objects",uniforms:{...r,...a},pars:"uniform float uWet; uniform vec3 uWetColor; uniform sampler2D uMark; float edge;",detail:`${o}
      float y = vWP.y, rr = length(vWP.xz); edge = smoothstep(${(fi-.0022).toFixed(4)}, ${(fi+.0012).toFixed(4)}, y + 0.0009 * (fbm(vLP * 160.0) - 0.5));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), edge * 0.80 * uProc); // iron-rich glaze breaks brown where it runs thin
      float raw = 1.0 - smoothstep(0.0098, 0.0106, y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.385, 0.27), raw); roughnessFactor = mix(roughnessFactor, 0.82, raw);
      if (rr > ${(ct.RIM_R-.004).toFixed(4)} * smoothstep(0.012, 0.05, y) && dot(wN.xz, vWP.xz) > 0.0) { // the equation, printed under the glaze on the outside
        float a = atan(vWP.x, vWP.z) - 0.02; vec2 m = vec2(a * 0.056 / 0.082 + 0.5, (y - 0.0425) / 0.0205 + 0.5); if (min(m.x, m.y) > 0.0 && max(m.x, m.y) < 1.0) { float ink = texture2D(uMark, m).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.085, 0.20), ink * 0.90 * uDecals); } }
      if (rr < ${(ct.RIM_R+2e-4).toFixed(4)} && y > ${(te-.004).toFixed(4)} && y < ${fi.toFixed(4)}) { float up = y - ${te.toFixed(4)}, th = atan(vWP.z, vWP.x); float line = uWet * (0.55 + 0.9 * vnoise(vec3(th * 7.0, 0.0, 3.0))) , w = 1.0 - smoothstep(line * 0.7, line + 0.0006, up); diffuseColor.rgb *= mix(vec3(1.0), uWetColor * 0.6 + 0.55, w * 0.85); roughnessFactor = mix(roughnessFactor, 0.035, w); }`,after:`{ float thin = exp(-max(0.0, ${fi.toFixed(4)} - vWP.y) / 0.0055); float back = max(0.0, dot(-wN, SUN_DIR)); float through = uSun * windowLight(vWP) * uSSS; // sunlight glowing through the thin lip
      reflectedLight.directDiffuse += SUN_E * through * vec3(0.95, 0.66, 0.42) * diffuseColor.rgb * 0.31830989 * (0.16 * thin * back + 0.012 * back); }`,key:"cup"}),e.saucer=wi(i({name:"saucer",color:new It(.8,.775,.73),roughness:.13}),n,{lm:"objects",uniforms:s,pars:Po,light:Io,detail:`${o} { float r = length(vLP.xz), e = smoothstep(0.0786, 0.0806, r + 0.0008 * (fbm(vLP * 160.0) - 0.5)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.215, 0.115), e * 0.8 * uProc); }`,key:"saucer"}),e.drops={uDrops:{value:Array.from({length:12},()=>new _t)},uDropTint:{value:Array.from({length:12},()=>new _t)}},e.tableMirror={uTableMirror:{value:null},uTableMirrorOn:{value:0}},e.table=wi(i({name:"table",color:16777215,roughness:.5,clearcoat:.38,clearcoatRoughness:.17}),n,{lm:"table",uniforms:{uC:{value:t.walnutColor},uD:{value:t.walnutDetail},...s,...e.drops,...e.tableMirror},pars:Po+"uniform sampler2D uC, uD, uTableMirror; uniform float uTableMirrorOn; uniform vec4 uDrops[12], uDropTint[12]; float coatR;",light:Io,detail:`{ vec3 c = texture2D(uC, vUv0).rgb, d = texture2D(uD, vUv0).rgb; diffuseColor.rgb = c * vec3(0.34, 0.25, 0.19); vec2 n = (d.xy * 2.0 - 1.0) * 0.7 * uNormals; if (vWN.y > 0.7) wN = normalize(vec3(n.x, 1.0, -n.y)); roughnessFactor = d.z; coatR = 0.17 + 0.10 * fbm(vec3(vWP.xz * 26.0, 2.0)) * uProc;
      // old coffee ring, a second faint one, and fresh drops
      if (vWN.y > 0.7) {
        vec2 p = vWP.xz; float st = 0.0; for (int i = 0; i < 2; i++) { vec2 o = i == 0 ? vec2(0.170, 0.232) : vec2(0.205, 0.214); float R = i == 0 ? 0.0310 : 0.0302, a = atan(p.y - o.y, p.x - o.x), r = length(p - o) + 0.0006 * (vnoise(vec3(p * 900.0, 1.0)) - 0.5) + 0.0010 * sin(a * 2.0 + float(i)); float gap = smoothstep(0.25, 0.55, vnoise(vec3(cos(a) * 1.7, sin(a) * 1.7, float(i) * 5.0 + 2.0)));
          float ring = exp(-pow((r - R) / 0.00085, 2.0)) + 0.35 * exp(-pow((r - R + 0.0022) / 0.0022, 2.0)) + 0.55 * exp(-pow((r - R - 0.0010) / 0.00035, 2.0)); st += ring * gap * (i == 0 ? 0.80 : 0.45); }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.25, 0.15), clamp(st, 0.0, 1.0) * uDecals); coatR += 0.18 * clamp(st, 0.0, 1.0) * uDecals;
        for (int i = 0; i < 12; i++) { vec4 q = uDrops[i]; if (q.w <= 0.0) continue; vec2 e = p - q.xy; float a = atan(e.y, e.x), r = length(e) * (1.0 + 0.07 * sin(a * 3.0 + q.x * 900.0) + 0.04 * sin(a * 5.0 + q.y * 700.0)) / q.z; if (r > 1.3) continue; float in_ = (1.0 - smoothstep(0.94, 1.0, r)) * q.w * uDecals; float th = 1.0 - exp(-2.2 * uDropTint[i].w * sqrt(max(0.0, 1.0 - r * r)) - 0.6 * smoothstep(0.75, 0.98, r));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 0.55, uDropTint[i].rgb, th), in_); roughnessFactor = mix(roughnessFactor, 0.05, in_); coatR = mix(coatR, 0.03, in_); vec2 dn = e / q.z * pow(clamp(r, 0.0, 1.0), 3.0) * 0.75; wN = normalize(mix(wN, normalize(vec3(dn.x, 1.0, dn.y)), in_)); occl *= 1.0 - 0.35 * smoothstep(1.25, 1.0, r) * smoothstep(0.93, 1.0, r) * q.w; }
      } }`,specular:`material.clearcoatRoughness = clamp(coatR, 0.03, 0.6); if (uTableMirrorOn > 0.5 && vWN.y > 0.7) { vec2 su = gl_FragCoord.xy * uTexel; vec3 vn = wN; vec4 mr = textureLod(uTableMirror, vec2(1.0 - su.x, su.y) + vec2(-vn.x, vn.z) * 0.10, coatR * 13.0); clearcoatRadiance = mix(clearcoatRadiance, mr.rgb / max(mr.a, 1e-3), clamp(mr.a, 0.0, 1.0)); vec2 mu = vec2(1.0 - su.x, su.y); vec4 wide = vec4(0.0); for (int i = -1; i <= 1; i++) wide += textureLod(uTableMirror, mu + vec2(0.0, float(i) * 0.055), 4.6) / 3.0; radiance = mix(radiance, wide.rgb / max(wide.a, 1e-3), clamp(wide.a * 1.25, 0.0, 1.0)); radiance *= mix(0.42, 1.0, smoothstep(0.52, 0.26, dot(wN, wV))); }
      else if (vWN.y > 0.7) { vec3 r = reflect(-wV, vec3(0.0, 1.0, 0.0)); float open_ = 1.0; for (int i = 0; i < 3; i++) { vec4 b = i == 0 ? vec4(0.0, 0.048, 0.0, 0.056) : i == 1 ? vec4(uJugAt.x, 0.040, uJugAt.y, 0.036) : vec4(-0.150, 0.130, -0.200, 0.075); vec3 d = b.xyz - vWP; float l = length(d); open_ *= 1.0 - smoothstep(-0.30, 0.30, b.w / l - sqrt(max(0.0, 1.0 - pow(max(0.0, dot(d / l, r)), 2.0)))) * 0.92; } radiance *= open_; clearcoatRadiance *= open_; }`,key:"table"}),e.napkin=wi(i({name:"napkin",color:16777215,roughness:.9,side:Ie,sheen:.35,sheenRoughness:.6,sheenColor:new It(.9,.86,.78)}),n,{lm:"objects",uniforms:{uC:{value:t.linenColor},uD:{value:t.linenDetail},...s},light:Io,pars:Po+mv+"uniform sampler2D uC, uD;",detail:`{ vec2 uv = vUv0 * 1.55; vec3 c = texture2D(uC, uv).rgb, d = texture2D(uD, uv).rgb; diffuseColor.rgb = c * vec3(2.12, 1.32, 0.73); vec2 e = min(vUv0, vec2(0.6383, 1.5089) - vUv0); float m = min(e.x, e.y); float stitch = smoothstep(0.004, 0.0, abs(m - 0.045)) * smoothstep(0.35, 0.55, abs(fract((e.x < e.y ? vUv0.y : vUv0.x) * 74.0) - 0.5)); // hem and its stitches
        diffuseColor.rgb *= 1.0 - 0.10 * smoothstep(0.047, 0.043, m) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.25, 0.20), stitch * 0.5 * uProc); vec2 n = (d.xy * 2.0 - 1.0) * uNormals; mat3 F = cotangent(wN, vWP, uv); wN = normalize(F * vec3(n, 1.0)); roughnessFactor = d.z; }`,after:"{ float b = max(0.0, dot(-wN, SUN_DIR)); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * SUN_E * uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0) * b * 0.20 * uSSS * 0.31830989; }",key:"napkin"}),e.rodState={uDip:{value:0},uFilmTint:{value:new C(.25,.1,.03)}},e.rod=wi(i({name:"rod",color:new It(.86,.63,.3),metalness:1,roughness:.2}),n,{lift:" + SUN_DIR * 0.0045",uniforms:e.rodState,pars:"uniform float uDip; uniform vec3 uFilmTint;",detail:"{ float a = fbm(vLP * vec3(240.0, 60.0, 240.0)), b = fbm(vLP * 900.0); float pat = smoothstep(0.42, 0.72, a) * uProc; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.31, 0.14), pat * 0.55); roughnessFactor = 0.16 + 0.22 * pat + 0.08 * b * uProc; float w = 1.0 - smoothstep(uDip - 0.002, uDip + 0.001, vLP.y + 0.002 * vnoise(vLP * 700.0)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uFilmTint * 2.2, w * 0.7); roughnessFactor = mix(roughnessFactor, 0.06, w); roughnessFactor = max(roughnessFactor, min(0.45, 0.45 * length(fwidth(wN)))); }",specular:`{ vec3 r = reflect(-wV, wN); float turn = 2.0 * length(fwidth(wN)); if (r.y < -0.005) { // brass mirrors what lies below it: the sunlit table, the saucer, the drink
        float t = vWP.y / -r.y; vec3 h = vWP + r * min(t, 1.5), a = vec3(0.115, 0.062, 0.034); vec2 c = (vWP + r * max(0.0, (vWP.y - ${te.toFixed(4)}) / -r.y)).xz; float fw = min(t, 0.5) * turn; a = mix(vec3(0.72, 0.69, 0.64), a, smoothstep(0.0805 - fw, 0.0806 + fw, length(h.xz))); h.xz = mix(vWP.xz, h.xz, smoothstep(0.030, 0.060, vWP.y)); // lying down, one pixel of the thin rod mirrors a wide patch: use the light just below it, not at one far point
        vec3 g = a * 0.31830989 * (tableLight(h) + SUN_E * SUN_DIR.y * uSun * windowLight(h) * softShadow(h + vec3(0.0, 0.026, 0.0), vec3(0.0, 1.0, 0.0), 0.0));
        float fc = min(max(0.0, (vWP.y - ${te.toFixed(4)}) / -r.y), 0.5) * turn, lc = length(c); if (vWP.y > ${te.toFixed(4)} && lc < ${ct.RIM_R.toFixed(4)} + fc) { // the cup below, blended over the width that one pixel mirrors
          vec3 q = vec3(c.x, ${te.toFixed(4)}, c.y), k = mix(uBounce.rgb / 3.4 + 0.02, vec3(0.72, 0.69, 0.64), smoothstep(${(ct.R-5e-4).toFixed(4)} - fc, ${ct.R.toFixed(4)} + fc, lc)); g = mix(k * 0.31830989 * (tableLight(q) + SUN_E * SUN_DIR.y * uSun * windowLight(q) * 0.7), g, smoothstep(${ct.RIM_R.toFixed(4)} - fc, ${ct.RIM_R.toFixed(4)} + fc, lc)); }
        radiance = mix(radiance, g, smoothstep(0.005, 0.10, -r.y)); } }`,key:"rod"});let l=(c,h,d="0.006")=>`{ float nl = dot(wN, SUN_DIR), wrap = max(0.0, (nl + 0.55) / 1.55); vec3 bleed = mix(vec3(max(0.0, nl)), vec3(wrap), vec3(${h})); reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * ${d}, SUN_DIR, 0.0) * max(vec3(0.0), bleed - max(0.0, nl)) * ${c} * uSSS * 0.31830989; }`;e.creamLevel={uLevel:{value:1}},e.cream=wi(i({name:"cream",color:new It(.95,.915,.85),roughness:.3,side:Ie}),n,{self:1,lift:" + SUN_DIR * 0.060",uniforms:e.creamLevel,pars:"uniform float uLevel;",detail:"if (vWP.y > uLevel) discard; if (!gl_FrontFacing) { wN = vec3(0.0, 1.0, 0.0); roughnessFactor = 0.45; diffuseColor.rgb *= vec3(1.0, 0.955, 0.88); }",after:l("0.60","1.0, 0.92, 0.80","0.060")+"reflectedLight.directDiffuse += diffuseColor.rgb * SUN_E * uSun * windowLight(vWP + SUN_DIR * 0.03) * vec3(0.170, 0.172, 0.170) * uSSS * 0.31830989;",key:"cream"}),e.wax=wi(i({name:"wax",color:new It(.9,.82,.66),roughness:.42,side:Ie}),n,{lm:"objects",uniforms:{},detail:"if (length(vLP.xz - vec2(0.235, -0.215)) < 0.0013 && vLP.y > 0.0182) { diffuseColor.rgb = vec3(0.02); roughnessFactor = 1.0; }",after:l("0.9","1.0, 0.60, 0.32")+"{ vec3 q = vWP - vec3(0.235, 0.0215, -0.215); totalEmissiveRadiance += vec3(1.0, 0.42, 0.10) * uCandle.w * 170.0 * exp(-length(q) / 0.0085) * step(0.0014, length(q.xz)); }",key:"wax"}),e.bean=wi(i({name:"bean",color:new It(.072,.031,.0135),roughness:.42,clearcoat:.34,clearcoatRoughness:.24}),n,{spec:.8,after:"reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * up * 0.55 * occl * uGI * 0.31830989;",uniforms:s,pars:Po,light:Io,detail:"{ float n = fbm(vLP * 1900.0), w = fbm(vLP * 620.0); diffuseColor.rgb *= 0.65 + 0.9 * w * uProc; float crease = vLP.y < 0.0 ? exp(-pow((vLP.z - 0.00066 * sin(vLP.x * 550.0)) / 0.00042, 2.0)) : 0.0; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.115, 0.055), crease * 0.55); roughnessFactor = 0.36 + 0.30 * n; wN = bump(wN, n * 0.00016, uProc); occl = mix(0.72, 1.0, smoothstep(-0.0005, 0.0060, vWP.y + wN.y * 0.0018)) * (1.0 - 0.5 * crease); }",key:"bean"}),e.pot=wi(i({name:"pot",color:new It(.36,.165,.095),roughness:.85}),n,{lm:"objects",detail:"{ vec3 q = vWP; float a = fbm(q * vec3(38.0, 24.0, 38.0)), b = fbm(q * 420.0); diffuseColor.rgb *= mix(1.0, 0.72 + 0.55 * a, uProc); float salt = smoothstep(0.50, 0.78, fbm(q * vec3(55.0, 90.0, 55.0) + 9.0)) * smoothstep(0.10, 0.02, q.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.52, 0.44), salt * 0.45 * uProc); wN = bump(wN, b * 0.00030 + 0.00012 * sin(q.y * 2600.0), uProc); }",key:"pot"}),e.soil=wi(i({name:"soil",color:new It(.04,.025,.016),roughness:.95,specularIntensity:.12}),n,{lm:"objects",detail:"{ vec2 c = cells(vWP * 420.0); diffuseColor.rgb *= 0.6 + 1.4 * c.y; wN = bump(wN, (1.0 - c.x) * 0.0016, 1.0); }",key:"soil"}),e.stems=wi(i({name:"stems",color:new It(.12,.19,.05),roughness:.6}),n,{detail:"diffuseColor.rgb = mix(vec3(0.15, 0.115, 0.055), diffuseColor.rgb, smoothstep(0.08, 0.13, vWP.y)); occl = smoothstep(0.070, 0.115, vWP.y) * 0.7 + 0.3;",key:"stems"}),e.leaf=wi(i({name:"leaf",color:new It(.075,.19,.03),roughness:.4,side:Ie}),n,{pars:"float leafThin;",detail:"{ vec2 u = vec2(vUv0.x, abs(vUv0.y * 2.0 - 1.0)); float mid = exp(-pow(u.y / 0.045, 2.0)), rib = pow(0.5 + 0.5 * cos((u.x * 11.0 - u.y * 2.6) * 6.2832 * 0.55), 14.0) * (1.0 - mid) * smoothstep(1.0, 0.6, u.y); float vein = max(mid, rib * 0.65); diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.6 * fbm(vec3(vUv0 * 14.0, 1.0))), vec3(0.19, 0.29, 0.075), vein * 0.55); if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.21, 0.07), 0.5); diffuseColor.rgb *= 0.72; leafThin = 1.0 - 0.6 * vein; roughnessFactor = 0.36 + 0.2 * vein; wN = bump(wN, -vein * 0.00028 + 0.00010 * fbm(vec3(vUv0 * 70.0, 3.0)), 1.0); occl = 0.45 + 0.55 * smoothstep(0.085, 0.17, vWP.y); }",after:"{ float b = max(0.0, -dot(wN, SUN_DIR)); float lit_ = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0); reflectedLight.directDiffuse += vec3(0.26, 0.50, 0.040) * leafThin * SUN_E * lit_ * b * 0.32 * uSSS * 0.31830989; reflectedLight.indirectDiffuse += vec3(0.20, 0.36, 0.04) * skyIrradiance(-wN) * occl * 0.22 * uSSS * 0.31830989; }",key:"leaf"});for(let c of Object.keys(e))e[c].isMaterial&&(e[c].defaultAttributeValues={aBend:[0],color:[1,1,1],uv:[0,0],uv1:[0,0]});return e}var Re=`
#define R_CUP ${ct.R.toFixed(5)}
#define H_CUP ${ct.DEPTH.toFixed(5)}
#define BOX ${ct.RIM_R.toFixed(5)}
${Co}
// p is 0..1 over the box: x and z across the cup, y from the floor to the surface. n is the grid, t the tile counts.
// A macro, because ANGLE's Direct3D compiler mixes textures up when one function receives different samplers.
vec3 volAt(vec3 p, vec3 n) { float y = clamp(p.y * n.y - 0.5, 0.0, n.y - 1.0); return vec3(floor(y), min(floor(y) + 1.0, n.y - 1.0), y - floor(y)); }
// The half keeps the division away from whole numbers: with inexact division, 6 / 6 can come out just under 1 and pick the wrong tile.
vec2 volTile(float j, vec3 p, vec3 n, vec2 t) { float row = floor((j + 0.5) / t.x); return (clamp(p.xz * n.xz, vec2(0.5), n.xz - 0.5) + vec2(j - row * t.x, row) * n.xz) / (n.xz * t); }
#define vol(S_, P_, N_, T_) mix(textureLod(S_, volTile(volAt(P_, N_).x, P_, N_, T_), 0.0), textureLod(S_, volTile(volAt(P_, N_).y, P_, N_, T_), 0.0), volAt(P_, N_).z)
ivec2 cell(ivec3 c, ivec3 n, int tx) { return ivec2(c.x + (c.y % tx) * n.x, c.z + (c.y / tx) * n.z); }
vec3 metres(vec3 p) { return vec3((p.x - 0.5) * 2.0 * BOX, p.y * H_CUP, (p.z - 0.5) * 2.0 * BOX); }
vec3 unit(vec3 m) { return vec3(m.x / (2.0 * BOX) + 0.5, m.y / H_CUP, m.z / (2.0 * BOX) + 0.5); }
bool liquidAt(vec3 m) { return length(m.xz) < cupInnerRadius(m.y); }
`,Ei=`
uniform vec3 uN; uniform vec2 uT;
void here(out ivec3 c, out vec3 p, out vec3 m) {
  ivec2 g = ivec2(gl_FragCoord.xy); ivec3 n = ivec3(uN);
  c = ivec3(g.x % n.x, g.x / n.x + (g.y / n.z) * int(uT.x), g.y % n.z);
  p = (vec3(c) + 0.5) / uN; m = metres(p);
}
`,Mr=`
uniform sampler2D uVel; uniform vec3 uVN; uniform vec2 uVT;
vec3 flow(vec3 p) {
  vec3 h = 0.5 / uVN;
  vec3 v = vec3(vol(uVel, p + vec3(h.x, 0.0, 0.0), uVN, uVT).x, vol(uVel, p + vec3(0.0, h.y, 0.0), uVN, uVT).y, vol(uVel, p + vec3(0.0, 0.0, h.z), uVN, uVT).z);
  v.y *= clamp((1.0 - p.y) * uVN.y, 0.0, 1.0); // nothing crosses the surface
  return v;
}
const vec3 INV = vec3(1.0 / (2.0 * BOX), 1.0 / H_CUP, 1.0 / (2.0 * BOX));
vec3 keep(vec3 p) { vec3 m = metres(clamp(p, vec3(0.0), vec3(1.0))); float r = length(m.xz), lim = cupInnerRadius(max(m.y, 0.0004)) * 0.995; if (r > lim) m.xz *= lim / r; return unit(m); }
vec3 trace(vec3 p, float dt) { vec3 a = keep(p - 0.5 * dt * flow(p) * INV); return keep(p - dt * flow(a) * INV); }
`;function ed(n,t,e,i=4096){let s=Math.ceil(Math.sqrt(t*e/n));for(;t%s&&s<t;)s++;return s*n>i&&(s=Math.floor(i/n)),{n:new C(n,t,e),t:new Tt(s,Math.ceil(t/s)),w:n*s,h:e*Math.ceil(t/s)}}function Bc(n,t=.012){let e=Math.cosh(Math.acosh(5)/n);t=Math.max(t,2*(e-1)/(e+1));let i=Array.from({length:n},(r,a)=>2/(2+t-(2-t)*Math.cos(Math.PI*(2*a+1)/(2*n)))),s=[0];for(;s.length<n;){let r=s.length*2;s=s.flatMap(a=>[a,r-1-a])}return s.filter(r=>r<n).map(r=>i[n-1-r])}var Lo=class{constructor(t,{grid:e=[96,48,96],dye:i=[128,64,128],iterations:s=24}={}){this.renderer=t,this.weights=Bc(s),this.dt=1/60;let r=this.V=ed(...e),a=this.D=ed(...i),o=!!t.extensions.get("EXT_color_buffer_float"),l={filter:ie};this.vel=new Ii(r.w,r.h),this.velHat=ne(r.w,r.h),this.prs=new Ii(r.w,r.h,{...l,type:o?ge:re,format:o?di:we}),this.div=ne(r.w,r.h,l),this.mask=ne(r.w,r.h,l),this.dye=new Ii(a.w,a.h),this.dyeHat=ne(a.w,a.h);let c={...l,type:o?ge:re};this.sumA=ne(Math.ceil(a.w/16),Math.ceil(a.h/16),c),this.massBefore=ne(1,1,c),this.massAfter=ne(1,1,c);let h={uN:r.n,uT:r.t},d={uN:a.n,uT:a.t},u={uVel:null,uVN:r.n,uVT:r.t},p="ivec3 c; vec3 p, m; here(c, p, m); if (!liquidAt(m)) { o0 = vec4(0.0); return; }";this.pMask=new Nt("vol-mask",Re+Ei+`
      bool wet(ivec3 c) { ivec3 n = ivec3(uN); if (any(lessThan(c, ivec3(0))) || any(greaterThanEqual(c, n))) return false; return liquidAt(metres((vec3(c) + 0.5) / uN)); }
      void main() { ${p} ivec3 e = ivec3(1, 0, 0);
        int b = (wet(c + e.xyy) ? 1 : 0) | (wet(c - e.xyy) ? 2 : 0) | (wet(c + e.yxy) ? 4 : 0) | (wet(c - e.yxy) ? 8 : 0) | (wet(c + e.yyx) ? 16 : 0) | (wet(c - e.yyx) ? 32 : 0);
        o0 = vec4(1.0, float(b), 0.0, 0.0); }`,h),this.pHat=new Nt("vol-hat",Re+Ei+Mr+`
      uniform sampler2D uSrc; uniform float uDt;
      void main() { ${p} o0 = vol(uSrc, trace(p, uDt), uN, uT); }`,{...d,...u,uSrc:null,uDt:0}),this.pMac=new Nt("vol-mac",Re+Ei+Mr+`
      uniform sampler2D uSrc, uHat; uniform vec4 uDecay; uniform float uDt;
      void main() { ${p}
        vec3 b = trace(p, uDt), f = trace(p, -uDt);
        vec4 fwd = vol(uHat, p, uN, uT), r = fwd + 0.5 * (vol(uSrc, p, uN, uT) - vol(uHat, f, uN, uT)), lo = fwd, hi = fwd;
        vec3 h = 0.5 / uN;
        for (int i = 0; i < 4; i++) { vec3 s = vec3((i & 1) * 2 - 1, (i & 2) - 1, ((i ^ (i >> 1)) & 1) * 2 - 1); vec4 q = vol(uSrc, b + s * h, uN, uT); lo = min(lo, q); hi = max(hi, q); }
        o0 = clamp(r, lo, hi) * uDecay;
      }`,{...d,...u,uSrc:null,uHat:null,uDt:0,uDecay:new _t(1,1,1,1)});let g=`
      const vec3 E[3] = vec3[3](vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, 1.0));
      float lid(vec4 v, vec3 p, int i) { return i == 1 ? v.y * clamp((1.0 - p.y) * uN.y, 0.0, 1.0) : v[i]; }
      #define at(S_, Q_, I_) lid(vol(S_, (Q_) + 0.5 * E[I_] / uN, uN, uT), Q_, I_)`;this.pVelHat=new Nt("vol-vel-hat",Re+Ei+Mr+g+`
      uniform float uDt;
      void main() { ${p} vec3 r = vec3(0.0); for (int i = 0; i < 3; i++) { vec3 q = p - 0.5 * E[i] / uN; r[i] = at(uVel, trace(q, uDt), i); } o0 = store(vec4(r, 0.0)); }`,{...h,...u,uDt:0}),this.pVelMac=new Nt("vol-vel-mac",Re+Ei+Mr+g+`
      uniform sampler2D uHat; uniform float uDt;
      void main() { ${p}
        vec3 res = vec3(0.0);
        for (int i = 0; i < 3; i++) {
          vec3 q = p - 0.5 * E[i] / uN, b = trace(q, uDt), f = trace(q, -uDt);
          float fwd = at(uHat, q, i), r = fwd + 0.5 * (at(uVel, q, i) - at(uHat, f, i)), lo = fwd, hi = fwd;
          for (int k = 0; k < 4; k++) { vec3 s = vec3((k & 1) * 2 - 1, (k & 2) - 1, ((k ^ (k >> 1)) & 1) * 2 - 1); float w = at(uVel, b + s * 0.5 / uN, i); lo = min(lo, w); hi = max(hi, w); }
          res[i] = clamp(r, lo, hi);
        }
        o0 = store(vec4(res, 0.0));
      }`,{...h,...u,uHat:null,uDt:0}),this.pForce=new Nt("vol-force",Re+Ei+`
      uniform sampler2D uVel, uDye, uTop, uMask; uniform vec3 uDN; uniform vec2 uDT; uniform float uDt, uTopRate, uTopN, uNu;
      uniform vec4 uBuoy, uRodA, uRodB, uRodP, uJet, uJetV; uniform vec3 uRodV;
      // distance to the strip the tilted rod swept during this step, at the height of p
      float rodDist(vec3 p) {
        float t = (p.y - uRodA.y) / max(uRodB.y - uRodA.y, 1e-4), k = clamp(t, 0.0, 1.2); vec2 a = mix(uRodA.xz, uRodB.xz, k), b = a - uRodP.xy, d = b - a, q = p.xz - a;
        float h = length(q - d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0)); return t < 0.0 ? length(vec2(h, p.y - uRodA.y)) : h;
      }
      float push(int i, vec3 m, float v) {
        float down = H_CUP - m.y;
        // x: cream, y: chill carried by the cream, z: chill from the cooling surface, w: tea
        if (i == 1) v += uDt * 9.81 * dot(vol(uDye, unit(m), uDN, uDT), uBuoy);
        else if (uTopRate > 0.0) { // the surface layer drags the top of the volume along
          float top = textureLod(uTop, m.xz / (2.0 * BOX) + 0.5 + (i == 0 ? vec2(0.5, 0.0) : vec2(0.0, 0.5)) / uTopN, 0.0)[i / 2];
          v = mix(v, top, (1.0 - exp(-uTopRate * uDt)) * exp(-down / 0.006));
        }
        // the stirring rod is solid: liquid inside it moves with it
        if (uRodB.w > 0.0) v = mix(v, uRodV[i], (1.0 - smoothstep(uRodA.w * 0.8, uRodA.w * 2.1, rodDist(m))) * uRodB.w);
        // a pour carries its momentum down in a widening cone, slowing as it drags liquid along
        if (uJet.w > 0.0) {
          float w = uJet.w + 0.13 * down, d = length(m.xz - uJet.xy - uJetV.xz * down / max(0.1, -uJetV.y));
          v = mix(v, uJetV[i] * min(1.0, uJet.w * 2.2 / w), clamp(exp(-0.5 * d * d / (w * w)) * exp(-down / uJet.z) * uJetV.w, 0.0, 1.0));
        }
        float gap = max(0.0, min(m.y, cupInnerRadius(m.y) - length(m.xz))), bl = max(0.0006, sqrt(uNu * 0.35));
        v *= 1.0 - (1.0 - exp(-uDt * uNu / (bl * bl) * 6.0)) * exp(-gap / (bl * 1.6)); // friction at wall and floor
        return clamp(v, -1.6, 1.6);
      }
      void main() {
        ivec3 c; vec3 p, m; here(c, p, m); ivec2 g = ivec2(gl_FragCoord.xy); vec2 k = texelFetch(uMask, g, 0).xy; if (k.x < 0.5) { o0 = vec4(0.0); return; }
        int b = int(k.y + 0.5); vec3 v = texelFetch(uVel, g, 0).xyz, h = vec3(BOX, 0.5 * H_CUP, BOX) / uN;
        o0 = store(vec4((b & 2) != 0 ? push(0, m - vec3(h.x, 0.0, 0.0), v.x) : 0.0, (b & 8) != 0 ? push(1, m - vec3(0.0, h.y, 0.0), v.y) : 0.0, (b & 32) != 0 ? push(2, m - vec3(0.0, 0.0, h.z), v.z) : 0.0, 0.0));
      }`,{...h,uDN:a.n,uDT:a.t,uVel:null,uDye:null,uTop:null,uMask:this.mask.texture,uDt:0,uTopRate:0,uTopN:256,uNu:1e-6,uBuoy:new _t,uRodA:new _t,uRodB:new _t,uRodP:new _t,uRodV:new C,uJet:new _t,uJetV:new _t});let x="ivec2 g = ivec2(gl_FragCoord.xy); vec2 k = texelFetch(uMask, g, 0).xy; if (k.x < 0.5) { o0 = vec4(0.0); return; } ivec3 n = ivec3(uN); ivec3 c = ivec3(g.x % n.x, g.x / n.x + (g.y / n.z) * int(uT.x), g.y % n.z), e = ivec3(1, 0, 0); int b = int(k.y + 0.5);";this.pVisc=new Nt("vol-visc",Re+Ei+`
      uniform sampler2D uVel, uStart, uMask; uniform float uAlpha; vec3 q(ivec3 c) { return texelFetch(uVel, cell(c, ivec3(uN), int(uT.x)), 0).xyz; }
      void main() { ${x} vec3 o = q(c), s = ((b & 1) != 0 ? q(c + e.xyy) : vec3(0.0)) + ((b & 2) != 0 ? q(c - e.xyy) : vec3(0.0)) + ((b & 4) != 0 ? q(c + e.yxy) : (c.y == n.y - 1 ? o : vec3(0.0))) + ((b & 8) != 0 ? q(c - e.yxy) : vec3(0.0)) + ((b & 16) != 0 ? q(c + e.yyx) : vec3(0.0)) + ((b & 32) != 0 ? q(c - e.yyx) : vec3(0.0));
        o0 = vec4((texelFetch(uStart, g, 0).xyz + uAlpha * s) / (1.0 + 6.0 * uAlpha) * vec3((b & 2) != 0, (b & 8) != 0, (b & 32) != 0), 0.0); }`,{...h,uVel:null,uStart:null,uMask:this.mask.texture,uAlpha:0}),this.pDiv=new Nt("vol-div",Re+Ei+`
      uniform sampler2D uVel, uMask; uniform vec3 uH; vec3 q(ivec3 c) { return texelFetch(uVel, cell(c, ivec3(uN), int(uT.x)), 0).xyz; }
      void main() { ${x} vec3 v = q(c), r = vec3((b & 1) != 0 ? q(c + e.xyy).x : 0.0, (b & 4) != 0 ? q(c + e.yxy).y : 0.0, (b & 16) != 0 ? q(c + e.yyx).z : 0.0); o0 = vec4(dot((r - v) / uH, vec3(1.0)), 0.0, 0.0, 0.0); }`,{...h,uVel:null,uMask:this.mask.texture,uH:new C});let f="uniform sampler2D uP, uMask; float P(ivec3 c) { return texelFetch(uP, cell(c, ivec3(uN), int(uT.x)), 0).x; }";this.pJac=new Nt("vol-jacobi",Re+Ei+f+`
      uniform sampler2D uDiv; uniform vec3 uW; uniform float uOmega;
      void main() { ${x} float o = texelFetch(uP, g, 0).x;
        vec3 s = vec3(((b & 1) != 0 ? P(c + e.xyy) - o : 0.0) + ((b & 2) != 0 ? P(c - e.xyy) - o : 0.0), ((b & 4) != 0 ? P(c + e.yxy) - o : 0.0) + ((b & 8) != 0 ? P(c - e.yxy) - o : 0.0), ((b & 16) != 0 ? P(c + e.yyx) - o : 0.0) + ((b & 32) != 0 ? P(c - e.yyx) - o : 0.0));
        o0 = vec4(o + uOmega * (dot(s, uW) - texelFetch(uDiv, g, 0).x) / (2.0 * (uW.x + uW.y + uW.z)), 0.0, 0.0, 1.0);
      }`,{...h,uP:null,uDiv:null,uMask:this.mask.texture,uW:new C,uOmega:1}),this.pGrad=new Nt("vol-grad",Re+Ei+f+`
      uniform sampler2D uVel; uniform vec3 uH;
      void main() { ${x} float o = texelFetch(uP, g, 0).x; vec3 v = texelFetch(uVel, g, 0).xyz;
        o0 = store(vec4((b & 2) != 0 ? v.x - (o - P(c - e.xyy)) / uH.x : 0.0, (b & 8) != 0 ? v.y - (o - P(c - e.yxy)) / uH.y : 0.0, (b & 32) != 0 ? v.z - (o - P(c - e.yyx)) / uH.z : 0.0, 0.0)); }`,{...h,uP:null,uVel:null,uMask:this.mask.texture,uH:new C}),this.pCarry=new Nt("vol-carry",Re+Ei+Mr+`
      void main() { ${p} vec3 h = 0.5 / uN; o0 = store(vec4(flow(p - vec3(h.x, 0.0, 0.0)).x, flow(p - vec3(0.0, h.y, 0.0)).y, flow(p - vec3(0.0, 0.0, h.z)).z, 0.0)); }`,{...h,...u}),this.pCarryDye=new Nt("vol-carry-dye",Re+Ei+`uniform sampler2D uSrc; uniform vec3 uSN; uniform vec2 uST; void main() { ${p} o0 = store(vol(uSrc, p, uSN, uST)); }`,{...d,uSrc:null,uSN:null,uST:null}),this.pSum=new Nt("vol-sum",`uniform sampler2D uSrc; uniform float uTap;
      void main() { ivec2 z = textureSize(uSrc, 0), b = ivec2(gl_FragCoord.xy) * 16; vec4 s = vec4(0.0);
        for (int y = 0; y < 16; y++) for (int x = 0; x < 16; x++) { ivec2 q = b + ivec2(x, y); if (q.x < z.x && q.y < z.y) s += texelFetch(uSrc, q, 0); } o0 = s / uTap; }`,{uSrc:null,uTap:256}),this.pTotal=new Nt("vol-total",`uniform sampler2D uSrc;
      void main() { ivec2 z = textureSize(uSrc, 0); vec4 s = vec4(0.0); for (int y = 0; y < z.y; y++) for (int x = 0; x < z.x; x++) s += texelFetch(uSrc, ivec2(x, y), 0); o0 = s / float(z.x * z.y) * 64.0; }`,{uSrc:null}),this.pAdd=new Nt("vol-add",Re+Ei+`
      uniform sampler2D uSrc, uBefore, uAfter; uniform vec4 uAdd[8], uEnd[8], uCol[8]; uniform int uCount; uniform float uDt, uCool, uTime; uniform vec4 uDecay;
      float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float r = 0.0; for (int k = 0; k < 8; k++) { vec3 o = vec3(k & 1, (k >> 1) & 1, k >> 2); vec3 w = mix(1.0 - f, f, o); r += w.x * w.y * w.z * hash(i + o); } return r; }
      void main() { ${p}
        vec4 s = texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0), was = texelFetch(uBefore, ivec2(0), 0), now = texelFetch(uAfter, ivec2(0), 0);
        s *= mix(vec4(1.0), clamp(was / max(now, vec4(1e-7)), 0.9, 1.1), vec4(greaterThan(was, vec4(1e-6)))) * uDecay;
        for (int i = 0; i < uCount; i++) { vec3 d = uEnd[i].xyz - uAdd[i].xyz, q = m - uAdd[i].xyz; q -= d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0); s += uCol[i] * exp(-0.5 * dot(q, q) / (uAdd[i].w * uAdd[i].w)); }
        // the surface sheds heat, which makes thin cold plumes that stir a resting cup
        if (uCool > 0.0) s.z += uCool * uDt * exp(-(H_CUP - m.y) / 0.0012) * smoothstep(0.35, 0.75, noise(vec3(m.x * 150.0, uTime * 0.35, m.z * 150.0)));
        o0 = store(clamp(s, vec4(0.0), vec4(1.0, 1.4, 1.0, 1.0)));
      }`,{...d,uSrc:null,uBefore:this.massBefore.texture,uAfter:this.massAfter.texture,uAdd:Oc(),uEnd:Oc(),uCol:Oc(),uCount:0,uDt:0,uCool:0,uTime:0,uDecay:new _t(1,1,1,1)}),this.h=new C(2*ct.RIM_R/r.n.x,ct.DEPTH/r.n.y,2*ct.RIM_R/r.n.z),this.wts=new C(1/this.h.x**2,1/this.h.y**2,1/this.h.z**2),this.buoy=new _t,this.nu=42e-8,this.cool=0,this.time=0,this.pending=[],this.rod=null,this.jet=null,this.reset()}reset(){for(let t of[this.vel,this.prs,this.dye])t.clear(this.renderer);this.pMask.render(this.renderer,this.mask),this.pending.length=0,this.renderer.setRenderTarget(null)}adopt(t){let e=this.renderer;this.pCarry.set({uVel:t.vel.tex,uVN:t.V.n,uVT:t.V.t}).render(e,this.vel.w),this.vel.swap(),this.pCarryDye.set({uSrc:t.dye.tex,uSN:t.D.n,uST:t.D.t}).render(e,this.dye.w),this.dye.swap(),this.time=t.time,this.pending=t.pending,e.setRenderTarget(null)}setBuoyancy(t,e,i,s){this.buoy.set(t,e,i,s)}add(t,e,i,s){this.pending.push([t,e,i,s])}_sum(t,e){this.pSum.set({uSrc:t}).render(this.renderer,this.sumA),this.pTotal.set({uSrc:this.sumA.texture}).render(this.renderer,e)}step(t,e){let i=this.renderer,s=this.dt;this.time+=s,Eo.value=(Eo.value+.61803)%1,this.pVelHat.set({uVel:this.vel.tex,uDt:s}).render(i,this.velHat),this.pVelMac.set({uVel:this.vel.tex,uHat:this.velHat.texture,uDt:s}).render(i,this.vel.w),this.vel.swap();let r=this.pForce,a=r.u;r.set({uVel:this.vel.tex,uDye:this.dye.tex,uTop:t||null,uTopN:e||1,uTopRate:t?7:0,uDt:s,uNu:this.nu}),a.uBuoy.value.copy(this.buoy);let o=this.rod,l=this.jet;a.uRodB.value.w=0,a.uJet.value.w=0,o&&(a.uRodA.value.set(o.ax,o.ay,o.az,o.r),a.uRodB.value.set(o.bx,o.by,o.bz,1),a.uRodV.value.set(o.vx,0,o.vz),a.uRodP.value.set(o.vx*s,o.vz*s,0,0)),l&&(a.uJet.value.set(l.x,l.z,l.depth,l.r),a.uJetV.value.set(l.vx||0,-l.speed,l.vz||0,l.gain??.6)),r.render(i,this.vel.w),this.vel.swap();let c=this.nu*s/(this.h.x*this.h.x);if(c>.05){this.pVisc.set({uStart:this.vel.tex,uAlpha:c});let u=this.vel.r,p=this.velHat,g=this.vel.w;for(let x=0;x<14;x++){this.pVisc.set({uVel:x?g.texture:u.texture}).render(i,p);let f=p;p=g,g=f}g===this.velHat&&this.pVisc.set({uVel:g.texture}).render(i,p),this.vel.swap()}this.pDiv.set({uVel:this.vel.tex,uH:this.h}).render(i,this.div),this.pJac.set({uDiv:this.div.texture,uW:this.wts});for(let u of this.weights)this.pJac.set({uP:this.prs.tex,uOmega:u}).render(i,this.prs.w),this.prs.swap();this.pGrad.set({uP:this.prs.tex,uVel:this.vel.tex,uH:this.h}).render(i,this.vel.w),this.vel.swap(),this._sum(this.dye.tex,this.massBefore),this.pHat.set({uVel:this.vel.tex,uSrc:this.dye.tex,uDt:s}).render(i,this.dyeHat),this.pMac.set({uVel:this.vel.tex,uSrc:this.dye.tex,uHat:this.dyeHat.texture,uDt:s}).render(i,this.dye.w),this.dye.swap(),this._sum(this.dye.tex,this.massAfter);let h=this.pending.splice(0,8),d=this.pAdd.u;h.forEach(([u,p,g,x],f)=>{d.uAdd.value[f].set(u[0],u[1],u[2],g),d.uEnd.value[f].set(p[0],p[1],p[2],0),d.uCol.value[f].fromArray(x)}),d.uDecay.value.set(1,Math.exp(-s/7),Math.exp(-s/5),1),this.pAdd.set({uSrc:this.dye.tex,uCount:h.length,uDt:s,uCool:this.cool,uTime:this.time}).render(i,this.dye.w),this.dye.swap(),i.setRenderTarget(null)}dispose(){for(let t of Object.keys(this))this[t]?.dispose&&t!=="renderer"&&this[t].dispose()}},Oc=()=>Array.from({length:8},()=>new _t);var zc={coffee:{absorb:[200,335,590],scatter:9.6,ior:1.34,gloss:1},water:{absorb:[.4,.12,.08],scatter:0,ior:1.333,gloss:1},honey:{absorb:[2.6,11.5,66],scatter:2.2,ior:1.49,gloss:1},cream:{absorb:[1.2,4.5,14],scatter:1900,ior:1.35,gloss:1}},id={cream:{absorb:[2.2,7,20],scatter:2400},espresso:{absorb:[330,760,1500],scatter:30}},kc=`
uniform sampler2D uDye, uFilm, uSurf, uSpark; uniform vec3 uDN; uniform vec2 uDT; uniform vec4 uAbsorb, uPourA; uniform vec4 uTeaA; uniform float uSteps, uFineMix, uIor, uGlassCup, uAmb;
vec2 filmUv(vec2 p) { return p / (2.0 * BOX) + 0.5; }
vec4 surf(vec2 p) { return textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); }
// Kubelka-Munk: reflectance of a deep mixture from its absorption and scattering
vec3 deepColor(vec3 K, float S) { vec3 a = K / max(S, 1e-3); return 1.0 + a - sqrt(a * a + 2.0 * a); }
struct March { vec3 color; vec3 left; float depth; };
float wallSlope(float y) { return (cupInnerRadius(y + 0.0004) - cupInnerRadius(max(0.0, y - 0.0004))) / 0.0008; }
vec3 wallNormal(vec3 q) { return q.y < 0.0004 ? vec3(0.0, 1.0, 0.0) : q.y > H_CUP - 0.0004 ? vec3(0.0, -1.0, 0.0) : normalize(vec3(-q.xz / max(1e-4, length(q.xz)), min(30.0, wallSlope(q.y))).xzy); }
/** p in cup metres (floor centre at 0), d unit. sunTop and amb are the light entering the surface. */
March marchDrink(vec3 p, vec3 d, float len, vec3 sunTop, vec3 amb, float jitter) {
  March m; m.color = vec3(0.0); m.left = vec3(1.0); float n = uSteps, t0 = 0.0; jitter = mix(0.5, jitter, smoothstep(6.0, 20.0, n)); /* long steps would show the offsets as a weave */ vec3 sunIn = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor);
  for (float i = 0.0; i < n; i++) {
    float q = (i + 1.0) / n, t1 = len * (0.08 * q + 0.92 * q * q * q), dt = t1 - t0; vec3 s = p + d * (t0 + dt * jitter); t0 = t1; float down = max(0.0, H_CUP - s.y);
    vec4 v = vol(uDye, unit(s), uDN, uDT); float fine = textureLod(uFilm, filmUv(s.xz), 0.0).x; float c = mix(fine, v.x, smoothstep(0.0002, 0.0030, down) * uFineMix + (1.0 - uFineMix) * smoothstep(0.004, 0.02, down));
    vec3 K = mix(uAbsorb.rgb, uPourA.rgb, c) + uTeaA.rgb * v.w; float S = mix(uAbsorb.w, uPourA.w, c); vec3 ext = K + S; vec3 step_ = exp(-ext * dt);
    // light reaching this depth: the clear liquid above filters it; cream above shades it
    float above = vol(uDye, unit(vec3(s.x, min(H_CUP, s.y + 0.45 * down + 0.0015), s.z)), uDN, uDT).x; vec3 Ka = mix(uAbsorb.rgb, uPourA.rgb, above) + uTeaA.rgb * v.w; float Sa = mix(uAbsorb.w, uPourA.w, above) * 0.10;
    float beam = textureLod(uSpark, filmUv(s.xz + sunIn.xz * down / max(0.3, sunIn.y)), clamp(4.0 - down * 90.0, 0.0, 4.0)).y;
    vec3 E = sunTop * mix(1.0, beam, clamp(down * 80.0, 0.0, 1.0)) * exp(-(Ka + Sa) * down * 0.75 / max(0.3, sunIn.y)) + amb * exp(-(Ka + Sa) * down * 1.0);
    m.color += m.left * (1.0 - step_) * deepColor(K, S) * E * 0.31830989; m.left *= step_; if (max(m.left.r, m.left.g) < 0.004) break;
  }
  return m;
}
`,Hc=`
uniform mat4 uVP; const float FLOOR_CUP = ${ct.FLOOR_Y.toFixed(4)};
vec3 drawn(vec3 h, vec3 far, vec3 o, float lod) {
  vec4 c = uVP * vec4(h, 1.0); vec2 s = c.xy / c.w * 0.5 + 0.5, e = min(s, 1.0 - s); float in_ = c.w > 0.0 ? smoothstep(0.0, 0.04, min(e.x, e.y)) : 0.0;
  vec3 wood = vec3(0.115, 0.062, 0.034) * 0.31830989 * (skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * SUN_DIR.y * uSun * windowLight(h)); return mix(mix(wood, textureLod(uBack, s, lod).rgb, in_), far, smoothstep(-0.10, -0.03, o.y));
}
vec3 beyond(vec3 w, vec3 o, float lod) {
  vec3 far = room(o, lod + 1.0), c = far; if (o.y < -0.03) {
  vec3 h = w + o * max(0.0, w.y - 0.0095) / -o.y, g = w + o * w.y / -o.y; float off = smoothstep(0.0780, 0.0800, length(h.xz)); vec3 a = off < 1.0 ? drawn(h, far, o, lod) : vec3(0.0), b = off > 0.0 ? drawn(g, far, o, lod) : vec3(0.0); c = mix(a, b, off); } // the saucer, then the table past its edge
  return c;
}
/** A ray inside the drink reaches its side at q (cup metres): part of the light passes through bent, the rest is mirrored back in. */
vec3 outside(vec3 q, vec3 t, float lod) {
  vec3 n = wallNormal(q), w = vec3(q.x, q.y + FLOOR_CUP, q.z), o = refract(t, n, uIor), m = reflect(t, n), c = vec3(0.0); float F = 1.0;
  if (dot(o, o) > 0.1) { float ci = abs(dot(t, n)), ct = abs(dot(o, n)) + 1e-4, rs = (uIor * ci - ct) / (uIor * ci + ct), rp = (uIor * ct - ci) / (uIor * ct + ci); F = clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0); c = beyond(w, o, lod) * (1.0 - F); }
  if (F > 0.02) c += beyond(w, m, lod) * F;
  return c;
}`,gv=`
uniform sampler2D uSurf; varying vec3 vWP; varying vec4 vClip; varying float vEdge;
${Re}
void main() {
  vec2 dir = normalize(position.xz + vec2(1e-9, 0.0)); float r = length(position.xz); vec2 p = dir * r * R_CUP;
  float h = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; float wall = cupInnerRadius(clamp(H_CUP + h, 0.0, ${ct.INNER_H.toFixed(4)}));
  vec3 w = vec3(dir.x * r * (wall + 0.0001), ${te.toFixed(5)} + h, dir.y * r * (wall + 0.0001)); vEdge = (1.0 - r) * wall; vWP = w; vClip = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_Position = vClip;
}`,vv=`
varying vec3 vWP; varying vec4 vClip; varying float vEdge;
uniform float uTime, uMirrorOn, uMicro, uRim, uProc, uCaustics, uNormals, uFoamy, uActivity, uFlowView, uFlowN; uniform sampler2D uFlowTex; uniform sampler2D uMirror, uBack, uWall; uniform vec3 uFloorColor; uniform vec2 uTexel;
${Re}
${Mi}
${Uc}
${jn}
${dn}
${kc}
${Hc}
// very fine wind and convection ripples riding on the simulated waves: a sum of Gerstner (trochoidal) waves
vec2 gerstnerSlope(vec2 p) {
  vec2 g = vec2(0.0); float a = 0.10 + 4.5 * uActivity;
  for (int i = 0; i < 6; i++) { float f = float(i), th = f * 2.4 + 0.7, k = 6.2832 / (0.0052 + 0.0041 * f), w = sqrt(9.81 * k + 5.3e-5 * k * k * k); vec2 d = vec2(cos(th), sin(th)); float amp = 0.0000016 * a * (1.0 + 0.4 * f), ph = k * dot(d, p) - w * uTime * 0.35; float s = sin(ph), Q = 0.55; g -= d * k * amp * s / max(0.35, 1.0 - Q * k * amp * cos(ph) * 40.0); }
  return g * uMicro;
}
float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }
void main() {
  vec2 xz = vWP.xz; vec4 s = surf(xz); vec4 film = textureLod(uFilm, filmUv(xz), 0.0); vec3 V = normalize(cameraPosition - vWP);
  vec2 slope = s.yz / sqrt(1.0 + 0.9 * dot(s.yz, s.yz)) + gerstnerSlope(xz) * (1.0 - film.x * 0.6);
  // foam and dry cocoa roughen the surface
  float foam = film.y, dust = film.z; float dome = foam > 0.0005 ? mix(cells(vec3(xz * 1500.0, 3.0)).x, cells(vec3(xz * 3600.0, 9.0)).x, 0.4) : 0.5; float foamMask = smoothstep(0.10, 0.65, foam + (fbm(vec3(xz * 260.0, 1.0)) - 0.5) * 0.5 * step(0.01, foam));
  float grain = 0.5, dustMask = 0.0; if (dust > 0.004) { // cocoa: grains that clump, blended to their average where they are smaller than a pixel
    float d = dust * (0.55 + 0.9 * fbm(vec3(xz * 420.0, 4.0))) * 2.1, px = max(length(dFdx(xz)), length(dFdy(xz))); for (int i = 0; i < 2; i++) { float f = i == 0 ? 3000.0 : 6100.0; vec2 c = cells(vec3(xz * f, 2.0 + float(i) * 7.0)); float have = step(c.y, d), m = have * (1.0 - smoothstep(0.34, 0.50, c.x * (0.8 + 0.5 * c.y))); m = mix(m, clamp(d, 0.0, 1.0) * 0.66, smoothstep(0.5, 1.6, px * f)); dustMask = max(dustMask, m); grain = mix(grain, c.y / max(d, 0.05), 0.5); } dustMask = max(dustMask, smoothstep(0.75, 1.25, d)); }
  vec3 N = normalize(vec3(-slope.x * uNormals, 1.0, -slope.y * uNormals)); vec3 Nf = N;
  if (uProc > 0.5 && foamMask > 0.0) { vec2 g = vec2(dFdx(dome), dFdy(dome)); vec3 dx = dFdx(vWP), dy = dFdy(vWP); vec3 a = cross(dy, N), b = cross(N, dx); float det = dot(dx, a); Nf = normalize(abs(det) * N + 0.00022 * sign(det) * (g.x * a + g.y * b) * foamMask); }
  float phi = ign(gl_FragCoord.xy) * 6.2832; float sunV = uSun * windowLight(vWP); if (sunV > 0.001) sunV *= softShadow(vWP, vec3(0.0, 1.0, 0.0), phi);
  float r = length(xz) / R_CUP; vec3 amb = skyIrradiance(normalize(vec3(-xz.x * 4.0, 1.0, -xz.y * 4.0))) * uAmb * (1.0 - 0.42 * smoothstep(0.45, 1.0, r));
  float cosI = max(0.0, dot(N, SUN_DIR)); vec3 sun = SUN_E * sunV * cosI; vec4 spark = textureLod(uWall, filmUv(xz), 0.0); vec3 wallGlow = SUN_E * uSun * spark.x * uCaustics * windowLight(vWP);
  vec3 sunIn = (sun + wallGlow) * 0.97; float NV = max(0.02, dot(N, V)), F = fresnel(NV, uIor);
  // --- body colour
  vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(xz.x, H_CUP - 0.00002, xz.y); float len = 0.0; { float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; } len = lo; }
  March m = marchDrink(p, T, len, sunIn, amb, fract(phi)); vec3 body = m.color;
  if (max(m.left.r, m.left.g) > 0.005) { // clear drinks show the bottom of the cup, with the light the waves focus on it
    vec3 q = p + T * len; float down = H_CUP - q.y; vec3 si = -refract(-SUN_DIR, vec3(0.0, 1.0, 0.0), 1.0 / uIor); vec2 e = q.xz + si.xz * down / si.y; vec3 path = exp(-uAbsorb.rgb * down * 1.25);
    float net = mix(1.0, textureLod(uSpark, filmUv(q.xz), 0.0).x, uCaustics); vec3 wl = vec3(e.x, ${te.toFixed(5)}, e.y); float sv = uSun * windowLight(wl) * (length(e) < R_CUP ? 1.0 : 0.0) * softShadow(wl, vec3(0.0, 1.0, 0.0), phi);
    vec3 fn = normalize(vec3(-q.xz / max(1e-4, length(q.xz)) * smoothstep(0.45, 1.0, length(q.xz) / R_CUP), 0.75).xzy); vec3 floorLit = uFloorColor * 0.31830989 * (SUN_E * sv * net * max(0.0, dot(fn, si)) + amb * 0.75) * path;
    if (uGlassCup > 0.5) floorLit = outside(q, T, 0.8) * 0.92;
    body += m.left * floorLit;
  }
  vec3 col = body;
  if (uFlowView > 0.0) { // vorticity of the surface flow: amber turns one way, blue the other
    vec2 u = filmUv(xz); float e = 1.5 / uFlowN; vec2 a = textureLod(uFlowTex, u + vec2(e, 0.0), 0.0).xy, b = textureLod(uFlowTex, u - vec2(e, 0.0), 0.0).xy, c = textureLod(uFlowTex, u + vec2(0.0, e), 0.0).xy, d = textureLod(uFlowTex, u - vec2(0.0, e), 0.0).xy; float w = ((a.y - b.y) - (c.x - d.x)) / (4.0 * BOX * e), k = 1.0 - exp(-abs(w) / 9.0);
    vec3 tint = w > 0.0 ? mix(vec3(0.95, 0.50, 0.10), vec3(1.0, 0.86, 0.45), k * k) : mix(vec3(0.05, 0.32, 0.85), vec3(0.45, 0.85, 1.0), k * k); col = mix(col, tint * (0.25 + 1.6 * k), uFlowView * k * 0.92); }
  // --- what floats
  if (foamMask > 0.0) { vec3 fcol = mix(mix(vec3(0.46, 0.27, 0.13), vec3(0.93, 0.86, 0.74), clamp(film.x * 1.6, 0.0, 1.0)), vec3(0.95, 0.92, 0.86), uFoamy); float holes = smoothstep(0.05, 0.55, dome); col = mix(col, fcol * 0.31830989 * (SUN_E * sunV * max(0.0, dot(Nf, SUN_DIR) * 0.75 + 0.25) + amb) * mix(0.72, 1.0, holes), foamMask * 0.88); }
  if (dustMask > 0.0) { vec3 dc = mix(vec3(0.046, 0.022, 0.011), vec3(0.074, 0.037, 0.020), grain); col = mix(col, dc * 0.31830989 * (sun + amb), dustMask * 0.93); }
  // --- reflections: the mirrored scene close by, the cup's own wall, then the room
  vec3 Rn = normalize(mix(N, Nf, foamMask * 0.7)), R = reflect(-V, Rn); R.y = abs(R.y); float rough = foamMask * 0.55; float rl = log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.12)); vec3 refl = room(R, max(rough * 6.0, rl));
  vec2 su = vClip.xy / vClip.w * 0.5 + 0.5; vec2 mu = vec2(1.0 - su.x, su.y) + vec2(-dot(slope, normalize(vec2(V.z, -V.x) + 1e-6)), -dot(slope, normalize(-V.xz + 1e-6))) * vec2(0.45, 0.60) * uNormals; float ml = log2(max(1.0, max(length(dFdx(mu)), length(dFdy(mu))) * float(textureSize(uMirror, 0).x))) + 0.7; vec4 mir = textureLod(uMirror, mu, max(rough * 4.0, ml));
  { // analytic wall for when the mirror pass is off
    vec2 d = R.xz; float a = dot(d, d) + 1e-6, b = dot(xz, d), c = dot(xz, xz) - ${(ct.RIM_R*ct.RIM_R).toFixed(7)}; float t = (-b + sqrt(max(0.0, b * b - a * c))) / a, y = vWP.y + R.y * t; vec3 wc = uFloorColor * 0.31830989 * (amb * 1.15 + SUN_E * uSun * 0.10); float inWall = (1.0 - smoothstep(${(fi-.0012).toFixed(4)}, ${(fi+8e-4).toFixed(4)}, y)) * (1.0 - 0.8 * uGlassCup); vec3 alt = mix(refl, wc, inWall); refl = mix(alt, mix(refl, mir.rgb / max(mir.a, 1e-3), mir.a), uMirrorOn);
  }
  vec3 H = normalize(V + SUN_DIR); float al = mix(0.012, 0.35, rough); al *= al; float nh = max(0.0, dot(N, H)), D = al * al / (3.14159265 * pow(nh * nh * (al * al - 1.0) + 1.0, 2.0)); vec3 glint = SUN_E * sunV * min(D, 9000.0) * 0.25 * fresnel(max(0.01, dot(V, H)), uIor) / max(0.12, NV) * cosI;
  float gloss = 1.0 - max(foamMask * 0.85, 0.97 * sqrt(dustMask)); col = col * (1.0 - F) + (refl * F) * gloss + min(glint, vec3(60.0)) * gloss;
  // wet edge where the liquid climbs the wall
  col += room(reflect(-V, normalize(vec3(-xz.x, 0.02, -xz.y))), 3.0) * 0.10 * uRim * exp(-vEdge / 0.0009) * (1.0 - foamMask);
  gl_FragColor = vec4(col, 1.0);
}`;function nd(n=176,t=.2){let e=new Float32Array(n*n),i=420,s=120,r=ii,a=ct.DEPTH,o=ct.INNER_H;for(let g=0;g<i*4;g++)for(let x=0;x<s;x++){let f=2*Math.PI*(g+Math.random())/(i*4),m=a+(o-a)*(x+Math.random())/s,b=Ln(m),E=-Math.cos(f),S=-Math.sin(f),w=(Ln(m+1e-4)-Ln(m-1e-4))/2e-4,R=Math.hypot(1,w),_=[E/R,w/R,S/R],T=_[0]*r.x+_[1]*r.y+_[2]*r.z;if(T<=0)continue;let P=-E*b,U=-S*b,F=P*r.x+U*r.z,H=r.x*r.x+r.z*r.z,L=(-F+Math.sqrt(Math.max(0,F*F-H*(b*b-ct.RIM_R*ct.RIM_R))))/H;if(m+r.y*L<o)continue;let k=.04+.96*(1-T)**5,$=T*b*(k+t*.12),W=[2*T*_[0]-r.x,2*T*_[1]-r.y,2*T*_[2]-r.z];for(let X=0;X<3;X++)W[X]+=(Math.random()+Math.random()-1)*.035;if(W[1]>=-.02)continue;let tt=(m-a)/-W[1],q=P+W[0]*tt,K=U+W[2]*tt;if(Math.hypot(q,K)>ct.R)continue;let et=(q/(2*Ki)+.5)*n-.5,Ct=(K/(2*Ki)+.5)*n-.5,wt=Math.floor(et),ue=Math.floor(Ct),qt=et-wt,Kt=Ct-ue;for(let[X,Q,gt]of[[0,0,(1-qt)*(1-Kt)],[1,0,qt*(1-Kt)],[0,1,(1-qt)*Kt],[1,1,qt*Kt]]){let Bt=(ue+Q)*n+wt+X;Bt>=0&&Bt<e.length&&(e[Bt]+=$*gt)}}let l=2*Math.PI/(i*4)*((o-a)/s),c=(2*Ki/n)**2,h=[.06,.24,.4,.24,.06],d=new Float32Array(e.length);for(let[g,x,f]of[[e,d,1],[d,e,n]])for(let m=0;m<e.length;m++){let b=0;for(let E=-2;E<=2;E++)b+=h[E+2]*(g[m+E*f]||0);x[m]=b}let u=new Uint16Array(e.length);for(let g=0;g<e.length;g++)u[g]=Hn.toHalfFloat(Math.min(8,e[g]*l/c));let p=new vi(u,n,n,di,re);return p.minFilter=p.magFilter=he,p.needsUpdate=!0,p}function xv(n=90,t=180){let e=[0,0,0],i=[];for(let r=1;r<=n;r++){let a=Math.pow(r/n,.85);for(let o=0;o<t;o++){let l=2*Math.PI*o/t;e.push(a*Math.cos(l),0,a*Math.sin(l))}}for(let r=0;r<t;r++)i.push(0,1+(r+1)%t,1+r);for(let r=0;r<n-1;r++)for(let a=0;a<t;a++){let o=1+r*t+a,l=1+r*t+(a+1)%t;i.push(o,l,o+t,l,l+t,o+t)}let s=new Ae;return s.setAttribute("position",new De(e,3)),s.setIndex(i),s.boundingSphere=new gi(new C(0,te,0),.08),s}function sd(n){let t={...n,uDye:{value:null},uFilm:{value:null},uSurf:{value:null},uSpark:{value:null},uWall:{value:null},uDN:{value:new C},uDT:{value:new Tt},uAbsorb:{value:new _t},uPourA:{value:new _t},uTeaA:{value:new _t(20,150,620,0)},uSteps:{value:20},uFineMix:{value:1},uIor:{value:1.34},uGlassCup:{value:0},uAmb:{value:.88},uMirrorOn:{value:1},uMirror:{value:null},uBack:{value:null},uMicro:{value:1},uFoamy:{value:0},uActivity:{value:0},uFlowView:{value:0},uFlowN:{value:256},uFlowTex:{value:null},uFloorColor:{value:new C(.8,.775,.73)}},e=new fe({name:"drink",uniforms:t,vertexShader:gv,fragmentShader:vv,side:Ie}),i=new ae(xv(),e);return i.frustumCulled=!1,i.name="drink",{mesh:i,u:t}}var Do=class{constructor(t,e=256,i=300){this.renderer=t;let s=()=>new Pe(e,e,{type:re,format:we,minFilter:hi,magFilter:he,generateMipmaps:!0,depthBuffer:!1,colorSpace:ke});this.rt=s();let r=i*i,a=new Float32Array(r*3*2),o=0,l=0;for(let u=0;u<i;u++)for(let p=0;p<i;p++){let g=(p+.5)/i*2-1,x=(u+.5)/i*2-1;if(!(g*g+x*x>1)){l++;for(let f=0;f<2;f++)a[o++]=g,a[o++]=x,a[o++]=f}}let c=new Ae;c.setAttribute("position",new me(a.slice(0,o),3));let h=ct.R*ct.R*Math.PI/l/(2*Ki/e)**2;this.u={uSurf:{value:null},uIor:{value:1.333},uSize:{value:2.4},uGain:{value:h/4.2}};let d=new fe({uniforms:this.u,depthTest:!1,depthWrite:!1,transparent:!0,blending:_i,blendSrc:ci,blendDst:ci,blendEquation:Bi,vertexShader:`uniform sampler2D uSurf; uniform float uIor, uSize; varying vec2 vCh; ${Re} const vec3 L = vec3(${ii.x.toFixed(5)}, ${ii.y.toFixed(5)}, ${ii.z.toFixed(5)});
        void main() { vec2 p = position.xy * R_CUP; vec4 s = textureLod(uSurf, p / (2.06 * R_CUP) + 0.5, 0.0); vec3 n = normalize(vec3(-s.y, 1.0, -s.z)), t = refract(-L, n, 1.0 / uIor), q = vec3(p.x, H_CUP + s.x * 0.001, p.y); float want = position.z < 0.5 ? 0.0 : H_CUP * 0.55, d = (q.y - want) / max(0.2, -t.y);
          vec3 e = q + t * d; if (position.z < 0.5) { for (int i = 0; i < 5; i++) { float r = length(e.xz), h = 0.0; if (r > 0.02) { for (int k = 0; k < 3; k++) { h = clamp(h + (r - cupInnerRadius(h + 0.0005)) * 0.8, 0.0, H_CUP); } } d = (q.y - h) / max(0.2, -t.y); e = q + t * d; } }
          vCh = position.z < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0); gl_Position = vec4(e.xz / BOX, 0.0, 1.0); gl_PointSize = uSize; }`,fragmentShader:"uniform float uGain; varying vec2 vCh; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vCh * uGain * w * 1.6, 0.0, 0.0); }"});this.points=new Gn(c,d),this.points.frustumCulled=!1,this.scene=new Ci,this.scene.add(this.points),this.cam=new qn}render(t,e){let i=this.renderer;this.u.uSurf.value=t,this.u.uIor.value=e,i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!1,!1);let s=i.autoClear;i.autoClear=!1,i.render(this.scene,this.cam),i.autoClear=s,i.setRenderTarget(null)}get tex(){return this.rt.texture}};var Bo="float fresnel(float c, float n) { float g = sqrt(max(0.0, n * n - 1.0 + c * c)), a = (g - c) / (g + c), b = (c * (g + c) - 1.0) / (c * (g - c) + 1.0); return 0.5 * a * a * (1.0 + b * b); }",Vc="vec3 glint(vec3 N, vec3 V, float al, float sv) { vec3 H = normalize(V + SUN_DIR); float nh = max(0.0, dot(N, H)), D = al * al / (3.14159265 * pow(nh * nh * (al * al - 1.0) + 1.0, 2.0)); return SUN_E * sv * min(D, 4000.0) * 0.25 * fresnel(max(0.02, dot(V, H)), 1.5) * max(0.0, dot(N, SUN_DIR)); }",rd=`varying vec3 vWP, vWN, vLP; void main() { vec4 p = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
p = modelMatrix * p; vWP = p.xyz; vLP = position; vWN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * p; }`;function ad(n,t,{tint:e=[.985,.995,.99],thick:i=.0022,frost:s=0,glow:r=0,solid:a="0.0"}={}){let o={...n,uBack:{value:null},uTint:{value:new C(...e)},uThick:{value:i},uGlow:{value:r},uFrost:{value:s}},l=p=>`varying vec3 vWP, vWN, vLP; uniform sampler2D uBack; uniform vec3 uTint; uniform vec2 uTexel; uniform float uThick, uGlow, uFrost, uRim, uTime, uProc; uniform vec4 uCandle;
    ${Mi} ${Zi} ${dn} ${jn} ${Bo} ${Vc} ${Co}
    void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float c = max(0.03, dot(N, V)), F = fresnel(c, 1.5); F = mix(0.04, F, uRim); vec3 R = reflect(-V, N); float sv = uSun * windowLight(vWP); if (sv > 0.0) sv *= mix(1.0, softShadow(vWP, SUN_DIR * 3.0, 0.0), 0.7);
      vec3 refl = min(room(R, log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(14.0)); if (R.y < 0.0) refl = mix(refl, vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10 * windowLight(vWP - vec3(0.0, vWP.y, 0.0))), smoothstep(0.0, 0.25, -R.y)); vec3 spec = refl * F * (1.0 - 0.45 * smoothstep(0.62, 0.95, 1.0 - c) * uRim) + min(glint(N, V, 0.03, sv), vec3(16.0));
      spec += vec3(1.0, 0.45, 0.12) * uGlow * uCandle.w * 26.0 * exp(-abs(vWP.y - 0.026) / 0.018) * (0.4 + 0.6 * (1.0 - c));
      ${p?`float path = uThick / max(0.16, c); vec3 absorb = pow(uTint, vec3(path * 420.0)); vec2 uv = gl_FragCoord.xy * uTexel; vec3 vn = (viewMatrix * vec4(N, 0.0)).xyz; float edge = pow(1.0 - c, 2.2), rod = ${a}; vec2 off = vn.xy * vec2(uTexel.x / uTexel.y, 1.0) * -mix(0.0025 + 0.030 * edge * edge, 0.085, rod); // walls bend light most near their silhouette
        vec3 back = textureLod(uBack, uv + off, uFrost + edge * 1.5 * (1.0 - rod)).rgb; float smear = uProc * 0.012 * smoothstep(0.52, 0.8, fbm(vLP * vec3(120.0, 40.0, 120.0))); back = mix(back, skyIrradiance(N) * 0.31830989, smear) * (1.0 - mix(0.93, 0.88, rod) * smoothstep(0.42, 0.88, 1.0 - c) * uRim); gl_FragColor = vec4(back * absorb * (1.0 - F) + spec, 1.0);`:"float dark = 0.05 + 0.72 * pow(1.0 - c, 2.2) * uRim; gl_FragColor = vec4(spec * 0.8, dark);"} }`,c={uniforms:o,vertexShader:rd,depthWrite:!1},h=new ae(t,new fe({...c,name:"glass-far",fragmentShader:l(!1),side:Je,transparent:!0,premultipliedAlpha:!0,blending:_i,blendSrc:ci,blendDst:Xn})),d=new ae(t,new fe({...c,name:"glass-near",fragmentShader:l(!0),side:Yi})),u=new ae(t,new Vn({colorWrite:!1}));return u.name="glass-depth",{back:h,front:d,depth:u,u:o}}function od(n,t){let s=[],r=[];for(let c=0;c<=48;c++)for(let h=0;h<=128;h++)s.push(c/48,0,2*Math.PI*h/128);for(let c=0;c<48;c++)for(let h=0;h<128;h++){let d=c*129+h;r.push(d,d+128+1,d+1,d+1,d+128+1,d+128+2)}let a=new Ae;a.setAttribute("position",new De(s,3)),a.setIndex(r),a.boundingSphere=new gi(new C(0,.045,0),.08);let o=new fe({name:"drink-body",uniforms:t,side:Ie,vertexShader:`uniform sampler2D uSurf; varying vec3 vWP, vWN; ${Re}
      void main() { float t = position.x, a = position.z; vec2 d = vec2(cos(a), sin(a)); float h = textureLod(uSurf, d * R_CUP / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001, y = (1.0 - pow(1.0 - t, 1.6)) * (H_CUP + h), r = cupInnerRadius(y); float s = (cupInnerRadius(y + 0.0003) - cupInnerRadius(max(0.0, y - 0.0003))) / 0.0006; vWN = normalize(vec3(d.x, -min(s, 30.0), d.y)); r += 0.0001; vWP = vec3(d.x * r, ${ct.FLOOR_Y.toFixed(4)} + y, d.y * r); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN; uniform float uCaustics; uniform sampler2D uBack; uniform vec2 uTexel; ${Re} ${Mi} ${Zi} ${dn} ${kc} ${Hc} ${Bo}
      void main() { vec3 V = normalize(cameraPosition - vWP); float y = clamp(vWP.y - FLOOR_CUP, 0.0002, H_CUP + 0.004); vec2 d2 = normalize(vWP.xz + 1e-6); vec3 N = normalize(vec3(d2.x, -min(30.0, wallSlope(y)), d2.y)); if (dot(normalize(vWN), V) < 0.0) discard; if (dot(N, V) < 0.02) N = normalize(N + V * (0.02 - dot(N, V))); vec3 T = refract(-V, N, 1.0 / uIor), p = vec3(d2.x, 0.0, d2.y) * (cupInnerRadius(y) - 0.00025) + vec3(0.0, min(y, H_CUP - 0.0002), 0.0); float phi = ign(gl_FragCoord.xy); // the wall's exact shape, so the mesh never shows
        float lo = 0.0, hi = 0.14; for (int i = 0; i < 13; i++) { float md = 0.5 * (lo + hi); vec3 q = p + T * md; if (q.y > 0.0 && q.y < H_CUP && length(q.xz) < cupInnerRadius(q.y)) lo = md; else hi = md; }
        float sv = uSun * windowLight(vWP + SUN_DIR * 0.04), side = max(0.0, dot(N, SUN_DIR)) * 0.8 + 0.2; vec3 amb = skyIrradiance(N) * uAmb; March m = marchDrink(p, T, lo, SUN_E * sv * 0.45 * side, amb, phi); vec3 far = outside(p + T * lo, T, 1.0);
        gl_FragColor = vec4(m.color + m.left * far * 0.95, 1.0); }`}),l=new ae(a,o);return l.name="drink-body",l.frustumCulled=!1,l}var ld=(n,t)=>`varying vec3 vWP, vWN, vLP; uniform vec3 uTintA, uTintB; uniform float uMilky, uSSS; ${n} ${Mi} ${Zi} ${dn} ${Bo} ${Vc}
void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); if (dot(N, V) < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vWP + SUN_DIR * 0.004, SUN_DIR, 0.0), nl = dot(N, SUN_DIR); vec3 tint = uTintA; ${t}
  vec3 wrap = max(vec3(0.0), (nl + vec3(0.55, 0.42, 0.30) * uSSS) / (1.0 + vec3(0.55, 0.42, 0.30) * uSSS)); vec3 col = tint * 0.31830989 * (SUN_E * sv * wrap + skyIrradiance(N) * 0.92 + skyIrradiance(-N) * 0.10 * uSSS + SUN_E * sv * max(0.0, -nl) * vec3(0.42, 0.37, 0.29) * uSSS); float F = fresnel(max(0.10, dot(N, V)), 1.35); vec3 R = reflect(-V, N); gl_FragColor = vec4(col * (1.0 - F) + min(room(R, 1.0 + log2(max(1.0, max(length(dFdx(R)), length(dFdy(R))) * float(textureSize(uRoom, 0).x) * 0.16))), vec3(5.0)) * F + min(glint(N, V, 0.05, sv), vec3(30.0)), 1.0); }`,No=class{constructor(t){this.lead=16,this.n=64+this.lead,this.seg=20;let e=[],i=[];for(let o=0;o<this.n;o++)for(let l=0;l<=this.seg;l++)e.push(o/(this.n-1),2*Math.PI*l/this.seg,0);for(let o=0;o<this.n-1;o++)for(let l=0;l<this.seg;l++){let c=this.seg+1,h=o*c+l,d=o*c+(l+1)%this.seg;i.push(h,d,h+c,d,d+c,h+c)}let s=new Ae;s.setAttribute("position",new De(e,3)),s.setIndex(i),this.path=new Float32Array(this.n*4),this.tex=new vi(this.path,this.n,1,we,ge),this.tex.minFilter=this.tex.magFilter=ie,this.u={...t,uPath:{value:this.tex},uHead:{value:1},uTail:{value:0},uWave:{value:0},uTintA:{value:new C(.95,.915,.85)},uTintB:{value:new C},uMilky:{value:1}};let r=`uniform sampler2D uPath; uniform float uHead, uTail, uWave, uTime; varying vec3 vWP, vWN, vLP; vec4 at(float t) { float x = clamp(t, 0.0, 1.0) * ${(this.n-1).toFixed(1)}, i = min(floor(x), ${(this.n-2).toFixed(1)}); return mix(texelFetch(uPath, ivec2(int(i), 0), 0), texelFetch(uPath, ivec2(int(i) + 1, 0), 0), x - i); }
      void main() { float t = mix(uTail, uHead, position.x), a = position.y; vec4 q = at(t); float fall = clamp((t * ${(this.n-1).toFixed(1)} - ${this.lead.toFixed(1)}) / 63.0, 0.0, 1.0); vec3 d = at(t + 0.01).xyz - at(t - 0.01).xyz; d = normalize(d + vec3(0.0, -1e-6, 0.0)); vec3 s = normalize(cross(d, vec3(0.031, 0.02, 1.0))), b = cross(s, d);
        float end = sqrt(clamp(position.x / 0.035, 0.0, 1.0)) * (uHead < 0.999 ? sqrt(max(0.0, 1.0 - pow(max(0.0, position.x - 0.93) / 0.07, 2.0))) : 1.0); float wob = 1.0 + uWave * fall * fall * (0.20 * sin(fall * 46.0 - uTime * 52.0) + 0.10 * sin(fall * 77.0 - uTime * 71.0)); float oval = 1.0 - 0.70 * exp(-fall * 11.0) * cos(2.0 * a) + 0.18 * exp(-fall * 2.5) * sin(fall * 34.0) * cos(2.0 * a); // a sheet leaves the lip and swings between two flat shapes as it falls
        float foot = uHead > 0.999 ? 1.0 + 0.30 * exp(-(1.0 - t) * 42.0) : 1.0; if (uHead > 0.999) q.y -= 0.007 * smoothstep(0.975, 1.0, t); /* the jet dents the surface and goes on below it */ vec3 n = s * cos(a) + b * sin(a); vWN = n; vWP = q.xyz + n * q.w * end * wob * oval * foot; vLP = vec3(t, a, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`;this.mesh=new ae(s,new fe({name:"stream",uniforms:this.u,vertexShader:r,fragmentShader:ld("","")})),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let a=new ae(s,new fe({name:"stream-shade",uniforms:{...this.u,uSunDir:{value:ii}},vertexShader:r,fragmentShader:"varying vec3 vWP; uniform vec3 uSunDir; void main() { gl_FragColor = vec4(dot(vWP, uSunDir), 0.0, 0.0, 1.0); }",side:Ie}));a.frustumCulled=!1,this.shade=new Ci,this.shade.add(a)}set(t,e,i,s){let r=this.lead,a=this.path,o=Math.cos(s),l=Math.sin(s),c=t[3],h=d=>d<=0?0:(r+63*d)/(this.n-1);a.set(t,r*4);for(let d=0;d<r;d++){let u=1-d/r,p=.021*u;a[d*4]=t[0]-o*p,a[d*4+1]=t[1]-2e-4-.0026*u,a[d*4+2]=t[2]+l*p,a[d*4+3]=c*(1+.6*u)}this.tex.needsUpdate=!0,this.u.uTail.value=h(i),this.u.uHead.value=e>=1?1:Math.max(h(e),(r+1)/(this.n-1))}},_v=`
  if (vKind < 0.5 && uClear > 0.5) { vec3 T = refract(-V, N, 0.75); float half_ = max(0.0, dot(-N, T)); vec3 N2 = normalize(N + 2.0 * half_ * T), O = refract(T, -N2, 1.333); if (dot(O, O) < 0.01) O = reflect(T, -N2);
    vec3 seen = O.y > 0.0 ? min(room(O, 2.0), vec3(12.0)) : vec3(0.16, 0.085, 0.05) * (0.30 * skyIrradiance(vec3(0.0, 1.0, 0.0)) + SUN_E * 0.10); seen *= exp(-uAbs * 2.0 * vR * half_);
    gl_FragColor.rgb = seen * (1.0 - F) + min(room(R, 2.0), vec3(8.0)) * F + min(glint(N, V, 0.05, sv), vec3(30.0)); } }`,Uo=class{constructor(t,e){this.mesh=new wn(new As(1,14,10),new fe({name:"drops",uniforms:{...t,uTintA:{value:new C(.95,.915,.85)},uTintB:{value:new C(.2,.08,.025)},uMilky:{value:1},uAbs:{value:new C},uClear:{value:1}},vertexShader:rd.replace("varying vec3 vWP","attribute float aKind; varying float vKind, vR; varying vec3 vWP").replace("void main() {","void main() { vKind = aKind; vR = length(instanceMatrix[0].xyz);"),fragmentShader:ld("varying float vKind, vR; uniform vec3 uAbs; uniform float uClear;","tint = mix(uTintB, uTintA, vKind);").replace(/\}$/,_v)}),e),this.kind=new un(new Float32Array(e),1),this.mesh.geometry.setAttribute("aKind",this.kind),this.mesh.count=0,this.mesh.frustumCulled=!1,this.m=new kt,this.q=new Ri,this.v=new C,this.up=new C(0,1,0),this.p=new C,this.s=new C}update(t){for(let e=0;e<t.n;e++){let i=e*8,s=t.d,r=Math.hypot(s[i+4],s[i+5],s[i+6]),a=1+Math.min(.8,r*.35),o=s[i+3];this.v.set(s[i+4],s[i+5],s[i+6]).normalize(),this.q.setFromUnitVectors(this.up,this.v),this.m.compose(this.p.set(s[i],s[i+1],s[i+2]),this.q,this.s.set(o/Math.sqrt(a),o*a,o/Math.sqrt(a))),this.mesh.setMatrixAt(e,this.m),this.kind.array[e]=s[i+7]}this.mesh.count=t.n,t.n&&(this.mesh.instanceMatrix.needsUpdate=this.kind.needsUpdate=!0)}},Fo=class{constructor(t,e,i){let s=new As(1,20,10,0,2*Math.PI,0,Math.PI/2),r=new Cs;r.index=s.index,r.setAttribute("position",s.attributes.position),this.at=new un(new Float32Array(i*4),4),r.setAttribute("aAt",this.at),r.instanceCount=0,this.g=r,this.mesh=new ae(r,new fe({name:"bubbles",uniforms:{...t,uSurf:e.uSurf,uFilmC:{value:new C(.55,.36,.2)}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:_i,blendSrc:ci,blendDst:Xn,vertexShader:`attribute vec4 aAt; uniform sampler2D uSurf; varying vec3 vWP, vWN; varying float vA; void main() { float h = textureLod(uSurf, aAt.xy / ${(2.06*ct.R).toFixed(5)} + 0.5, 0.0).x * 0.001; vA = aAt.w; vWN = position; vWP = vec3(aAt.x, ${te.toFixed(4)} + h - aAt.z * 0.12, aAt.y) + position * aAt.z * vec3(1.0, 0.86, 1.0) * (0.7 + 0.3 * aAt.w); gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }`,fragmentShader:`varying vec3 vWP, vWN; varying float vA; uniform vec3 uFilmC; ${Mi} ${Zi} ${dn} ${Bo} ${Vc} void main() { vec3 V = normalize(cameraPosition - vWP), N = normalize(vWN); float c = max(0.05, dot(N, V)), F = min(1.0, fresnel(c, 1.33) * 1.9), sv = uSun * windowLight(vWP) * softShadow(vWP, SUN_DIR, 0.0), foot = smoothstep(0.42, 0.0, N.y); float px = length(fwidth(N)); vec3 R = reflect(-V, N), L = min(room(R, 1.0 + log2(max(1.0, px * float(textureSize(uRoom, 0).x) * 0.30))), vec3(6.0)) * F + min(glint(N, V, 0.05 + 0.35 * px, sv), vec3(14.0)); float ring = foot * 0.62 + 0.08; L += uFilmC * 0.31830989 * (SUN_E * sv * 0.7 + skyIrradiance(N)) * ring; gl_FragColor = vec4(L, clamp(F + ring * 0.8, 0.0, 1.0)) * smoothstep(0.0, 0.3, vA); }`})),this.mesh.frustumCulled=!1}update(t){this.g.instanceCount=t.n,t.n&&(this.at.array.set(t.d.subarray(0,t.n*4)),this.at.needsUpdate=!0),this.mesh.visible=t.n>0}};function cd(n,t=420){let e=new Float32Array(t*4);for(let r=0;r<e.length;r++)e[r]=Math.random();let i=new Ae;i.setAttribute("position",new me(new Float32Array(t*3),3)),i.setAttribute("aR",new me(e,4));let s=new Gn(i,new fe({name:"dust",uniforms:{...n,uPx:{value:1e3}},transparent:!0,depthWrite:!1,blending:_i,blendSrc:ci,blendDst:ci,vertexShader:`attribute vec4 aR; uniform float uTime, uPx; varying float vB; ${Mi} void main() { vec3 p = vec3(-0.32, 0.01, -0.30) + aR.xyz * vec3(0.66, 0.34, 0.62); float t = uTime * 0.05; p += vec3(sin(t * (1.0 + aR.w) + aR.y * 40.0), 0.6 * sin(t * 1.3 + aR.x * 50.0), cos(t * (0.8 + aR.z) + aR.x * 30.0)) * 0.035; p.x = mod(p.x + 0.33 + t * 0.10 * aR.w, 0.66) - 0.33; vec4 q = viewMatrix * vec4(p, 1.0); float tw = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.7 + 1.6 * aR.w) + aR.z * 90.0), 3.0); float r = 0.00006 + 0.00009 * aR.w; float px = r / -q.z * uPx; gl_PointSize = max(1.6, px * 2.0); vB = uSun * windowLight(p) * tw * min(1.0, px * px * 1.2) * smoothstep(0.08, 0.2, -q.z); gl_Position = projectionMatrix * q; }`,fragmentShader:"varying float vB; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float w = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(vec3(1.0, 0.82, 0.60) * vB * w * 0.85, 0.0); }"}));return s.frustumCulled=!1,s.name="dust",s}function hd(n,t,e){let i=new ae(new Wn(.012,.024),new fe({name:"flame",uniforms:{uTime:n.uTime,uCandle:n.uCandle,uAt:{value:new C(t,.0365,e)}},transparent:!0,depthWrite:!1,blending:_i,blendSrc:ci,blendDst:Xn,vertexShader:"uniform vec3 uAt; varying vec2 vU; void main() { vU = uv; vec3 f = normalize(cameraPosition - uAt), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uAt + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:"uniform float uTime; uniform vec4 uCandle; varying vec2 vU; void main() { vec2 p = vec2(vU.x * 2.0 - 1.0, vU.y); p.x += (0.16 * sin(uTime * 7.0 + p.y * 3.0) + 0.09 * sin(uTime * 17.0)) * p.y * p.y; float w = 0.42 * sqrt(max(0.0, p.y)) * pow(max(0.0, 1.0 - p.y), 0.62) * 1.75, d = abs(p.x) / max(w, 1e-3); float body = smoothstep(1.0, 0.45, d), core = smoothstep(0.9, 0.1, d) * smoothstep(0.02, 0.30, p.y); vec3 c = vec3(0.10, 0.18, 0.75) * body * smoothstep(0.30, 0.02, p.y) * 1.4 + mix(vec3(9.0, 3.4, 0.5), vec3(15.0, 9.5, 3.6), core) * body * smoothstep(0.06, 0.32, p.y); gl_FragColor = vec4(c * step(0.0001, uCandle.w), body * 0.35); }"}));return i.frustumCulled=!1,i.name="flame",i}var Oo=class{constructor(t,e,i,s,r,a,o=16){this.renderer=t,this.n=o*o,this.size=o,this.pos=new i(o,o,{type:t.extensions.get("EXT_color_buffer_float")?ge:re,filter:ie}),this.live=0;let l=new Float32Array(this.n*4);for(let x=0;x<l.length;x++)l[x]=Math.random();this.seed=new vi(l,o,o,we,ge),this.seed.needsUpdate=!0,this.pass=new e("leaves",Re+`uniform sampler2D uPos, uSeed, uVel, uTop; uniform vec3 uVN; uniform vec2 uVT, uDrop; uniform float uDt, uBorn, uFrom, uTo, uTopN;
      void main() { ivec2 g = ivec2(gl_FragCoord.xy); float id = float(g.y * ${o} + g.x); vec4 p = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0);
        if (id >= uFrom && id < uTo) { float a = s.x * 6.2832, r = sqrt(s.y) * 0.020; o0 = vec4(uDrop.x + cos(a) * r, H_CUP - 0.0003, uDrop.y + sin(a) * r, 0.001); vec2 q = o0.xz; float l = length(q); if (l > R_CUP * 0.88) o0.xz *= R_CUP * 0.88 / l; return; }
        if (p.w <= 0.0) { o0 = vec4(0.0); return; } p.w += uDt; float soak = smoothstep(1.5 + 5.0 * s.z, 4.0 + 8.0 * s.z, p.w); vec3 u = unit(p.xyz), h = 0.5 / uVN; vec3 v = vec3(vol(uVel, u + vec3(h.x, 0.0, 0.0), uVN, uVT).x, vol(uVel, u + vec3(0.0, h.y, 0.0), uVN, uVT).y, vol(uVel, u + vec3(0.0, 0.0, h.z), uVN, uVT).z);
        float up = clamp(1.0 - (H_CUP - p.y) / 0.002, 0.0, 1.0); if (up > 0.0) { vec2 t = textureLod(uTop, u.xz, 0.0).xy; v.xz = mix(v.xz, t, up * 0.6); } v.y = v.y * (1.0 - up) - 0.013 * (0.6 + 0.8 * s.w) * soak + 0.002 * (1.0 - soak); vec3 q = p.xyz + v * uDt * (q_drag(p.y)); q.y = clamp(q.y, 0.0007, H_CUP - 0.0003); float r = length(q.xz), lim = cupInnerRadius(max(q.y, 0.0006)) - 0.0008; lim = max(lim, 0.004); if (r > lim) { q.xz *= lim / r; q.y = min(q.y + 0.0, H_CUP - 0.0003); } o0 = vec4(q, p.w); }`.replace("void main",`float q_drag(float y) { return mix(0.55, 1.0, smoothstep(0.0008, 0.004, y)); }
      void main`),{uPos:null,uSeed:this.seed,uVel:null,uTop:null,uVN:r.V.n,uVT:r.V.t,uDrop:new Tt,uDt:1/60,uBorn:0,uFrom:-1,uTo:-1,uTopN:256});let c=new Cs,h=7,d=3,u=[],p=[];for(let x=0;x<=h;x++)for(let f=0;f<=d;f++)u.push(x/h-.5,0,f/d-.5);for(let x=0;x<h;x++)for(let f=0;f<d;f++){let m=x*(d+1)+f;p.push(m,m+1,m+d+1,m+1,m+d+2,m+d+1)}c.setAttribute("position",new De(u,3)),c.setIndex(p);let g=new Float32Array(this.n);for(let x=0;x<this.n;x++)g[x]=x;c.setAttribute("aId",new un(g,1)),c.instanceCount=this.n,this.u={...a,uPos:{value:null},uSeed:{value:this.seed}},this.mesh=new ae(c,new fe({name:"tea",uniforms:this.u,side:Ie,vertexShader:`attribute float aId; uniform sampler2D uPos, uSeed, uSurf; uniform float uIor; varying vec3 vWP, vWN; varying float vDeep, vS; ${Re}
        void main() { ivec2 g = ivec2(int(aId) % ${o}, int(aId) / ${o}); vec4 q = texelFetch(uPos, g, 0), s = texelFetch(uSeed, g, 0); vS = s.x; float L = mix(0.0016, 0.0058, s.z * s.z), W = L * mix(0.26, 0.42, s.w); vec3 p = position * vec3(L, 1.0, W * (1.0 - 1.3 * position.x * position.x * 2.0)); p.y += sin(position.x * 5.0 + s.y * 6.0) * L * 0.09 + position.z * W * 0.5 * sin(s.x * 20.0); vec3 n = normalize(vec3(-cos(position.x * 5.0 + s.y * 6.0) * 0.45, 1.0, -0.5 * sin(s.x * 20.0)));
          float a = s.y * 6.2832 + q.w * 0.15 * (s.x - 0.5), t = (s.w - 0.5) * 1.1 * smoothstep(0.0, 0.004, H_CUP - q.y); mat3 Y = mat3(cos(a), 0.0, -sin(a), 0.0, 1.0, 0.0, sin(a), 0.0, cos(a)), X = mat3(1.0, 0.0, 0.0, 0.0, cos(t), sin(t), 0.0, -sin(t), cos(t)); p = Y * X * p; vWN = Y * X * n; vec3 w = q.xyz + p; w.y = max(w.y, 0.0003); float down = H_CUP - w.y; vDeep = down;
          float h = textureLod(uSurf, w.xz / (2.06 * R_CUP) + 0.5, 0.0).x * 0.001; w.y += ${ct.FLOOR_Y.toFixed(4)} + h; vWP = w;
          // seen from above, water lifts the picture of what lies in it: move the leaf up to where it appears
          vec3 V = normalize(cameraPosition - w); if (V.y > 0.05 && uGlassOff > 0.5) { float c = V.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); w.y = ${te.toFixed(4)} + h + 0.00025 - down * 0.02 ; vec2 dir = normalize(V.xz + 1e-6); w.xz += dir * (down * sqrt(max(0.0, 1.0 - ct * ct)) / ct); }
          vec3 V2 = normalize(cameraPosition - w); float near = 0.0; if (uGlassCup > 0.5) { near = 0.115; vec2 up2 = w.xz + V2.xz / max(0.02, V2.y) * down; if (length(up2) < R_CUP * 0.98) { float c = V2.y, ct = sqrt(1.0 - (1.0 - c * c) / (uIor * uIor)); w.y += down * (1.0 - c / ct) * 0.9; } else { vec3 side = normalize(vec3(V2.z, 0.0, -V2.x)); w += side * dot(w, side) * 0.24; } }
          gl_Position = q.w > 0.0 ? projectionMatrix * viewMatrix * vec4(w, 1.0) : vec4(2.0, 2.0, 2.0, 1.0); if (near > 0.0) { vec4 n4 = projectionMatrix * viewMatrix * vec4(w + V2 * near, 1.0); gl_Position.z = n4.z / n4.w * gl_Position.w; } }`.replace("uniform float uIor;",`uniform float uIor; uniform float uGlassCup;
#define uGlassOff (1.0 - uGlassCup)
`),fragmentShader:`varying vec3 vWP, vWN; varying float vDeep, vS; uniform vec4 uAbsorb, uTeaA; ${Mi} ${Zi} void main() { vec3 N = normalize(vWN); if (N.y < 0.0) N = -N; float sv = uSun * windowLight(vWP) * softShadow(vec3(vWP.x, ${te.toFixed(4)}, vWP.z), vec3(0.0, 1.0, 0.0), 0.0); vec3 path = exp(-(uAbsorb.rgb + uAbsorb.w) * vDeep * 2.4); vec3 c = mix(vec3(0.026, 0.013, 0.006), vec3(0.085, 0.045, 0.017), vS) * exp(-uTeaA.rgb * 0.0022); vec3 L = c * 0.31830989 * (SUN_E * sv * (0.25 + 0.75 * max(0.0, dot(N, SUN_DIR))) + skyIrradiance(N)) * path; float a = max(path.r, max(path.g, path.b)); if (a < 0.02) discard; gl_FragColor = vec4(L, smoothstep(0.02, 0.45, a)); }`,transparent:!0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.pos.clear(t)}drop(t,e,i=86){let s=this.live%this.n;this.pass.u.uFrom.value=s,this.pass.u.uTo.value=Math.min(this.n,s+i),this.pass.u.uDrop.value.set(t,e),this.live=s+i>=this.n?0:s+i,this.any=!0,this.mesh.visible=!0}retarget(t){this.pass.set({uVN:t.V.n,uVT:t.V.t})}step(t,e,i=1/60){this.any&&(this.pass.set({uPos:this.pos.tex,uVel:t,uTop:e,uDt:i}).render(this.renderer,this.pos.w),this.pos.swap(),this.pass.u.uFrom.value=this.pass.u.uTo.value=-1,this.u.uPos.value=this.pos.tex)}reset(){this.pos.clear(this.renderer),this.any=!1,this.live=0,this.mesh.visible=!1}};var Gc=`
uniform sampler2D uDepth; uniform mat4 uInvProj, uCam; uniform vec2 uNF;
float rawZ(vec2 uv) { return textureLod(uDepth, uv, 0.0).x; }
float viewZ(float d) { return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); }  // distance in front of the camera
vec3 viewPos(vec2 uv, float d) { vec4 p = uInvProj * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`,Wc="float ign2(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }";function yv(n=32){let t=new Uint8Array(n*n*n*4),e=(s,r,a)=>{let o=Math.min(1,Math.max(0,(a-s)/(r-s)));return o*o*(3-2*o)};for(let s=0;s<n;s++)for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=[a,r,s].map(g=>g/(n-1)),l=.2126*o[0]+.7152*o[1]+.0722*o[2],c=e(.45,1,l),h=1-e(0,.42,l);o=o.map((g,x)=>g+c*[.012,.003,-.012][x]+h*[-.004,-.002,.003][x]),o=o.map(g=>{let x=g*g*(3-2*g);return g+.22*(x-g)});let d=.2126*o[0]+.7152*o[1]+.0722*o[2],u=1.07-.1*c;o=o.map(g=>d+(g-d)*u);let p=((s*n+r)*n+a)*4;for(let g=0;g<3;g++)t[p+g]=Math.round(255*Math.min(1,Math.max(0,o[g])));t[p+3]=255}let i=new Ss(t,n,n,n);return i.minFilter=i.magFilter=he,i.wrapS=i.wrapT=i.wrapR=ze,i.unpackAlignment=1,i.needsUpdate=!0,i}var zo=class{constructor(t,e){this.renderer=t,this.shared=e,this.on={ao:!0,fog:!0,dof:!0,bloom:!0,tone:!0,grade:!0,grain:!0},this.focus=.5,this.aperture=5.6,this.exposure=1,this.lut=yv();let i={uDepth:null,uInvProj:new kt,uCam:new kt,uNF:new Tt};this.pAO=new Nt("gtao",Gc+Wc+`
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
      }`,{...i,uTexel:new Tt,uRadius:.035,uProjY:1,uSlices:3}),this.pBlur=new Nt("depth-blur",`uniform sampler2D uSrc; uniform vec2 uStep; uniform float uKeep;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); vec4 s = c; float w = 1.0; for (float i = -3.0; i <= 3.0; i++) { if (i == 0.0) continue; vec4 q = textureLod(uSrc, vUv + uStep * i, 0.0); float k = exp(-i * i * 0.11) * exp(-abs(q.y - c.y) * uKeep); s += q * k; w += k; } o0 = s / w; }`,{uSrc:null,uStep:new Tt,uKeep:260}),this.pAir=new Nt("air",Gc+Mi+Zi+jn+`
      uniform float uTime, uSteam, uHaze, uSteps, uAirOn, uStir; uniform vec3 uEye;
      float steamAt(vec3 p) {
        float y = p.y - ${(te+.001).toFixed(4)}; if (y < 0.0 || y > 0.24) return 0.0;
        float t = uTime; vec3 q = p; vec2 sway = vec2(sin(y * 19.0 - t * 0.62) + 0.6 * sin(y * 37.0 - t * 1.05 + 1.0), cos(y * 16.0 - t * 0.50) + 0.5 * sin(y * 43.0 - t * 0.9 + 4.0)) * 0.0095 * smoothstep(0.0, 0.11, y) * (0.6 + 4.0 * y); q.xz -= sway;
        float r = length(q.xz), rad = mix(0.044, 0.017, smoothstep(0.0, 0.045, y)) + 0.16 * max(0.0, y - 0.05); float env = exp(-r * r / (rad * rad)) * smoothstep(0.0, 0.014, y) * (1.0 - smoothstep(0.08, 0.235, y)); if (env < 0.004) return 0.0;
        vec3 u = vec3(q.x, y - t * 0.072, q.z) * vec3(62.0, 24.0, 62.0); float tw = y * 26.0 - t * 0.7; u.xz = mat2(cos(tw * 0.35), sin(tw * 0.35), -sin(tw * 0.35), cos(tw * 0.35)) * u.xz; vec3 w = vec3(vnoise(u * 0.7 + 3.0), vnoise(u * 0.7 + 19.0), vnoise(u * 0.7 + 47.0)) - 0.5; float n = fbm(u + w * 2.6);
        float sheet = 1.0 - abs(2.0 * n - 0.94) * 3.6; return env * (pow(max(0.0, sheet), 2.2) * 1.0 + 0.10 * smoothstep(0.3, 0.7, n));
      }
      float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
      void main() {
        float d = rawZ(vUv); vec3 vp = viewPos(vUv, min(d, 0.9999)); vec3 end = (uCam * vec4(vp, 1.0)).xyz, D = end - uEye; float far = length(D); D /= far; far = min(far, 1.7); float jit = ign(gl_FragCoord.xy), T = 1.0; vec3 L = vec3(0.0); float c = dot(D, SUN_DIR); vec3 sky = skyIrradiance(vec3(0.0, 1.0, 0.0)) * 0.0796;
        if (uSteam > 0.001) { // the column above the cup
          vec2 o = uEye.xz, v = D.xz; float R = 0.075, a = dot(v, v) + 1e-6, b = dot(o, v), q = b * b - a * (dot(o, o) - R * R);
          if (q > 0.0) { float s = sqrt(q), t0 = max(0.0, (-b - s) / a), t1 = (-b + s) / a; float y0 = (${te.toFixed(4)} - uEye.y) / D.y, y1 = (${(te+.24).toFixed(4)} - uEye.y) / D.y; t0 = max(t0, min(y0, y1)); t1 = min(min(t1, max(y0, y1)), far); if (t1 > t0) { float dt = (t1 - t0) / uSteps; for (float i = 0.0; i < uSteps; i++) { vec3 p = uEye + D * (t0 + dt * (i + jit)); float k = steamAt(p) * uSteam * 5.4; if (k > 0.001) { float sv = uSun * windowLight(p); vec3 l = SUN_E * sv * (0.72 * hg(c, 0.62) + 0.28 * hg(c, -0.15)) + sky; float e = exp(-k * dt); L += T * (1.0 - e) * l; T *= e; } } } }
        }
        if (uAirOn > 0.5) { // dust and moisture in the window light
          float dt = far / 14.0; vec3 s = vec3(0.0); for (float i = 0.0; i < 14.0; i++) { vec3 p = uEye + D * dt * (i + jit); s += SUN_E * uSun * windowLight(p) * softOne(p) * (0.65 + 0.7 * vnoise(p * 13.0 + vec3(uTime * 0.05, -uTime * 0.03, 0.0))); } L += s * dt * uHaze * hg(c, 0.55) * T;
        }
        o0 = vec4(L, T);
      }`.replace("float steamAt",`float softOne(vec3 p) { vec3 q = shadowUv(p); if (uShadowSet.z < 0.5 || any(greaterThan(abs(q.xy - 0.5), vec2(0.495)))) return 1.0; return textureLod(uShadowMap, q.xy, 0.0).x > q.z + 0.002 ? 0.0 : 1.0; }
      float steamAt`),{...i,uTime:0,uSteam:1,uHaze:.013,uSteps:26,uAirOn:1,uStir:0,uEye:new C,uShadowMap:null,uShadowSpan:null,uShadowSet:null,uSun:1,uSH:null});for(let r of["uShadowMap","uShadowSpan","uShadowSet","uSun","uSH"])this.pAir.u[r]=this.pAir.material.uniforms[r]=e[r];this.pApply=new Nt("apply",Gc+`uniform sampler2D uSrc, uAO, uAir; uniform float uAOk; uniform vec2 uHalf;
      void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; if (any(equal(floatBitsToUint(c) & 0x7f800000u, uvec3(0x7f800000u)))) c = vec3(0.0); /* not a number, or endless */ c = min(c, vec3(400.0)); float z = viewZ(rawZ(vUv));
        // nearest-depth upsample keeps edges crisp
        float ao = 0.0, w = 1e-5; vec2 q = vUv / uHalf - 0.5, f = fract(q); q = (floor(q) + 0.5) * uHalf; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1); vec2 s = textureLod(uAO, q + o * uHalf, 0.0).xy; vec2 b = mix(1.0 - f, f, o); float k = (b.x * b.y + 0.02) / (0.002 + abs(s.y - z)); ao += s.x * k; w += k; } ao = ao / w; float lum = dot(c, vec3(0.2126, 0.7152, 0.0722)); ao = mix(1.0, ao, uAOk * (1.0 - smoothstep(0.7, 2.6, lum))); vec3 al = clamp(c * 1.6, 0.0, 0.8); vec3 m = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        vec4 a = textureLod(uAir, vUv, 0.0); o0 = vec4(c * m * a.a + a.rgb, z); }`,{...i,uSrc:null,uAO:null,uAir:null,uAOk:.75,uHalf:new Tt});let s="uniform vec4 uLens; float coc(float z) { return clamp(uLens.x * (z - uLens.y) / max(z, 0.02), -uLens.z, uLens.z); }";this.pCoc=new Nt("coc",s+`uniform sampler2D uSrc; uniform vec2 uTexel;
      void main() { vec3 s = vec3(0.0); float w = 0.0, c0 = 0.0, near = 0.0; for (int i = 0; i < 4; i++) { vec4 q = textureLod(uSrc, vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel, 0.0); float c = coc(q.w), k = 1.0 / (1.0 + max(q.r, max(q.g, q.b)) * 0.25); s += q.rgb * k; w += k; c0 += c * 0.25; near = min(near, c); } o0 = vec4(s / w, near < -0.0008 ? near : c0); }`,{uSrc:null,uTexel:new Tt,uLens:new _t}),this.pBokeh=new Nt("bokeh",Wc+`uniform sampler2D uSrc; uniform float uAspect, uMax, uTaps;
      void main() { vec4 c = textureLod(uSrc, vUv, 0.0); float mine0 = abs(c.a), w = 0.05 * clamp(uMax * uMax / max(mine0 * mine0, 1e-6), 1.0, 60.0), fg = 0.0; w /= 1.0 + max(c.r, max(c.g, c.b)) * 0.12; vec3 s = c.rgb * w; float phi = ign2(gl_FragCoord.xy) * 6.2832, mine = abs(c.a); float reach = uMax;
        for (float i = 1.0; i <= uTaps; i++) { float r = sqrt(i / uTaps) * reach, a = i * 2.39996323 + phi; vec4 q = textureLod(uSrc, vUv + vec2(cos(a) / uAspect, sin(a)) * r, 0.0); float size = abs(q.a); if (q.a > c.a) size = min(size, mine + 0.0002); float k = smoothstep(r - 0.0004, r + 0.0010, size) / max(size * size, 1e-6) * reach * reach; k = min(k, 3.0) / (1.0 + max(q.r, max(q.g, q.b)) * 0.12); s += q.rgb * k * 0.05; w += k * 0.05; if (q.a < -0.0015) fg += step(r, size); }
        o0 = vec4(s / w, max(smoothstep(0.0009, 0.0026, mine), clamp(fg / uTaps * 5.0, 0.0, 1.0))); }`,{uSrc:null,uAspect:1,uMax:.02,uTaps:56}),this.pTent=new Nt("bokeh-smooth","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec4 s = vec4(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel * 0.8, 0.0) * float((2 - abs(x)) * (2 - abs(y))); o0 = s / 16.0; }",{uSrc:null,uTexel:new Tt}),this.pDown=new Nt("bloom-down",`uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; vec3 t(float x, float y) { vec3 c = textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb; if (uFirst > 0.5) { c = max(c - 1.15, 0.0); c = min(c, vec3(28.0)); } return c; }
      vec3 g(vec3 a, vec3 b, vec3 c, vec3 d) { vec4 w = 1.0 / (1.0 + vec4(max(a.r, max(a.g, a.b)), max(b.r, max(b.g, b.b)), max(c.r, max(c.g, c.b)), max(d.r, max(d.g, d.b))) * uFirst); return (a * w.x + b * w.y + c * w.z + d * w.w) / (w.x + w.y + w.z + w.w); }
      void main() { vec3 a = t(-2., 2.), b = t(0., 2.), c = t(2., 2.), d = t(-2., 0.), e = t(0., 0.), f = t(2., 0.), h = t(-2., -2.), i = t(0., -2.), j = t(2., -2.), k = t(-1., 1.), l = t(1., 1.), m = t(-1., -1.), n = t(1., -1.); o0 = vec4(g(k, l, m, n) * 0.5 + (g(a, b, d, e) + g(b, c, e, f) + g(d, e, h, i) + g(e, f, i, j)) * 0.125, 1.0); }`,{uSrc:null,uTexel:new Tt,uFirst:0}),this.pUp=new Nt("bloom-up","uniform sampler2D uSrc; uniform vec2 uTexel; void main() { vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += textureLod(uSrc, vUv + vec2(x, y) * uTexel, 0.0).rgb * float((2 - abs(x)) * (2 - abs(y))); o0 = vec4(s / 16.0, 1.0); }",{uSrc:null,uTexel:new Tt},{blending:_i}),this.pFinal=new Nt("final",Wc+`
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
      }`,{uSrc:null,uBokeh:null,uBloom:null,uLut:this.lut,uOn:new _t(1,1,1,1),uOn2:new _t(1,1,0,0),uExposure:1,uSeed:0,uAspect:1,uTexel:new Tt})}resize(t,e){for(let r of this.targets||[])r.dispose();let i=Math.max(1,t>>1),s=Math.max(1,e>>1);this.w=t,this.h=e,this.hw=i,this.hh=s,this.ao=ne(i,s),this.ao2=ne(i,s),this.air=ne(i,s),this.air2=ne(i,s),this.main=ne(t,e),this.coc=ne(i,s),this.bokeh=ne(i,s),this.bokeh2=ne(i,s),this.mips=[];for(let r=0,a=i,o=s;r<6&&Math.min(a,o)>6;r++,a>>=1,o>>=1)this.mips.push(ne(a,o));this.targets=[this.ao,this.ao2,this.air,this.air2,this.main,this.coc,this.bokeh,this.bokeh2,...this.mips]}run(t,e,i,{time:s,steam:r,out:a=null,taps:o=56,airSteps:l=26,slices:c=3}){let h=this.renderer,d=this.on,u=this.w/this.h,p=[i.near,i.far];for(let x of[this.pAO,this.pAir,this.pApply])x.u.uDepth.value=e,x.u.uInvProj.value.copy(i.projectionMatrixInverse),x.u.uCam.value.copy(i.matrixWorld),x.u.uNF.value.set(...p);if(d.ao&&(this.pAO.u.uTexel.value.set(1/this.w,1/this.h),this.pAO.set({uProjY:.5/Math.tan(i.fov*Math.PI/360),uSlices:c}).render(h,this.ao),this.pBlur.set({uKeep:260}),this.pBlur.u.uStep.value.set(1/this.hw,0),this.pBlur.set({uSrc:this.ao.texture}).render(h,this.ao2),this.pBlur.u.uStep.value.set(0,1/this.hh),this.pBlur.set({uSrc:this.ao2.texture}).render(h,this.ao)),this.pAir.u.uEye.value.setFromMatrixPosition(i.matrixWorld),this.pAir.set({uTime:s,uSteam:d.steam===!1?0:r,uAirOn:d.fog?1:0,uSteps:l}).render(h,this.air),this.pBlur.set({uKeep:0,uSrc:this.air.texture}),this.pBlur.u.uStep.value.set(.75/this.hw,0),this.pBlur.render(h,this.air2),this.pBlur.u.uStep.value.set(0,.75/this.hh),this.pBlur.set({uSrc:this.air2.texture}).render(h,this.air),this.pApply.u.uHalf.value.set(1/this.hw,1/this.hh),this.pApply.set({uSrc:t,uAO:this.ao.texture,uAir:this.air.texture,uAOk:d.ao?.75:0}).render(h,this.main),d.dof){let x=.012/Math.tan(i.fov*Math.PI/360),f=x*x/(this.aperture*Math.max(.02,this.focus-x))/.024*.5,m=.021;this.pCoc.u.uLens.value.set(f,this.focus,m,0),this.pCoc.u.uTexel.value.set(1/this.w,1/this.h),this.pCoc.set({uSrc:this.main.texture}).render(h,this.coc),this.pBokeh.set({uSrc:this.coc.texture,uAspect:u,uMax:m,uTaps:o}).render(h,this.bokeh2),this.pTent.u.uTexel.value.set(1/this.hw,1/this.hh),this.pTent.set({uSrc:this.bokeh2.texture}).render(h,this.bokeh)}if(d.bloom){let x=this.main;this.mips.forEach((f,m)=>{this.pDown.u.uTexel.value.set(1/x.width,1/x.height),this.pDown.set({uSrc:x.texture,uFirst:m?0:1}).render(h,f),x=f});for(let f=this.mips.length-1;f>0;f--)this.pUp.u.uTexel.value.set(1/this.mips[f].width,1/this.mips[f].height),this.pUp.set({uSrc:this.mips[f].texture}).render(h,this.mips[f-1])}let g=this.pFinal.u;g.uOn.value.set(d.dof?1:0,d.bloom?1:0,d.tone?1:0,d.grade?1:0),g.uOn2.value.set(d.grain?1:0,d.grain?1:0,0,0),this.pFinal.set({uSrc:this.main.texture,uBokeh:this.bokeh.texture,uBloom:this.mips[0].texture,uExposure:this.exposure,uSeed:d.grain?s*60%64|0:0,uAspect:u}).render(h,a),h.setRenderTarget(null)}};var Ho={low:{label:"Low",scale:.8,maxPx:75e4,msaa:0,grid:[48,24,48],dye:[64,32,64],sweeps:12,flow:128,film:512,surface:192,waves:44,shadow:1024,taps:8,steps:9,air:12,slices:2,bokeh:24,mirror:0,tableMirror:0,post:{ao:!1,dof:!1,fog:!0,bloom:!0}},medium:{label:"Medium",scale:1,maxPx:14e5,msaa:4,grid:[64,32,64],dye:[96,48,96],sweeps:16,flow:192,film:768,surface:256,waves:60,shadow:1536,taps:12,steps:14,air:18,slices:2,bokeh:36,mirror:.4,tableMirror:0,post:{ao:!0,dof:!0,fog:!0,bloom:!0}},high:{label:"High",scale:1,maxPx:24e5,msaa:4,grid:[96,48,96],dye:[128,64,128],sweeps:24,flow:256,film:1024,surface:384,waves:72,shadow:2048,taps:28,steps:20,air:26,slices:3,bokeh:56,mirror:.5,tableMirror:.5,post:{ao:!0,dof:!0,fog:!0,bloom:!0}},ultra:{label:"Ultra",scale:2,maxPx:83e5,msaa:4,grid:[96,48,96],dye:[160,80,160],sweeps:32,flow:256,film:1024,surface:512,waves:72,shadow:4096,taps:32,steps:30,air:40,slices:4,bokeh:90,mirror:.75,tableMirror:.6,post:{ao:!0,dof:!0,fog:!0,bloom:!0}}},qc=["low","medium","high","ultra"];function ud(n,t){let e=n.getExtension("WEBGL_debug_renderer_info"),i=String(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):"");return/swiftshader|llvmpipe|software|basic render/i.test(i)?"low":t||Math.min(screen.width,screen.height)<700?/apple/i.test(i)&&Math.min(screen.width,screen.height)>=700?"medium":"low":/intel|uhd|iris|mali|adreno|powervr/i.test(i)?"medium":"high"}var ko=class{constructor(){this.reset()}reset(){this.t=[],this.sum=0,this.cool=1}tick(t){if(this.off)return 0;if(t>1.5)return this.reset(),0;if((this.cool-=t)>0||(this.t.push(t),this.sum+=t,this.t.length<90&&(this.sum<1.5||this.t.length<9)))return 0;let e=[...this.t].sort((s,r)=>s-r),i=e[e.length>>1];return this.t.length=this.sum=0,this.mid=i,i>1/44?(this.cool=1,i>1/22?-2:-1):0}};function Xc(n,t,e){if(n<1e-9)return e.fill(0),e[0]=1,e;let i=2*Math.ceil((Math.max(t,n)+14+Math.sqrt(40*Math.max(t,n)))/2),s=0,r=1e-30,a=0;for(let o=i;o>0;o--){let l=2*o/n*r-s;if(s=r,r=l,Math.abs(r)>1e30){r*=1e-30,s*=1e-30,a*=1e-30;for(let c=o;c<=t;c++)e[c]*=1e-30}o-1<=t&&(e[o-1]=r),(o-1)%2===0&&(a+=(o-1===0?1:2)*r)}for(let o=0;o<=t;o++)e[o]/=a;return e}function Sv(n,t,e){return Math.sqrt((bi*n+e.sigma/e.rho*n*n*n)*Math.tanh(n*t))}function Mv(n,t,e,i,s){let r=2*e.nu*n*n,a=i*n*Math.sqrt(e.nu*t)/(2*Math.SQRT2),o=i>0?Math.sqrt(.5*e.nu*t)/s+.1:0;return r+a+o}var Vo=class{constructor({R:t,H:e,liquid:i,kRMax:s=72,radial:r=256,film:a=.75}){this.R=t,this.H=e,this.radial=r,this.film=a,this.kRMax=s,this._findModes(),this._tables(),this.setLiquid(i);let o=this.count;this.a=new Float64Array(o),this.b=new Float64Array(o),this.va=new Float64Array(o),this.vb=new Float64Array(o),this.coef=new Float32Array(r*(this.mMax+1)*4),this._j=new Float64Array(this.mMax+1),this.dirty=!0}_findModes(){let t=this.kRMax,e=.2,i=Math.ceil(t)+2,s=new Float64Array(i+2),r=new Float64Array(i+1),a=new Float64Array(i+1),o=(h,d)=>{Xc(h,i+1,s),d[0]=-s[1];for(let u=1;u<=i;u++)d[u]=.5*(s[u-1]-s[u+1])},l=new Float64Array(i+1),c=[];o(.05,r);for(let h=.05+e;h<=t;h+=e){o(h,a);for(let d=0;d<=i;d++)if(r[d]*a[d]<0){let u=h-e,p=h,g=r[d];for(let x=0;x<36;x++){let f=.5*(u+p);o(f,l),l[d]*g>0?(u=f,g=l[d]):p=f}c.push([d,.5*(u+p)])}r.set(a)}c.sort((h,d)=>h[0]-d[0]||h[1]-d[1]),this.count=c.length,this.m=Uint16Array.from(c,h=>h[0]),this.kR=Float64Array.from(c,h=>h[1]),this.mMax=c.reduce((h,d)=>Math.max(h,d[0]),0)}_tables(){let{count:t,radial:e,mMax:i,R:s}=this;this.table=new Float32Array(t*e),this.dtable=new Float32Array(t*e),this.invNorm=new Float64Array(t),this.tilt=new Float64Array(t);let r=new Float64Array(i+2);for(let a=0;a<t;a++){let o=this.m[a],l=this.kR[a];for(let h=0;h<e;h++)Xc(l*h/(e-1),i+1,r),this.table[a*e+h]=r[o],this.dtable[a*e+h]=l/s*(o===0?-r[1]:.5*(r[o-1]-r[o+1]));Xc(l,i+1,r);let c=.5*s*s*(1-o*o/(l*l))*r[o]*r[o];if(this.invNorm[a]=1/(c*(o===0?2*Math.PI:Math.PI)),o===1){let h=l/s;this.tilt[a]=Math.PI*(s*s*r[2]/h)*this.invNorm[a]}}}setLiquid(t){this.liquid=t;let e=this.count;this.w=new Float64Array(e),this.g=new Float64Array(e),this.kt=new Float64Array(e);for(let i=0;i<e;i++){let s=this.kR[i]/this.R;this.w[i]=Sv(s,this.H,t),this.g[i]=Mv(s,this.w[i],t,this.film,this.R),this.kt[i]=s*Math.tanh(s*this.H)}}_at(t,e){let i=this.radial,s=Math.min(i-1,Math.max(0,e/this.R*(i-1))),r=Math.min(i-2,Math.floor(s)),a=s-r,o=t*i,l=this.table,c=l[o+r],h=l[o+r+1],d=r>0?l[o+r-1]:this.m[t]%2?-h:h,u=r+2<i?l[o+r+2]:c;return c+.5*a*(h-d+a*(2*d-5*c+4*h-u+a*(3*(c-h)+u-d)))}_each(t,e,i,s){let r=Math.min(this.R,Math.hypot(t,e)),a=Math.atan2(e,t),o=Math.cos(a),l=Math.sin(a),c=-1,h=1,d=0;for(let u=0;u<this.count;u++){for(;c<this.m[u];){if(c>=0){let x=h*o-d*l;d=d*o+h*l,h=x}c++}let p=this.kR[u]/this.R,g=this._at(u,r)*this.invNorm[u]*Math.exp(-.5*p*p*i*i);s(u,g*h,g*d,p)}this.dirty=!0}addVolume(t,e,i,s){this._each(t,e,i,(r,a,o)=>{this.a[r]+=s*a,this.b[r]+=s*o})}addImpulse(t,e,i,s){let r=s/this.liquid.rho;this._each(t,e,i,(a,o,l)=>{this.va[a]-=this.kt[a]*r*o,this.vb[a]-=this.kt[a]*r*l})}addWake(t,e,i,s,r,a,o){let l=Math.hypot(i,s);if(l<1e-4)return;let c=i/l,h=s/l,d=2*r*l*o,u=(p,g,x)=>this._each(p,g,r,(f,m,b,E)=>{let S=x*d*(1-Math.exp(-E*a))/E;this.a[f]+=S*m,this.b[f]+=S*b});u(t+c*r,e+h*r,1),u(t-c*r,e-h*r,-1)}shake(t,e,i){for(let s=0;s<this.count;s++)if(this.m[s]===1){let r=-this.kt[s]*this.tilt[s]*i;this.va[s]+=r*t,this.vb[s]+=r*e}this.dirty=!0}step(t){let e=0,i=0,s=Math.PI*this.R*this.R,r=this.lose||0;for(let a=0;a<this.count;a++){let o=this.g[a],l=this.w[a];if(o<l){let d=Math.sqrt(l*l-o*o),u=Math.exp(-o*t),p=Math.cos(d*t),g=Math.sin(d*t),x=this.a[a],f=this.va[a],m=this.b[a],b=this.vb[a];this.a[a]=u*(x*p+(f+o*x)/d*g),this.va[a]=u*(f*p-(o*f+l*l*x)/d*g),this.b[a]=u*(m*p+(b+o*m)/d*g),this.vb[a]=u*(b*p-(o*b+l*l*m)/d*g)}else{let d=Math.sqrt(o*o-l*l),u=-o+d,p=-o-d,g=u-p||1e-9,x=Math.exp(u*t),f=Math.exp(p*t);for(let[m,b]of[[this.a,this.va],[this.b,this.vb]]){let E=(b[a]-p*m[a])/g,S=m[a]-E;m[a]=E*x+S*f,b[a]=E*u*x+S*p*f}}let c=this.kR[a]/this.R;if(r>0){let d=Math.exp(-t*r*Math.min(1,this.kR[a]/30)**2);this.a[a]*=d,this.b[a]*=d,this.va[a]*=d,this.vb[a]*=d}let h=this.a[a]*this.a[a]+this.b[a]*this.b[a];i+=c*c*h/(this.invNorm[a]*s),e+=Math.abs(this.a[a])+Math.abs(this.b[a])}this.steep=Math.sqrt(i),this.lose=40*Math.max(0,this.steep/.2-1),this.activity=e,this.dirty=!0}synthesize(){let{radial:t,coef:e,table:i,dtable:s}=this;e.fill(0);for(let r=0;r<this.count;r++){let a=this.a[r],o=this.b[r];if(Math.abs(a)+Math.abs(o)<1e-9)continue;let l=this.m[r]*t*4,c=r*t;for(let h=0;h<t;h++,l+=4,c++)e[l]+=a*i[c],e[l+1]+=o*i[c],e[l+2]+=a*s[c],e[l+3]+=o*s[c]}return this.dirty=!1,e}heightAt(t,e){let i=0,s=Math.hypot(t,e),r=Math.atan2(e,t);for(let a=0;a<this.count;a++)i+=this._at(a,s)*(this.a[a]*Math.cos(this.m[a]*r)+this.b[a]*Math.sin(this.m[a]*r));return i}adopt(t){let e=new Map;for(let i=0;i<t.count;i++)e.set(t.m[i]+":"+t.kR[i].toFixed(5),i);for(let i=0;i<this.count;i++){let s=e.get(this.m[i]+":"+this.kR[i].toFixed(5));for(let r of["a","b","va","vb"])this[r][i]=s===void 0?0:t[r][s]}this.lose=t.lose,this.activity=t.activity,this.dirty=!0}reset(){for(let t of[this.a,this.b,this.va,this.vb])t.fill(0);this.dirty=!0}};var Ot=64,Yc=class{constructor(t){this.R=t,this.h=2*t/Ot,this.p=new Float32Array(Ot*Ot),this.out=new Float32Array(Ot*Ot),this.rhs=new Float32Array(Ot*Ot),this.in=new Uint8Array(Ot*Ot),this.cells=0;for(let i=0;i<Ot;i++)for(let s=0;s<Ot;s++)Math.hypot(s+.5-Ot/2,i+.5-Ot/2)<Ot/2-.5&&(this.in[i*Ot+s]=1,this.cells++);this.idx=new Int32Array(this.cells),this.nb=new Int32Array(this.cells*4),this.wall=new Float32Array(this.cells),this.src=new Float32Array(this.cells);let e=0;for(let i=0;i<Ot*Ot;i++)if(this.in[i]){let s=i%Ot+.5-Ot/2,r=Math.floor(i/Ot)+.5-Ot/2,a=Math.hypot(s,r);[[-1,-1,0],[1,1,0],[-Ot,0,-1],[Ot,0,1]].forEach(([o,l,c],h)=>{let d=this.in[i+o];this.nb[e*4+h]=d?i+o:i,d||(this.wall[e]+=this.h*Math.max(0,(l*s+c*r)/a))}),this.idx[e++]=i}this.tex=new vi(this.out,Ot,Ot,di,ge),this.tex.minFilter=this.tex.magFilter=ie}update(t,e,i,s=24){let{p:r,rhs:a,h:o}=this,l=this.in,c=(E,S)=>t[E*4+S]*e;for(let E=1;E<Ot-1;E++)for(let S=1;S<Ot-1;S++){let M=E*Ot+S;if(!l[M])continue;let w=l[M-1]?M-1:M,R=l[M+1]?M+1:M,_=l[M-Ot]?M-Ot:M,T=l[M+Ot]?M+Ot:M,P=(c(R,0)-c(w,0))/(2*o),U=(c(T,0)-c(_,0))/(2*o),F=(c(R,1)-c(w,1))/(2*o),H=(c(T,1)-c(_,1))/(2*o);a[M]=-(P*P+H*H+2*U*F)/bi}let{idx:h,nb:d,wall:u,src:p}=this,g=h.length,x=1.7;for(let E=0;E<g;E++){let S=h[E],M=S%Ot,w=(S-M)/Ot,R=(M+.5-Ot/2)*o,_=(w+.5-Ot/2)*o,T=Math.hypot(R,_)||1,P=(-_*c(S,0)+R*c(S,1))/T;p[E]=u[E]*P*P/(bi*T)-o*o*a[S]}for(let E=0;E<s;E++)for(let S=0,M=0;S<g;S++,M+=4){let w=h[S];r[w]+=x*(.25*(r[d[M]]+r[d[M+1]]+r[d[M+2]]+r[d[M+3]]+p[S])-r[w])}let f=0;for(let E=0;E<Ot*Ot;E++)l[E]&&(f+=r[E]);f/=this.cells;let m=1-Math.exp(-i*14),b=0;for(let E=0;E<Ot*Ot;E++)if(l[E]){r[E]-=f;let S=Math.max(-.014,Math.min(.01,r[E]));this.out[E]+=(S-this.out[E])*m,b=Math.min(b,this.out[E])}this._extend(),this.depth=-b,this.tex.needsUpdate=!0}_extend(){for(let t=0;t<Ot;t++)for(let e=0;e<Ot;e++){let i=t*Ot+e;if(this.in[i])continue;let s=e+.5-Ot/2,r=t+.5-Ot/2,a=(Ot/2-1.3)/Math.hypot(s,r);this.out[i]=this.out[Math.floor(r*a+Ot/2)*Ot+Math.floor(s*a+Ot/2)]}}adopt(t){this.p.set(t.p),this.out.set(t.out),this.depth=t.depth,this.tex.needsUpdate=!0}reset(){this.p.fill(0),this.out.fill(0),this.tex.needsUpdate=!0}},Go=class{constructor(t,e,i=384){this.renderer=t,this.modes=e,this.dip=new Yc(ct.R);let s=e.radial,r=e.mMax+1;this.coef=new vi(e.coef,s,r,we,ge),this.coef.minFilter=this.coef.magFilter=ie;let o=!!t.extensions.get("EXT_color_buffer_float")?ge:re;this.raw=ne(i,i,{type:o,filter:ie}),this.map=ne(i,i,{type:re}),this.size=i,this.pSum=new Nt("surface-sum",`
      uniform sampler2D uCoef, uDip; uniform float uR; uniform vec4 uMen;
      float dip(vec2 uv) { // cubic B-spline over the 64 x 64 pressure grid
        vec2 q = uv * 64.0 - 0.5, i = floor(q), f = q - i; vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3; float s = 0.0;
        for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 w = vec2(x == 0 ? w0.x : x == 1 ? w1.x : x == 2 ? w2.x : w3.x, y == 0 ? w0.y : y == 1 ? w1.y : y == 2 ? w2.y : w3.y); s += w.x * w.y * texelFetch(uDip, clamp(ivec2(i) + ivec2(x - 1, y - 1), ivec2(0), ivec2(63)), 0).x; }
        return s;
      }
      void main() {
        vec2 q = (vUv * 2.0 - 1.0) * 1.03; float r = min(length(q), 1.0); vec2 dir = length(q) > 1e-5 ? normalize(q) : vec2(1.0, 0.0);
        ivec2 z = textureSize(uCoef, 0); float x = r * float(z.x - 1); int i = min(int(x), z.x - 2); float f = x - float(i);
        float dr = uR / float(z.x - 1); float c = 1.0, s = 0.0, h = 0.0;
        for (int m = 0; m < z.y; m++) {
          vec4 a = texelFetch(uCoef, ivec2(i, m), 0), b = texelFetch(uCoef, ivec2(i + 1, m), 0); vec2 cs = vec2(c, s);
          float p0 = dot(a.xy, cs), p1 = dot(b.xy, cs), t0 = dot(a.zw, cs) * dr, t1 = dot(b.zw, cs) * dr; // Hermite in radius: value and slope are both exact
          float f2 = f * f, f3 = f2 * f; h += p0 * (2.0 * f3 - 3.0 * f2 + 1.0) + t0 * (f3 - 2.0 * f2 + f) + p1 * (3.0 * f2 - 2.0 * f3) + t1 * (f3 - f2);
          float n = c * dir.x - s * dir.y; s = s * dir.x + c * dir.y; c = n;
        }
        o0 = vec4(h + dip(dir * r * 0.5 + 0.5) + uMen.x * exp(-(1.0 - r) * uR / uMen.y), 0.0, 0.0, 1.0);
      }`,{uCoef:this.coef,uDip:this.dip.tex,uR:ct.R,uMen:new _t(.0016,.0023,0,0)}),this.pNormal=new Nt("surface-normal",`
      uniform sampler2D uSrc; uniform float uH; float h(ivec2 p) { return texelFetch(uSrc, clamp(p, ivec2(0), textureSize(uSrc, 0) - 1), 0).x; }
      void main() { ivec2 p = ivec2(gl_FragCoord.xy); ivec2 e = ivec2(1, 0); float c = h(p), l = h(p - e.xy), r = h(p + e.xy), d = h(p - e.yx), u = h(p + e.yx);
        o0 = vec4(c * 1000.0, (r - l) / (2.0 * uH), (u - d) / (2.0 * uH), (l + r + d + u - 4.0 * c) / (uH * uH)); }`,{uSrc:this.raw.texture,uH:2.06*ct.R/i})}update(){this.modes.synthesize(),this.coef.needsUpdate=!0,this.pSum.render(this.renderer,this.raw),this.pNormal.render(this.renderer,this.map),this.renderer.setRenderTarget(null)}get tex(){return this.map.texture}dispose(){for(let t of[this.coef,this.dip.tex,this.raw,this.map,this.pSum,this.pNormal])t.dispose()}};var bv=Ln(ct.DEPTH),ji=Re+`
#define RW ${bv.toFixed(5)}
uniform sampler2D uVel; uniform float uVN;
vec2 flat2(vec2 uv) { return vec2(textureLod(uVel, uv + vec2(0.5 / uVN, 0.0), 0.0).x, textureLod(uVel, uv + vec2(0.0, 0.5 / uVN), 0.0).y); }
vec2 hold(vec2 uv) { vec2 m = (uv - 0.5) * 2.0 * BOX; float r = length(m); return r > RW * 0.996 ? m * (RW * 0.996 / r) / (2.0 * BOX) + 0.5 : uv; }
`,Wo=class{constructor(t,e,{size:i=256,film:s=1024,iterations:r=24}={}){this.renderer=t,this.volume=e,this.size=i,this.filmSize=s,this.dt=1/60,this.weights=Bc(r,.004),this.h=2*Ki/i,this.nu=42e-8,this.confine=0,this.rod=null,this.pushes=[],this.adds=[],this.tick=0;let a=!!t.extensions.get("EXT_color_buffer_float"),o={filter:ie};this.vel=new Ii(i,i),this.velHat=ne(i,i),this.div=ne(i,i,o),this.prs=new Ii(i,i,{...o,type:a?ge:re,format:a?di:we}),this.film=new Ii(s,s),this.filmHat=ne(s,s),this.read=ne(64,64,{type:a?ge:re,filter:ie}),this.vel64=new Float32Array(4096*4),this._buf=a?new Float32Array(4096*4):new Uint16Array(4096*4);let l={uVel:null,uVN:i},c=`
      uniform float uH; bool wet(ivec2 c) { return length((vec2(c) + 0.5) * uH - BOX) < RW; }
      const ivec2 X = ivec2(1, 0), Y = ivec2(0, 1);`,h="uniform float uDt; vec2 trace(vec2 q, float dt) { vec2 a = hold(q - 0.5 * dt * flat2(q) / (2.0 * BOX)); return hold(q - dt * flat2(a) / (2.0 * BOX)); }";this.pHat=new Nt("flow-hat",ji+c+h+`
      void main() { vec2 h = vec2(0.5 / uVN, 0.0); vec2 a = vUv - h.xy, b = vUv - h.yx; o0 = store(vec4(textureLod(uVel, trace(a, uDt) + h.xy, 0.0).x, textureLod(uVel, trace(b, uDt) + h.yx, 0.0).y, 0.0, 0.0)); }`,{...l,uDt:0,uH:this.h}),this.pMac=new Nt("flow-mac",ji+c+h+`
      uniform sampler2D uHat; uniform vec4 uRod, uRodV, uPush[8], uPushV[8]; uniform int uCount; uniform float uDrag, uConfine;
      float curl(vec2 u) { float e = 1.0 / uVN; vec2 r = flat2(u + vec2(e, 0.0)), l = flat2(u - vec2(e, 0.0)), t = flat2(u + vec2(0.0, e)), b = flat2(u - vec2(0.0, e)); return ((r.y - l.y) - (t.x - b.x)) / (2.0 * uH); }
      void main() {
        ivec2 c = ivec2(gl_FragCoord.xy); bvec2 face = bvec2(wet(c) && wet(c - X), wet(c) && wet(c - Y)); vec2 res = vec2(0.0);
        for (int i = 0; i < 2; i++) {
          if (!face[i]) continue;
          vec2 e = i == 0 ? vec2(0.5 / uVN, 0.0) : vec2(0.0, 0.5 / uVN), q = vUv - e, b = trace(q, uDt), f = trace(q, -uDt);
          float fwd = textureLod(uHat, vUv, 0.0)[i], v = fwd + 0.5 * (textureLod(uVel, vUv, 0.0)[i] - textureLod(uHat, f + e, 0.0)[i]), lo = fwd, hi = fwd;
          for (int k = 0; k < 4; k++) { float w = textureLod(uVel, b + e + (vec2(k & 1, k >> 1) - 0.5) / uVN, 0.0)[i]; lo = min(lo, w); hi = max(hi, w); }
          v = clamp(v, lo, hi) * exp(-uDrag * uDt); vec2 m = (q - 0.5) * 2.0 * BOX;
          if (uConfine > 0.0) { float d = 1.5 / uVN; vec2 g = vec2(abs(curl(q + vec2(d, 0.0))) - abs(curl(q - vec2(d, 0.0))), abs(curl(q + vec2(0.0, d))) - abs(curl(q - vec2(0.0, d)))); float L = length(g); if (L > 1.0) { g /= L; float w = clamp(curl(q), -60.0, 60.0); v += uDt * uConfine * (i == 0 ? g.y * w : -g.x * w); } }
          if (uRodV.w > 0.0) { vec2 a = uRod.xy, s = uRod.zw - a, t = m - a; float d = length(t - s * clamp(dot(t, s) / max(dot(s, s), 1e-10), 0.0, 1.0)); v = mix(v, uRodV[i], 1.0 - smoothstep(uRodV.z * 0.7, uRodV.z * 1.7, d)); }
          for (int k = 0; k < uCount; k++) { vec2 t = m - uPush[k].xy; float w = exp(-0.5 * dot(t, t) / (uPush[k].z * uPush[k].z)); v += (uPushV[k].xy[i] + uPushV[k].z * t[i] / uPush[k].z) * w; }
          float gap = RW - length(m); v *= 1.0 - exp(-max(gap, 0.0) / 0.0006); res[i] = clamp(v, -1.5, 1.5);
        }
        o0 = store(vec4(res, 0.0, 0.0));
      }`,{...l,uHat:null,uDt:0,uH:this.h,uDrag:0,uConfine:0,uRod:new _t,uRodV:new _t,uPush:br(8),uPushV:br(8),uCount:0}),this.pVisc=new Nt("flow-visc",ji+c+`uniform sampler2D uStart; uniform float uAlpha;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 s = vec2(0.0); for (int k = 0; k < 4; k++) { ivec2 d = k == 0 ? X : k == 1 ? -X : k == 2 ? Y : -Y; if (wet(c + d)) s += texelFetch(uVel, c + d, 0).xy; }
        o0 = vec4((texelFetch(uStart, c, 0).xy + uAlpha * s) / (1.0 + 4.0 * uAlpha) * vec2(wet(c - X), wet(c - Y)), 0.0, 0.0); }`,{...l,uStart:null,uAlpha:0,uH:this.h}),this.pDiv=new Nt("flow-div",ji+c+"void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 v = texelFetch(uVel, c, 0).xy; o0 = vec4(((wet(c + X) ? texelFetch(uVel, c + X, 0).x : 0.0) - v.x + (wet(c + Y) ? texelFetch(uVel, c + Y, 0).y : 0.0) - v.y) / uH, 0.0, 0.0, 0.0); }",{...l,uH:this.h}),this.pJac=new Nt("flow-jacobi",ji+c+`uniform sampler2D uP, uDiv; uniform float uOmega;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } float o = texelFetch(uP, c, 0).x, s = 0.0;
        if (wet(c + X)) s += texelFetch(uP, c + X, 0).x - o; if (wet(c - X)) s += texelFetch(uP, c - X, 0).x - o; if (wet(c + Y)) s += texelFetch(uP, c + Y, 0).x - o; if (wet(c - Y)) s += texelFetch(uP, c - Y, 0).x - o;
        o0 = vec4(o + uOmega * 0.25 * (s - texelFetch(uDiv, c, 0).x * uH * uH), 0.0, 0.0, 1.0); }`,{...l,uP:null,uDiv:null,uOmega:1,uH:this.h}),this.pGrad=new Nt("flow-grad",ji+c+`uniform sampler2D uP;
      void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 v = texelFetch(uVel, c, 0).xy; float o = texelFetch(uP, c, 0).x; o0 = store(vec4(wet(c - X) ? v.x - (o - texelFetch(uP, c - X, 0).x) / uH : 0.0, wet(c - Y) ? v.y - (o - texelFetch(uP, c - Y, 0).x) / uH : 0.0, 0.0, 0.0)); }`,{...l,uP:null,uH:this.h}),this.pRead=new Nt("flow-read",ji+"void main() { o0 = vec4(flat2(vUv), 0.0, 1.0); }",l),this.pCarry=new Nt("flow-carry",ji+c+"uniform float uN; void main() { ivec2 c = ivec2(gl_FragCoord.xy); if (!wet(c)) { o0 = vec4(0.0); return; } vec2 h = vec2(0.5 / uN, 0.0); o0 = store(vec4(flat2(vUv - h.xy).x * float(wet(c - X)), flat2(vUv - h.yx).y * float(wet(c - Y)), 0.0, 0.0)); }",{...l,uN:i,uH:this.h}),this.pCarryFilm=new Nt("film-carry","uniform sampler2D uSrc; void main() { o0 = store(textureLod(uSrc, vUv, 0.0)); }",{uSrc:null});let d=`
      uniform sampler2D uVol; uniform vec3 uWN; uniform vec2 uWT; uniform float uShare;
      vec2 drift(vec2 u) { vec3 h = 0.5 / uWN, p = vec3(u.x, 1.0 - h.y, u.y); vec2 a = flat2(u); if (uShare <= 0.0) return a; vec2 b = vec2(vol(uVol, p + vec3(h.x, 0.0, 0.0), uWN, uWT).x, vol(uVol, p + vec3(0.0, 0.0, h.z), uWN, uWT).z); return a + uShare * (b - a); }
      uniform float uDt; vec2 trace(vec2 q, float dt) { vec2 a = hold(q - 0.5 * dt * drift(q) / (2.0 * BOX)); return hold(q - dt * drift(a) / (2.0 * BOX)); }`,u={uVol:null,uWN:e.V.n,uWT:e.V.t,uShare:.6};this.pFilmHat=new Nt("film-hat",ji+d+"uniform sampler2D uSrc; void main() { if (length((vUv - 0.5) * 2.0 * BOX) > RW * 1.02) { o0 = vec4(0.0); return; } o0 = store(textureLod(uSrc, trace(vUv, uDt), 0.0)); }",{...l,...u,uSrc:null,uDt:0}),this.pFilm=new Nt("film",ji+d+`
      uniform sampler2D uSrc, uHat, uBulk; uniform vec3 uBN; uniform vec2 uBT; uniform float uN, uFade; uniform vec4 uA[8], uB[8], uC[8]; uniform int uCount;
      void main() {
        vec2 m = (vUv - 0.5) * 2.0 * BOX; if (length(m) > RW * 1.02) { o0 = vec4(0.0); return; }
        vec2 b = trace(vUv, uDt); vec4 fwd = textureLod(uHat, vUv, 0.0), s = fwd + 0.5 * (textureLod(uSrc, vUv, 0.0) - textureLod(uHat, trace(vUv, -uDt), 0.0)), lo = fwd, hi = fwd;
        for (int k = 0; k < 4; k++) { vec4 w = textureLod(uSrc, b + (vec2(k & 1, k >> 1) - 0.5) / uN, 0.0); lo = min(lo, w); hi = max(hi, w); }
        s = clamp(s, lo, hi);
        // liquid that rises replaces the film with what it brings; still liquid only diffuses
        vec3 p = vec3(vUv.x, 1.0 - 1.5 / uWN.y, vUv.y); float up = vol(uVol, p, uWN, uWT).y, below = vol(uBulk, vec3(vUv.x, 1.0 - 2.0 / uBN.y, vUv.y), uBN, uBT).x;
        s.x += (below - s.x) * (1.0 - exp(-uDt * (max(0.0, up) / 0.0015 + 0.22 + 14.0 * max(0.0, -up))));
        s.y *= exp(-uDt * uFade);
        for (int i = 0; i < uCount; i++) { vec2 d = uB[i].xy - uA[i].xy, q = m - uA[i].xy; q -= d * clamp(dot(q, d) / max(dot(d, d), 1e-10), 0.0, 1.0); float w = exp(-0.5 * dot(q, q) / (uA[i].z * uA[i].z)); s = mix(s, max(s, uC[i]), w * uA[i].w); }
        o0 = store(clamp(s, vec4(0.0), vec4(1.0)));
      }`,{...l,...u,uSrc:null,uHat:null,uBulk:null,uBN:e.D.n,uBT:e.D.t,uDt:0,uN:s,uFade:.03,uA:br(8),uB:br(8),uC:br(8),uCount:0}),this.reset()}reset(){for(let t of[this.vel,this.prs,this.film])t.clear(this.renderer);this.pushes.length=this.adds.length=0,this.vel64.fill(0),this.renderer.setRenderTarget(null)}adopt(t){let e=this.renderer;this.pCarry.set({uVel:t.vel.tex,uVN:t.size}).render(e,this.vel.w),this.vel.swap(),this.pCarryFilm.set({uSrc:t.film.tex}).render(e,this.film.w),this.film.swap(),this.vel64.set(t.vel64),this.pushes=t.pushes,this.adds=t.adds,e.setRenderTarget(null)}push(t,e,i,s,r,a=0){this.pushes.push([t,e,i,s,r,a])}lay(t,e,i,s,r=1){this.adds.push([t,e,i,s,r])}step(){let t=this.renderer,e=this.dt,i=this.volume;this.pHat.set({uVel:this.vel.tex,uDt:e}).render(t,this.velHat);let s=this.pMac,r=s.u,a=this.rod;s.set({uVel:this.vel.tex,uHat:this.velHat.texture,uDt:e,uDrag:Math.sqrt(this.nu*6)/ct.DEPTH,uConfine:this.confine}),r.uRodV.value.w=0,a&&(r.uRod.value.set(a.x-a.vx*e,a.z-a.vz*e,a.x,a.z),r.uRodV.value.set(a.vx,a.vz,a.r,1));let o=this.pushes.splice(0,8);o.forEach((u,p)=>{r.uPush.value[p].set(u[0],u[1],u[2],0),r.uPushV.value[p].set(u[3],u[4],u[5],0)}),r.uCount.value=o.length,s.render(t,this.vel.w),this.vel.swap();let l=this.nu*e/(this.h*this.h);if(l>.05){let u=this.vel.r,p=this.velHat,g=this.vel.w;this.pVisc.set({uStart:u.texture,uAlpha:l});for(let x=0;x<21;x++){this.pVisc.set({uVel:x?g.texture:u.texture}).render(t,p);let f=p;p=g,g=f}g===this.velHat&&this.pVisc.set({uVel:g.texture}).render(t,p),this.vel.swap()}this.pDiv.set({uVel:this.vel.tex}).render(t,this.div),this.pJac.set({uDiv:this.div.texture});for(let u of this.weights)this.pJac.set({uP:this.prs.tex,uOmega:u}).render(t,this.prs.w),this.prs.swap();this.pGrad.set({uVel:this.vel.tex,uP:this.prs.tex}).render(t,this.vel.w),this.vel.swap();let c=this.pFilm,h=c.u;this.pFilmHat.set({uVel:this.vel.tex,uVol:i.vel.tex,uSrc:this.film.tex,uDt:e}).render(t,this.filmHat);let d=this.adds.splice(0,8);d.forEach((u,p)=>{h.uA.value[p].set(u[0][0],u[0][1],u[2],u[4]),h.uB.value[p].set(u[1][0],u[1][1],0,0),h.uC.value[p].fromArray(u[3])}),c.set({uVel:this.vel.tex,uVol:i.vel.tex,uBulk:i.dye.tex,uSrc:this.film.tex,uHat:this.filmHat.texture,uDt:e,uCount:d.length}).render(t,this.film.w),this.film.swap(),t.setRenderTarget(null)}readback(){this._busy||(this.settled=this._readback())}async _readback(){this._busy=!0;let t=this.renderer;this.pRead.set({uVel:this.vel.tex}).render(t,this.read),t.setRenderTarget(null);try{if(await t.readRenderTargetPixelsAsync(this.read,0,0,64,64,this._buf),this._buf instanceof Uint16Array)for(let e=0;e<this._buf.length;e++)this.vel64[e]=Hn.fromHalfFloat(this._buf[e]);else this.vel64.set(this._buf)}catch{}this._busy=!1}sample(t,e,i){let s=Math.min(62.999,Math.max(0,(t/(2*Ki)+.5)*64-.5)),r=Math.min(62.999,Math.max(0,(e/(2*Ki)+.5)*64-.5)),a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=this.vel64,d=(o*64+a)*4;for(let u=0;u<2;u++)i[u]=(h[d+u]*(1-l)+h[d+4+u]*l)*(1-c)+(h[d+256+u]*(1-l)+h[d+260+u]*l)*c;return i}dispose(){for(let t of Object.keys(this))this[t]?.dispose&&t!=="renderer"&&t!=="volume"&&this[t].dispose()}},br=n=>Array.from({length:n},()=>new _t);var dd=(n,t,e,i=.012)=>Math.log(1/i)/(.34*Math.sqrt(e/(t*n*n*n)));function fd(n,t,e,i,s,r){let a=t[1],o=(a+Math.sqrt(Math.max(0,a*a+2*bi*(n[1]-s))))/bi,l=Math.hypot(t[0],t[1],t[2]);for(let c=0;c<i;c++){let h=o*c/(i-1),d=Math.hypot(t[0],a-bi*h,t[2]);r[c*4]=n[0]+t[0]*h,r[c*4+1]=n[1]+a*h-.5*bi*h*h,r[c*4+2]=n[2]+t[2]*h,r[c*4+3]=e*Math.sqrt(l/d)}return{time:o,speed:Math.hypot(t[0],a-bi*o,t[2]),vy:a-bi*o}}var qo=class{constructor(t=160){this.max=t,this.n=0,this.d=new Float32Array(t*8)}add(t,e,i,s,r,a,o,l){this.n>=this.max||this.d.set([t,e,i,s,r,a,o,l],this.n++*8)}splash(t,e,i,s,r,a,o,l){let c=r*s*s*2*i/a;if(c<90)return 0;let h=Math.min(9,Math.floor((c-70)/45*(.5+l())));for(let d=0;d<h;d++){let u=l()*6.2832,p=s*(.25+.4*l()),g=s*(.08+.2*l());this.add(t+Math.cos(u)*i,te+.001,e+Math.sin(u)*i,i*(.14+.2*l()),Math.cos(u)*g,p,Math.sin(u)*g,o)}return h}step(t,e){let i=this.d,s=0;for(let r=0;r<this.n;r++){let a=r*8,o=i[a+3],l=Math.hypot(i[a+4],i[a+5],i[a+6]),c=.5*1.2*.6*l/(990*4/3*o);i[a+4]-=i[a+4]*c*t,i[a+5]-=(bi+i[a+5]*c)*t,i[a+6]-=i[a+6]*c*t;let h=i[a+1];if(i[a]+=i[a+4]*t,i[a+1]+=i[a+5]*t,i[a+2]+=i[a+6]*t,Math.hypot(i[a],i[a+2])<ct.R&&h>=te&&i[a+1]<te){e(i[a],i[a+2],o,i[a+5],i[a+7],"cup");continue}if(i[a+1]<o){e(i[a],i[a+2],o,i[a+5],i[a+7],"table");continue}s!==r&&i.copyWithin(s*8,a,a+8),s++}this.n=s}},Xo=class{constructor(t=260,e=Math.random){this.max=t,this.rnd=e,this.n=0,this.d=new Float32Array(t*4),this.life=new Float32Array(t)}add(t,e,i,s){this.n>=this.max&&(this.n--,this.d.copyWithin(0,4,this.max*4),this.life.copyWithin(0,1)),this.d.set([t,e,i,0],this.n*4),this.life[this.n++]=s}_merge(t){let e=this.d;for(let i=0;i<this.n;i++)for(let s=i+1;s<this.n;s++){let r=i*4,a=s*4,o=e[r+2],l=e[a+2];if(Math.abs(e[r]-e[a])>o+l||Math.hypot(e[r]-e[a],e[r+1]-e[a+1])>(o+l)*1.02||this.rnd()>t*.4)continue;let c=o**3+l**3;if(c>58e-10)continue;let h=l**3/c;e[r]+=(e[a]-e[r])*h,e[r+1]+=(e[a+1]-e[r+1])*h,e[r+2]=Math.cbrt(c),this.life[i]=Math.max(this.life[i],this.life[s]),this.life[s]=0}}step(t,e){this._merge(t);let i=this.d,s=[0,0],r=.008,a=new Map,o=0;for(let l=0;l<this.n;l++){let c=Math.floor(i[l*4]/r)*4096+Math.floor(i[l*4+1]/r),h=a.get(c);h||a.set(c,h=[]),h.push(l)}for(let l=0;l<this.n;l++){let c=l*4;e(i[c],i[c+1],s);let h=0,d=0,u=Math.floor(i[c]/r),p=Math.floor(i[c+1]/r);for(let b=-1;b<=1;b++)for(let E=-1;E<=1;E++){let S=a.get((u+b)*4096+p+E);if(S)for(let M of S){if(M===l)continue;let w=i[M*4]-i[c],R=i[M*4+1]-i[c+1],_=Math.hypot(w,R)||1e-6,T=_-(i[c+2]+i[M*4+2]),P=T>0?.0065*Math.exp(-T/.0023):Math.max(-.05,T*22);h+=w/_*P,d+=R/_*P}}let g=Math.hypot(i[c],i[c+1]),x=ct.R-i[c+2]-g;if(x<.012){let b=.008*Math.exp(-Math.max(0,x)/.0023);h+=i[c]/g*b,d+=i[c+1]/g*b}i[c]+=(s[0]+h)*t,i[c+1]+=(s[1]+d)*t;let f=Math.hypot(i[c],i[c+1]),m=ct.R-i[c+2];f>m&&(i[c]*=m/f,i[c+1]*=m/f)}for(let l=0;l<this.n;l++)this.life[l]-=t,!(this.life[l]<=0)&&(o!==l&&(i.copyWithin(o*4,l*4,l*4+4),this.life[o]=this.life[l]),i[o*4+3]=Math.min(1,this.life[o]*6),o++);this.n=o}};var Yo=class{constructor(){this.room=21,this.set("hot")}set(t){this.state=t,this.T=t==="hot"?78:5}step(t,e=1){this.T+=(this.room-this.T)*(1-Math.exp(-t*e/1500))}addCream(t,e=320){this.T+=(6-this.T)*t/(e+t)}get steam(){let t=e=>6.112*Math.exp(17.62*e/(243.12+e));return Math.max(0,(t(this.T)-t(this.room))/(t(78)-t(21)))}get skin(){return Math.max(0,(this.T-this.room)/57)}};var Yt=1/60,fn=ct.R,Dn=Ne.jug.park,zs=(n,t,e)=>Math.min(e,Math.max(t,n)),wv=n=>n*n*(3-2*n),ks=new C(.036,.087,0),md=[[-.048,.047,0],[-.04,.033,0]];for(let[n,t]of[[.0255,0],[.0318,.008],[.0322,.018],[.0312,.032],[.0272,.047],[.0232,.058]])for(let e=0;e<16;e++)md.push([n*Math.cos(e*Math.PI/8),t,n*Math.sin(e*Math.PI/8)]);var Ev={coffee:{hot:[.01,-.04,-.0035,-4e-4],cold:[-.002,-.001,0,-4e-4]},water:{hot:[-.004,-.036,-.0035,-.001],cold:[-.0035,-.001,0,-.001]},honey:{hot:[.2,0,0,0],cold:[.2,0,0,0]},cream:{hot:[.008,.01,-.0015,0],cold:[.002,0,0,0]}},pd={coffee:.75,water:.25,honey:1,cream:.95},$o=class{constructor(t,e){this.renderer=t,this.liquid="coffee",this.heat=new Yo,this.rnd=Math.random,this.clock=0,this.acc=0,this.pace=1/60,this.frame=0,this.events=[],this.modes=new Vo({R:fn,H:ct.DEPTH,liquid:Lc.coffee,film:pd.coffee,kRMax:e.waves}),this.surface=new Go(t,this.modes,e.surface),this.volume=new Lo(t,{grid:e.grid,dye:e.dye,iterations:e.sweeps}),this.flow=new Wo(t,this.volume,{size:e.flow,film:e.film,iterations:e.sweeps}),this.drops=new qo(160),this.bubbles=new Xo(260),this.spots=Array.from({length:12},()=>({x:0,z:0,r:0,a:0,kind:1})),this.spot=0,this.rod={x:.024,z:.03,vx:0,vz:0,in:0,tx:.024,tz:.03,held:!1,tilt:0},this.rebound=[],this.jug={t:0,tilt:0,x:.012,z:-.006,tx:.012,tz:-.006,on:!1,head:0,tail:1,flowing:0,rate:0,pos:new C(...Dn),swing:0},this.path=new Float32Array(256),this.nudge={x:0,z:0,vx:0,vz:0},this.creamMl=0,this.wet=0,this.confine=0,this.pourKind="cream",this.setLiquid("coffee")}setLiquid(t){this.liquid=t,this.pourKind=t==="cream"?"espresso":"cream",this.props=Lc[t],this.modes.film=pd[t],this.modes.setLiquid(this.props),this.reset()}adopt(t){for(let e of["liquid","pourKind","props","heat","clock","acc","pace","frame","events","drops","bubbles","spots","spot","rod","rebound","jug","path","jet","nudge","creamMl","brew","wet","confine","leaves","foam","tilt","yaw","fill","breakup","each"])this[e]=t[e];this.modes.film=t.modes.film,this.modes.setLiquid(this.props),this.modes.adopt(t.modes),this.surface.dip.adopt(t.surface.dip),this.flow.adopt(t.flow),this.volume.adopt(t.volume),this._thermal(),this.surface.update(),this.ready=!0}setHeat(t){this.heat.set(t),this._thermal()}_thermal(){let t=Ev[this.liquid][this.heat.state==="hot"?"hot":"cold"],e=this.heat.state==="hot"?this.heat.skin:1;this.volume.setBuoyancy(t[0],t[1]*e,t[2]*e,t[3]),this.volume.cool=this.heat.state==="hot"&&this.liquid!=="honey"?.9*this.heat.skin:0;let i=this.props.nu*(this.heat.state==="hot"?1:this.liquid==="honey"?3:2.9);this.volume.nu=this.flow.nu=i}reset(){this.volume.reset(),this.flow.reset(),this.modes.reset(),this.surface.dip.reset(),this.bubbles.n=0,this.drops.n=0,this.creamMl=this.brew=0,this.rebound.length=0,Object.assign(this.jug,{on:!1,head:0,tail:1,flowing:0}),this.leaves=[],this.foam=0,this.wet=0,this.tea?.reset(),this.flow.uFoam=0;let t=this.heat.state;this.heat.set(t),this._thermal(),this.liquid==="coffee"&&this._crema()}_crema(){for(let t=0;t<26;t++){let e=this.rnd()*6.2832,i=fn*(.9+.07*this.rnd());this.bubbles.add(Math.cos(e)*i,Math.sin(e)*i,4e-4+9e-4*this.rnd()**2,25+90*this.rnd())}}stirTo(t,e){let i=Math.hypot(t,e),s=fn*.8;i>s&&(t*=s/i,e*=s/i),this.rod.tx=t,this.rod.tz=e,this.rod.held=!0}stirEnd(){this.rod.held=!1}pourAt(t,e,i){let s=Math.hypot(t,e),r=fn*.72;s>r&&(t*=r/s,e*=r/s),this.jug.tx=t,this.jug.tz=e,this.jug.on=i}cocoa(t,e,i=1){for(let r=0;r<4;r++){let a=this.rnd()*6.2832,o=.01*Math.sqrt(this.rnd()),l=t+Math.cos(a)*o,c=e+Math.sin(a)*o;Math.hypot(l,c)>fn*.96||this.flow.lay([l,c],[l,c],.0035+.003*this.rnd(),[0,0,.55*i,0],.3)}this.modes.addImpulse(t,e,.004,1e-6)}dropTea(t,e){this.tea?.drop(t,e);for(let i=0;i<8;i++){let s=i*2.4+this.rnd(),r=.018*Math.sqrt((i+.5)/8);this.leaves.push({x:t+r*Math.cos(s),y:ct.DEPTH-.002,z:e+r*Math.sin(s),age:0,soak:2+7*this.rnd()})}this.leaves.length>32&&this.leaves.splice(0,8),this.modes.addVolume(t,e,.012,6e-9),this.events.push(["tea"])}tap(t,e){this.drops.add(t,fi+.09,e,.0021,0,0,0,0)}bump(t,e){this.nudge.vx+=t,this.nudge.vz+=e}advance(t,e=9){this.acc=Math.min(this.acc+t,e*Yt),this.pace+=(Math.min(t,.2)-this.pace)*.1;let i=Math.floor((this.acc+1e-6)/Yt),s=i>6?3:this.pace>1/42||i>2?2:1;this.acc-=i*Yt;for(let r=0;r<i;r+=s)this.step(Math.min(s,i-r));return(i||!this.ready)&&(this.surface.update(),this.ready=!0),i}step(t=1){let e=t*Yt;for(let i=0;i<t;i++)this.each?.(),this._tick();this.volume.jet&&(this.volume.jet.gain=1-.45**t),this.flow.confine=this.confine,this.flow.dt=this.volume.dt=e,this.flow.step(),this.volume.step(this.flow.vel.tex,this.flow.size),this.tea?.step(this.volume.vel.tex,this.flow.vel.tex,e),this.solves=(this.solves||0)+1,(t>1||this.solves%2===0)&&this.flow.readback(),this.surface.dip.update(this.flow.vel64,1,e,14)}_tick(){this.clock+=Yt;let t=this.heat.state==="hot";this.heat.step(Yt,6),++this.frame%30===0&&this._thermal(),this._rod(),this._jug(),this._cup(),this._brew(),this.modes.step(Yt),this.bubbles.step(Yt,(i,s,r)=>this.flow.sample(i,s,r));for(let i=this.rebound.length-1;i>=0;i--){let s=this.rebound[i];(s.t-=Yt)<=0&&(this.drops.add(s.x,te+.0015,s.z,.0012,(this.rnd()-.5)*.03,s.v,(this.rnd()-.5)*.03,s.kind),this.rebound.splice(i,1))}this.drops.step(Yt,(i,s,r,a,o,l)=>this._land(i,s,r,a,o,l));for(let i of this.spots)i.a>0&&(i.a=Math.max(0,i.a-Yt/240));let e=this.modes.activity;this.wet=Math.max(this.wet-Yt*6e-5,Math.min(.0075,Math.abs(this.modes.heightAt(fn*.98,0))*1.2+Math.abs(this.modes.heightAt(0,fn*.98))*1.2+(this.surface.dip.depth||0)*.7))}_rod(){let t=this.rod;if(t.in=zs(t.in+(t.held?Yt/.3:-Yt/.85),0,1),t.in<=0){t.vx=t.vz=0,t.x=t.tx,t.z=t.tz,this.flow.rod=this.volume.rod=null;return}let e=26,i=(t.tx-t.x)*e*e-2*e*t.vx,s=(t.tz-t.z)*e*e-2*e*t.vz;t.vx+=i*Yt,t.vz+=s*Yt;let r=Math.hypot(t.vx,t.vz),a=.62;r>a&&(t.vx*=a/r,t.vz*=a/r),t.x+=t.vx*Yt,t.z+=t.vz*Yt;let o=Math.hypot(t.x,t.z),l=fn*.82;if(o>l&&(t.x*=l/o,t.z*=l/o),t.in<.55){this.flow.rod=this.volume.rod=null;return}let c=.0032,h=.007+(1-t.in)*.09,d=this.rodLean();this.flow.rod={x:t.x,z:t.z,vx:t.vx,vz:t.vz,r:c};let u=ct.DEPTH-h;this.volume.rod={ax:t.x-d.x*u,ay:h,az:t.z-d.z*u,bx:t.x,by:ct.DEPTH,bz:t.z,r:c,vx:t.vx,vz:t.vz},this.modes.addWake(t.x,t.z,t.vx,t.vz,.0036,u,Yt),r>.3&&this.rnd()<(r-.28)*.5&&this.bubbles.add(t.x-t.vx/r*.004+(this.rnd()-.5)*.003,t.z-t.vz/r*.004+(this.rnd()-.5)*.003,4e-4+8e-4*this.rnd()**2,1.5+6*this.rnd())}rodLean(){let t=this.rod;return{x:.3+t.x*5+t.vx*.16,z:.42+t.z*4+t.vz*.16}}_jug(){let t=this.jug,e=1-Math.exp(-Yt*9);t.x+=(t.tx-t.x)*e,t.z+=(t.tz-t.z)*e;let i=t.on?1:0;t.t=zs(t.t+(i?Yt/.75:t.tail<1?0:-Yt/.95),0,1);let s=wv(t.t),r=t.on&&t.t>.72?1:0;t.tilt+=(r-t.tilt)*(1-Math.exp(-Yt*(r?4.2:6.5)));let a=this.fill=Math.max(.036,.07-this.creamMl/2640),o=Math.atan2(ks.y-a,ks.x);this.tilt=t.tilt*(o/.8+.1)+s*.05;let l=this.yaw=Math.PI*0+.52*s+(1-s)*Math.atan2(Dn[2],-Dn[0]),c=Math.cos(this.tilt),h=Math.sin(this.tilt),d=ks.x*c+ks.y*h,u=-ks.x*h+ks.y*c,p=.02,g=te+.066,x=t.x-p*Math.cos(l),f=t.z+p*Math.sin(l),m=t.pos,b=Math.sin(s*Math.PI)*.045;if(m.set(Dn[0]+(x-d*Math.cos(l)-Dn[0])*s,Dn[1]+(g-u)*s+b,Dn[2]+(f+d*Math.sin(l)-Dn[2])*s),t.e=s,s>0){let P=Math.cos(l),U=Math.sin(l),F=0;for(let[H,L,k]of md){let $=H*c+L*h,W=m.x+$*P+k*U,tt=m.z-$*U+k*P;F=Math.max(F,fi+.006-3*Math.max(0,Math.hypot(W,tt)-ct.RIM_R-.01)-(m.y-H*h+L*c))}m.y+=F}t.level=m.y+Math.min(a*c,u-4e-4);let E=[m.x+d*Math.cos(l),m.y+u,m.z-d*Math.sin(l)],S=zs((t.tilt-.8)/.16,0,1);t.rate=S;let M=.24+.16*S,w=.0016+.0016*S,R=fd(E,[Math.cos(l)*M,-.12,-Math.sin(l)*M],w,64,te-5e-4,this.path);this.jet=R;let _=Yt/R.time;S>.02?(t.flowing||(t.flowing=1,t.head=0,t.tail=0),t.head=Math.min(1,t.head+_)):t.flowing&&(t.tail=Math.min(1,t.tail+_),t.head=Math.min(1,t.head+_),t.tail>=1&&(t.flowing=0,t.tail=1,this.rnd()<.9&&this.drops.add(E[0],E[1],E[2],.0016,0,0,0,1)));let T=t.flowing&&t.head>=1&&t.tail<1;if(this.volume.jet=null,this.breakup=zs(R.time/dd(w,1010,.045),0,1.4),T){let U=this.path[252],F=this.path[254],H=Math.max(.0011,this.path[255]),L=R.speed,k=Math.PI*w*w*Math.hypot(M,.12),$=Math.hypot(U,F)<fn*.97;if(this.creamMl+=k*Yt*1e6,t.hit=[U,F,H,L],$){let W=ct.DEPTH,tt=.02*zs(L/1.2,.4,1.3),q=.0029,K=Math.min(.95,k*Yt/(2*Math.PI*q*q*(tt+2.5*q)));this.volume.jet={x:U,z:F,r:Math.max(.0026,H*1.2),depth:.026*L/1.2,speed:L*.62,vx:Math.cos(l)*M*.6,vz:-Math.sin(l)*M*.6,gain:.55},this.volume.add([U,W,F],[U+Math.cos(l)*.004,W-tt,F-Math.sin(l)*.004],q,[K,K,0,0]),this.flow.lay([U,F],[U,F],.0022,[1,0,0,0],.55),this.flow.push(U,F,.0055,Math.cos(l)*.01,-Math.sin(l)*.01,.012),this.modes.addImpulse(U,F,.0034,990*k*L*Yt*.03*(1+.8*Math.sin(this.clock*61)+.6*(this.rnd()-.5))),this.rnd()<.42&&this.bubbles.add(U+(this.rnd()-.5)*.01,F+(this.rnd()-.5)*.01,4e-4+.0011*this.rnd()**2,3+22*this.rnd()),this.breakup>.55&&this.rnd()<.05&&this.drops.splash(U,F,H,L,1e3,.045,1,this.rnd),this.frame%60===0&&this.heat.addCream(k*1e6)}}}_brew(){let t=this.leaves;if(!t?.length)return;let e=this._v||=[0,0],i=this.heat.state==="hot"?1:.25;for(let a of t){a.age+=Yt,this.flow.sample(a.x,a.z,e);let o=1-a.y/ct.DEPTH;if(a.x+=e[0]*Yt*(1-.5*o),a.z+=e[1]*Yt*(1-.5*o),a.age>a.soak&&(a.y=Math.max(.002,a.y-.01*Yt)),a.y<.006){let h=1-Yt*2.2*Math.min(.25,Math.hypot(e[0],e[1]))/.05*.4;a.x*=h,a.z*=h}let l=Math.hypot(a.x,a.z),c=Math.max(.006,Ln(a.y)-.004);l>c&&(a.x*=c/l,a.z*=c/l)}let s=t[this.frame%t.length],r=.034*i*(t.length/8)*Math.min(1,s.age/1.5)*Math.exp(-s.age/26);r>8e-4&&(this.brew+=r*Yt*.16,this.volume.add([s.x,s.y,s.z],[s.x,Math.min(ct.DEPTH,s.y+.002),s.z],.0042,[0,0,0,r]))}_cup(){let t=this.nudge;if(Math.abs(t.vx)+Math.abs(t.vz)+Math.abs(t.x)+Math.abs(t.z)<1e-5){t.x=t.z=t.vx=t.vz=0;return}let e=24,i=.55,s=-e*e*t.x-2*i*e*t.vx,r=-e*e*t.z-2*i*e*t.vz;t.vx+=s*Yt,t.vz+=r*Yt,t.x+=t.vx*Yt,t.z+=t.vz*Yt,this.modes.shake(s,r,Yt)}_land(t,e,i,s,r,a){if(a==="cup"&&i>.0019&&s<-.9&&(this.events.push(["tap",1]),this.liquid!=="honey"&&(this.drops.splash(t,e,i,-s*1.12,1e3,.055,r,this.rnd),this.rebound.push({t:.075,x:t,z:e,v:-s*.44,kind:r}))),a==="cup"){let c=4.19*i*i*i;this.modes.addImpulse(t,e,Math.max(.0022,i*1.4),990*c*Math.abs(s)*.7),this.volume.add([t,ct.DEPTH-5e-4,e],[t,ct.DEPTH-.004,e],Math.max(.0022,i),[r*Math.min(.9,c/(15.75*.0022**3)*1.4),r*.3,0,0]),r>.5&&this.flow.lay([t,e],[t,e],Math.max(.0012,i),[1,0,0,0],.8),this.rnd()<.4&&this.bubbles.add(t,e,i*.8,1+3*this.rnd()),this.events.push(["plip",Math.abs(s)*i*1e3]);return}if(Math.hypot(t,e)<.083)return;let l=this.spots[this.spot++%12];l.x=t,l.z=e,l.r=zs(i*2.6,.0012,.006),l.a=1,l.kind=r}dispose(){this.volume.dispose(),this.flow.dispose(),this.surface.dispose()}};var Ht={solid:0,shadow:1,mirror:2,table:3,drink:4,far:5,near:6,glow:7},Tv=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Could not load "+n)),i.decoding="async",i.src=n}),Qn=[["hdri","Room light (HDRI)","light"],["shadows","Soft sun shadows","light"],["ao","Ambient occlusion","light"],["gi","Baked bounce light","light"],["sss","Subsurface scattering","surface"],["rim","Fresnel edges","surface"],["normals","Normal maps","surface"],["noise","Procedural detail","surface"],["decals","Decals","surface"],["caustics","Caustics","light"],["mirror","Planar reflections","light"],["ripples","Gerstner ripples","motion"],["wind","Breeze","motion"],["particles","Particles","motion"],["steam","Steam","motion"],["fog","Light shaft","camera"],["dof","Depth of field","camera"],["bloom","Bloom","camera"],["tone","Filmic tone curve","camera"],["grade","Color grade","camera"],["damping","Camera damping","camera"]],Jo=class n{static async load(t,e,i,s=()=>{}){let r=0,a=["scene",i==="low"?"room-small":"room","walnut-color","walnut-detail","linen-color","linen-detail","lm-table","lm-table-jug","lm-objects","photons","mark"],o=h=>h.then(d=>(s(++r/(a.length+1)),d)),l=await Promise.all(a.map(h=>o(h==="scene"?fetch(e.scene).then(d=>{if(!d.ok)throw new Error("Could not load the scene");return d.arrayBuffer()}):Tv(e[h])))),c=new n(t,l,e.range,i);return await c.warm(),c}constructor(t,[e,i,s,r,a,o,l,c,h,d,u],p,g){let x=this.renderer=new Mo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});x.setPixelRatio(1),x.autoClear=!1,x.info.autoReset=!1,x.toneMapping=yi,x.outputColorSpace=kn,x.debug.onShaderError=(b,E,S,M)=>{this.shaderError=(b.getProgramInfoLog(E)+`
`+b.getShaderInfoLog(S)+`
`+b.getShaderInfoLog(M)).slice(0,1500),console.error("Shader Error "+this.shaderError)},this.images={room:i},this.room=Ic(x,i),this.on=Object.fromEntries(Qn.map(([b])=>[b,!0])),this.time=0,this.cupKind="ceramic";let f=(b,{srgb:E=!1,wrap:S=!1,aniso:M=1}={})=>{let w=new Xe(b);return w.colorSpace=E?si:ke,w.wrapS=w.wrapT=S?ln:ze,w.anisotropy=Math.min(M,x.capabilities.getMaxAnisotropy()),w.needsUpdate=!0,w},m={lmTable:f(l),lmJug:f(c),lmObjects:f(h),range:p,walnutColor:f(s,{srgb:!0,wrap:!0,aniso:8}),walnutDetail:f(r,{wrap:!0,aniso:8}),linenColor:f(a,{srgb:!0,wrap:!0,aniso:8}),linenDetail:f(o,{wrap:!0,aniso:8}),photons:f(d),mark:f(u,{aniso:8})};this.shadow=new Ro(x,Ho[g].shadow,Fc),this.shared=ju(this.room,this.shadow,m),this.post=new zo(x,this.shared),this.M=td(this.shared,m),this.scene=new Ci,this.scene.environment=this.room.env,this.scene.matrixWorldAutoUpdate=!0,this.sunLight=new sr(new It(...Ne.sun.color),Ne.sun.irradiance),this.sunLight.position.copy(ii),this.scene.add(this.sunLight,this.sunLight.target);for(let b of[this.sunLight])b.layers.enableAll();this.camera=new $e(Ne.fov,1,.02,12),this.virtual=new $e(Ne.fov,1,.02,12),this._build(Ku(e)),this.sky=new Nt("room",dn+"uniform mat4 uInv; uniform vec3 uEye; uniform float uDim; void main() { vec4 p = uInv * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); o0 = vec4(room(normalize(p.xyz / p.w - uEye), 0.6) * uDim, 1.0); }",{uRoom:this.room.texture,uInv:new kt,uEye:new C,uDim:1}),this.copy=new Nt("copy","uniform sampler2D uSrc; void main() { vec3 c = textureLod(uSrc, vUv, 0.0).rgb; o0 = vec4(min(c, vec3(60.0)), 1.0); }",{uSrc:null}),this.setTier(g)}_mesh(t,e,i,s){let r=new ae(t,e);r.name=s,r.layers.disableAll();for(let a of i)r.layers.enable(a);return this.scene.add(r),r}_build({geo:t,beans:e,leaves:i,candle:s}){let r=this.M,a=this.shared,o=[Ht.solid,Ht.shadow,Ht.mirror,Ht.table],l=new kt,c=(f,m,b,E,S,M,w)=>l.makeTranslation(f,m,b).multiply(new kt().makeRotationY(E)).multiply(new kt().makeRotationX(S)).multiply(new kt().makeRotationZ(M)).multiply(new kt().makeScale(w,w,w)),h=(f,m)=>{let b=f.attributes.position,E=f.attributes.uv,S=new Float32Array(b.count);for(let M=0;M<b.count;M++)S[M]=m(b,E,M);f.setAttribute("aBend",new me(S,1))};h(t.leaf,()=>1),h(t.stems,()=>.85),h(t.napkin,(f,m,b)=>{let E=Math.min(m.getX(b),.6383-m.getX(b),m.getY(b),1.5089-m.getY(b)),S=f.getY(b);return 2.0001+Math.max(0,1-E/.1)*Math.min(1,Math.max(0,(S-.003)/.01))}),this.table=this._mesh(t.table,r.table,[Ht.solid],"table"),this.saucer=this._mesh(t.saucer,r.saucer,[Ht.solid,Ht.shadow,Ht.table],"saucer"),this.cup=this._mesh(t.cup,r.cup,o,"cup"),this._mesh(t.napkin,r.napkin,[Ht.solid,Ht.shadow,Ht.table],"napkin"),this._mesh(t.pot,r.pot,o,"pot"),this._mesh(t.soil,r.soil,[Ht.solid],"soil"),this._mesh(t.stems,r.stems,o,"stems"),this._mesh(t.wax,r.wax,[Ht.solid,Ht.shadow,Ht.table],"wax"),this.rod=this._mesh(t.rod,r.rod,o,"rod"),this.jug=new an,this.jug.rotation.order="YXZ",this.scene.add(this.jug),this.cream=this._mesh(t.creamfull,r.cream,[Ht.solid,Ht.mirror,Ht.table],"cream"),this.creamShade=this._mesh(t.cream,r.cream,[Ht.shadow],"cream-shade"),this.jug.add(this.cream,this.creamShade);let d=new It,u=new wn(t.bean,r.bean,e.length);e.forEach((f,m)=>{u.setMatrixAt(m,c(...f.slice(0,7))),u.setColorAt(m,d.setRGB(.75+.6*f[7],.75+.55*f[7],.75+.5*f[7]))});let p=new wn(t.leaf,r.leaf,i.length);i.forEach((f,m)=>{p.setMatrixAt(m,c(...f.slice(0,7)));let b=f[7],E=f[8];p.setColorAt(m,d.setRGB(.8+.5*E+.2*b,.85+.35*E,.8+.2*b))});for(let[f,m,b]of[[u,"beans",[Ht.solid,Ht.shadow,Ht.table]],[p,"leaves",o]])f.name=m,f.frustumCulled=!1,f.layers.disableAll(),b.forEach(E=>f.layers.enable(E)),this.scene.add(f);let g=(f,m,b=this.scene)=>{let E=ad(a,f,m);return E.back.layers.set(Ht.far),E.front.layers.set(Ht.near),E.depth.layers.set(Ht.glow),E.back.name=E.front.name="glass",b.add(E.back,E.front,E.depth),E};this.gJug=g(t.jug,{solid:"smoothstep(-0.0325, -0.0345, vLP.x)"},this.jug),this.gCup=g(t.glasscup,{solid:"step(0.8, dot(normalize(vLP.xz + 1e-6), vec2(0.883, 0.469))) * smoothstep(0.0050, 0.0066, length(vLP.xz) - cupInnerRadius(vLP.y - 0.0185)) * step(0.030, vLP.y)"}),this.gLight=g(t.tealight,{tint:[1,.94,.84],glow:1,frost:1.2}),this.glasses=[this.gJug,this.gCup,this.gLight];let x=sd(a);this.liquid=x.mesh,this.LU=x.u,this.liquid.layers.set(Ht.drink),this.scene.add(this.liquid),this.LU.uWall.value=nd(),this.floor=new Do(this.renderer),this.LU.uSpark.value=this.floor.tex,this.body=od(a,this.LU),this.body.layers.set(Ht.drink),this.scene.add(this.body),this.stream=new No(a),this.drops=new Uo(a,160),this.bub=new Fo(a,this.LU,260),this.motes=cd(a),this.fire=hd(a,s[0],s[1]);for(let[f,m]of[[this.stream.mesh,[Ht.solid,Ht.mirror]],[this.drops.mesh,[Ht.solid,Ht.mirror]],[this.bub.mesh,[Ht.near]],[this.motes,[Ht.near]],[this.fire,[Ht.near]]])f.layers.disableAll(),m.forEach(b=>f.layers.enable(b)),this.scene.add(f);this.bub.mesh.renderOrder=2,this.motes.renderOrder=5,this.fire.renderOrder=1,a.uCandle.value.set(s[0],.034,s[1],.0011),this.M.photons.uJugAt.value.set(Ne.jug.park[0],Ne.jug.park[2]),this.setCup("ceramic")}setCup(t){this.cupKind=t;let e=t==="glass";this.cup.visible=!e,this.gCup.back.visible=this.gCup.front.visible=this.gCup.depth.visible=this.body.visible=e,this.LU.uGlassCup.value=e?1:0,this._photons()}_photons(){let t=this.cupKind==="glass",e=this.simLiquid==="water"||this.simLiquid==="honey";this.M.photons.uPhotonOn.value.set(1,t&&e?1:0,t&&!e?1:0,0)}setLiquid(t){this.simLiquid=t;let e=zc[t],i=id[t==="cream"?"espresso":"cream"],s=this.LU;s.uAbsorb.value.set(...e.absorb,e.scatter),s.uPourA.value.set(...i.absorb,i.scatter),s.uIor.value=e.ior,s.uFoamy.value=t==="cream"?1:0,this.bub.mesh.material.uniforms.uFilmC.value.set(...t==="coffee"?[.5,.31,.16]:t==="cream"?[.9,.84,.74]:t==="honey"?[.8,.5,.15]:[.35,.38,.38]);let r=t==="cream";for(let a of[this.stream.u,this.drops.mesh.material.uniforms])a.uTintA.value.set(...r?[.1,.038,.013]:[.95,.915,.85]);{let a=this.drops.mesh.material.uniforms;a.uAbs.value.set(...e.absorb),a.uClear.value=r?0:1,a.uTintB.value.set(.95,.915,.85)}this.M.cream.color.setRGB(...r?[.075,.028,.01]:[.95,.915,.85]),this.M.rodState.uFilmTint.value.set(...{coffee:[.3,.14,.05],water:[.45,.45,.45],honey:[.45,.28,.06],cream:[.9,.85,.75]}[t]),this.M.photons&&this._photons()}setTier(t){let e=this.T=Ho[t];this.tier=t;let i=this.renderer,s=this.sim;this.sim=new $o(i,e),s&&(this.sim.adopt(s),this.past?.dispose(),this.past=s),this.tea?(this.tea.retarget(this.sim.volume),this.sim.tea=this.tea):(this.tea=this.sim.tea=new Oo(i,Nt,Ii,this.shared,this.sim.volume,this.LU),this.tea.mesh.layers.set(Ht.near),this.tea.mesh.renderOrder=0,this.scene.add(this.tea.mesh)),this.LU.uDN.value.copy(this.sim.volume.D.n),this.LU.uDT.value.copy(this.sim.volume.D.t),this.LU.uSteps.value=e.steps,this.setLiquid(this.sim.liquid);let r=this.shadow.rt;r.width!==e.shadow&&(r.setSize(e.shadow,e.shadow),this.shared.uShadowSpan.value.w=2*this.shadow.half/e.shadow),this.shared.uShadowSet.value.x=e.taps,this.cw&&this.resize(this.cw,this.ch,this.dpr),this.sync()}resize(t,e,i=1){this.cw=t,this.ch=e,this.dpr=i;let s=this.T,r=this.renderer,a=Math.min(i,s.scale>=1?Math.max(1,s.scale):1)*(s.scale<1?s.scale:1)*(this.squeeze||1);a=Math.min(a,Math.sqrt(s.maxPx/(t*e)));let o=Math.max(16,Math.round(t*a)),l=Math.max(16,Math.round(e*a));this.w=o,this.h=l,r.setSize(o,l,!1),this.hdr?.depthTexture?.dispose(),this.hdr?.dispose(),this.hdr=new Pe(o,l,{type:re,colorSpace:ke,samples:s.msaa,depthBuffer:!0,minFilter:he,magFilter:he}),this.hdr.depthTexture=new qi(o,l,Si);let c=h=>new Pe(Math.max(8,Math.round(o*h)),Math.max(8,Math.round(l*h)),{type:re,colorSpace:ke,samples:s.msaa,generateMipmaps:!0,minFilter:hi,magFilter:he});this.back?.dispose(),this.back=ne(Math.ceil(o/2),Math.ceil(l/2),{mip:!0}),this.mirrorRT?.dispose(),this.tableRT?.dispose(),this.mirrorRT=s.mirror?c(s.mirror):null,this.tableRT=s.tableMirror?c(s.tableMirror):null;for(let h of this.glasses)h.u.uBack.value=this.back.texture;this.LU.uBack.value=this.back.texture,this.LU.uMirror.value=this.mirrorRT?.texture||null,this.M.tableMirror.uTableMirror.value=this.tableRT?.texture||null,this.shared.uTexel.value.set(1/o,1/l),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post.resize(o,l),this.motes.material.uniforms.uPx.value=l/(2*Math.tan(this.camera.fov*Math.PI/360))}async warm(){if(!this.renderer.extensions.has("KHR_parallel_shader_compile"))return;let t=this.camera.clone();t.layers.enableAll(),await Promise.all([this.renderer.compileAsync($u(),t),this.renderer.compileAsync(this.scene,t),this.renderer.compileAsync(this.stream.shade,t)])}sync(){let t=this.on,e=this.shared,i=this.T,s=this.post.on;if(e.uShadowSet.value.z=t.shadows?1:0,e.uGI.value=t.gi?1:0,e.uSSS.value=t.sss?1:0,e.uRim.value=t.rim?1:0,e.uNormals.value=t.normals?1:0,e.uProc.value=t.noise?1:0,e.uDecals.value=t.decals?1:0,e.uCaustics.value=t.caustics?1:0,e.uWind.value=t.wind?1:0,this.LU.uMicro.value=t.ripples?1:0,this.LU.uMirrorOn.value=t.mirror&&i.mirror?1:0,this.M.tableMirror.uTableMirrorOn.value=t.mirror&&i.tableMirror?1:0,this.motes.visible=t.particles,s.ao=t.ao&&i.post.ao,s.fog=t.fog&&i.post.fog,s.dof=t.dof&&i.post.dof,s.bloom=t.bloom&&i.post.bloom,s.tone=t.tone,s.grade=t.grade,s.steam=t.steam,s.grain=t.grade,this.scene.environmentIntensity=1,this._hdri!==t.hdri){this._hdri=t.hdri;let r=this.room.sh,a=t.hdri;if(!a&&!this.plain){let l=document.createElement("canvas");l.width=64,l.height=32;let c=l.getContext("2d");c.fillStyle="#8c8c8c",c.fillRect(0,0,64,32),this.plain=Ic(this.renderer,l)}let o=a?this.room:this.plain;e.uSH.value=o.sh,e.uRoom.value=o.texture,this.sky&&(this.sky.u.uRoom.value=o.texture),this.scene.environment=o.env}}_mirror(t,e,i){let s=this.camera,r=this.virtual,a=this.renderer,o=s.matrixWorld.elements,l=new C(-o[8],-o[9],-o[10]),c=new C(o[4],o[5],o[6]),h=new C(o[12],o[13],o[14]);if(h.y<=e+.002)return;h.y=2*e-h.y,l.y=-l.y,c.y=-c.y,r.position.copy(h),r.up.copy(c),r.lookAt(h.clone().add(l)),r.updateMatrixWorld(),r.projectionMatrix.copy(s.projectionMatrix);let d=new ri(new C(0,1,0),-(e+1e-4)).applyMatrix4(r.matrixWorldInverse),u=new _t(d.normal.x,d.normal.y,d.normal.z,d.constant),p=r.projectionMatrix.elements,g=new _t((Math.sign(u.x)+p[8])/p[0],(Math.sign(u.y)+p[9])/p[5],-1,(1+p[10])/p[14]);u.multiplyScalar(2/u.dot(g)),p[2]=u.x,p[6]=u.y,p[10]=u.z+1,p[14]=u.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.layers.set(i),a.setRenderTarget(t),a.setClearColor(0,0),a.clear(!0,!0,!1),a.render(this.scene,r)}_pose(t){let e=this.sim,i=this.rod,s=e.rod.in,r=s*s*(3-2*s),a=new C(-.03,.0296,.065),o=new C(.9432,-.2016,.2641).normalize(),l=e.rodLean(),c=new C(e.rod.x-l.x*.043,ct.FLOOR_Y+.007,e.rod.z-l.z*.043),h=new C(l.x,1,l.z).normalize(),d=c.clone().addScaledVector(h,.088),u=Math.min(1,s/.5),p=Math.max(0,(s-.5)/.5),g=u*u*(3-2*u),x=p*p*(3-2*p);if(p>0)i.position.lerpVectors(d,c,x);else{let R=new C(.01,.15,.115),_=1-g;i.position.set(0,0,0).addScaledVector(a,_*_).addScaledVector(R,2*_*g).addScaledVector(d,g*g)}let f=o.lerp(h,g).normalize();i.quaternion.setFromUnitVectors(new C(0,1,0),f),this.M.rodState.uDip.value=Math.max(this.M.rodState.uDip.value*(1-t*.02),s>.9?.047*Math.hypot(1,l.x,l.z):0);let m=this.jug,b=e.jug,E=b.e||0;m.position.copy(b.pos),m.rotation.set(0,e.yaw??Math.atan2(Ne.jug.park[2],-Ne.jug.park[0]),-(e.tilt||0)),this.shared.uJugDown.value=1-Math.min(1,E*4),this.M.photons.uPhotonOn.value.x=1-Math.min(1,E*6),this.M.creamLevel.uLevel.value=b.level??1;let S=e.nudge;for(let R of[this.cup,this.saucer,this.gCup.back,this.gCup.front,this.gCup.depth])R.position.set(S.x,0,S.z);let M=this.stream;M.mesh.visible=b.flowing>0&&this.on!==null,M.mesh.visible&&(M.set(e.path,b.head,b.tail,e.yaw),M.u.uWave.value=Math.min(1,e.breakup||0)),this.drops.update(this.on.particles?e.drops:{n:0}),this.bub.update(this.on.particles?e.bubbles:{n:0}),this.M.wet.uWet.value=e.wet;let w=this.M.drops;e.spots.forEach((R,_)=>{w.uDrops.value[_].set(R.x,R.z,R.r,Math.min(1,R.a*6)),w.uDropTint.value[_].set(...R.kind>.5?e.pourKind==="espresso"?[.06,.024,.01,1.4]:[.93,.89,.82,2.6]:[.1,.04,.014,.8])})}frame(t,e=!0){let i=this.renderer,s=this.shared,r=this.sim,a=this.T;i.info.reset(),this.time+=t,s.uTime.value=this.time,e&&r.advance(t),this.past&&r.solves&&(this.past.dispose(),this.past=null),this._pose(t);let o=this.LU,l=this.on;o.uDye.value=r.volume.dye.tex,o.uFilm.value=r.flow.film.tex,o.uSurf.value=r.surface.tex,o.uFlowTex.value=r.flow.vel.tex,o.uFlowN.value=r.flow.size,o.uFlowView.value+=((this.flowView?1:0)-o.uFlowView.value)*Math.min(1,t*6+(t===0?1:0)),o.uActivity.value+=(Math.min(1,r.modes.activity*40||0)-o.uActivity.value)*.05;let c=Math.min(1,r.creamMl/30),h=s.uBounce.value;h.set(.035+.45*c,.016+.37*c,.006+.27*c,0),r.liquid==="cream"&&h.set(.75,.68,.56,0),r.liquid==="water"&&h.set(.3,.28,.25,0),r.liquid==="honey"&&h.set(.35,.19,.03,0),h.multiplyScalar(3.4);{let f=zc[r.liquid].absorb,m=o.uTeaA.value;this.M.photons.uPhotonTint.value.set(Math.exp(-.055*(f[0]+m.x*r.brew)),Math.exp(-.055*(f[1]+m.y*r.brew)),Math.exp(-.055*(f[2]+m.z*r.brew)))}if(s.uCandle.value.w=.0011*(.92+.08*Math.sin(this.time*11)*Math.sin(this.time*7.3)),l.shadows&&(this.shadow.material.uniforms.uTime.value=this.time,this.shadow.material.uniforms.uWind.value=s.uWind.value,this.shadow.render(this.scene,Ht.shadow,this.stream.mesh.visible?this.stream.shade:null)),l.caustics&&this.floor.render(r.surface.tex,o.uIor.value),this.camera.updateMatrixWorld(),s.uVP.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.mirrorRT&&l.mirror&&this._mirror(this.mirrorRT,te,Ht.mirror),this.tableRT&&l.mirror){let f=o.uMirrorOn.value;this._mirror(this.tableRT,0,Ht.table),o.uMirrorOn.value=f}let d=this.camera,u=this.sky.u;u.uInv.value.multiplyMatrices(d.matrixWorld,d.projectionMatrixInverse),u.uEye.value.setFromMatrixPosition(d.matrixWorld);let p=(...f)=>{d.layers.disableAll(),f.forEach(m=>d.layers.enable(m)),i.setRenderTarget(this.hdr),i.render(this.scene,d)},g=()=>this.copy.set({uSrc:this.hdr.texture}).render(i,this.back);i.setRenderTarget(this.hdr),i.setClearColor(0,1),i.clear(!0,!0,!1),this.sky.render(i,this.hdr);let x=this.cupKind==="glass";p(Ht.solid),x&&g(),p(Ht.drink),p(Ht.far),g(),p(Ht.near),p(Ht.glow),this.post.run(this.hdr.texture,this.hdr.depthTexture,d,{time:this.time,steam:l.steam&&r.heat.state==="hot"&&r.liquid!=="honey"?r.heat.steam:0,taps:a.bokeh,airSteps:a.air,slices:a.slices})}dispose(){this.sim.dispose(),this.renderer.dispose()}};var Zo=(n,t,e)=>Math.min(e,Math.max(t,n)),gd=n=>{let t=[0,1,2].map(i=>n.eye[i]-n.at[i]),e=Math.hypot(...t);return{r:e,yaw:Math.atan2(t[0],t[2]),pitch:Math.asin(t[1]/e),at:[...n.at],fstop:n.fstop}},Ko=class{constructor(t){this.camera=t,this.goal=gd(Ne.views.hero),this.now=structuredClone(this.goal),this.damped=!0,this.view="hero",this.portrait=1,this.drift=0,this.apply()}to(t,e=!1){this.view=t,this.goal=gd(Ne.views[t]);let i=this.goal.yaw-this.now.yaw;this.goal.yaw-=Math.round(i/(2*Math.PI))*2*Math.PI,e&&(this.now=structuredClone(this.goal),this.apply())}turn(t,e){this.view="",this.goal.yaw-=t,this.goal.pitch=Zo(this.goal.pitch+e,.045,1.5)}zoom(t){this.view="",this.goal.r=Zo(this.goal.r*t,.15,.95)}fit(t){this.portrait=t<1.2?Zo(1.2/t,1,1.9)**.85:1}update(t,e=0){let i=this.damped?1-Math.exp(-t*5.2):1,s=this.now,r=this.goal;for(let a of["r","yaw","pitch","fstop"])s[a]+=(r[a]-s[a])*i;for(let a=0;a<3;a++)s.at[a]+=(r.at[a]-s.at[a])*i;this.sway=this.drift?[.006*Math.sin(e*.31),.004*Math.sin(e*.23+1)]:[0,0],this.apply()}apply(){let t=this.now,e=t.r*this.portrait,[i,s]=this.sway||[0,0],r=t.yaw+i,a=Zo(t.pitch+s,.04,1.51),o=this.camera;o.position.set(t.at[0]+e*Math.sin(r)*Math.cos(a),Math.max(.012,t.at[1]+e*Math.sin(a)),t.at[2]+e*Math.cos(r)*Math.cos(a)),o.up.set(0,1,0),o.lookAt(t.at[0],t.at[1],t.at[2]),o.updateMatrixWorld()}};var jo=class{constructor(t,e,{onTier:i,onState:s}={}){this.canvas=t,this.assets=e,this.onTier=i||(()=>{}),this.onState=s||(()=>{}),this.tool="stir",this.running=!1,this.paused=!1,this.last=0,this.auto=!0,this.gov=new ko,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.ray=new rr,this.plane=new ri(new C(0,1,0),-te),this.v=new C,this.fps=0,this.pointers=new Map,this.quiet=0}async load(t,e){let i=document.createElement("canvas").getContext("webgl2");if(!i)throw Object.assign(new Error("no webgl2"),{code:"webgl2"});this.auto=!t||t==="auto";let s=this.auto?ud(i,matchMedia("(pointer: coarse)").matches):t;return i.getExtension("WEBGL_lose_context")?.loseContext(),this.stage=await Jo.load(this.canvas,this.assets,s,e),this.orbit=new Ko(this.stage.camera),this.orbit.drift=this.still?0:1,this.still&&(this.stage.on.wind=!1,this.stage.sync()),this._bind(),this.resize(),this.onTier(s,this.auto),this.canvas.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.stop(),this.onState("lost")}),this}get sim(){return this.stage.sim}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;this.orbit.fit(t/e),this.stage.resize(t,e,Math.min(devicePixelRatio||1,2)),this.dirty=!0,this.running&&this.stage.frame(0,!1)}setTier(t){this.auto=t==="auto";let e=this.auto?this.stage.tier:t;this.stage.squeeze=1,e!==this.stage.tier?this.stage.setTier(e):this.resize(),this.gov.reset(),this.gov.off=!1,this.first=null,this.onTier(e,this.auto)}setEffect(t,e){this.stage.on[t]=e,t==="damping"&&(this.orbit.damped=e),this.stage.sync(),this.dirty=!0}start(){if(this.running)return;this.running=!0,this.last=0;let t=e=>{if(!this.running)return;this.raf=requestAnimationFrame(t);let i=this.last?(e-this.last)/1e3:1/60;this.last=e,this.tick(i)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){let e=Math.min(t,.15),i=this.stage;this.fps+=(1/Math.max(t,.001)-this.fps)*.05,this.held&&!this.paused&&this._apply(),this.sim.each=this.keyStir,this.orbit.update(e,i.time);let s=i.post,r=this.focusAt?this.focusAt.distanceTo(i.camera.position):this.v.set(0,.06,0).distanceTo(i.camera.position)*.955,a=this.v.set(0,0,-1).applyQuaternion(i.camera.quaternion).normalize(),o=this.focusAt?a.dot(this.focusAt.clone().sub(i.camera.position)):r;if(s.focus+=(o-s.focus)*(1-Math.exp(-e*4)),s.aperture=this.orbit.now.fstop,i.frame(e,!this.paused),this.auto&&!document.hidden){let l=this.gov.tick(t);l<0&&this._cheaper(l<-1)}this.after?.(e)}_cheaper(t){let e=this.stage,i=qc.indexOf(e.tier),s=this.first||={mid:this.gov.mid,tier:e.tier,squeeze:e.squeeze||1};i===0&&(e.squeeze||1)<=.75?(this.gov.off=!0,this.gov.mid>s.mid*.9&&(e.squeeze=s.squeeze,s.tier!==e.tier&&e.setTier(s.tier),this.resize())):(e.squeeze||1)>.75&&!(t&&i>0)?(e.squeeze=(e.squeeze||1)*.84,this.resize()):i>0&&(e.squeeze=1,e.setTier(qc[i-1]),this.resize()),this.onTier(e.tier,!0)}_hit(t){let e=this.canvas.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*2-1,s=1-(t.clientY-e.top)/e.height*2;return this.ray.setFromCamera({x:i,y:s},this.stage.camera),this.ray.ray.intersectPlane(this.plane,new C)}_onCup(t){return t&&Math.hypot(t.x,t.z)<ct.R*1.12&&this._seen(t)}_seen(t){let e=this.stage.camera.position,i=t.clone().sub(e),s=(fi-e.y)/i.y;if(e.y<fi)return!1;let r=e.x+i.x*s,a=e.z+i.z*s;return Math.hypot(r,a)<ct.RIM_R*1.04}_bind(){let t=this.canvas;t.style.touchAction="none",t.addEventListener("pointerdown",i=>{if(i.button>0&&i.pointerType==="mouse"){this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.mode="turn";return}if(t.setPointerCapture?.(i.pointerId),this.pointers.set(i.pointerId,[i.clientX,i.clientY]),this.onState("touch"),this.pointers.size===2){this._end(),this.mode="pinch",this.pinch=0;return}let s=this._hit(i);this._onCup(s)&&!this.paused?(this.mode="tool",this.at=s,this.held=!0,this.first=!0,this.focusAt=new C(s.x,te,s.z),this._apply()):this.mode="turn"}),t.addEventListener("pointermove",i=>{let s=this.pointers.get(i.pointerId);if(!s){if(i.pointerType==="mouse"){let o=this._hit(i);t.style.cursor=this._onCup(o)?"crosshair":"grab"}return}let r=i.clientX-s[0],a=i.clientY-s[1];if(s[0]=i.clientX,s[1]=i.clientY,this.mode==="tool"){let o=this._hit(i);o&&(this.at=o,this.focusAt?.set(o.x,te,o.z).clampLength(0,.09))}else if(this.mode==="turn")this.orbit.turn(r*.0052,a*.0045);else if(this.pointers.size===2){let[o,l]=[...this.pointers.values()],c=Math.hypot(o[0]-l[0],o[1]-l[1]);this.pinch&&this.orbit.zoom(this.pinch/c),this.pinch=c,this.orbit.turn(r*.0026,a*.0022)}});let e=i=>{this.pointers.delete(i.pointerId),this.pointers.size?this.mode==="pinch"&&(this.mode="turn"):(this._end(),this.mode="")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("wheel",i=>{i.preventDefault(),this.orbit.zoom(Math.exp(Av(i.deltaY*(i.deltaMode===1?18:1))*.0011))},{passive:!1}),t.addEventListener("dblclick",i=>{let s=this._hit(i);this._onCup(s)||this.orbit.to("hero")}),new ResizeObserver(()=>{this.stage&&this.resize()}).observe(t)}_apply(){let t=this.sim,e=this.at;if(!e)return;let i=performance.now();this.tool==="stir"?t.stirTo(e.x,e.z):this.tool==="pour"?t.pourAt(e.x,e.z,!0):this.tool==="cocoa"?i-(this.tSift||0)>40&&(this.tSift=i,t.cocoa(e.x,e.z,.8),this.onState("cocoa")):this.tool==="tea"?this.first&&t.dropTea(e.x,e.z):this.tool==="tap"&&this.first&&t.tap(e.x,e.z),this.first=!1,this.onState("use")}_end(){this.held&&(this.held=!1,this.sim.stirEnd(),this.sim.pourAt(this.sim.jug.tx,this.sim.jug.tz,!1),setTimeout(()=>{this.held||(this.focusAt=null)},1200))}auto_(t,e){let i=this.sim,s=i.clock;t==="pour"&&i.pourAt(.012,-.004,!0),this.keyStir=()=>{let r=this.sim,a=r.clock-s;if(t==="stir"){let o=a*8.5,l=.028*Math.min(1,a*2);r.stirTo(l*Math.cos(o),l*Math.sin(o))}if(t==="cocoa"&&Math.random()<.5){let o=Math.random()*6.28,l=.03*Math.sqrt(Math.random());r.cocoa(l*Math.cos(o),l*Math.sin(o),.7)}a>e&&(this.keyStir=null,r.stirEnd(),t==="pour"&&r.pourAt(.012,-.004,!1))},t==="tea"&&(i.dropTea(.006,0),this.keyStir=null),t==="tap"&&(i.tap(0,.004),this.keyStir=null)}},Av=n=>Math.min(240,Math.max(-240,n));var Qo=class{constructor(){this.on=!0,this.ctx=null}start(){if(this.ctx||!this.on){this.ctx?.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx,i=e.sampleRate*2,s=this.noise=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<i;h++)r[h]=Math.random()*2-1;this.out=e.createGain(),this.out.gain.value=.55;let a=e.createDynamicsCompressor();a.threshold.value=-14,this.out.connect(a).connect(e.destination);let o=e.createBuffer(2,e.sampleRate*.7,e.sampleRate);for(let h=0;h<2;h++){let d=o.getChannelData(h);for(let u=0;u<d.length;u++)d[u]=(Math.random()*2-1)*Math.exp(-u/e.sampleRate*9)*.5}let l=e.createConvolver();l.buffer=o,this.wet=e.createGain(),this.wet.gain.value=.16,this.wet.connect(l).connect(this.out);let c=(h,d,u)=>{let p=e.createBufferSource();p.buffer=s,p.loop=!0;let g=e.createBiquadFilter();g.type=h,g.frequency.value=d,g.Q.value=u;let x=e.createGain();return x.gain.value=0,p.connect(g).connect(x),x.connect(this.out),x.connect(this.wet),p.start(0,Math.random()),{fl:g,g:x}};this.swirl=c("bandpass",420,.8),this.stream=c("bandpass",900,.9),this.sift=c("highpass",5200,.4)}set(t){this.on=t,t?(this.start(),this.out&&this.out.gain.setTargetAtTime(.55,this.ctx.currentTime,.05)):this.out&&this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}bubble(t,e=.1){let i=this.ctx;if(!i||!this.on)return;let s=i.currentTime+Math.random()*.02,r=Math.min(6e3,3.26/t),a=i.createOscillator(),o=i.createGain(),l=Math.min(.12,14/r);a.frequency.setValueAtTime(r,s),a.frequency.exponentialRampToValueAtTime(r*1.25,s+l),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(e,s+.002),o.gain.exponentialRampToValueAtTime(1e-4,s+l),a.connect(o),o.connect(this.out),o.connect(this.wet),a.start(s),a.stop(s+l+.02)}clink(t,e){let i=this.ctx;if(!i||!this.on)return;let s=i.currentTime;(e?[2650,4310,6920]:[1780,3120,5240]).forEach((r,a)=>{let o=i.createOscillator(),l=i.createGain();o.frequency.value=r*(1+(Math.random()-.5)*.01),l.gain.setValueAtTime(t*[.05,.03,.015][a],s),l.gain.exponentialRampToValueAtTime(1e-5,s+[.3,.18,.09][a]*(e?1.8:1)),o.connect(l),l.connect(this.out),l.connect(this.wet),o.start(s),o.stop(s+.7)})}update(t,e,i,s){let r=this.ctx;if(!r||!this.on){t.events.length=0;return}let a=r.currentTime,o=t.rod,l=o.in>.6?Math.hypot(o.vx,o.vz):0,c=t.jug,h=(g,x,f)=>{g.g.gain.setTargetAtTime(x,a,.06),f&&g.fl.frequency.setTargetAtTime(f,a,.06)};h(this.swirl,Math.min(.09,l*l*.5),300+l*900);let d=c.flowing&&c.head>=1&&c.tail<1;h(this.stream,d?.03:0,700+500*(t.breakup||0)),h(this.sift,i?.018:0),d&&Math.random()<e*26&&this.bubble(.0012+.0035*Math.random()**2,.05+.05*Math.random()),l>.35&&Math.random()<e*5&&this.bubble(.001+.0015*Math.random(),.03);let u=Math.hypot(o.x,o.z),p=u>.0405;p&&!this.wasWall&&l>.1&&a-(this.tc||0)>.16&&(this.clink(Math.min(1,l*2.2),s),this.tc=a),this.wasWall=p;for(let[g,x]of t.events.splice(0))if(g==="plip")this.bubble(9e-4+4e-4*Math.min(4,x),.1);else if(g==="tap")this.bubble(.0024,.12);else if(g==="tea")for(let f=0;f<9;f++)setTimeout(()=>this.bubble(5e-4+3e-4*Math.random(),.02),f*22+Math.random()*30)}};var Lt=n=>document.getElementById(n),yd="hsg-million-dollar-cup",vd=new URLSearchParams(location.search),Rv=(()=>{try{return JSON.parse(localStorage.getItem(yd))||{}}catch{return{}}})(),Ee={q:"auto",sound:!0,liquid:"coffee",heat:"hot",cup:"ceramic",off:[],...Rv},pn=()=>{try{localStorage.setItem(yd,JSON.stringify({v:1,...Ee}))}catch{}},Li=new Qo;Li.on=Ee.sound!==!1;var tl=0,wr=!1,el=!1,Jc=n=>{Lt("say").textContent="",requestAnimationFrame(()=>{Lt("say").textContent=n})},Sd=n=>{let t=Lt("hint");t.textContent=n||"",t.style.opacity=n?1:0},xd={stir:"Drag across the drink to stir.",pour:"Press and hold over the drink to pour.",cocoa:"Hold and move to dust the surface.",tea:"Tap the drink to drop in loose leaves.",tap:"Tap the drink to let a drop fall."},Mt=window.app=new jo(Lt("view"),Se,{onTier:(n,t)=>{for(let e of Lt("s-q").children)e.setAttribute("aria-pressed",e.dataset.v===(t?"auto":n));Lt("s-q").title=t?`Auto is using ${n}`:""},onState:n=>{if(n==="lost")return $c("The graphics card stopped this page.",!0);n==="touch"&&Li.start(),n==="cocoa"&&(tl=.15),n==="use"&&!Ee.used?.includes(Mt.tool)&&(Ee.used=[...Ee.used||[],Mt.tool],setTimeout(()=>Sd(""),1600),pn())}}),Er=(n,t)=>{for(let e of Lt(n).children)e.setAttribute("aria-pressed",e.dataset.v===t)};function Tr(n,t){Mt.tool=n,document.querySelectorAll("[data-tool]").forEach(e=>{let i=e.dataset.tool===n;e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}),Sd(xd[n]),t||Jc(xd[n])}function il(n){Ee.liquid=n,Mt.stage.setLiquid(n),Mt.sim.setLiquid(n),Er("s-liquid",n),Lt("t-pour").textContent=n==="cream"?"Espresso":"Cream",pn()}function nl(n){Ee.heat=n,Mt.sim.setHeat(n),Er("s-heat",n),pn()}function sl(n){Ee.cup=n,Mt.stage.setCup(n),Er("s-cup",n),pn()}function Ar(n,t){Mt.setEffect(n,t);let e=Lt("fx-"+n);e&&(e.checked=t),Ee.off=Qn.map(i=>i[0]).filter(i=>!Mt.stage.on[i]&&!(i==="wind"&&Mt.still)),pn()}function Md(){Mt.sim.reset(),Jc("Fresh cup.")}function rl(n,t=!!n&&Lt(n).hidden){for(let[e,i]of[["set","b-set"],["fx","b-fx"]]){let s=e===n&&t;Lt(e).hidden=!s,Lt(i).setAttribute("aria-expanded",s)}}function al(n){document.body.classList.toggle("photo",n),Lt("photo").hidden=!n,n?Lt("p-save").focus():Lt("b-photo").focus()}function bd(){return Mt.stage.frame(0,!1),new Promise(n=>Lt("view").toBlob(n,"image/png"))}function $c(n,t){let e=Lt("load");e.hidden=!1,e.classList.remove("gone"),Lt("msg").textContent=n,Lt("bar").hidden=!0;let i=Lt("go");i.hidden=!t,i.textContent="Reload",i.onclick=()=>location.reload()}Lt("b-fx").onclick=()=>rl("fx");Lt("b-set").onclick=()=>rl("set");Lt("b-photo").onclick=()=>{rl(""),al(!0)};Lt("p-hide").onclick=()=>al(!1);Lt("p-save").onclick=async()=>{let n=await bd(),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download="million-dollar-cup.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),Jc("Picture saved.")};Lt("b-fresh").onclick=Md;Lt("b-nudge").onclick=()=>{let n=Math.random()*6.28;Mt.sim.bump(.055*Math.cos(n),.055*Math.sin(n)),Li.start()};document.querySelector(".tools").onclick=n=>{let t=n.target.closest("[data-tool]");t&&Tr(t.dataset.tool)};document.querySelector(".tools").onkeydown=n=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[n.key];if(!t)return;n.preventDefault(),n.stopPropagation();let e=[...document.querySelectorAll("[data-tool]")],i=e[(e.findIndex(s=>s.dataset.tool===Mt.tool)+t+e.length)%e.length];Tr(i.dataset.tool),i.focus()};for(let[n,t]of[["s-liquid",il],["s-heat",nl],["s-cup",sl],["s-view",e=>Mt.orbit.to(e,Mt.still)],["s-q",e=>{Ee.q=e,Mt.setTier(e),pn()}]])Lt(n).onclick=e=>{let i=e.target.closest("button");i&&t(i.dataset.v)};Lt("c-sound").onchange=n=>{Ee.sound=n.target.checked,Li.set(Ee.sound),pn()};Lt("c-flow").onchange=n=>{Mt.stage.flowView=n.target.checked};var Cv={light:"Light and shadow",surface:"Surfaces",motion:"Movement",camera:"Camera and film"};Lt("fxlist").innerHTML=Object.entries(Cv).map(([n,t])=>`<h3>${t}</h3>`+Qn.filter(e=>e[2]===n).map(([e,i])=>`<label class="sw"><input type="checkbox" id="fx-${e}" checked><span>${i}</span></label>`).join("")).join("");Lt("fxlist").onchange=n=>Ar(n.target.id.slice(3),n.target.checked);Lt("fx-all").onclick=()=>Qn.forEach(([n])=>Ar(n,!0));Lt("fx-none").onclick=()=>Qn.forEach(([n])=>Ar(n,!1));addEventListener("keydown",n=>{if(!wr||n.ctrlKey||n.metaKey||n.altKey)return;if(n.key==="Escape"){if(document.body.classList.contains("photo"))al(!1);else{let i=Lt("fx").hidden?Lt("set").hidden?"":"b-set":"b-fx";rl(""),i&&Lt(i).focus()}return}let t=n.target;if(t!==document.body&&t!==Lt("view"))return;let e={ArrowLeft:[.09,0],ArrowRight:[-.09,0],ArrowUp:[0,.07],ArrowDown:[0,-.07]}[n.key];if(e)Mt.orbit.turn(...e);else if(n.key==="+"||n.key==="=")Mt.orbit.zoom(.9);else if(n.key==="-")Mt.orbit.zoom(1.11);else if(/^[1-5]$/.test(n.key))Tr(["stir","pour","cocoa","tea","tap"][n.key-1]);else if(n.key===" ")n.repeat||(Li.start(),Mt.auto_(Mt.tool,Mt.tool==="pour"?2.2:2.6));else return;n.preventDefault()});document.addEventListener("visibilitychange",()=>{wr&&(document.hidden?(Mt.stop(),Li.ctx?.suspend()):(Mt.start(),Li.on&&Li.ctx?.resume()))});var _d=0;Mt.after=n=>{tl=Math.max(0,tl-n),Li.update(Mt.sim,n,tl>0,Ee.cup==="glass"),(_d+=n)>.5&&!Lt("set").hidden&&(_d=0,Lt("fps").textContent=`${Math.round(Mt.fps)} fps`,Lt("temp").textContent=`${Math.round(Mt.sim.heat.T)} \xB0C`)};function Zc(){wr||!el||(wr=!0,Li.start(),Lt("load").classList.add("gone"),setTimeout(()=>{Lt("load").hidden=!0},Mt.still?0:950),Lt("view").focus({preventScroll:!0}),Mt.start(),pn())}Lt("go").onclick=Zc;Mt.load(vd.get("q")||Ee.q,n=>{Lt("bar").value=n}).then(()=>{il(Ee.liquid),nl(Ee.heat),sl(Ee.cup);for(let e of Ee.off||[])Ar(e,!1);if(Mt.still){let e=Lt("fx-wind");e&&(e.checked=!1)}Lt("c-sound").checked=Li.on,Tr("stir",!0),Er("s-view","hero");let n=Mt.orbit.to.bind(Mt.orbit);Mt.orbit.to=(e,i)=>{n(e,i),Er("s-view",e)},Mt.stage.frame(1/60),el=!0,Lt("bar").hidden=!0,Lt("msg").textContent="A cup of coffee you can stir, simulated live.";let t=Lt("go");t.hidden=!1,t.focus(),vd.has("autostart")&&Zc()}).catch(n=>{n.code==="webgl2"?$c("This demo needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari."):(console.error(n),$c("The scene did not load. Check your connection.",!0))});window.__game={isIdle:()=>el,newGame:()=>(Zc(),!0),getState:()=>({ready:el,started:wr,tool:Mt.tool,tier:Mt.stage?.tier,liquid:Ee.liquid,heat:Ee.heat,cup:Ee.cup,creamMl:Mt.sim?.creamMl,time:Mt.sim?.clock,tempC:Mt.sim?.heat.T,activity:Mt.sim?.modes.activity,effects:{...Mt.stage?.on},shaderError:Mt.stage?.shaderError||null,settings:{...Ee}}),setState:n=>{n.settings&&("sound"in n.settings&&(Ee.sound=n.settings.sound,Li.set(Ee.sound),Lt("c-sound").checked=Ee.sound),n.settings.quality&&Mt.setTier(n.settings.quality),pn()),n.liquid&&il(n.liquid),n.heat&&nl(n.heat),n.cup&&sl(n.cup)},act:(n,...t)=>({tool:Tr,liquid:il,heat:nl,cup:sl,effect:Ar,fresh:Md,photo:al,view:e=>Mt.orbit.to(e,!0),use:(e,i)=>Mt.auto_(e,i??2),nudge:(e=.05,i=0)=>Mt.sim.bump(e,i),stir:(e,i)=>Mt.sim.stirTo(e,i),rest:()=>Mt.sim.stirEnd(),pour:(e,i,s)=>Mt.sim.pourAt(e,i,s),lose:()=>Mt.stage.renderer.getContext().getExtension("WEBGL_lose_context").loseContext()})[n](...t),pause:()=>{Mt.paused=!0},resume:()=>{Mt.paused=!1},step:(n=60)=>{for(let t=0;t<n;t++)Mt.sim.each=Mt.keyStir,Mt.sim.step(),Mt.stage.time+=1/60;Mt.sim.surface.update(),Mt.stage.frame(0,!1)},shot:bd};
